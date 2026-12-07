
import { useSendOrganizationInvitation } from "@/hooks/useOrganizationInvitationHooks";
import { useAppSeletor } from "@/services/helper/redux";
import { organizationSendInvitationValidation } from "@/services/validation/organizationInvitation.validation";
import { OrganizationInvitationInputType, OrganizationInvitationType } from "@/typescript/types/invitation.type";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SendOrganizationInvitation } from "@/services/json/inputData/organizationInvitation.input";
import DynamicInput from "../DynamicInput";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Mail, ShieldCheck, Users } from "lucide-react";
import { OrganizationInvitationDialogInterface } from "@/typescript/interface/organizationInvitation.interface";

const roleValue = [
  "tester",
  "developer",
  "project-manager",
  "team-lead",
  "organization-admin",
];


const OrganizationInvitationDialog:React.FC<OrganizationInvitationDialogInterface> = ({
  organizationId,
  dispatch,
  state,
}) => {
  const {
    mutateAsync: sendInvitationMutateAsync,
    isPending,
  } = useSendOrganizationInvitation();

  const { user } = useAppSeletor((state) => state.auth);
  

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<OrganizationInvitationType>({
    resolver: yupResolver(organizationSendInvitationValidation),
    defaultValues: {
      role: "",
      email: "",
    },
  });

  const onSubmit = async (data: OrganizationInvitationType) => {
     if (!data.role || !user?._id) {
    return;
  }

  const updatedData: OrganizationInvitationInputType = {
    email: data.email,
    role: data.role,
  };


    await sendInvitationMutateAsync({
      data: updatedData,
      organizationId: organizationId as string,
    });

    reset({
      role: "",
      email: "",
    });

    dispatch({
      type: "SET_OPEN",
      payload: false,
    });
  };

  return (
    <Dialog
      open={state.open}
      onOpenChange={(value) =>{
        dispatch({
          type: "SET_OPEN",
          payload: value,
        })
        if(!value){
          reset({
      role: "",
      email: "",
    });
        }
      }}
    >
      <DialogContent className="w-[calc(100%-2rem)] max-w-115 gap-0 overflow-hidden border border-border bg-background p-0 text-foreground shadow-2xl sm:rounded-xl">

        {/* Header */}
        <DialogHeader className="border-b border-border bg-card px-6 py-5 text-left">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
            <Mail className="h-5 w-5 text-primary" />
          </div>

          <DialogTitle className="text-xl font-semibold tracking-tight text-foreground">
            Invite organization member
          </DialogTitle>

          <DialogDescription className="mt-1 max-w-90 text-sm leading-relaxed text-muted-foreground">
            Invite someone to join your organization. Enter their email
            address and assign a role to define their access and
            responsibilities.
          </DialogDescription>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-6 py-6">
          <div className="space-y-4">

            {/* Email */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Invitation email
                </span>
              </div>

              <DynamicInput<OrganizationInvitationType>
                register={register}
                loading={isPending}
                required={SendOrganizationInvitation[0].required}
                error={errors.email?.message}
                placeholder="Enter member's email address"
                label=""
                name="email"
                type={SendOrganizationInvitation[0].type}
                Icon={SendOrganizationInvitation[0].icon}
              />

              <p className="text-xs text-muted-foreground">
                An invitation link will be sent to this email address.
              </p>
            </div>

            {/* Role */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <label className="text-sm font-medium text-foreground">
                  Assign organization role
                </label>
              </div>

              <Controller
                disabled={isPending}
                control={control}
                name="role"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isPending}
                  >
                    <SelectTrigger className="h-11 w-full cursor-pointer border-input bg-background text-foreground focus:ring-primary">
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>

                    <SelectContent className="border-border bg-popover text-popover-foreground">
                      <SelectGroup>
                        <SelectLabel className="text-muted-foreground">
                          Available roles
                        </SelectLabel>

                        {roleValue.map((role) => (
                          <SelectItem
                            key={role}
                            value={role}
                            className="cursor-pointer capitalize focus:bg-accent focus:text-accent-foreground"
                          >
                            {role.replaceAll("-", " ")}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.role && (
                <p className="text-xs font-medium text-destructive">
                  {errors.role.message}
                </p>
              )}

              <p className="text-xs text-muted-foreground">
                The assigned role determines the members permissions
                within your organization.
              </p>
            </div>
          </div>

          {/* Invitation information */}
          <div className="flex gap-3 rounded-lg border border-accent/40 bg-accent/30 p-3">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              The invited person can accept or decline the invitation
              through the link sent to their email.
            </p>
          </div>

          {/* Footer */}
          <DialogFooter className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
            <DialogClose>
              <Button
                disabled={isPending}
                type="button"
                variant="outline"
                className="h-10 w-full cursor-pointer border-border bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground sm:w-auto"
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              disabled={isPending}
              type="submit"
              className="h-10 w-full cursor-pointer bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:scale-[1.01] hover:bg-primary/90 sm:w-auto"
            >
              {isPending ? (
                <>
                  <Spinner />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="mr-1 h-4 w-4" />
                  Send invitation
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default OrganizationInvitationDialog;
