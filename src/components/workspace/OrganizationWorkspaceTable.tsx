"use client";

import React, { Dispatch, useState } from "react";
import {
  useArchiveOrganizationWorkspace,
  useGetOrganizationWorkspace,
  useUpdateOrganizationWorkspaceStatus,
} from "@/hooks/useOrganizationWorkspaceHooks";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Skeleton } from "@/components/ui/skeleton";

import {
  Archive,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Edit2,
  Ellipsis,
  FolderKanban,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import { ManageActionType } from "@/reducer/manageReducer";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


interface Workspace {
  _id: string;
  name: string;
  description?: string;
  status: "active" | "inactive";
  isArchived: boolean;
  workspace_logo?: string | null;
  createdAt: string;
  organizationId: string;
}

const OrganizationWorkspaceTable = ({
  organizationId,
  dispatch,

}: {
  organizationId: string;
  dispatch: Dispatch<ManageActionType>;
}) => {
  const router = useRouter()
  const {
    data: workspaceData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetOrganizationWorkspace({ organizationId });
  const { mutateAsync: updateStatusMutateAsync, isPending: updateIsPending } =
    useUpdateOrganizationWorkspaceStatus();
  const { mutateAsync: archiveMutateAsync, isPending: archiveIsPending } =
    useArchiveOrganizationWorkspace();

  const [workspaceToArchive, setWorkspaceToArchive] =
    useState<Workspace | null>(null);
  console.log(workspaceToArchive);

  const archiveDialogOpen = Boolean(workspaceToArchive);
  console.log("archive", archiveDialogOpen);

  const workspaces: Workspace[] = workspaceData?.data ?? [];

  const handleIsEdit = (workspaceId:string) => {
    dispatch({
      type: "SET_OPEN",
      payload: true,
    });

    dispatch({
      type: "SET_IS_EDIT",
      payload: workspaceId,
    });
  };

  // Loading UI
  if (isLoading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card key={index} className="rounded-2xl border-border bg-card">
            <CardHeader className="space-y-4">
              <div className="flex justify-between">
                <Skeleton className="h-16 w-16 rounded-2xl" />
                <Skeleton className="h-9 w-9 rounded-xl" />
              </div>

              <div className="space-y-3">
                <Skeleton className="h-5 w-36" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </CardHeader>

            <CardContent>
              <Skeleton className="h-11 w-full rounded-xl" />
            </CardContent>

            <CardFooter className="gap-3">
              <Skeleton className="h-9 flex-1 rounded-lg" />
              <Skeleton className="h-9 flex-1 rounded-lg" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  // Error UI
  if (isError) {
    return (
      <Card className="rounded-2xl border-border bg-card">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10">
            <CircleAlert className="h-7 w-7 text-destructive" />
          </div>

          <h3 className="text-lg font-semibold text-foreground">
            Unable to load workspaces
          </h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {error.message || "something went wrong"}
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            All Workspaces
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and organize your organization workspaces.
          </p>
        </div>

        <Badge variant="secondary" className="rounded-lg px-3 py-1.5">
          {workspaces.length} Workspaces
        </Badge>
      </div>

      {/* Empty UI */}
      {workspaces.length === 0 ? (
        <Card className="rounded-2xl border-dashed border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <FolderKanban className="h-8 w-8 text-primary" />
            </div>

            <h3 className="text-lg font-semibold text-foreground">
              No workspaces found
            </h3>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Create your first workspace to organize projects and collaborate
              with your team.
            </p>
          </CardContent>
        </Card>
      ) : (
        /* Workspace Cards */
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {workspaces.map((workspace) => {
            const isActive = workspace.status === "active";
            const isArchived = workspace.isArchived;

            return (
              <Card
                key={workspace._id}
                className="group overflow-hidden rounded-2xl border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <CardHeader className="space-y-5">
                  {/* Logo and dropdown */}
                  <div className="flex items-start justify-between">
                    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted">
                      {workspace.workspace_logo ? (
                        <Image
                          width={100}
                          height={100}
                          src={workspace.workspace_logo}
                          alt={workspace.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-bold uppercase text-primary">
                          {workspace.name.charAt(0)}
                        </span>
                      )}
                    </div>

                    {/* Action menu */}
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <Ellipsis className="h-5 w-5" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                        disabled={updateIsPending}
                          className="gap-2 cursor-pointer"
                          onClick={() => handleIsEdit(workspace._id)}
                        >
                          <Edit2 className="h-4 w-4" />
                          Edit workspace
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          onClick={async () => {
                            await updateStatusMutateAsync({
                              organizationId: workspace.organizationId,
                              workspaceId: workspace._id,
                              status: isActive ? "inActive" : "active",
                            });
                          }}
                          className="gap-2 cursor-pointer"
                        >
                          {isActive ? (
                            <XCircle className="h-4 w-4" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4" />
                          )}

                          {isActive ? "Deactivate" : "Activate"}
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          disabled={archiveIsPending}
                          className="gap-2 cursor-pointer text-destructive focus:text-destructive"
                          onClick={() => {
                            setWorkspaceToArchive(workspace);
                          }}
                        >
                          <Archive className="h-4 w-4" />
                          Archive workspace
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Workspace information */}
                  <div className="space-y-2">
                    <h3 className="truncate text-lg font-semibold capitalize tracking-tight text-foreground">
                      {workspace.name}
                    </h3>

                    <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
                      {workspace.description ||
                        "No description provided for this workspace."}
                    </p>
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Status */}
                  <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 px-3 py-3">
                    <span className="text-xs font-medium text-muted-foreground">
                      Workspace status
                    </span>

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
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 px-3 py-3">
                    <span className="text-xs font-medium text-muted-foreground">
                      Archive status
                    </span>

                    <Badge
                      variant="outline"
                      className={
                        isArchived
                          ? "border-amber-500/20 bg-amber-500/10 text-amber-600"
                          : "border-blue-500/20 bg-blue-500/10 text-blue-600"
                      }
                    >
                      {isArchived ? (
                        <Archive className="mr-1 h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                      )}

                      {isArchived ? "Archived" : "Not Archived"}
                    </Badge>
                  </div>

                  {/* Creation date */}
                  <p className="mt-4 text-xs text-muted-foreground">
                    Created on{" "}
                    {new Date(workspace.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </CardContent>

                {/* Footer actions */}
                <CardFooter className="gap-3 border-t border-border bg-muted/20 pt-4">
                  <Button
                  disabled={updateIsPending}
                    onClick={() => handleIsEdit(workspace._id)}
                    variant="outline"
                    className="flex-1 gap-2 rounded-xl border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </Button>

                  <Button  className="flex-1 gap-2 rounded-xl" onClick={()=> router.push(`/organization/${workspace.organizationId}/owner/workspaces/${workspace._id}`)}>
                    Add Member
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Archive confirmation UI */}
      <AlertDialog
        open={archiveDialogOpen}
        onOpenChange={(open) => {
          if (!open && !archiveIsPending) {
            setWorkspaceToArchive(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive workspace?</AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to archive{" "}
              <span className="font-semibold text-foreground">
                {workspaceToArchive?.name}
              </span>
              ? This workspace will no longer be available to regular members.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={archiveIsPending}>
              Cancel
            </AlertDialogCancel>

            <Button
              variant="destructive"
              disabled={!workspaceToArchive || archiveIsPending}
              onClick={async () => {
                console.log("archive", workspaceToArchive);
                if (!workspaceToArchive) {
                  toast.error("No workspace selected");
                  return;
                }

                const response = await archiveMutateAsync({
                  organizationId: workspaceToArchive.organizationId,
                  workspaceId: workspaceToArchive._id,
                });

                if (response.success) {
                  setWorkspaceToArchive(null);
                }
              }}
              className="gap-2"
            >
              {archiveIsPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Archive className="h-4 w-4" />
              )}

              {archiveIsPending ? "Archiving..." : "Archive workspace"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default OrganizationWorkspaceTable;
