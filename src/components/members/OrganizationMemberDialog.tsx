
"use client";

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
import { Button } from "@/components/ui/button";

import {
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  UserRound,
  BriefcaseBusiness,
  Languages,
  Code2,
  Loader2,
  AlertCircle,
  RefreshCw,
  CheckCircle2,
  XCircle
} from "lucide-react";

import { useGetOrganizationMemberById } from "@/hooks/useOrganizationMemberHooks";
import { OrganizationInvitationDialogInterface } from "@/typescript/interface/organizationInvitation.interface";



export interface UserExperience {
  _id?: string;
  position?: string;
  title?: string;
  company?: string;
  description?: string;
}


const OrganizationMemberDialog:React.FC<OrganizationInvitationDialogInterface> = ({
  state,
  dispatch,
  organizationId,
}) => {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetOrganizationMemberById({
    organizationId,
    memberId: state.openById as string,
  });

  const member = data?.data;
  const user = member?.user?.[0];

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const formatDate = (date:string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatRole = (role = "") =>
    role.replaceAll("-", " ").replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );

  return (
    <Dialog
      open={state.open}
      onOpenChange={(value) => {
        dispatch({
          type: "SET_OPEN",
          payload: value,
        });

        if (!value) {
          dispatch({
            type: "SET_OPEN_BYID",
            payload: null,
          });
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card p-0 text-card-foreground sm:max-w-2xl">

        {/* Header */}
        <div className="bg-primary/5 px-6 pb-5 pt-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold tracking-tight">
              Member Profile
            </DialogTitle>

            <DialogDescription className="text-muted-foreground">
              View organization member information and profile details.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="flex min-h-75 flex-col items-center justify-center gap-3">
            <Loader2 className="h-9 w-9 animate-spin text-primary" />
            <p className="text-sm font-medium text-muted-foreground">
              Loading member profile...
            </p>
          </div>
        ) : isError ? (
          /* Error */
          <div className="flex min-h-75 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="h-7 w-7 text-destructive" />
            </div>

            <div>
              <h3 className="font-semibold text-foreground">
                Unable to load member profile
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {error?.message ||
                  "Something went wrong while fetching member details."}
              </p>
            </div>

            <Button
              onClick={() => refetch()}
              disabled={isFetching}
              variant="outline"
              className="cursor-pointer border-primary/30 text-primary hover:bg-primary/10"
            >
              {isFetching ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="mr-2 h-4 w-4" />
              )}
              Retry
            </Button>
          </div>
        ) : !member || !user ? (
          /* Empty */
          <div className="flex min-h-[250px] items-center justify-center px-6">
            <p className="text-sm text-muted-foreground">
              Member information is not available.
            </p>
          </div>
        ) : (
          <div className="space-y-6 px-6 pb-6">

            {/* Profile */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar className="h-20 w-20 border-2 border-primary/20">
                <AvatarImage
                  src={user.profile_image || ""}
                  alt={user.name}
                />
                <AvatarFallback className="bg-primary/10 text-xl font-bold text-primary">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1 space-y-2">
                <h2 className="text-xl font-bold text-foreground">
                  {user.name}
                </h2>

                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  {user.email}
                </p>

                <div className="flex flex-wrap gap-2">
                  <Badge className="border border-primary/20 bg-primary/10 text-primary hover:bg-primary/10">
                    {formatRole(member.role)}
                  </Badge>

                  <Badge
                    variant="outline"
                    className={
                      member.status === "active"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                        : "border-destructive/30 bg-destructive/10 text-destructive"
                    }
                  >
                    {member.status === "active" ? (
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                    ) : (
                      <XCircle className="mr-1 h-3 w-3" />
                    )}
                    {member.status}
                  </Badge>

                  {user.isEmailVerified && (
                    <Badge
                      variant="outline"
                      className="border-blue-500/30 bg-blue-500/10 text-blue-600"
                    >
                      <ShieldCheck className="mr-1 h-3 w-3" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <Separator className="bg-border" />

            {/* Contact Information */}
            <section className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <UserRound className="h-4 w-4 text-primary" />
                Personal Information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-xs text-muted-foreground">Phone Number</p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium">
                    <Phone className="h-4 w-4 text-primary" />
                    {user.phone || "Not provided"}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-xs text-muted-foreground">
                    Preferred Language
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium capitalize">
                    <Languages className="h-4 w-4 text-primary" />
                    {user.prefferedLanguage || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-background p-4">
                <p className="text-xs text-muted-foreground">Bio</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  {user.bio || "No bio added yet."}
                </p>
              </div>
            </section>

            <Separator className="bg-border" />

            {/* Skills */}
            <section className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Code2 className="h-4 w-4 text-primary" />
                Technical Skills
              </h3>

              {user.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill:string, index:string) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="border border-primary/10 bg-primary/5 px-3 py-1 text-primary"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No skills added yet.
                </p>
              )}
            </section>

            <Separator className="bg-border" />

            {/* Experience */}
            <section className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <BriefcaseBusiness className="h-4 w-4 text-primary" />
                Professional Experience
              </h3>

              {user.experience?.length > 0 ? (
                <div className="space-y-3">
                  {user.experience.map((item:UserExperience, index:number) => (
                    <div
                      key={index}
                      className="rounded-lg border border-border bg-background p-4"
                    >
                      <h4 className="font-semibold text-foreground">
                        {item.position || item.title || "Experience"}
                      </h4>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.company || "Company not specified"}
                      </p>

                      {item.description && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No experience added yet.
                </p>
              )}
            </section>

            <Separator className="bg-border" />

            {/* Membership Details */}
            <section className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <CalendarDays className="h-4 w-4 text-primary" />
                Membership Details
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-xs text-muted-foreground">
                    Joined Organization
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {formatDate(member.createdAt)}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-xs text-muted-foreground">
                    Last Profile Update
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {formatDate(user.updatedAt)}
                  </p>
                </div>
              </div>
            </section>

          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default OrganizationMemberDialog;
