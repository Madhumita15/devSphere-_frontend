"use client";

import {
  useGetOrganization,
  useTransferOrganizationOwner,
  useUpdateOrganizationStatus,
} from "@/hooks/useOrganizationHooks";
import { useParams, useRouter } from "next/navigation";
import {
  Building2,
  CalendarDays,
  ShieldCheck,
  Pencil,
  ArrowLeftRight,
  Power,
  Loader2,
  AlertCircle,
  RefreshCw,
  Globe,
  Settings2,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useManageReducer } from "@/hooks/useManageReducer";
import OrganizationUpdationDialog from "@/components/organization/OrganizationUpdationDialog";
import { useGetOrganizationAllMembers } from "@/hooks/useOrganizationMemberHooks";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface MemberUser {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

export interface OrganizationMember {
  _id: string;
  organizationId: string;
  userId:string;
  user: MemberUser[];
  role: "organization-owner" | "organization-admin" | "project-manager" | "team-lead" | "developer" | "tester";
  status: "active" | "inActive";
}

const OrganizationSettingClient = ( { organizationId }:{ organizationId: string }) => {
  const { state, dispatch } = useManageReducer();
  const { data: memberData } = useGetOrganizationAllMembers({organizationId, limit: 0, page: 0});
  const router = useRouter()
  console.log("someting")

  const { mutateAsync: statusMutateAsync, isPending: statusIsPending } =
    useUpdateOrganizationStatus();
  const { mutateAsync: transferMutateAsync, isPending: transferIsPending } =
    useTransferOrganizationOwner();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetOrganization(organizationId);

  const members = memberData?.data || [];

  const eligibleMembers = members.filter(
    (member: OrganizationMember) =>
      member.status === "active" && member.role !== "organization-owner",
  );

  const selectedMember = eligibleMembers.find(
    (member: OrganizationMember) => member.userId === state.selectedMemberId,
  );

  const selectedUser = selectedMember?.user?.[0];

  const handleTransferOwnership = async () => {
    if (!state.selectedMemberId) return;

    const response = await transferMutateAsync({
      transferId: state.selectedMemberId,
      organizationId: organizationId,
    });
    if (response.success === true) {
      dispatch({
        type: "SET_IS_TRANSFER_DIALOG_OPEN",
        payload: false,
      });
      dispatch({
        type: "SET_SELECTED_MEMBER_ID",
        payload: "",
      });
      router.push(`/organization/${organizationId}/overview`)
    }
  };

  const organization = data?.data;

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const handleOrganizationStatus = async ({
    organizationId,
    status,
  }: {
    organizationId: string;
    status: string;
  }) => {
    await statusMutateAsync({ organizationId, status });
  };

  return (
    <div className="min-h-screen space-y-7 bg-background p-4 text-foreground sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
            <Settings2 className="h-4 w-4" />
            Organization Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Organization Settings
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Manage your organization profile, ownership, and access status from
            one place.
          </p>
        </div>

        <Badge
          variant="outline"
          className="w-fit border-primary/20 bg-primary/5 px-3 py-1.5 text-primary"
        >
          <ShieldCheck className="mr-1.5 h-4 w-4" />
          Owner Controls
        </Badge>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex min-h-112.5 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          </div>

          <div className="text-center">
            <h3 className="font-semibold">Loading organization settings</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Please wait while we fetch your organization details.
            </p>
          </div>
        </div>
      ) : isError ? (
        /* Error State */
        <div className="flex min-h-100 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card px-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-7 w-7 text-destructive" />
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              Unable to load organization
            </h3>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {error?.message ||
                "Something went wrong while fetching organization details."}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="cursor-pointer border-primary/30 text-primary hover:bg-primary/10"
          >
            {isFetching ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="mr-2 h-4 w-4" />
            )}
            Try Again
          </Button>
        </div>
      ) : !organization ? (
        /* Empty State */
        <div className="flex min-h-87.5 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card text-center">
          <Building2 className="h-10 w-10 text-muted-foreground" />
          <h3 className="font-semibold">Organization not found</h3>
          <p className="text-sm text-muted-foreground">
            We couldnt find the requested organization.
          </p>
        </div>
      ) : (
        <>
          {/* Organization Overview */}
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="h-2 bg-primary" />

            <div className="flex flex-col gap-6 p-5 sm:p-7 md:flex-row md:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background">
                {organization.organization_logo ? (
                  <Image
                    width={100}
                    height={100}
                    src={organization.organization_logo}
                    alt={organization.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building2 className="h-10 w-10 text-primary" />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold sm:text-2xl">
                    {organization.name}
                  </h2>

                  <Badge
                    variant="outline"
                    className={
                      organization.status === "active"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                        : "border-destructive/30 bg-destructive/10 text-destructive"
                    }
                  >
                    <span
                      className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                        organization.status === "active"
                          ? "bg-emerald-500"
                          : "bg-destructive"
                      }`}
                    />
                    {organization.status}
                  </Badge>
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {organization.description ||
                    "No organization description has been added yet."}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-primary" />
                    Created {formatDate(organization.createdAt)}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-primary" />
                    Organization Workspace
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
                <Button
                  onClick={() => {
                    dispatch({
                      type: "SET_IS_EDIT",
                      payload: organization._id,
                    });
                    dispatch({
                      type: "SET_OPEN",
                      payload: true,
                    });
                  }}
                  className="cursor-pointer gap-2"
                >
                  <Pencil className="h-4 w-4" />
                  Update Organization
                </Button>
              </div>
            </div>
          </div>

          {/* Organization Information */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">General Information</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Basic information about your organization.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>

                <p className="text-xs font-medium text-muted-foreground">
                  Organization Name
                </p>

                <p className="mt-2 wrap-break-word text-sm font-semibold">
                  {organization.name}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>

                <p className="text-xs font-medium text-muted-foreground">
                  Organization Status
                </p>

                <p className="mt-2 text-sm font-semibold capitalize">
                  {organization.status}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <CalendarDays className="h-5 w-5 text-primary" />
                </div>

                <p className="text-xs font-medium text-muted-foreground">
                  Established On
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {formatDate(organization.createdAt)}
                </p>
              </div>
            </div>
          </section>

          {/* Management Actions */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Organization Management</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage important organization-level operations.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Update Organization */}
              <div className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Pencil className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <h3 className="font-semibold">Update Organization</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Change your organization name, description, and
                      organization logo.
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => {
                    dispatch({
                      type: "SET_IS_EDIT",
                      payload: organization._id,
                    });
                    dispatch({
                      type: "SET_OPEN",
                      payload: true,
                    });
                  }}
                  variant="outline"
                  className="w-full cursor-pointer border-primary/30 text-primary hover:bg-primary/10"
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Organization
                </Button>
              </div>

              {/* Transfer Ownership */}
              <div className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent">
                    <ArrowLeftRight className="h-5 w-5 text-accent-foreground" />
                  </div>

                  <div>
                    <h3 className="font-semibold">Transfer Ownership</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Transfer organization ownership to another eligible
                      organization member. Your role will change to organization
                      admin.
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => {
                    dispatch({
                      type: "SET_IS_TRANSFER_DIALOG_OPEN",
                      payload: true,
                    });
                  }}
                  className="w-full cursor-pointer border-border hover:border-primary/40 hover:bg-primary/5"
                >
                  <ArrowLeftRight className="mr-2 h-4 w-4" />
                  Transfer Ownership
                </Button>
              </div>

              {/* Change Organization Status */}
              <div className="flex flex-col justify-between gap-5 rounded-xl border border-destructive/20 bg-card p-5 transition-colors hover:border-destructive/50 lg:col-span-2">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-destructive/10">
                      <Power className="h-5 w-5 text-destructive" />
                    </div>

                    <div>
                      <h3 className="font-semibold">Organization Status</h3>

                      <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        Control your organizations availability. Changing its
                        status may affect access for all members.
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className={
                      organization.status === "active"
                        ? "w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                        : "w-fit border-destructive/30 bg-destructive/10 text-destructive"
                    }
                  >
                    Current: {organization.status}
                  </Badge>
                </div>

                <Separator className="bg-border" />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    <Info className="mr-1 inline h-3.5 w-3.5" />
                    This action can affect the entire organization.
                  </p>

                  <Button
                    disabled={statusIsPending}
                    onClick={() =>
                      handleOrganizationStatus({
                        organizationId: organization._id,
                        status:
                          organization.status === "active"
                            ? "inActive"
                            : "active",
                      })
                    }
                    variant="destructive"
                    className="cursor-pointer"
                  >
                    <Power className="mr-2 h-4 w-4" />
                    {organization.status === "active"
                      ? "Deactivate Organization"
                      : "Activate Organization"}
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <Dialog
            open={state.isTransferDialogOpen}
            onOpenChange={(open) => {
              dispatch({
                type: "SET_IS_TRANSFER_DIALOG_OPEN",
                payload: open,
              });

              if (!open) {
                dispatch({
                  type: "SET_SELECTED_MEMBER_ID",
                  payload: "",
                });
              }
            }}
          >
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <ArrowLeftRight className="h-6 w-6 text-primary" />
                </div>

                <DialogTitle>Transfer Organization Ownership</DialogTitle>

                <DialogDescription>
                  Select an active organization member who will become the new
                  owner.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 py-3">
                {/* Organization Information */}
                <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Organization
                    </p>
                    <p className="truncate text-sm font-semibold">
                      {organization.name}
                    </p>
                  </div>
                </div>

                {/* Member Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Select New Owner
                  </label>

                  <Select
                    value={state.selectedMemberId}
                    onValueChange={(value) => (
                      dispatch({
                        type: "SET_SELECTED_MEMBER_ID",
                        payload: value as string,
                      }))
                    }
                  >
                    <SelectTrigger className="w-full cursor-pointer">
                      <SelectValue placeholder="Choose an organization member" />
                    </SelectTrigger>

                    <SelectContent>
                      {eligibleMembers.length > 0 ? (
                        eligibleMembers.map((member: OrganizationMember) => {
                          const user = member.user?.[0];

                          return (
                            <SelectItem
                              key={member._id}
                              value={member.userId}
                              className="cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage
                                    src={user?.profile_image || ""}
                                    alt={user?.name || "Member"}
                                  />
                                  <AvatarFallback>
                                    {user?.name?.charAt(0)?.toUpperCase() ||
                                      "M"}
                                  </AvatarFallback>
                                </Avatar>

                                <div className="flex flex-col">
                                  <span className="text-sm font-medium">
                                    {user?.name || "Unknown Member"}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    {user?.email}
                                  </span>
                                </div>
                              </div>
                            </SelectItem>
                          );
                        })
                      ) : (
                        <SelectItem value="no-members" disabled>
                          No eligible members available
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>

                  <p className="text-xs text-muted-foreground">
                    Only active organization members can receive ownership.
                  </p>
                </div>

                {/* Selected Member Preview */}
                {selectedMember && selectedUser && (
                  <div className="space-y-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      New Owner Preview
                    </p>

                    <div className="flex items-center gap-3">
                      <Avatar className="h-11 w-11">
                        <AvatarImage
                          src={selectedUser.profile_image || ""}
                          alt={selectedUser.name}
                        />
                        <AvatarFallback>
                          {selectedUser.name?.charAt(0)?.toUpperCase() || "M"}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {selectedUser.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {selectedUser.email}
                        </p>
                      </div>

                      <Badge
                        variant="outline"
                        className="border-primary/30 text-primary"
                      >
                        New Owner
                      </Badge>
                    </div>
                  </div>
                )}

                {/* Warning */}
                <div className="flex gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    After transferring ownership, you will lose owner privileges
                    and become an organization admin. The selected member will
                    receive full ownership privileges.
                  </p>
                </div>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    dispatch({
                      type: "SET_IS_TRANSFER_DIALOG_OPEN",
                      payload: false,
                    });
                    dispatch({
                      type: "SET_SELECTED_MEMBER_ID",
                      payload: "",
                    });
                  }}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>

                <Button
                  disabled={!state.selectedMemberId || transferIsPending}
                  onClick={handleTransferOwnership}
                  className="cursor-pointer"
                >
                  {transferIsPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowLeftRight className="mr-2 h-4 w-4" />
                  )}
                  Confirm Transfer
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <OrganizationUpdationDialog state={state} dispatch={dispatch} />

          {/* Bottom Information */}
          <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

            <div>
              <h3 className="text-sm font-semibold">Organization Security</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Ownership transfers and organization status changes are
                sensitive operations. Always verify the selected member and
                review the consequences before confirming.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default OrganizationSettingClient;
