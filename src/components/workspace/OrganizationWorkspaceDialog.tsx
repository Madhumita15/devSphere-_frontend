import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Building2, Plus, ShieldCheck, Upload } from "lucide-react";
import { Button } from "../ui/button";
import DynamicInput from "../DynamicInput";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { toast } from "sonner";
import { organizationWorkspaceCreationSchema } from "@/services/validation/OrganizationWorkspace.validation";
import { WorkspaceDataInterface } from "@/typescript/interface/organizationWorkspace.interface";
import { organizationWorkspaceInputData } from "@/services/json/inputData/organizationWorkspace.input";
import { OrganizationWorkspaceType } from "@/typescript/types/workspace.type";
import {
  useCreateOrganizationWorkspace,
  useGetOrganizationWorkspaceById,
  useUpdateOrganizationWorkspace,
} from "@/hooks/useOrganizationWorkspaceHooks";
import { OrganizationInvitationDialogInterface } from "@/typescript/interface/organizationInvitation.interface";
import { Spinner } from "../ui/spinner";
import { useEffect } from "react";

const OrganizationWorkspaceDialog: React.FC<
  OrganizationInvitationDialogInterface
> = ({ state, dispatch, organizationId }) => {
  const { mutateAsync: createMutate, isPending: createIsPending } =
    useCreateOrganizationWorkspace();
  const { mutateAsync: updateMutate, isPending: updateIsPending } =
    useUpdateOrganizationWorkspace();
  const { data: workspaceData, isLoading: workspaceLoading } =
    useGetOrganizationWorkspaceById({
      organizationId,
      workspaceId: state.isEdit as string,
    });
  const editData = workspaceData?.data;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, dirtyFields },
    reset,
  } = useForm<WorkspaceDataInterface>({
    resolver: yupResolver(organizationWorkspaceCreationSchema),
    defaultValues: {
      name: "",
      description: "",
      workspace_logo: null,
    },
  });

  const onSubmit = async (data: WorkspaceDataInterface) => {
    console.log(data);
    const formData = new FormData();
    if (dirtyFields.name && data.name) {
      formData.append("name", data.name);
    }

    if (data.description && dirtyFields.description) {
      formData.append("description", data.description);
    }

    if ([...formData.keys()].length === 0) {
      toast.info("No changes detedted");
      return;
    }

    if (data.workspace_logo) {
      formData.append("workspace_logo", data.workspace_logo);
    }
    let response;
    if (state.isEdit) {
      response = await updateMutate({
        data: formData,
        workspaceId: state.isEdit,
        organizationId: organizationId,
      });
      if (response.success === true) {
        dispatch({
          type: "SET_IS_EDIT",
          payload: null,
        });
      }
    } else {
      response = await createMutate({
        data: formData,
        organizationId: organizationId,
      });
    }

    if (response.success === true) {
      reset({
        name: "",
        description: "",
        workspace_logo: null,
      });
      dispatch({
        type: "SET_OPEN",
        payload: false,
      });
      dispatch({
        type: "SET_PREVIEW_IMAGE",
        payload: null,
      });
    }
  };

  const closeDialog = () => {
    reset({
      name: "",
      description: "",
      workspace_logo: null,
    });

    dispatch({
      type: "SET_PREVIEW_IMAGE",
      payload: null,
    });

    dispatch({
      type: "SET_IS_EDIT",
      payload: null,
    });

    dispatch({
      type: "SET_OPEN",
      payload: false,
    });
  };

  useEffect(() => {
    if (!state.isEdit) {
      reset({
        name: "",
        description: "",
        workspace_logo: null,
      });

      dispatch({
        type: "SET_PREVIEW_IMAGE",
        payload: null,
      });

      return;
    }

    if (!editData || editData._id !== state.isEdit) return;

    reset({
      name: editData.name ?? "",
      description: editData.description ?? "",
      workspace_logo: null,
    });

    dispatch({
      type: "SET_PREVIEW_IMAGE",
      payload: editData.workspace_logo ?? null,
    });
  }, [editData, state.isEdit, reset, dispatch]);

  return (
    <>
      <Dialog
        open={state.open}
        onOpenChange={(value) => {
          if (!value) {
            closeDialog();
          }
          dispatch({
            type: "SET_OPEN",
            payload: value,
          });
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card sm:max-w-lg">
          {state.isEdit && (!editData || editData._id !== state.isEdit) ? (
            <div className="flex min-h-75 items-center justify-center">
              <Spinner />
            </div>
          ) : (
            <>
              <DialogHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10">
                  <Building2 size={24} className="text-primary" />
                </div>

                <DialogTitle className="text-xl">
                  your organization Workspace
                </DialogTitle>

                <DialogDescription>
                  Set up your workspace details. You can update these details
                  later from your organization settings
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-5 py-3">
                  {/* Organization Logo */}
                  <div className="space-y-2">
                    <Label htmlFor="organizationLogo">Workspace logo</Label>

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
                          <Building2
                            size={27}
                            className="text-muted-foreground"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">
                          Upload workspace logo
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
                          disabled={createIsPending || updateIsPending}
                          onChange={(e) => {
                            const file = e.target?.files?.[0] || null;
                            if (file && file?.size > 1 * 1024 * 1024) {
                              toast.error("File must be less than 1 MB");
                              return;
                            }
                            if (file) {
                              setValue("workspace_logo", file, {
                                shouldValidate: true,
                                shouldDirty: true,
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

                  {organizationWorkspaceInputData.map((input) => (
                    <DynamicInput<OrganizationWorkspaceType>
                      key={input.name}
                      label={input.label}
                      register={register}
                      name={input.name}
                      placeholder={input.placeholder}
                      type={input.type}
                      loading={createIsPending || updateIsPending}
                      error={errors[input.name]?.message}
                      required={input.required}
                      Icon={input.icon}
                    />
                  ))}

                  {/* Info */}
                  <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
                    <ShieldCheck
                      size={19}
                      className="mt-0.5 shrink-0 text-primary"
                    />
                    <p className="text-xs leading-5 text-muted-foreground">
                      As the creator, you will automatically become the
                      organization owner and can invite teammates later.
                    </p>
                  </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-2">
                  <Button
                    disabled={createIsPending || updateIsPending}
                    type="button"
                    variant="outline"
                    onClick={() => {
                      closeDialog();
                    }}
                    className="cursor-pointer"
                  >
                    Cancel
                  </Button>

                  <Button
                    disabled={createIsPending || updateIsPending}
                    type="submit"
                    className="cursor-pointer gap-2"
                  >
                    <Plus size={16} />
                    {createIsPending || updateIsPending ? (
                      <Spinner />
                    ) : state.isEdit ? (
                      "update"
                    ) : (
                      "Create"
                    )}{" "}
                    organization
                  </Button>
                </DialogFooter>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default OrganizationWorkspaceDialog;
