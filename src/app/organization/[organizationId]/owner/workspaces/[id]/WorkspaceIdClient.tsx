"use client"


import Image from "next/image";
import {
  Archive,
  ArrowLeft,
  Clock3,
  FolderKanban,
  Plus,
  Users,
  UserCheck,
  CircleAlert,
  RefreshCw,
  Loader2,
} from "lucide-react";

import { useGetOrganizationWorkspaceById } from "@/hooks/useOrganizationWorkspaceHooks";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetOrganizationAllMembers } from "@/hooks/useOrganizationMemberHooks";
import { useManageReducer } from "@/hooks/useManageReducer";
import AddWorkspaceMemberDialog from "@/components/workspace/AddWorkspaceMemberDialog";
import WorkspaceMemberTable from "@/components/workspace/WorkspaceMemberTable";
import { useGetOrganizationWorkspaceAllMembers } from "@/hooks/useOrganizationWorkspaceMemberHooks";

interface Workspace {
  _id: string;
  name: string;
  description?: string;
  status: "active" | "inactive";
  isArchived: boolean;
  workspace_logo?: string | null;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}
interface WorkspaceIdProps {
  id: string;
  organizationId: string;
}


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
  role: "organization-owner" | "organization-admin" | "project-manager" | "team-lead" | "developer" | "tester";
  status: "active" | "inActive";
}

const WorkspaceIdClient = ({id, organizationId}: WorkspaceIdProps) => {
  const { state, dispatch } = useManageReducer();
  const {
      data: workspaceMemberData
    } = useGetOrganizationWorkspaceAllMembers({
      organizationId,
      workspaceId: id,
    });
  

  const { data: membersData } = useGetOrganizationAllMembers({organizationId, page: 0, limit: 0});
  const filteredMember = membersData?.data?.filter(
    (member:OrganizationMember) =>
      member.role !== "organization-admin" && member.status !== "inActive",
  );
  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetOrganizationWorkspaceById({
      workspaceId: id,
      organizationId,
    });

  const workspace: Workspace | undefined = data?.data;

  // Loading UI
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>

        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  // Error UI
  if (isError) {
    return (
      <Card className="border-border bg-card">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10">
            <CircleAlert className="h-7 w-7 text-destructive" />
          </div>

          <h3 className="text-lg font-semibold">Unable to load workspace</h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {error?.message || "Something went wrong. Please try again."}
          </p>

          <Button
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-5 gap-2"
          >
            {isFetching ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!workspace) {
    return (
      <Card className="border-border bg-card">
        <CardContent className="py-16 text-center">
          <FolderKanban className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Workspace not found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            This workspace may have been deleted or is no longer available.
          </p>
        </CardContent>
      </Card>
    );
  }

  const isActive = workspace.status === "active";
  const isArchived = workspace.isArchived;

  // These values will be connected to backend statistics later.
  const totalMembers = workspaceMemberData?.data?.length || 0;
  const activeMembers =  workspaceMemberData?.data?.filter((member: {status: "active" | "inActive"})=> member.status !== "inActive").length  || 0;

  return (
    <div className="space-y-7">
      {/* Workspace Header */}
      <section className="space-y-5">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 gap-2 text-muted-foreground"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted">
              {workspace.workspace_logo ? (
                <Image
                  src={workspace.workspace_logo}
                  alt={workspace.name}
                  width={100}
                  height={100}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold uppercase text-primary">
                  {workspace.name.charAt(0)}
                </span>
              )}
            </div>

            <div className="min-w-0 space-y-2">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {workspace.name}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {workspace.description ||
                  "No description provided for this workspace."}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge
                  variant="outline"
                  className={
                    isActive
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "border-destructive/20 bg-destructive/10 text-destructive"
                  }
                >
                  <span
                    className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-emerald-500" : "bg-destructive"
                    }`}
                  />
                  {workspace.status}
                </Badge>

                {isArchived && (
                  <Badge
                    variant="outline"
                    className="border-amber-500/20 bg-amber-500/10 text-amber-600"
                  >
                    <Archive className="mr-1 h-3 w-3" />
                    Archived
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Information */}
      <Card className="rounded-2xl border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FolderKanban className="h-4 w-4 text-primary" />
            Workspace Information
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              Workspace ID
            </p>
            <p className="break-all text-sm font-medium">{workspace._id}</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              Created On
            </p>
            <p className="flex items-center gap-2 text-sm font-medium">
              <Clock3 className="h-4 w-4 text-muted-foreground" />
              {new Date(workspace.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Workspace Statistics */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Workspace Overview
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor workspace members and their activity.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Total Members */}
          <Card className="rounded-2xl border-border bg-card">
            <CardContent className="flex items-center justify-between p-5">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Total Members
                </p>
                <p className="text-3xl font-bold tabular-nums">
                  {totalMembers}
                </p>
                <p className="text-xs text-muted-foreground">
                  Members assigned to this workspace
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </CardContent>
          </Card>

          {/* Active Members */}
          <Card className="rounded-2xl border-border bg-card">
            <CardContent className="flex items-center justify-between p-5">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Active Members
                </p>
                <p className="text-3xl font-bold tabular-nums">
                  {activeMembers}
                </p>
                <p className="text-xs text-muted-foreground">
                  Currently active workspace members
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                <UserCheck className="h-6 w-6 text-emerald-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Members Section */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Workspace Members
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage people and their roles in this workspace.
            </p>
          </div>

          <Button
            disabled={isArchived || !isActive}
            className="gap-2"
            onClick={() => {
              dispatch({
                type: "SET_OPEN",
                payload: true,
              });
            }}
          >
            <Plus className="h-4 w-4" />
            Add Member
          </Button>
        </div>

        <AddWorkspaceMemberDialog
          open={state.open}
          organizationId={organizationId}
          workspaceId={id}
          dispatch={dispatch}
          onOpenChange={(open: boolean) =>
            dispatch({
              type: "SET_OPEN",
              payload: open,
            })
          }
          members={filteredMember ?? []}
          
        />

        <WorkspaceMemberTable dispatch={dispatch} state={state} organizationId={organizationId} workspaceId={id}/>

      
      </section>
    </div>
  );
};

export default WorkspaceIdClient;
