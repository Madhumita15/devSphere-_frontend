"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ClipboardList,
  CalendarDays,
  FolderKanban,
  Clock,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  ListChecks,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import { useGetTesterTasks } from "@/hooks/useOrganizationTaskHooks";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import BugDialog from "@/components/bug/BugDialog";
import { useManageReducer } from "@/hooks/useManageReducer";

// --------------------------------------------------
// Types
// --------------------------------------------------

interface TesterProject {
  _id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
}

interface TesterTask {
  _id: string;
  organizationId: string;
  workspaceId: string;
  projectId: string;
  assignedBy: string;
  assignedTo: string;
  title: string;
  description: string;
  status: string;
  priority: "low" | "medium" | "high" | "urgent";
  progress: number;
  startDate: string;
  dueDate: string;
  completedAt: string | null;
  reviewedBy: string | null;
  reviewComment: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  project: TesterProject;
}

interface TesterTasksResponse {
  success: boolean;
  message: string;
  data: TesterTask[];
}

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatDate = (date: string) => {
  if (!date) return "Not scheduled";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const getPriorityStyles = (priority: string) => {
  switch (priority) {
    case "urgent":
      return "bg-red-500/10 text-red-500 border-red-500/20";

    case "high":
      return "bg-orange-500/10 text-orange-500 border-orange-500/20";

    case "medium":
      return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";

    case "low":
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";

    default:
      return "bg-muted text-muted-foreground";
  }
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case "testing":
      return "bg-blue-500/10 text-blue-500 border-blue-500/20";

    case "completed":
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";

    case "in-progress":
      return "bg-indigo-500/10 text-indigo-500 border-indigo-500/20";

    case "in-review":
      return "bg-purple-500/10 text-purple-500 border-purple-500/20";

    case "changes-requested":
      return "bg-orange-500/10 text-orange-500 border-orange-500/20";

    case "on-hold":
      return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";

    default:
      return "bg-muted text-muted-foreground";
  }
};

// --------------------------------------------------
// Skeleton
// --------------------------------------------------

const TaskSkeleton = () => {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={index} className="animate-pulse">
          <CardHeader className="space-y-3">
            <div className="h-5 w-2/3 rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-1/2 rounded bg-muted" />
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="h-6 w-24 rounded bg-muted" />
            <div className="h-2 w-full rounded bg-muted" />
            <div className="h-10 w-full rounded bg-muted" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// --------------------------------------------------
// Main Page
// --------------------------------------------------

const Tasks = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();
  const { state, dispatch } = useManageReducer();

  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetTesterTasks({
      organizationId,
      workspaceId,
    });

  // Adjust this extraction if your hook returns a different
  // response structure.
  const response = data as TesterTasksResponse | undefined;
  const tasks = response?.data ?? [];

  const totalTasks = tasks.length;

  const testingTasks = tasks.filter((task) => task.status === "testing").length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  const urgentTasks = tasks.filter((task) => task.priority === "urgent").length;

  // --------------------------------------------------
  // Loading
  // --------------------------------------------------

  if (isLoading) {
    return (
      <div className="space-y-8 p-4 md:p-6">
        <div className="space-y-2">
          <div className="h-8 w-64 animate-pulse rounded bg-muted" />
          <div className="h-4 w-80 animate-pulse rounded bg-muted" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="animate-pulse">
              <CardContent className="space-y-3 p-6">
                <div className="h-4 w-24 rounded bg-muted" />
                <div className="h-8 w-16 rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>

        <TaskSkeleton />
      </div>
    );
  }

  // --------------------------------------------------
  // Error
  // --------------------------------------------------

  if (isError) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="rounded-full bg-destructive/10 p-4">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Unable to load assigned tasks
          </h2>

          <p className="max-w-md text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching your testing tasks."}
          </p>
        </div>

        <Button onClick={() => refetch()} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  return (
    <div className="space-y-8 p-4 pb-10 md:p-6">
      {/* Header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <ClipboardList className="h-5 w-5 text-primary" />
            </div>

            <span className="text-sm font-medium text-primary">
              Tester Workspace
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Assigned Tasks
          </h1>

          <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
            Review your assigned tasks, verify completed work, and ensure
            everything meets the project requirements.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
          className="w-fit"
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Summary */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Total Assigned Tasks
              </p>
              <h2 className="text-3xl font-bold">{totalTasks}</h2>
            </div>

            <div className="rounded-xl bg-primary/10 p-3">
              <ListChecks className="h-6 w-6 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Testing</p>
              <h2 className="text-3xl font-bold">{testingTasks}</h2>
            </div>

            <div className="rounded-xl bg-blue-500/10 p-3">
              <Loader2 className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Completed</p>
              <h2 className="text-3xl font-bold">{completedTasks}</h2>
            </div>

            <div className="rounded-xl bg-emerald-500/10 p-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Urgent Priority</p>
              <h2 className="text-3xl font-bold">{urgentTasks}</h2>
            </div>

            <div className="rounded-xl bg-red-500/10 p-3">
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks Heading */}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Your Testing Tasks</h2>
          <p className="text-sm text-muted-foreground">
            All tasks assigned to you for testing.
          </p>
        </div>

        <Badge variant="secondary" className="w-fit">
          {totalTasks} {totalTasks === 1 ? "Task" : "Tasks"}
        </Badge>
      </div>

      {/* Empty State */}

      {tasks.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 rounded-full bg-muted p-5">
              <ClipboardList className="h-8 w-8 text-muted-foreground" />
            </div>

            <h3 className="text-lg font-semibold">No tasks assigned yet</h3>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              You dont have any tasks assigned for testing. Tasks will appear
              here when they are assigned to you.
            </p>
          </CardContent>
        </Card>
      ) : (
        /* Task Cards */

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tasks.map((task) => (
            <Card
              key={task._id}
              className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              {/* Card Header */}

              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <FolderKanban className="h-3.5 w-3.5" />
                      {task.project?.name ?? "Unknown Project"}
                    </p>

                    <CardTitle className="line-clamp-2 text-lg">
                      {task.title}
                    </CardTitle>
                  </div>

                  <Badge
                    variant="outline"
                    className={getPriorityStyles(task.priority)}
                  >
                    {task.priority}
                  </Badge>
                </div>

                <CardDescription className="line-clamp-3 min-h-15">
                  {task.description || "No description provided."}
                </CardDescription>

                <div>
                  <Badge
                    variant="outline"
                    className={getStatusStyles(task.status)}
                  >
                    {task.status.replaceAll("-", " ")}
                  </Badge>
                </div>
              </CardHeader>

              {/* Card Content */}

              <CardContent className="flex flex-1 flex-col space-y-5">
                {/* Progress */}

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-muted-foreground">
                      Task Progress
                    </span>

                    <span className="font-semibold">{task.progress}%</span>
                  </div>

                  <Progress
                    value={Math.min(100, Math.max(0, task.progress))}
                    className="h-2"
                  />
                </div>

                {/* Dates */}

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      Start Date
                    </p>

                    <p className="text-sm font-medium">
                      {formatDate(task.startDate)}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      Due Date
                    </p>

                    <p className="text-sm font-medium">
                      {formatDate(task.dueDate)}
                    </p>
                  </div>
                </div>

                {/* Project Details */}

                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="mb-1 text-xs font-medium text-muted-foreground">
                    Project
                  </p>

                  <p className="line-clamp-1 text-sm font-semibold">
                    {task.project?.name ?? "Unknown Project"}
                  </p>

                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {task.project?.description ?? "No project description."}
                  </p>
                </div>

                {/* View Task */}

                <div className="mt-auto pt-1 ">
                  <Button
                    className="w-full "
                    variant="outline"
                    onClick={() => {
                      dispatch({
                        type: "SET_OPEN",
                        payload: true,
                      });

                      dispatch({
                        type: "SET_IS_PROJECT_ID",
                        payload: task.project._id,
                      });

                      dispatch({
                        type: "SET_IS_DEVELOPER_ID",
                        payload: task._id,
                      });
                    }}
                  >
                    Add Bugs
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <BugDialog
        state={state}
        dispatch={dispatch}
        workspaceId={workspaceId}
        organizationId={organizationId}
      />
    </div>
  );
};

export default Tasks;
