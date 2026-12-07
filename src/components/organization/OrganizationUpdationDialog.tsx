import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import OrganizationDialogHeader from "./OrganizationDialogHeader";
import {
  useGetOrganization,
  useUpdateOrganization,
} from "@/hooks/useOrganizationHooks";
import { useForm } from "react-hook-form";
import {
  OrganizationCreationDialogInterface,
  OrganizationCreationInterface,
} from "@/typescript/interface/organization.interface";
import { yupResolver } from "@hookform/resolvers/yup";
import { organizationCreationSchema } from "@/services/validation/organization.validation";
import { Label } from "../ui/label";
import Image from "next/image";
import { Building2, Plus, ShieldCheck, Upload } from "lucide-react";
import { toast } from "sonner";
import { organizationInputData } from "@/services/json/inputData/organization.input";
import DynamicInput from "../DynamicInput";
import { OrganizationCreationType } from "@/typescript/types/organization.type";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { useEffect } from "react";

const OrganizationUpdationDialog: React.FC<
  OrganizationCreationDialogInterface
> = ({ dispatch, state }) => {
  const { mutateAsync: updateMutateAsync, isPending: updateIsPending } =
    useUpdateOrganization();
  const { data: organizationData } = useGetOrganization(state.isEdit as string);
//   console.log("data", organizationData);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, dirtyFields },
    reset,
  } = useForm<OrganizationCreationInterface>({
    resolver: yupResolver(organizationCreationSchema),
    defaultValues: {
      name: "",
      description: "",
      organization_logo: null,
    },
  });

  const onSubmit = async (data: OrganizationCreationInterface) => {
    const formData = new FormData();
    if(dirtyFields.name){
        formData.append("name", data.name);

    }
    if(dirtyFields.description){
         formData.append("description", data.description);

    }
    
   
    if (data.organization_logo instanceof File) {
      formData.append("organization_logo", data.organization_logo);
    }

    if([...formData.keys()].length === 0){
        toast.info("No changes detected")
        return
    }
    const response = await updateMutateAsync({ data: formData, organizationId: organizationData?.data?._id });
    if (response.success === true) {
      reset({
        name: "",
        description: "",
        organization_logo: null,
      });
      dispatch({
        type: "SET_OPEN",
        payload: false,
      });
      dispatch({
        type: "SET_PREVIEW_IMAGE",
        payload: null,
      });
      dispatch({
        type: "SET_IS_EDIT",
        payload: null,
      });
    }
  };

  useEffect(() => {
    if (!state.isEdit) return;
    reset({
      name: organizationData?.data?.name,
      description: organizationData?.data?.description,
    });
    dispatch({
      type: "SET_PREVIEW_IMAGE",
      payload: organizationData?.data?.organization_logo,
    });
  }, [
    reset,
    state.isEdit,
    organizationData?.data?.name,
    dispatch,
    organizationData?.data?.description,
    organizationData?.data?.organization_logo,
  ]);
  return (
    <Dialog
      open={state.open}
      onOpenChange={(value) => {
        dispatch({
          type: "SET_OPEN",
          payload: value,
        });
        dispatch({
          type: "SET_PREVIEW_IMAGE",
          payload: null,
        });
        dispatch({
          type: "SET_IS_EDIT",
          payload: null,
        });
        reset({
          name: "",
          description: "",
        });
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card sm:max-w-lg">
        <OrganizationDialogHeader type="update" />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-5 py-3">
            {/* Organization Logo */}
            <div className="space-y-2">
              <Label htmlFor="organizationLogo">Organization logo</Label>

              <div className="flex items-center gap-4 rounded-xl border border-dashed border-border bg-muted/30 p-4">
                {/* Preview Image */}
                <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
                  {state.previewImage ? (
                    <Image
                      src={state.previewImage}
                      alt="Organization preview"
                      width={64}
                      height={64}
                      className="size-full object-cover"
                    />
                  ) : (
                    <Building2 size={27} className="text-muted-foreground" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    Upload organization logo
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    PNG, JPG, GIF or JPEG. Optional.
                  </p>

                  <label
                    htmlFor="organizationLogo"
                    className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium transition hover:bg-muted"
                  >
                    <Upload size={14} />
                    Choose image
                  </label>

                  <input
                  disabled={updateIsPending}
                    onChange={(e) => {
                      const file = e.target?.files?.[0] || null;
                      if (file && file?.size > 1 * 1024 * 1024) {
                        toast.error("File must be less than 1 MB");
                        return;
                      }
                      if (file) {
                        setValue("organization_logo", file, {
                          shouldValidate: true,
                          shouldDirty: true
                        });
                        dispatch({
                          type: "SET_PREVIEW_IMAGE",
                          payload: URL.createObjectURL(file),
                        });
                      }
                    }}
                    id="organizationLogo"
                    type="file"
                    accept="image/png,image/jpeg,image/gif,image/jpg"
                  />
                </div>
              </div>
            </div>

            {organizationInputData.map((input) => (
              <DynamicInput<OrganizationCreationType>
                key={input.name}
                label={input.label}
                register={register}
                name={input.name}
                placeholder={input.placeholder}
                type={input.type}
                loading={updateIsPending}
                error={errors[input.name]?.message}
                required={input.required}
                Icon={input.icon}
              />
            ))}

            {/* Info */}
            <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-primary" />
              <p className="text-xs leading-5 text-muted-foreground">
                As the creator, you will automatically become the organization
                owner and can invite teammates later.
              </p>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              disabled={updateIsPending}
              type="button"
              variant="outline"
              onClick={() => {
                dispatch({
                  type: "SET_OPEN",
                  payload: false,
                });
                dispatch({
                  type: "SET_PREVIEW_IMAGE",
                  payload: null,
                });
                dispatch({
                  type: "SET_IS_EDIT",
                  payload: null,
                });
                reset({
                  name: "",
                  description: "",
                });
              }}
              className="cursor-pointer"
            >
              Cancel
            </Button>

            <Button
              disabled={updateIsPending}
              type="submit"
              className="cursor-pointer gap-2"
            >
              <Plus size={16} />
              {updateIsPending ? <Spinner /> : "Update organization"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default OrganizationUpdationDialog;
