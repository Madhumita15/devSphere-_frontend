"use client";

import { Eye, Loader2, UserRound, UserRoundCheck } from "lucide-react";

import {
  useChangeOrganizationWorkspaceMemberRole,
  useGetOrganizationWorkspaceAllMembers,
  useUpdateOrganizationWorkspaceMemberStatus,
} from "@/hooks/useOrganizationWorkspaceMemberHooks";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
import { reducerInitialStateInterface } from "@/typescript/interface/reducer.interface";
import { Dispatch } from "react";
import { ManageActionType } from "@/reducer/manageReducer";
import WorkspaceMemberByIdDialog from "./WorkspaceMemberByIdDialog";

type WorkspaceMember = {
  _id: string;
  userId: string;
  role: "project-manager" | "team-lead" | "developer" | "tester";
  status: "active" | "inactive";
  user: {
    _id: string;
    name: string;
    email: string;
    profile_image?: string;
  };
};

const WorkspaceMemberTable = ({
  organizationId,
  workspaceId,
  dispatch,
  state,
}: {
  organizationId: string;
  workspaceId: string;
  state: reducerInitialStateInterface;
  dispatch: Dispatch<ManageActionType>;
}) => {
  const {
    data: workspaceMemberData,
    isError,
    error,
    isLoading,
  } = useGetOrganizationWorkspaceAllMembers({
    organizationId,
    workspaceId,
  });
  const { mutateAsync: statusMutateAsync, isPending: statusIsPending } =
    useUpdateOrganizationWorkspaceMemberStatus();
  const { mutateAsync: roleMutateAsync, isPending: roleIsPending } =
    useChangeOrganizationWorkspaceMemberRole();

  // Extract members from API response
  const members: WorkspaceMember[] = workspaceMemberData?.data ?? [];

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-62.5 items-center justify-center gap-3">
        <Loader2 className="size-5 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">
          Loading workspace members...
        </p>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <p className="text-sm font-medium text-destructive">
          {error?.message || "Something went wrong"}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Table heading */}
      <div className="flex  justify-end">
        <Badge variant="secondary" className="px-3 py-1 ">
          <UserRoundCheck className="mr-1 size-3.5" />
          {members.length} Members
        </Badge>
      </div>

      {/* Members table */}
      <div className="overflow-hidden rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="min-w-57.5">Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">View</TableHead>
              <TableHead className="min-w-42.5">Change Role</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {members.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>
                  <div className="flex flex-col items-center justify-center gap-2 py-12">
                    <UserRound className="size-9 text-muted-foreground/50" />
                    <p className="font-medium">No members found</p>
                    <p className="text-sm text-muted-foreground">
                      This workspace doesnt have any members yet.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              members.map((member) => (
                <TableRow key={member._id}>
                  {/* Member information */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-10 border">
                        <AvatarImage
                          src={member.user?.profile_image || ""}
                          alt={member.user?.name}
                        />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {member.user?.name
                            ?.split(" ")
                            .map((name) => name[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 space-y-1">
                        <p className="truncate text-sm font-semibold">
                          {member.user?.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {member.user?.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* Current role */}
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {member.role.replace("-", " ")}
                    </Badge>
                  </TableCell>

                  {/* Membership status */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        member.status === "active"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                          : "border-destructive/30 bg-destructive/10 text-destructive"
                      }
                    >
                      <span
                        className={`mr-1.5 size-1.5 rounded-full ${
                          member.status === "active"
                            ? "bg-emerald-500"
                            : "bg-destructive"
                        }`}
                      />
                      {member.status}
                    </Badge>
                  </TableCell>

                  {/* View member */}
                  <TableCell className="text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      title="View member"
                      onClick={() => {
                        dispatch({
                          type: "SET_OPEN_BYID",
                          payload: member._id,
                        });
                        dispatch({
                          type: "SET_OPEN_DIALOG_BY_ID",
                          payload: true,
                        });
                      }}
                    >
                      <Eye className="size-4" />
                    </Button>
                  </TableCell>

                  {/* Change role */}
                  <TableCell>
                    <Select
                      disabled={roleIsPending}
                      value={member.role}
                      onValueChange={async (newRole) => {
                        await roleMutateAsync({
                          organizationId: organizationId,
                          workspaceId: workspaceId,
                          workspaceMemberId: member._id,
                          role: newRole as string,
                        });
                      }}
                    >
                      <SelectTrigger className="h-9 w-full">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="project-manager">
                          Project Manager
                        </SelectItem>

                        <SelectItem value="team-lead">Team Lead</SelectItem>

                        <SelectItem value="developer">Developer</SelectItem>

                        <SelectItem value="tester">Tester</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>

                  {/* Activate / Deactivate */}
                  <TableCell className="text-right">
                    <Button
                      disabled={statusIsPending}
                      size="sm"
                      variant={
                        member.status === "active" ? "outline" : "default"
                      }
                      className={
                        member.status === "active"
                          ? "text-destructive hover:bg-destructive/10 hover:text-destructive"
                          : ""
                      }
                      onClick={async () => {
                        await statusMutateAsync({
                          organizationId: organizationId,
                          workspaceId: workspaceId,
                          workspaceMemberId: member._id,
                          status:
                            member.status === "active" ? "inActive" : "active",
                        });
                      }}
                    >
                      {member.status === "active" ? "Deactivate" : "Activate"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <WorkspaceMemberByIdDialog
          organizationId={organizationId}
          workspaceId={workspaceId}
          state={state}
          dispatch={dispatch}
        />
      </div>
    </div>
  );
};

export default WorkspaceMemberTable;
