
"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format, isValid, parseISO, isPast, isToday } from "date-fns";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FolderKanban,
  ListTodo,
  RefreshCw,
  TrendingUp,
  ClipboardList,

} from "lucide-react";

import { useGetProjectManagerDashboard } from "@/hooks/useDashboardHooks";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Person = {
  _id: string;
  name: string;
  email: string;
};

type Project = {
  _id: string;
  name: string;
  description?: string;
  status: string;
  priority: string;
  startDate?: string;
  endDate?: string;
};

type Task = {
  _id: string;
  projectId: string;
  title: string;
  status: string;
  priority: string;
  dueDate?: string;
  updatedAt?: string;
  assignedTo?: Person;
  assignedBy?: Person;
};

type Statistics = {
  totalProjects: number;
  totalActiveProject: number;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  pendingReviewTasks: number;
};

type DashboardData = {
  statistics: Statistics;
  recentProjects: Project[];
  recentTasks: Task[];
};

const defaultStatistics: Statistics = {
  totalProjects: 0,
  totalActiveProject: 0,
  totalTasks: 0,
  completedTasks: 0,
  inProgressTasks: 0,
  pendingReviewTasks: 0,
};

const statusStyles: Record<string, string> = {
  active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  planning: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "on-hold": "bg-amber-500/10 text-amber-600 border-amber-500/20",
  cancelled: "bg-red-500/10 text-red-600 border-red-500/20",
  completed: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  todo: "bg-slate-500/10 text-slate-600 border-slate-500/20",
  "in-progress": "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "in-review": "bg-violet-500/10 text-violet-600 border-violet-500/20",
  "changes-requested": "bg-orange-500/10 text-orange-600 border-orange-500/20",
  testing: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20",
};

const priorityStyles: Record<string, string> = {
  low: "bg-slate-500/10 text-slate-600 border-slate-500/20",
  medium: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  high: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  urgent: "bg-red-500/10 text-red-600 border-red-500/20",
};

const formatLabel = (value?: string) => {
  if (!value) return "N/A";

  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatDate = (value?: string) => {
  if (!value) return "Not scheduled";

  const date = parseISO(value);

  return isValid(date) ? format(date, "dd MMM yyyy") : "Invalid date";
};

const getInitials = (name?: string) => {
  if (!name) return "NA";

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
};

const StatusBadge = ({ status }: { status: string }) => (
  <Badge
    variant="outline"
    className={`whitespace-nowrap ${statusStyles[status] || ""}`}
  >
    {formatLabel(status)}
  </Badge>
);

const PriorityBadge = ({ priority }: { priority: string }) => (
  <Badge
    variant="outline"
    className={`whitespace-nowrap ${priorityStyles[priority] || ""}`}
  >
    {formatLabel(priority)}
  </Badge>
);

const PersonInfo = ({ person }: { person?: Person }) => {
  if (!person) {
    return <span className="text-sm text-muted-foreground">Unassigned</span>;
  }

  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="h-8 w-8 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
        {getInitials(person.name)}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium truncate">{person.name}</p>
        <p className="text-xs text-muted-foreground truncate">
          {person.email}
        </p>
      </div>
    </div>
  );
};

const OverviewSkeleton = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-4 w-72" />
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="p-5 space-y-4">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-3 w-36" />
          </CardContent>
        </Card>
      ))}
    </div>

    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-48" />
      </CardHeader>
      <CardContent className="space-y-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-5 w-full" />
        ))}
      </CardContent>
    </Card>

    {Array.from({ length: 2 }).map((_, index) => (
      <Card key={index}>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 4 }).map((_, row) => (
            <Skeleton key={row} className="h-12 w-full" />
          ))}
        </CardContent>
      </Card>
    ))}
  </div>
);

const EmptyState = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center justify-center py-10 text-center">
    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
      <FolderKanban className="h-6 w-6 text-muted-foreground" />
    </div>
    <p className="font-medium">{title}</p>
    <p className="text-sm text-muted-foreground mt-1">{description}</p>
  </div>
);

const Overview = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetProjectManagerDashboard({
      organizationId,
      workspaceId,
    });

  const response = data?.data?.data ?? data?.data ?? data;

  const dashboard: DashboardData = {
    statistics: {
      ...defaultStatistics,
      ...(response?.statistics || {}),
    },
    recentProjects: response?.recentProjects || [],
    recentTasks: response?.recentTasks || [],
  };

  const {
    totalProjects,
    totalActiveProject,
    totalTasks,
    completedTasks,
    inProgressTasks,
    pendingReviewTasks,
  } = dashboard.statistics;

  const completedPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const taskStatuses = [
    {
      label: "To Do",
      key: "todo",
      count: Math.max(
        0,
        totalTasks -
          completedTasks -
          inProgressTasks -
          pendingReviewTasks -
          dashboard.recentTasks.filter(
            (task) =>
              task.status === "testing" ||
              task.status === "changes-requested" ||
              task.status === "on-hold"
          ).length
      ),
      color: "bg-slate-500",
    },
    {
      label: "In Progress",
      key: "in-progress",
      count: inProgressTasks,
      color: "bg-blue-500",
    },
    {
      label: "In Review",
      key: "in-review",
      count: pendingReviewTasks,
      color: "bg-violet-500",
    },
    {
      label: "Completed",
      key: "completed",
      count: completedTasks,
      color: "bg-emerald-500",
    },
  ];

  const projectHref = (id: string) =>
    `/organization/${organizationId}/workspaces/${workspaceId}/projects/${id}`;

  const taskHref = (id: string) =>
    `/organization/${organizationId}/workspaces/${workspaceId}/tasks/${id}`;

  if (isLoading) {
    return <OverviewSkeleton />;
  }

  if (isError) {
    return (
      <Card className="border-destructive/30">
        <CardContent className="flex flex-col items-center text-center py-12">
          <AlertCircle className="h-10 w-10 text-destructive mb-3" />
          <h3 className="font-semibold text-lg">
            Unable to load dashboard
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching dashboard information."}
          </p>
          <Button
            onClick={() => refetch()}
            variant="outline"
            className="mt-5"
            disabled={isFetching}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isFetching ? "animate-spin" : ""}`}
            />
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  const statCards = [
    {
      title: "Total Projects",
      value: totalProjects,
      description: "Projects created by you",
      icon: FolderKanban,
      iconStyle: "bg-blue-500/10 text-blue-600",
      href: `/organization/${organizationId}/workspaces/${workspaceId}/projects`,
    },
    {
      title: "Active Projects",
      value: totalActiveProject,
      description: "Currently running projects",
      icon: Activity,
      iconStyle: "bg-emerald-500/10 text-emerald-600",
      href: `/organization/${organizationId}/workspaces/${workspaceId}/projects`,
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      description: "Tasks across your projects",
      icon: ListTodo,
      iconStyle: "bg-violet-500/10 text-violet-600",
      href: `/organization/${organizationId}/workspaces/${workspaceId}/projects`,
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      description: `${completedPercentage}% completion rate`,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-500/10 text-emerald-600",
      href: `/organization/${organizationId}/workspaces/${workspaceId}/projects`,
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Project Manager Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor your projects, task progress, and team activities.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            className={`h-4 w-4 mr-2 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link href={stat.href} key={stat.title}>
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/30">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <div
                      className={`h-10 w-10 rounded-lg flex items-center justify-center ${stat.iconStyle}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-3">
                    <h2 className="text-3xl font-bold tracking-tight">
                      {stat.value}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-end mt-2 text-xs text-primary">
                    View details <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">
                  Task Progress Overview
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Current task distribution across your projects
                </p>
              </div>
              <div className="rounded-lg bg-primary/10 p-2 text-primary">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <p className="text-3xl font-bold">{completedPercentage}%</p>
                <p className="text-sm text-muted-foreground">
                  Overall task completion
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </div>

            <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${completedPercentage}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {taskStatuses.map((item) => (
                <div key={item.key} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                    <span className="text-xs text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-xl font-semibold">{item.count}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Project Summary</CardTitle>
            <p className="text-sm text-muted-foreground">
              Your current project portfolio
            </p>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-600" />
                <span className="text-sm text-muted-foreground">
                  Active Projects
                </span>
              </div>
              <span className="font-semibold">{totalActiveProject}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderKanban className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-muted-foreground">
                  Other Projects
                </span>
              </div>
              <span className="font-semibold">
                {Math.max(0, totalProjects - totalActiveProject)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-sm text-muted-foreground">
                  Completed Tasks
                </span>
              </div>
              <span className="font-semibold">{completedTasks}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-violet-600" />
                <span className="text-sm text-muted-foreground">
                  Awaiting Review
                </span>
              </div>
              <span className="font-semibold">{pendingReviewTasks}</span>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>Project activity</span>
                <span>
                  {totalProjects > 0
                    ? Math.round((totalActiveProject / totalProjects) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{
                    width: `${
                      totalProjects > 0
                        ? (totalActiveProject / totalProjects) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <FolderKanban className="h-5 w-5 text-primary" />
                Recent Projects
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Latest projects created by you
              </p>
            </div>

            <Button variant="outline" size="sm" >
              <Link
                href={`/organization/${organizationId}/workspaces/${workspaceId}/projects`}
              >
                View All Projects <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {dashboard.recentProjects.length === 0 ? (
            <EmptyState
              title="No projects found"
              description="Projects you create will appear here."
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dashboard.recentProjects.map((project) => (
                    <TableRow key={project._id}>
                      <TableCell className="min-w-[220px]">
                        <Link
                          href={projectHref(project._id)}
                          className="group"
                        >
                          <p className="font-medium group-hover:text-primary transition-colors">
                            {project.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-1 max-w-[240px]">
                            {project.description || "No description"}
                          </p>
                        </Link>
                      </TableCell>

                      <TableCell>
                        <StatusBadge status={project.status} />
                      </TableCell>

                      <TableCell>
                        <PriorityBadge priority={project.priority} />
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                        {formatDate(project.startDate)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                        {formatDate(project.endDate)}
                      </TableCell>

                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" >
                          <Link href={projectHref(project._id)}>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-primary" />
                Recent Tasks
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Recently updated tasks across your projects
              </p>
            </div>

            <Badge variant="secondary">
              Latest {dashboard.recentTasks.length} tasks
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          {dashboard.recentTasks.length === 0 ? (
            <EmptyState
              title="No tasks found"
              description="Tasks assigned within your projects will appear here."
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Assigned By</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dashboard.recentTasks.map((task) => {
                    const dueDate = task.dueDate
                      ? parseISO(task.dueDate)
                      : null;

                    const overdue =
                      dueDate &&
                      isValid(dueDate) &&
                      isPast(dueDate) &&
                      !isToday(dueDate) &&
                      task.status !== "completed";

                    return (
                      <TableRow key={task._id}>
                        <TableCell className="min-w-[200px]">
                          <Link
                            href={taskHref(task._id)}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {task.title}
                          </Link>
                          <p className="text-xs text-muted-foreground mt-1">
                            Project ID: {task.projectId.slice(-8)}
                          </p>
                        </TableCell>

                        <TableCell className="min-w-[190px]">
                          <PersonInfo person={task.assignedTo} />
                        </TableCell>

                        <TableCell className="min-w-[190px]">
                          <PersonInfo person={task.assignedBy} />
                        </TableCell>

                        <TableCell>
                          <PriorityBadge priority={task.priority} />
                        </TableCell>

                        <TableCell>
                          <StatusBadge status={task.status} />
                        </TableCell>

                        <TableCell className="whitespace-nowrap">
                          <div
                            className={`flex items-center gap-1.5 text-sm ${
                              overdue
                                ? "text-destructive font-medium"
                                : "text-muted-foreground"
                            }`}
                          >
                            <CalendarDays className="h-3.5 w-3.5" />
                            {formatDate(task.dueDate)}
                          </div>
                          {overdue && (
                            <p className="text-xs text-destructive mt-1">
                              Overdue
                            </p>
                          )}
                          {dueDate &&
                            isValid(dueDate) &&
                            isToday(dueDate) &&
                            task.status !== "completed" && (
                              <p className="text-xs text-amber-600 mt-1">
                                Due today
                              </p>
                            )}
                        </TableCell>

                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" >
                            <Link href={taskHref(task._id)}>
                              <ArrowUpRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Overview;
