"use client";
import { format } from "date-fns";

import { useGetTaskById } from "@/hooks/useOrganizationTaskHooks";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  FolderKanban,
  RefreshCw,
  Flag,
  FileText,
  X,
} from "lucide-react";
import { Dispatch } from "react";
import { ManageActionType } from "@/reducer/manageReducer";
import { reducerInitialStateInterface } from "@/typescript/interface/reducer.interface";

type TaskDetailsDialogProps = {
  organizationId: string;
  workspaceId: string;
  dispatch: Dispatch<ManageActionType>;
  state: reducerInitialStateInterface;
};

interface TaskProject {
  _id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  startDate: string;
  endDate?: string;
}

interface TaskDetails {
  _id: string;
  organizationId: string;
  workspaceId: string;
  projectId: string;
  assignedBy: string;
  assignedTo: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  progress: number;
  startDate: string;
  dueDate: string;
  completedAt: string | null;
  reviewedBy: string | null;
  reviewComment: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  project?: TaskProject;
}

// Badge configurations

const statusConfig: Record<string, { label: string; className: string }> = {
  todo: {
    label: "To Do",
    className:
      "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-300",
  },
  "in-progress": {
    label: "In Progress",
    className:
      "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  "in-review": {
    label: "In Review",
    className:
      "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  completed: {
    label: "Completed",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  "changes-requested": {
    label: "Changes Requested",
    className:
      "border-orange-500/20 bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
};

const priorityConfig: Record<string, { label: string; className: string }> = {
  low: {
    label: "Low",
    className:
      "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-300",
  },
  medium: {
    label: "Medium",
    className:
      "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  high: {
    label: "High",
    className:
      "border-orange-500/20 bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  urgent: {
    label: "Urgent",
    className: "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
  },
};

const projectStatusConfig: Record<
  string,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  planning: {
    label: "Planning",
    className:
      "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  "on-hold": {
    label: "On Hold",
    className:
      "border-orange-500/20 bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  completed: {
    label: "Completed",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  cancelled: {
    label: "Cancelled",
    className: "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
  },
};

// Helpers

const formatDate = (date?: string | null) => {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not specified";
  }

  return format(parsedDate, "dd MMM yyyy");
};

const formatStatus = (value?: string) => {
  if (!value) return "Not specified";

  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Loading UI

const TaskDetailsSkeleton = () => (
  <div className="space-y-6 py-2">
    <div className="space-y-3">
      <Skeleton className="h-7 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
    </div>

    <Separator />

    <div className="space-y-3">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-24 w-full rounded-xl" />
    </div>

    <div className="grid gap-4 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-36" />
        </div>
      ))}
    </div>
  </div>
);

// Main component

const TaskDetailsDialog = ({
  organizationId,
  workspaceId,
  state,
  dispatch,
}: TaskDetailsDialogProps) => {
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetTaskById({
      organizationId,
      workspaceId,
      taskId: state.openById as string,
      projectId: state.isProjectId as string,
    });

  const task: TaskDetails | undefined = data?.data;

  // Close dialog
  const handleClose = () => {
    dispatch({ type: "SET_OPEN_BYID", payload: null });
    dispatch({ type: "SET_IS_PROJECT_ID", payload: null });
    dispatch({ type: "SET_OPEN", payload: false });
  };

  const status = statusConfig[task?.status ?? ""] ?? {
    label: formatStatus(task?.status),
    className: "border-border bg-muted text-muted-foreground",
  };

  const priority = priorityConfig[task?.priority ?? ""] ?? {
    label: formatStatus(task?.priority),
    className: "border-border bg-muted text-muted-foreground",
  };

  const projectStatus = projectStatusConfig[task?.project?.status ?? ""] ?? {
    label: formatStatus(task?.project?.status),
    className: "border-border bg-muted text-muted-foreground",
  };

  return (
    <Dialog
      open={state.open}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto p-0">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b bg-background px-6 py-5">
          <div className="flex items-center justify-between gap-3">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-3">
                  <ListTodoIcon />
                </div>

                <div className="min-w-0">
                  <DialogTitle className="text-xl">Task Details</DialogTitle>

                  <DialogDescription className="mt-1">
                    View task information and associated project details.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="shrink-0 rounded-full"
              aria-label="Close task details"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="px-6 pb-6">
          {/* Loading */}
          {(isLoading || (isFetching && !task)) && <TaskDetailsSkeleton />}

          {/* Error */}
          {isError && !isLoading && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-red-500/10 p-4">
                <AlertCircle className="h-8 w-8 text-red-500" />
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                Unable to load task details
              </h3>

              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                {error instanceof Error
                  ? error.message
                  : "Something went wrong while fetching task details."}
              </p>

              <Button
                onClick={() => refetch()}
                className="mt-5 gap-2"
                variant="outline"
              >
                <RefreshCw className="h-4 w-4" />
                Try Again
              </Button>
            </div>
          )}

          {/* Task Details */}
          {!isLoading && !isError && task && (
            <div className="space-y-6 pt-5">
              {/* Task Information */}
              <section className="space-y-4">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h2 className="text-xl font-bold tracking-tight">
                      {task.title}
                    </h2>

                    {task.isArchived && (
                      <Badge variant="secondary">Archived</Badge>
                    )}
                  </div>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {task.description || "No description provided."}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className={status.className}>
                    {status.label}
                  </Badge>

                  <Badge variant="outline" className={priority.className}>
                    <Flag className="mr-1 h-3 w-3" />
                    {priority.label} Priority
                  </Badge>
                </div>
              </section>

              <Separator />

              {/* Task Progress */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Task Progress
                  </h3>

                  <span className="text-sm font-semibold tabular-nums">
                    {task.progress ?? 0}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, task.progress ?? 0),
                      )}%`,
                    }}
                  />
                </div>
              </section>

              <Separator />

              {/* Task Dates */}
              <section className="space-y-4">
                <h3 className="flex items-center gap-2 font-semibold">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  Task Timeline
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Start Date</p>
                    <p className="text-sm font-medium">
                      {formatDate(task.startDate)}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Due Date</p>
                    <p className="text-sm font-medium">
                      {formatDate(task.dueDate)}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Created At</p>
                    <p className="text-sm font-medium">
                      {formatDate(task.createdAt)}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Last Updated
                    </p>
                    <p className="text-sm font-medium">
                      {formatDate(task.updatedAt)}
                    </p>
                  </div>

                  {task.completedAt && (
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        Completed At
                      </p>
                      <p className="text-sm font-medium">
                        {formatDate(task.completedAt)}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* Review Information */}
              {(task.reviewComment || task.reviewedBy) && (
                <>
                  <Separator />

                  <section className="space-y-3">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <FileText className="h-4 w-4 text-primary" />
                      Review Information
                    </h3>

                    <div className="rounded-xl border bg-muted/40 p-4">
                      <p className="text-xs text-muted-foreground">
                        Review Comment
                      </p>

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">
                        {task.reviewComment || "No review comment provided."}
                      </p>
                    </div>
                  </section>
                </>
              )}

              <Separator />

              {/* Associated Project */}
              <section className="space-y-4">
                <h3 className="flex items-center gap-2 font-semibold">
                  <FolderKanban className="h-4 w-4 text-primary" />
                  Associated Project
                </h3>

                {task.project ? (
                  <div className="space-y-4 rounded-xl border bg-muted/30 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold">{task.project.name}</h4>

                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {task.project.description ||
                            "No project description available."}
                        </p>
                      </div>

                      <Badge
                        variant="outline"
                        className={projectStatus.className}
                      >
                        {projectStatus.label}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant="outline"
                        className={
                          priorityConfig[task.project.priority]?.className
                        }
                      >
                        {formatStatus(task.project.priority)} Priority
                      </Badge>
                    </div>

                    <Separator />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Project Start Date
                        </p>
                        <p className="text-sm font-medium">
                          {formatDate(task.project.startDate)}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Project End Date
                        </p>
                        <p className="text-sm font-medium">
                          {formatDate(task.project.endDate)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground">
                    Project information is unavailable.
                  </div>
                )}
              </section>
            </div>
          )}

          {/* No task returned */}
          {!isLoading && !isError && !task && (
            <div className="py-14 text-center">
              <FolderKanban className="mx-auto h-9 w-9 text-muted-foreground" />

              <h3 className="mt-4 font-semibold">Task not found</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                The requested task could not be found.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Small icon component
const ListTodoIcon = () => <FolderKanban className="h-5 w-5 text-primary" />;

export default TaskDetailsDialog;
