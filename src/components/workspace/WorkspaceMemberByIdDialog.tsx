
"use client";

import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  Users,
  BriefcaseBusiness,
  Loader2,
  LucideIcon,
} from "lucide-react";

import { useGetOrganizationWorkspaceAllMemberById } from "@/hooks/useOrganizationWorkspaceMemberHooks";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { WorkspaceMemberByIdDialogInterface } from "@/typescript/interface/organizationWorkspaceMember.interface";

 const DetailItem = ({ icon: Icon, label, value }: {icon:LucideIcon; label:string; value: string}) => (
    <div className="flex items-start gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="size-4 text-muted-foreground" />
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="break-words text-sm font-medium">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );




const WorkspaceMemberByIdDialog:React.FC<WorkspaceMemberByIdDialogInterface> = ({
  workspaceId,
  organizationId,
  state,
  dispatch,
}) => {
    
  const {
    data: memberByIdData,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetOrganizationWorkspaceAllMemberById({
    workspaceId,
    organizationId,
    workspaceMemberId: state.openById as string,
  });

  // Extract actual member data
  const member = memberByIdData?.data;
  const user = member?.user;
  const workspace = member?.workspace;
  const organization = member?.organization;

  const formatDate = (date:string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getInitials = (name:string) => {
    return (
      name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "U"
    );
  };

 

  return (
    <Dialog
      open={state.openDialogById}
      onOpenChange={(open) => {
        if (!open) {
          dispatch({ type: "SET_OPEN_DIALOG_BY_ID", payload: false })
          dispatch({
            type: "SET_OPEN_BYID",
            payload: null
          })
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-hidden p-0 sm:max-w-[650px]">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="flex items-center gap-2">
            <UserRound className="size-5 text-primary" />
            Workspace Member Profile
          </DialogTitle>

          <DialogDescription>
            View member information, workspace assignment and organization
            details.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[calc(90vh-110px)] overflow-y-auto px-6 py-5">

          {/* Loading state */}
          {isLoading || (isFetching && !member) ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
              <Loader2 className="size-8 animate-spin text-primary" />
              <p className="text-sm font-medium">
                Loading member information...
              </p>
              <p className="text-xs text-muted-foreground">
                Please wait while we fetch the member details.
              </p>
            </div>
          ) : isError ? (
            /* Error state */
            <div className="flex min-h-62.5 flex-col items-center justify-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10">
                <UserRound className="size-6 text-destructive" />
              </div>

              <p className="text-sm font-semibold text-destructive">
                Failed to load member
              </p>

              <p className="max-w-sm text-center text-sm text-muted-foreground">
                {error?.message || "Something went wrong while fetching member details."}
              </p>
            </div>
          ) : !member ? (
            /* Empty state */
            <div className="flex min-h-[250px] items-center justify-center">
              <p className="text-sm text-muted-foreground">
                No member information found.
              </p>
            </div>
          ) : (
            <div className="space-y-6">

              {/* Member profile header */}
              <div className="flex flex-col items-center gap-3 rounded-xl border bg-muted/20 p-5 text-center sm:flex-row sm:text-left">
                <Avatar className="size-20 border-2 border-background shadow-sm">
                  <AvatarImage
                    src={user?.profile_image || ""}
                    alt={user?.name}
                  />
                  <AvatarFallback className="bg-primary/10 text-xl font-semibold text-primary">
                    {getInitials(user?.name)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {user?.name || "Unknown Member"}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    <Badge variant="outline" className="capitalize">
                      {member.role?.replace("-", " ")}
                    </Badge>

                    <Badge
                      variant="outline"
                      className={
                        member.status === "active"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                          : "border-destructive/30 bg-destructive/10 text-destructive"
                      }
                    >
                      <span className={`mr-1.5 size-1.5 rounded-full ${
                        member.status === "active"
                          ? "bg-emerald-500"
                          : "bg-destructive"
                      }`} />
                      {member.status}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Personal information */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <UserRound className="size-4 text-primary" />
                  <h3 className="text-sm font-semibold">
                    Personal Information
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <DetailItem
                    icon={Mail}
                    label="Email Address"
                    value={user?.email}
                  />

                  <DetailItem
                    icon={Phone}
                    label="Phone Number"
                    value={user?.phone}
                  />

                  <DetailItem
                    icon={BriefcaseBusiness}
                    label="Bio"
                    value={user?.bio}
                  />

                  <DetailItem
                    icon={ShieldCheck}
                    label="Email Verification"
                    value={user?.isEmailVerified ? "Verified" : "Not verified"}
                  />
                </div>
              </section>

              <Separator />

              {/* Workspace information */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-primary" />
                  <h3 className="text-sm font-semibold">
                    Workspace Information
                  </h3>
                </div>

                <div className="flex items-center gap-3 rounded-lg border p-3">
                  <div className="flex size-11 items-center justify-center overflow-hidden rounded-lg bg-muted">
                    {workspace?.workspace_logo ? (
                      <Image
                      width={10}
                      height={10}
                        src={workspace.workspace_logo}
                        alt={workspace.name}
                        className="size-full object-cover"
                      />
                    ) : (
                      <Building2 className="size-5 text-muted-foreground" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold capitalize">
                      {workspace?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {workspace?.description}
                    </p>
                  </div>

                  <Badge variant="outline" className="capitalize">
                    {workspace?.status}
                  </Badge>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <DetailItem
                    icon={ShieldCheck}
                    label="Assigned Role"
                    value={member.role?.replace("-", " ")}
                  />

                  <DetailItem
                    icon={CheckCircle2}
                    label="Membership Status"
                    value={member.status}
                  />

                  <DetailItem
                    icon={CalendarDays}
                    label="Workspace Created"
                    value={formatDate(workspace?.createdAt)}
                  />
                </div>
              </section>

              <Separator />

              {/* Organization information */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Building2 className="size-4 text-primary" />
                  <h3 className="text-sm font-semibold">
                    Organization Information
                  </h3>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    {organization?.organization_logo ? (
                      <Image
                      width={10}
                      height={10}
                        src={organization.organization_logo}
                        alt={organization.name}
                        className="size-12 rounded-lg border object-cover"
                      />
                    ) : (
                      <div className="flex size-12 items-center justify-center rounded-lg bg-muted">
                        <Building2 className="size-5 text-muted-foreground" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">
                        {organization?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {organization?.description}
                      </p>
                    </div>

                    <Badge variant="outline" className="capitalize">
                      {organization?.status}
                    </Badge>
                  </div>

                  <Separator className="my-4" />

                  <DetailItem
                    icon={CalendarDays}
                    label="Organization Created"
                    value={formatDate(organization?.createdAt)}
                  />
                </div>
              </section>

              <Separator />

              {/* Membership timeline */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-primary" />
                  <h3 className="text-sm font-semibold">
                    Membership Activity
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <DetailItem
                    icon={CalendarDays}
                    label="Joined Workspace"
                    value={formatDate(member.createdAt)}
                  />

                  <DetailItem
                    icon={Clock}
                    label="Last Updated"
                    value={formatDate(member.updatedAt)}
                  />
                </div>
              </section>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WorkspaceMemberByIdDialog;
