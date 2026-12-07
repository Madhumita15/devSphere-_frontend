
"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  Clock3,
  FolderKanban,
  ListTodo,
  Target,
  TrendingUp,
  AlertCircle,
  Zap,
  RefreshCw,
} from "lucide-react";

import { useGetDeveloperDashboard } from "@/hooks/useDashboardHooks";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";


// ---------------- TYPES ----------------

type TaskStatus =
  | "todo"
  | "in-progress"
  | "completed"
  | "changes-requested";

type TaskPriority = "low" | "medium" | "high" | "urgent";

interface DeveloperTask {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  progress: number;
  startDate: string;
  dueDate: string;
  createdAt: string;
}

interface DashboardStatistics {
  totalTasks: number;
  totalTodoTasks: number;
  totalCompletedTask: number;
  totalInProgressTask: number;
  totalChangedRequestTask: number;
}

interface DeveloperDashboardData {
  statistics: DashboardStatistics;
  recentTasks: DeveloperTask[];
  totalProjects: number;
}


// ---------------- HELPERS ----------------

const formatDate = (date: string) => {
  if (!date) return "Not scheduled";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const getStatusConfig = (status: TaskStatus) => {
  const config = {
    todo: {
      label: "To Do",
      className:
        "bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20",
      icon: CircleDashed,
    },
    "in-progress": {
      label: "In Progress",
      className:
        "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
      icon: Activity,
    },
    completed: {
      label: "Completed",
      className:
        "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      icon: CheckCircle2,
    },
    "changes-requested": {
      label: "Changes Requested",
      className:
        "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
      icon: RefreshCw,
    },
  };

  return config[status] ?? config.todo;
};

const getPriorityConfig = (priority: TaskPriority) => {
  const config = {
    low: {
      label: "Low",
      className: "text-slate-500 bg-slate-500/10",
    },
    medium: {
      label: "Medium",
      className: "text-blue-500 bg-blue-500/10",
    },
    high: {
      label: "High",
      className: "text-orange-500 bg-orange-500/10",
    },
    urgent: {
      label: "Urgent",
      className: "text-red-500 bg-red-500/10",
    },
  };

  return config[priority] ?? config.low;
};


// ---------------- SKELETON ----------------

const OverviewSkeleton = () => {
  return (
    <div className="space-y-7 pb-10">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-80" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="space-y-4 p-5">
              <div className="flex justify-between">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <Skeleton className="h-5 w-16" />
              </div>
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-4 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardContent className="space-y-6 p-6">
            <Skeleton className="h-6 w-40" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-2 w-full" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardContent className="space-y-5 p-6">
            <Skeleton className="h-6 w-40" />
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-3 border-b pb-5">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};


// ---------------- STAT CARD ----------------

interface StatCardProps {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconClass: string;
  iconBackground: string;
}

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
  iconBackground,
}: StatCardProps) => {
  return (
    <Card className="group border-border/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBackground}`}
          >
            <Icon className={`h-5 w-5 ${iconClass}`} />
          </div>

          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>

        <div className="mt-5">
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {title}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};


// ---------------- RECENT TASK CARD ----------------

const RecentTaskCard = ({ task }: { task: DeveloperTask }) => {
  const status = getStatusConfig(task.status);
  const priority = getPriorityConfig(task.priority);

  const StatusIcon = status.icon;

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate).getTime() < new Date().setHours(0, 0, 0, 0) &&
    task.status !== "completed";

  return (
    <div className="rounded-xl border border-border/60 bg-card p-4 transition-all duration-200 hover:border-primary/30 hover:bg-muted/20 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold sm:text-base">
              {task.title}
            </h3>

            <Badge
              variant="outline"
              className={priority.className}
            >
              {priority.label}
            </Badge>
          </div>

          <p className="line-clamp-2 text-sm text-muted-foreground">
            {task.description || "No description provided."}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            <Badge
              variant="outline"
              className={`gap-1.5 ${status.className}`}
            >
              <StatusIcon className="h-3 w-3" />
              {status.label}
            </Badge>

            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              Due {formatDate(task.dueDate)}
            </span>

            {isOverdue && (
              <span className="flex items-center gap-1 text-xs font-medium text-red-500">
                <AlertCircle className="h-3.5 w-3.5" />
                Overdue
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:flex-col sm:items-end">
          <span className="text-xs text-muted-foreground">
            Progress
          </span>
          <span className="text-sm font-semibold">
            {task.progress ?? 0}%
          </span>
        </div>
      </div>

      <div className="mt-4">
        <Progress
          value={Math.min(100, Math.max(0, task.progress ?? 0))}
          className="h-1.5"
        />
      </div>
    </div>
  );
};


// ---------------- MAIN OVERVIEW ----------------

const Overview = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const { data, isLoading, isError, error } =
    useGetDeveloperDashboard({
      organizationId,
      workspaceId,
    });

  if (isLoading) {
    return <OverviewSkeleton />;
  }

  if (isError) {
    return (
      <Card className="border-destructive/20">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <AlertCircle className="mb-3 h-10 w-10 text-destructive" />
          <h3 className="text-lg font-semibold">
            Unable to load dashboard
          </h3>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {error?.message || "Something went wrong while fetching your dashboard."}
          </p>
        </CardContent>
      </Card>
    );
  }

  // Supports both an Axios response and an already-unwrapped response.
  const dashboard: DeveloperDashboardData =
    data?.data?.data ?? data?.data ?? data;

  const statistics = dashboard?.statistics;
  const recentTasks = dashboard?.recentTasks ?? [];

  const totalTasks = statistics?.totalTasks ?? 0;
  const todoTasks = statistics?.totalTodoTasks ?? 0;
  const completedTasks = statistics?.totalCompletedTask ?? 0;
  const inProgressTasks = statistics?.totalInProgressTask ?? 0;
  const changesRequestedTasks =
    statistics?.totalChangedRequestTask ?? 0;

  const taskDistribution = [
    {
      label: "To Do",
      count: todoTasks,
      color: "bg-slate-400",
      textColor: "text-slate-500",
    },
    {
      label: "In Progress",
      count: inProgressTasks,
      color: "bg-blue-500",
      textColor: "text-blue-500",
    },
    {
      label: "Completed",
      count: completedTasks,
      color: "bg-emerald-500",
      textColor: "text-emerald-500",
    },
    {
      
      label: "Changes Requested",
      count: changesRequestedTasks,
      color: "bg-orange-500",
      textColor: "text-orange-500",
    },
  ];

  const completionRate = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="space-y-7 pb-10">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-primary">
            <Zap className="h-4 w-4" />
            DEVELOPER WORKSPACE
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Overview
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Heres whats happening with your work today.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm text-muted-foreground shadow-sm">
          <CalendarDays className="h-4 w-4 text-primary" />
          {today}
        </div>
      </div>


      {/* STATISTICS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Projects"
          value={dashboard?.totalProjects ?? 0}
          description="Projects you're assigned to"
          icon={FolderKanban}
          iconClass="text-violet-500"
          iconBackground="bg-violet-500/10"
        />

        <StatCard
          title="Total Tasks"
          value={totalTasks}
          description="All your assigned tasks"
          icon={ListTodo}
          iconClass="text-blue-500"
          iconBackground="bg-blue-500/10"
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          description="Tasks currently being worked on"
          icon={Activity}
          iconClass="text-orange-500"
          iconBackground="bg-orange-500/10"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          description="Tasks successfully completed"
          icon={CheckCircle2}
          iconClass="text-emerald-500"
          iconBackground="bg-emerald-500/10"
        />

      </div>


      {/* ANALYTICS */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* TASK DISTRIBUTION */}

        <Card className="border-border/60 shadow-sm xl:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">
                  Task Distribution
                </CardTitle>
                <CardDescription className="mt-1">
                  Your current task breakdown
                </CardDescription>
              </div>

              <div className="rounded-lg bg-primary/10 p-2">
                <Target className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="mb-7 flex items-center gap-5">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-[9px] border-muted">
                <div
                  className="absolute inset-[-9px] rounded-full"
                  style={{
                    background: `conic-gradient(var(--primary) ${completionRate}%, transparent ${completionRate}%)`,
                    mask: "radial-gradient(farthest-side, transparent calc(100% - 9px), black calc(100% - 8px))",
                    WebkitMask:
                      "radial-gradient(farthest-side, transparent calc(100% - 9px), black calc(100% - 8px))",
                  }}
                />

                <div className="text-center">
                  <p className="text-2xl font-bold">
                    {completionRate}%
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Completed
                  </p>
                </div>
              </div>

              <div>
                <p className="text-2xl font-bold">{totalTasks}</p>
                <p className="text-xs text-muted-foreground">
                  Total assigned tasks
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-500">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {completedTasks} completed
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {taskDistribution.map((item) => {
                const percentage = totalTasks
                  ? (item.count / totalTasks) * 100
                  : 0;

                return (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${item.color}`}
                        />
                        <span className="text-xs font-medium">
                          {item.label}
                        </span>
                      </div>

                      <span className="text-xs font-semibold">
                        {item.count}
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>


        {/* WORK SUMMARY */}

        <Card className="border-border/60 shadow-sm xl:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">
                  Work Summary
                </CardTitle>
                <CardDescription className="mt-1">
                  A quick look at your current workload
                </CardDescription>
              </div>

              <div className="rounded-lg bg-primary/10 p-2">
                <BriefcaseBusiness className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-xl border bg-muted/20 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Pending Tasks
                  </span>
                  <Clock3 className="h-5 w-5 text-slate-500" />
                </div>

                <p className="mt-4 text-3xl font-bold">
                  {todoTasks}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Waiting to be started
                </p>
              </div>

              <div className="rounded-xl border bg-muted/20 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Changes Requested
                  </span>
                  <RefreshCw className="h-5 w-5 text-orange-500" />
                </div>

                <p className="mt-4 text-3xl font-bold">
                  {changesRequestedTasks}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Tasks requiring modifications
                </p>
              </div>

              <div className="rounded-xl border bg-muted/20 p-5 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">
                      Overall Task Completion
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Your completed tasks against total assignments
                    </p>
                  </div>

                  <span className="text-xl font-bold text-primary">
                    {completionRate}%
                  </span>
                </div>

                <Progress
                  value={completionRate}
                  className="mt-5 h-2"
                />

                <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                  <span>{completedTasks} completed</span>
                  <span>{totalTasks} total tasks</span>
                </div>
              </div>

            </div>
          </CardContent>
        </Card>

      </div>


      {/* RECENT TASKS */}

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base">
                Recent Tasks
              </CardTitle>
              <CardDescription className="mt-1">
                Your latest assigned tasks and their current progress
              </CardDescription>
            </div>

            <Badge variant="secondary" className="w-fit gap-1.5">
              <ListTodo className="h-3.5 w-3.5" />
              {recentTasks.length} Recent Tasks
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          {recentTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="mb-4 rounded-2xl bg-muted p-4">
                <ListTodo className="h-8 w-8 text-muted-foreground" />
              </div>

              <h3 className="font-semibold">
                No tasks assigned yet
              </h3>

              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Your recently assigned tasks will appear here once your team lead assigns work to you.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task: DeveloperTask) => (
                <RecentTaskCard key={task._id} task={task} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  );
};

export default Overview;
