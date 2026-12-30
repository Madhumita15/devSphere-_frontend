"use client";

import {
  useChangeOrganizationMemberRole,
  useChangeOrganizationMemberStatus,
  useGetOrganizationAllMembers,
} from "@/hooks/useOrganizationMemberHooks";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Eye,
  ShieldCheck,
  UserCheck,
  UserX,
  Mail,
  Loader2,
  UsersRound,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import {
  changeRoleFunctionInterface,
  changeStatusFunctionInterface,
} from "@/typescript/interface/organizationMember.interface";
import { useManageReducer } from "@/hooks/useManageReducer";
import OrganizationMemberDialog from "@/components/members/OrganizationMemberDialog";

export interface MemberUser {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

export interface OrganizationMember {
  _id: string;
  organizationId: string;
  user: MemberUser[];
  role:
    | "organization-owner"
    | "organization-admin"
    | "project-manager"
    | "team-lead"
    | "developer"
    | "tester";
  status: "active" | "inActive";
}

const roles = [
  "project-manager",
  "developer",
  "organization-admin",
  "tester",
  "team-lead",
];

const MemberClient = ({ organizationId }: { organizationId: string }) => {
  const { mutateAsync: statusMutateAsync, isPending: statusIsPending } =
    useChangeOrganizationMemberStatus();
  const { mutateAsync: roleMutateAsync, isPending: roleIsPending } =
    useChangeOrganizationMemberRole();
  const { dispatch, state } = useManageReducer();

  const { data, isLoading, isError, error } =
    useGetOrganizationAllMembers({organizationId, limit: state.limit, page: state.page});
    console.log("data", data)


  const members = data?.data ?? [];

  const handleMemberStatus = async ({
    organizationId,
    memberId,
    status,
  }: changeStatusFunctionInterface) => {
    await statusMutateAsync({ organizationId, memberId, status });
  };

  const handleMemberRole = async ({
    organizationId,
    memberId,
    role,
  }: changeRoleFunctionInterface) => {
    await roleMutateAsync({ organizationId, memberId, role });
  };

  return (
    <div className="min-h-screen space-y-7 bg-background p-4 text-foreground sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <Users className="h-4 w-4" />
          Organization Management
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Organization Members
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Manage your organization members, assign roles, control membership
            access, and view member information.
          </p>
        </div>
      </div>

      {/* Members Overview */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <UsersRound className="h-6 w-6 text-primary" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Total Members</p>
            <h2 className="mt-1 text-2xl font-bold tabular-nums">
              {isLoading ? "--" : data?.totalMember}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
            <ShieldCheck className="h-6 w-6 text-accent-foreground" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Available Organization Roles
            </p>
            <h2 className="mt-1 text-2xl font-bold tabular-nums">
              {roles.length}
            </h2>
          </div>
        </div>
      </div>

      {/* Members Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {/* Table Header */}
        <div className="flex flex-col gap-2 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Members</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              View and manage your organizations members and permissions.
            </p>
          </div>

          <Badge
            variant="outline"
            className="w-fit border-primary/30 bg-primary/10 text-primary"
          >
            <Users className="mr-1 h-3.5 w-3.5" />
            {data?.totalMember} Members
          </Badge>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex min-h-70 flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">
              Loading organization members...
            </p>
          </div>
        ) : isError ? (
          /* Error State */
          <div className="flex min-h-70 flex-col items-center justify-center gap-3 px-5 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <UserX className="h-6 w-6 text-destructive" />
            </div>

            <h3 className="font-semibold">Unable to load members</h3>

            <p className="max-w-md text-sm text-muted-foreground">
              {error.message ||
                "Something went wrong while fetching organization members."}
            </p>
          </div>
        ) : members.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-70 flex-col items-center justify-center gap-3 px-5 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-7 w-7 text-primary" />
            </div>

            <h3 className="font-semibold">No members found</h3>

            <p className="max-w-sm text-sm text-muted-foreground">
              Your organization doesnt have any members to display yet. Invite
              people to start building your team.
            </p>
          </div>
        ) : (
          /* Actual Table */
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border bg-muted/50 hover:bg-muted/50">
                  <TableHead className="min-w-55 px-5 py-4">Member</TableHead>

                  <TableHead className="min-w-55">Email Address</TableHead>

                  <TableHead className="min-w-55">Assigned Role</TableHead>

                  <TableHead className="min-w-55">Membership Status</TableHead>

                  <TableHead className="min-w-55 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {members.map((member: OrganizationMember) => {
                  const user = member.user?.[0];
                  const isActive = member.status === "active";

                  return (
                    <TableRow
                      key={member._id}
                      className="border-border transition-colors hover:bg-muted/30"
                    >
                      {/* Member Profile */}
                      <TableCell className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10 border border-border">
                            <AvatarImage
                              src={user?.profile_image || ""}
                              alt={user?.name || "Member"}
                            />

                            <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                              {user?.name
                                ?.split(" ")
                                .map((name: string) => name[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase() || "U"}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {user?.name || "Unknown Member"}
                            </p>

                            <p className="mt-0.5 text-xs text-muted-foreground">
                              Member
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Email */}
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
                          <span className="truncate">
                            {user?.email || "Not available"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Role Selection */}
                      <TableCell>
                        <Select
                          disabled={roleIsPending}
                          onValueChange={(value) =>
                            handleMemberRole({
                              organizationId: member.organizationId,
                              memberId: member._id,
                              role: value as string,
                            })
                          }
                          value={member.role}
                        >
                          <SelectTrigger className="h-9 w-43.75 cursor-pointer border-border bg-background text-xs capitalize focus:ring-primary">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>

                          <SelectContent className="border-border bg-popover text-popover-foreground">
                            {roles.map((role) => (
                              <SelectItem
                                key={role}
                                value={role}
                                className="cursor-pointer text-xs capitalize focus:bg-accent focus:text-accent-foreground"
                              >
                                {role.replaceAll("-", " ")}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Membership Status */}
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() =>
                              handleMemberStatus({
                                memberId: member._id,
                                organizationId: member.organizationId,
                                status: "active",
                              })
                            }
                            type="button"
                            size="sm"
                            variant={isActive ? "default" : "outline"}
                            disabled={isActive || statusIsPending}
                            className={
                              isActive
                                ? "h-8 cursor-default gap-1.5 bg-emerald-600 px-3 text-xs text-white hover:bg-emerald-600"
                                : "h-8 cursor-pointer gap-1.5 border-border px-3 text-xs"
                            }
                          >
                            <UserCheck className="h-3.5 w-3.5" />
                            Active
                          </Button>

                          <Button
                            onClick={() =>
                              handleMemberStatus({
                                memberId: member._id,
                                organizationId: member.organizationId,
                                status: "inActive",
                              })
                            }
                            type="button"
                            size="sm"
                            variant={!isActive ? "default" : "outline"}
                            disabled={!isActive || statusIsPending}
                            className={
                              !isActive
                                ? "h-8 cursor-default gap-1.5 bg-destructive px-3 text-xs text-white hover:bg-destructive"
                                : "h-8 cursor-pointer gap-1.5 border-border px-3 text-xs hover:border-destructive hover:text-destructive"
                            }
                          >
                            <UserX className="h-3.5 w-3.5" />
                            Inactive
                          </Button>
                        </div>
                      </TableCell>

                      {/* View Action */}
                      <TableCell className="text-right">
                        <Button
                          onClick={() => {
                            dispatch({
                              type: "SET_OPEN",
                              payload: true,
                            });
                            dispatch({
                              type: "SET_OPEN_BYID",
                              payload: member._id,
                            });
                          }}
                          type="button"
                          size="sm"
                          variant="outline"
                          className="h-9 cursor-pointer gap-2 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <OrganizationMemberDialog
              state={state}
              dispatch={dispatch}
              organizationId={organizationId}
            />
          </div>
        )}

        {/* Table Footer */}
        {!isLoading && !isError && members.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-border bg-muted/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing {members.length} organization members
            </p>

            <p className="text-xs text-muted-foreground">
              Manage member roles and access permissions
            </p>
            
          </div>
        )}

        <div className="flex flex-row gap-1 justify-end">
              <Button disabled={data?.currentPage === 1} className={"bg-transparent cursor-pointer"} onClick={()=> dispatch({
                type: "SET_PAGE",
                payload: state.page - 1
              })}>
                <ChevronLeft />
              </Button>
              <p>{data?.currentPage}</p>
              <Button disabled={data?.currentPage === data?.totalPages} onClick={()=> dispatch({
                type: "SET_PAGE",
                payload: state.page + 1
              })} className={"bg-transparent cursor-pointer"}>
                <ChevronRight />
              </Button>
            </div>
      </div>
    </div>
  );
};

export default MemberClient;
