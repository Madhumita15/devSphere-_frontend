
"use client";

import React from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import {
  FolderKanban,
  ListTodo,
  CheckCircle2,
  ClipboardCheck,
  Bug,
  Clock3,
  RefreshCw,
  AlertTriangle,
  CalendarDays,
  ArrowUpRight,
  Activity,
  ShieldAlert,
  FileWarning,
  Users,
} from "lucide-react";

import { useGetTeamLeadDashboard } from "@/hooks/useDashboardHooks";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

// --------------------------------------------------
// Types
// --------------------------------------------------

type TaskStatus =
  | "todo"
  | "in-progress"
  | "in-review"
  | "changes-requested"
  | "testing"
  | "completed"
  | "on-hold";

type BugStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "resolved";

type ProjectStatus =
  | "planning"
  | "active"
  | "on-hold"
  | "cancelled"
  | "completed";

interface DashboardStats {
  totalProjects: number;
  totalTasks: number;
  totalCompletedTasks: number;
  totalInReviewTasks: number;
  totalBugs: number;
  totalPendingBugs: number;
  totalAcceptedBugs: number;
  totalResolvedBugs: number;
  totalRejectedBugs: number;
}

interface Developer {
  _id: string;
  name: string;
  email: string;
}

interface RecentBug {
  _id: string;
  title: string;
  description?: string;
  severity: string;
  status: BugStatus;
  createdAt: string;
  task?: {
    _id: string;
    title: string;
    status: TaskStatus;
    priority: string;
  };
}

interface RecentTask {
  _id: string;
  assignedTo: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: string;
  dueDate?: string;
  updatedAt: string;
  developer?: Developer;
}

interface RecentProject {
  _id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: string;
  isArchived: boolean;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

interface TeamLeadDashboardData {
  stats: DashboardStats;
  recentBugs: RecentBug[];
  recentInReviewTasks: RecentTask[];
  recentProjects: RecentProject[];
  recentTasks: RecentTask[];
  pendingRecentBugs: RecentBug[];
}

interface DashboardResponse {
  success: boolean;
  message: string;
  data: TeamLeadDashboardData;
}

// --------------------------------------------------
// Badge Configurations
// --------------------------------------------------

const taskStatusStyles: Record<string, string> = {
  todo: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  "in-progress":
    "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "in-review":
    "bg-purple-500/10 text-purple-600 border-purple-500/20",
  "changes-requested":
    "bg-orange-500/10 text-orange-600 border-orange-500/20",
  testing:
    "bg-cyan-500/10 text-cyan-600 border-cyan-500/20",
  completed:
    "bg-green-500/10 text-green-600 border-green-500/20",
  "on-hold":
    "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
};

const bugSeverityStyles: Record<string, string> = {
  low: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  medium:
    "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  high:
    "bg-orange-500/10 text-orange-600 border-orange-500/20",
  critical:
    "bg-red-500/10 text-red-600 border-red-500/20",
};

const bugStatusStyles: Record<string, string> = {
  pending:
    "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  accepted:
    "bg-blue-500/10 text-blue-600 border-blue-500/20",
  resolved:
    "bg-green-500/10 text-green-600 border-green-500/20",
  rejected:
    "bg-red-500/10 text-red-600 border-red-500/20",
};

const priorityStyles: Record<string, string> = {
  low: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  medium:
    "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  high:
    "bg-orange-500/10 text-orange-600 border-orange-500/20",
  urgent:
    "bg-red-500/10 text-red-600 border-red-500/20",
};

const projectStatusStyles: Record<string, string> = {
  planning:
    "bg-slate-500/10 text-slate-500 border-slate-500/20",
  active:
    "bg-green-500/10 text-green-600 border-green-500/20",
  "on-hold":
    "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  cancelled:
    "bg-red-500/10 text-red-600 border-red-500/20",
  completed:
    "bg-blue-500/10 text-blue-600 border-blue-500/20",
};

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatLabel = (value?: string) => {
  if (!value) return "N/A";

  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return format(parsedDate, "dd MMM yyyy");
};

const StatusBadge = ({
  status,
  styles,
}: {
  status: string;
  styles: Record<string, string>;
}) => (
  <Badge
    variant="outline"
    className={`whitespace-nowrap font-medium ${
      styles[status] ??
      "bg-muted text-muted-foreground border-border"
    }`}
  >
    {formatLabel(status)}
  </Badge>
);

// --------------------------------------------------
// Stat Card
// --------------------------------------------------

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) => (
  <Card className="border-border/60 shadow-sm transition-colors hover:border-primary/30">
    <CardContent className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">
          {title}
        </p>

        <div className={`rounded-lg p-2 ${iconClass}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <h3 className="mt-3 text-2xl font-bold tracking-tight tabular-nums">
        {value ?? 0}
      </h3>

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </CardContent>
  </Card>
);

// --------------------------------------------------
// Section Header
// --------------------------------------------------

const SectionHeader = ({
  title,
  description,
  count,
  icon: Icon,
}: {
  title: string;
  description: string;
  count: number;
  icon: React.ElementType;
}) => (
  <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-3">
    <div className="space-y-1">
      <CardTitle className="flex items-center gap-2 text-base">
        <Icon className="h-4 w-4 text-primary" />
        {title}
      </CardTitle>
      <p className="text-xs text-muted-foreground">
        {description}
      </p>
    </div>

    <Badge variant="secondary" className="shrink-0">
      {count}
    </Badge>
  </CardHeader>
);

// --------------------------------------------------
// Empty State
// --------------------------------------------------

const EmptyState = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center justify-center py-10 text-center">
    <div className="rounded-full bg-muted p-3">
      <FileWarning className="h-6 w-6 text-muted-foreground" />
    </div>

    <p className="mt-3 text-sm font-medium">{title}</p>

    <p className="mt-1 text-xs text-muted-foreground">
      {description}
    </p>
  </div>
);

// --------------------------------------------------
// Dashboard Skeleton
// --------------------------------------------------

const DashboardSkeleton = () => (
  <div className="space-y-7 pb-8">
    <div className="space-y-2">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-4 w-80 max-w-full" />
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="space-y-4 p-5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid gap-5 xl:grid-cols-2">
      {[1, 2].map((item) => (
        <Card key={item}>
          <CardHeader>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-2 h-3 w-52" />
          </CardHeader>
          <CardContent className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </CardContent>
        </Card>
      ))}
    </div>

    {[1, 2].map((item) => (
      <Card key={item}>
        <CardHeader>
          <Skeleton className="h-5 w-40" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </CardContent>
      </Card>
    ))}
  </div>
);

// --------------------------------------------------
// Main Dashboard
// --------------------------------------------------

const Overview = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetTeamLeadDashboard({
    organizationId,
    workspaceId,
  });

  // Assuming your hook returns the API response:
  // { success, message, data: { stats, recentBugs, ... } }

  const response = data as DashboardResponse | undefined;

  const dashboard = response?.data;

  const stats = dashboard?.stats;

  // ------------------------------------------------
  // Loading
  // ------------------------------------------------

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  // ------------------------------------------------
  // Error
  // ------------------------------------------------

  if (isError || !dashboard) {
    return (
      <Card className="border-destructive/30">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-destructive/10 p-4">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>

          <h3 className="mt-4 text-lg font-semibold">
            Unable to load dashboard
          </h3>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching dashboard information."}
          </p>

          <Button
            variant="outline"
            className="mt-5"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${
                isFetching ? "animate-spin" : ""
              }`}
            />
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  // ------------------------------------------------
  // Statistics
  // ------------------------------------------------

  const statCards = [
    {
      title: "Total Projects",
      value: stats?.totalProjects ?? 0,
      description: "Projects assigned to your team",
      icon: FolderKanban,
      iconClass: "bg-primary/10 text-primary",
    },
    {
      title: "Total Tasks",
      value: stats?.totalTasks ?? 0,
      description: "Tasks across your projects",
      icon: ListTodo,
      iconClass: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Completed Tasks",
      value: stats?.totalCompletedTasks ?? 0,
      description: "Successfully completed tasks",
      icon: CheckCircle2,
      iconClass: "bg-green-500/10 text-green-600",
    },
    {
      title: "In Review",
      value: stats?.totalInReviewTasks ?? 0,
      description: "Waiting for your review",
      icon: ClipboardCheck,
      iconClass: "bg-purple-500/10 text-purple-600",
    },
    {
      title: "Total Bugs",
      value: stats?.totalBugs ?? 0,
      description: "Reported across your projects",
      icon: Bug,
      iconClass: "bg-orange-500/10 text-orange-600",
    },
    {
      title: "Pending Bugs",
      value: stats?.totalPendingBugs ?? 0,
      description: "Waiting for your decision",
      icon: Clock3,
      iconClass: "bg-yellow-500/10 text-yellow-600",
    },
  ];

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <div className="space-y-7 pb-8">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <Activity className="h-5 w-5 text-primary" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Team Lead Overview
            </h1>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Monitor your projects, track team progress, review submitted
            tasks, and manage reported bugs from one place.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${
              isFetching ? "animate-spin" : ""
            }`}
          />
          Refresh
        </Button>
      </div>

      {/* ==========================================
          STATISTICS
      ========================================== */}

      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold">
            Workspace Overview
          </h2>
          <p className="text-xs text-muted-foreground">
            A quick overview of your project and team performance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statCards.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      {/* ==========================================
          ATTENTION REQUIRED - TWO TABLES
      ========================================== */}

      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold">
            Requires Your Attention
          </h2>
          <p className="text-xs text-muted-foreground">
            Review pending bug reports and tasks submitted by developers.
          </p>
        </div>

        <div className="grid min-w-0 gap-5 xl:grid-cols-2">

          {/* PENDING BUGS */}

          <Card className="min-w-0 border-border/60 shadow-sm">
            <SectionHeader
              title="Pending Bug Reports"
              description="Bug reports waiting for your decision"
              count={dashboard.pendingRecentBugs?.length ?? 0}
              icon={ShieldAlert}
            />

            <CardContent>
              {dashboard.pendingRecentBugs?.length ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Bug</TableHead>
                        <TableHead>Task</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Reported</TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody>
                      {dashboard.pendingRecentBugs.map((bug) => (
                        <TableRow key={bug._id}>
                          <TableCell className="min-w-[140px]">
                            <p className="font-medium">
                              {bug.title}
                            </p>
                            <p className="mt-1 max-w-[160px] truncate text-xs text-muted-foreground">
                              {bug.description}
                            </p>
                          </TableCell>

                          <TableCell className="min-w-[130px]">
                            <p className="text-sm">
                              {bug.task?.title ?? "N/A"}
                            </p>
                          </TableCell>

                          <TableCell>
                            <StatusBadge
                              status={bug.severity}
                              styles={bugSeverityStyles}
                            />
                          </TableCell>

                          <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                            {formatDate(bug.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <EmptyState
                  title="No pending bugs"
                  description="All reported bugs have been reviewed."
                />
              )}
            </CardContent>
          </Card>

          {/* IN REVIEW TASKS */}

          <Card className="min-w-0 border-border/60 shadow-sm">
            <SectionHeader
              title="Tasks Awaiting Review"
              description="Tasks submitted by developers for review"
              count={dashboard.recentInReviewTasks?.length ?? 0}
              icon={ClipboardCheck}
            />

            <CardContent>
              {dashboard.recentInReviewTasks?.length ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Task</TableHead>
                        <TableHead>Developer</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Due Date</TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody>
                      {dashboard.recentInReviewTasks.map((task) => (
                        <TableRow key={task._id}>
                          <TableCell className="min-w-[140px]">
                            <p className="font-medium">
                              {task.title}
                            </p>
                            <p className="mt-1 max-w-[160px] truncate text-xs text-muted-foreground">
                              {task.description}
                            </p>
                          </TableCell>

                          <TableCell className="min-w-[130px]">
                            <div className="flex items-center gap-2">
                              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                                {task.developer?.name
                                  ?.charAt(0)
                                  .toUpperCase() ?? "U"}
                              </div>

                              <span className="text-sm">
                                {task.developer?.name ?? "Unknown"}
                              </span>
                            </div>
                          </TableCell>

                          <TableCell>
                            <StatusBadge
                              status={task.priority}
                              styles={priorityStyles}
                            />
                          </TableCell>

                          <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                            {formatDate(task.dueDate)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <EmptyState
                  title="No tasks awaiting review"
                  description="There are no tasks waiting for your review."
                />
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ==========================================
          RECENT TASKS
      ========================================== */}

      <Card className="border-border/60 shadow-sm">
        <SectionHeader
          title="Recent Tasks"
          description="Recently updated tasks across your projects"
          count={dashboard.recentTasks?.length ?? 0}
          icon={ListTodo}
        />

        <CardContent>
          {dashboard.recentTasks?.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task Name</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Last Updated</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dashboard.recentTasks.map((task) => (
                    <TableRow key={task._id}>
                      <TableCell className="min-w-[180px]">
                        <p className="font-medium">
                          {task.title}
                        </p>
                      </TableCell>

                      <TableCell className="min-w-[120px]">
                        <span className="text-sm text-muted-foreground">
                          {task.developer?.name ?? "Developer"}
                        </span>
                      </TableCell>

                      <TableCell>
                        <StatusBadge
                          status={task.status}
                          styles={taskStatusStyles}
                        />
                      </TableCell>

                      <TableCell>
                        <StatusBadge
                          status={task.priority}
                          styles={priorityStyles}
                        />
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDate(task.dueDate)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDate(task.updatedAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState
              title="No recent tasks"
              description="Tasks will appear here when they are created or updated."
            />
          )}
        </CardContent>
      </Card>

      {/* ==========================================
          RECENT PROJECTS
      ========================================== */}

      <Card className="border-border/60 shadow-sm">
        <SectionHeader
          title="Recent Projects"
          description="Projects assigned to you as team lead"
          count={dashboard.recentProjects?.length ?? 0}
          icon={FolderKanban}
        />

        <CardContent>
          {dashboard.recentProjects?.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dashboard.recentProjects.map((project) => (
                    <TableRow key={project._id}>
                      <TableCell className="min-w-[200px]">
                        <div className="space-y-1">
                          <p className="font-medium">
                            {project.name}
                          </p>

                          <p className="max-w-[220px] truncate text-xs text-muted-foreground">
                            {project.description}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        {project.isArchived ? (
                          <Badge
                            variant="outline"
                            className="border-border bg-muted text-muted-foreground"
                          >
                            Archived
                          </Badge>
                        ) : (
                          <StatusBadge
                            status={project.status}
                            styles={projectStatusStyles}
                          />
                        )}
                      </TableCell>

                      <TableCell>
                        <StatusBadge
                          status={project.priority}
                          styles={priorityStyles}
                        />
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDate(project.startDate)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDate(project.endDate)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState
              title="No projects found"
              description="Projects assigned to you will appear here."
            />
          )}
        </CardContent>
      </Card>

      {/* ==========================================
          BUG SUMMARY
      ========================================== */}

      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bug className="h-4 w-4 text-primary" />
            Bug Report Summary
          </CardTitle>

          <p className="text-xs text-muted-foreground">
            Overview of bug report decisions across your projects.
          </p>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Pending",
                value: stats?.totalPendingBugs ?? 0,
                color: "text-yellow-600",
                icon: Clock3,
              },
              {
                label: "Accepted",
                value: stats?.totalAcceptedBugs ?? 0,
                color: "text-blue-600",
                icon: ShieldAlert,
              },
              {
                label: "Resolved",
                value: stats?.totalResolvedBugs ?? 0,
                color: "text-green-600",
                icon: CheckCircle2,
              },
              {
                label: "Rejected",
                value: stats?.totalRejectedBugs ?? 0,
                color: "text-red-600",
                icon: AlertTriangle,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-border/60 p-4"
              >
                <div>
                  <p className="text-sm text-muted-foreground">
                    {item.label}
                  </p>
                  <p className={`mt-1 text-xl font-bold tabular-nums ${item.color}`}>
                    {item.value}
                  </p>
                </div>

                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default Overview;
