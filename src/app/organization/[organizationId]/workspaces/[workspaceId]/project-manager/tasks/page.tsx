"use client";
import { useParams } from "next/navigation";
import Image from "next/image";

import { useGetManagerTasks } from "@/hooks/useOrganizationTaskHooks";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FolderKanban,
  ListTodo,
  RefreshCw,
  UserRound,
} from "lucide-react";

import { format } from "date-fns";

type TaskStatus = "todo" | "in-progress" | "completed" | "changes-requested";

type TaskPriority = "low" | "medium" | "high" | "urgent";

interface TaskUser {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

interface TaskProject {
  _id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  startDate: string;
  endDate: string;
}

interface ManagerTask {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  progress: number;
  startDate: string;
  dueDate: string;
  createdAt: string;
  isArchived: boolean;
  user: TaskUser;
  project: TaskProject;
}

const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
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

const priorityConfig: Record<
  TaskPriority,
  { label: string; className: string }
> = {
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

const formatDate = (date?: string) => {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not specified";
  }

  return format(parsedDate, "dd MMM yyyy");
};

const getInitials = (name?: string) => {
  if (!name) return "U";

  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

const TaskCardSkeleton = () => (
  <Card className="border-border/60 shadow-sm">
    <CardHeader className="space-y-4">
      <div className="flex justify-between gap-4">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <Skeleton className="h-9 w-28 rounded-lg" />
      </div>

      <div className="flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </CardHeader>

    <CardContent className="space-y-5">
      <Skeleton className="h-16 w-full rounded-xl" />
      <div className="flex justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-28" />
      </div>
    </CardContent>
  </Card>
);

const Tasks = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const { data, isLoading, isError, error, refetch } = useGetManagerTasks({
    organizationId,
    workspaceId,
  });

  const tasks: ManagerTask[] = data?.data ?? [];

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress",
  ).length;

  const todoTasks = tasks.filter((task) => task.status === "todo").length;

  if (isLoading) {
    return (
      <div className="min-h-screen space-y-6 p-4 md:p-6 lg:p-8">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="p-5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="mt-4 h-8 w-16" />
            </Card>
          ))}
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <TaskCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <Card className="w-full max-w-md border-red-500/20">
          <CardContent className="flex flex-col items-center p-8 text-center">
            <div className="mb-4 rounded-full bg-red-500/10 p-4">
              <AlertCircle className="h-7 w-7 text-red-500" />
            </div>

            <h2 className="text-lg font-semibold">Unable to load tasks</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              {error.message ||
                "Something went wrong while fetching your workspace tasks. Please try again"}
            </p>

            <Button onClick={() => refetch()} className="mt-5 gap-2">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-7 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <ListTodo className="h-5 w-5 text-primary" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Task Management
            </h1>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Monitor assigned tasks, track progress, and manage task status.
          </p>
        </div>

        <Badge variant="outline" className="w-fit px-3 py-1.5 text-sm">
          {totalTasks} {totalTasks === 1 ? "Task" : "Tasks"} in workspace
        </Badge>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-border/60 shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
              <h2 className="mt-2 text-3xl font-bold">{totalTasks}</h2>
            </div>
            <div className="rounded-xl bg-primary/10 p-3">
              <ListTodo className="h-6 w-6 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">To Do</p>
              <h2 className="mt-2 text-3xl font-bold">{todoTasks}</h2>
            </div>
            <div className="rounded-xl bg-slate-500/10 p-3">
              <Clock3 className="h-6 w-6 text-slate-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <h2 className="mt-2 text-3xl font-bold">{inProgressTasks}</h2>
            </div>
            <div className="rounded-xl bg-blue-500/10 p-3">
              <RefreshCw className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <h2 className="mt-2 text-3xl font-bold">{completedTasks}</h2>
            </div>
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Task Cards */}
      {tasks.length === 0 ? (
        <Card className="border-dashed shadow-none">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-2xl bg-muted p-5">
              <FolderKanban className="h-9 w-9 text-muted-foreground" />
            </div>

            <h3 className="mt-5 text-lg font-semibold">No tasks available</h3>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              There are currently no tasks assigned in this workspace. Tasks
              will appear here once they are created.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {tasks.map((task) => {
            const priority =
              priorityConfig[task.priority] ?? priorityConfig.low;

            const status = statusConfig[task.status] ?? statusConfig.todo;

            return (
              <Card
                key={task._id}
                className="group overflow-hidden border-border/60 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                <CardHeader className="space-y-4 pb-4">
                  {/* Task Title and Status Action */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                        {task.title}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {task.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className={status.className}>
                      {status.label}
                    </Badge>

                    <Badge variant="outline" className={priority.className}>
                      {priority.label} Priority
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-5">
                  {/* Project */}
                  <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <FolderKanban className="h-4 w-4 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Associated Project
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold">
                        {task.project?.name ?? "Project unavailable"}
                      </p>
                    </div>
                  </div>

                  {/* Assigned Developer */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {task.user?.profile_image ? (
                        <Image
                          src={task.user.profile_image}
                          alt={task.user.name}
                          width={42}
                          height={42}
                          className="h-10 w-10 rounded-full border object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {getInitials(task.user?.name)}
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Assigned Developer
                        </p>
                        <p className="truncate text-sm font-semibold">
                          {task.user?.name ?? "User unavailable"}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {task.user?.email ?? "No email available"}
                        </p>
                      </div>
                    </div>

                    <UserRound className="h-5 w-5 shrink-0 text-muted-foreground" />
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        Start Date
                      </div>

                      <p className="text-sm font-medium">
                        {formatDate(task.startDate)}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock3 className="h-3.5 w-3.5" />
                        Due Date
                      </div>

                      <p className="text-sm font-medium">
                        {formatDate(task.dueDate)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Tasks;
