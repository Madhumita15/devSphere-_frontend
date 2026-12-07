
"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  Bug,
  Clock3,
  ListTodo,
  FolderKanban,
  CalendarDays,
  AlertTriangle,
  ShieldCheck,
  Activity,
  RefreshCw,
} from "lucide-react";
import { format, isBefore, startOfDay, parseISO } from "date-fns";

import { useGetTesterDashboard } from "@/hooks/useDashboardHooks";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Types
type TesterTask = {
  _id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
  project?: {
    _id: string;
    name: string;
  };
};

type TesterBug = {
  _id: string;
  title: string;
  description: string;
  severity: string;
  status: string;
  createdAt: string;
  task?: {
    _id: string;
    title: string;
    status: string;
  };
  project?: {
    _id: string;
    name: string;
  };
};

type TesterDashboardData = {
  stats: {
    totalTestingTasks: number;
    pendingTestingTasks: number;
    totalBugs: number;
    pendingBugs: number;
  };
  recentTasks: TesterTask[];
  recentBugs: TesterBug[];
};

const Overview = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetTesterDashboard({ organizationId, workspaceId });

  const dashboard: TesterDashboardData | undefined = data?.data;

  const stats = dashboard?.stats;

  const completedTasks =
    (stats?.totalTestingTasks || 0) -
    (stats?.pendingTestingTasks || 0);

  const testingProgress = stats?.totalTestingTasks
    ? Math.round(
        (completedTasks / stats.totalTestingTasks) * 100
      )
    : 0;

  const bugResolutionProgress = stats?.totalBugs
    ? Math.round(
        ((stats.totalBugs - stats.pendingBugs) /
          stats.totalBugs) *
          100
      )
    : 0;

  const statCards = [
    {
      title: "Total Testing Tasks",
      value: stats?.totalTestingTasks || 0,
      description: "Tasks assigned for testing",
      icon: ListTodo,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Pending Tasks",
      value: stats?.pendingTestingTasks || 0,
      description: "Waiting for testing",
      icon: Clock3,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Total Bugs",
      value: stats?.totalBugs || 0,
      description: "Bugs reported by you",
      icon: Bug,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Pending Bugs",
      value: stats?.pendingBugs || 0,
      description: "Awaiting review",
      icon: AlertTriangle,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
  ];

  const priorityStyle = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case "urgent":
        return "text-red-500 bg-red-500/10 border-red-500/20";
      case "high":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20";
      case "medium":
        return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
      default:
        return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    }
  };

  const severityStyle = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case "critical":
        return "text-red-600 bg-red-500/10 border-red-500/20";
      case "high":
        return "text-orange-500 bg-orange-500/10 border-orange-500/20";
      case "medium":
        return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
      default:
        return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    }
  };

  const statusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed":
      case "resolved":
        return "text-green-500 bg-green-500/10 border-green-500/20";
      case "testing":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20";
      case "pending":
        return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      default:
        return "text-muted-foreground bg-muted border-border";
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "No date";

    return format(parseISO(date), "dd MMM yyyy");
  };

  const isOverdue = (date: string) => {
    if (!date) return false;

    return isBefore(parseISO(date), startOfDay(new Date()));
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="space-y-7 p-4 md:p-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5 space-y-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-9 w-16" />
                <Skeleton className="h-4 w-40" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5 space-y-4">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>

        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-5 space-y-4">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center text-center gap-3 p-6">
        <div className="rounded-full bg-destructive/10 p-4">
          <AlertTriangle className="h-8 w-8 text-destructive" />
        </div>

        <h2 className="text-xl font-semibold">
          Unable to load dashboard
        </h2>

        <p className="text-sm text-muted-foreground max-w-md">
          {error?.message ||
            "Something went wrong while loading your testing dashboard."}
        </p>

        <Button onClick={() => refetch()} disabled={isFetching}>
          <RefreshCw
            className={`h-4 w-4 mr-2 ${
              isFetching ? "animate-spin" : ""
            }`}
          />
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-7 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-primary/10 p-2.5">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Tester Overview
            </h1>
          </div>

          <p className="text-sm text-muted-foreground">
            Monitor your testing tasks, reported bugs and testing progress.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            className={`h-4 w-4 mr-2 ${
              isFetching ? "animate-spin" : ""
            }`}
          />
          Refresh
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="border-border/60 hover:border-primary/40 transition-all hover:shadow-md"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">
                      {stat.title}
                    </p>

                    <h2 className="text-3xl font-bold tabular-nums">
                      {stat.value}
                    </h2>

                    <p className="text-xs text-muted-foreground">
                      {stat.description}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-border/60">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Testing Progress</h2>
              </div>

              <Badge variant="secondary">
                {testingProgress}%
              </Badge>
            </div>

            <Progress value={testingProgress} className="h-2.5" />

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Completed testing tasks
              </span>
              <span className="font-semibold">
                {completedTasks} / {stats?.totalTestingTasks || 0}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bug className="h-5 w-5 text-rose-500" />
                <h2 className="font-semibold">Bug Review Progress</h2>
              </div>

              <Badge variant="secondary">
                {bugResolutionProgress}%
              </Badge>
            </div>

            <Progress
              value={bugResolutionProgress}
              className="h-2.5"
            />

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Bugs no longer pending
              </span>
              <span className="font-semibold">
                {(stats?.totalBugs || 0) -
                  (stats?.pendingBugs || 0)}{" "}
                / {stats?.totalBugs || 0}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Testing Tasks Table */}
      <Card className="border-border/60">
        <CardContent className="p-5 space-y-5">
          <div className="flex items-center gap-2">
            <ListTodo className="h-5 w-5 text-primary" />
            <div>
              <h2 className="text-lg font-semibold">
                Recent Testing Tasks
              </h2>
              <p className="text-sm text-muted-foreground">
                Your latest tasks waiting for testing.
              </p>
            </div>
          </div>

          {dashboard?.recentTasks?.length ? (
            <div className="rounded-lg border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dashboard.recentTasks.map((task) => (
                    <TableRow key={task._id}>
                      <TableCell className="min-w-[220px]">
                        <div className="space-y-1">
                          <p className="font-medium">
                            {task.title}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {task.description}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell className="min-w-[180px]">
                        <div className="flex items-center gap-2">
                          <FolderKanban className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">
                            {task.project?.name || "Unknown project"}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={priorityStyle(task.priority)}
                        >
                          {task.priority}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={statusStyle(task.status)}
                        >
                          {task.status}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <span
                          className={`text-sm flex items-center gap-2 whitespace-nowrap ${
                            isOverdue(task.dueDate)
                              ? "text-destructive"
                              : "text-muted-foreground"
                          }`}
                        >
                          <CalendarDays className="h-4 w-4" />
                          {formatDate(task.dueDate)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="py-10 text-center">
              <ListTodo className="h-10 w-10 mx-auto text-muted-foreground/40" />
              <p className="font-medium mt-3">No testing tasks</p>
              <p className="text-sm text-muted-foreground mt-1">
                Your assigned testing tasks will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Bug Reports Table */}
      <Card className="border-border/60">
        <CardContent className="p-5 space-y-5">
          <div className="flex items-center gap-2">
            <Bug className="h-5 w-5 text-rose-500" />
            <div>
              <h2 className="text-lg font-semibold">
                Recent Bug Reports
              </h2>
              <p className="text-sm text-muted-foreground">
                Track the bugs you have reported.
              </p>
            </div>
          </div>

          {dashboard?.recentBugs?.length ? (
            <div className="rounded-lg border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bug</TableHead>
                    <TableHead>Related Task</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reported Date</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dashboard.recentBugs.map((bug) => (
                    <TableRow key={bug._id}>
                      <TableCell className="min-w-[200px]">
                        <div className="space-y-1">
                          <p className="font-medium">
                            {bug.title}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {bug.description}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell className="min-w-[170px]">
                        <div className="space-y-1">
                          <p className="text-sm font-medium">
                            {bug.task?.title || "Task unavailable"}
                          </p>
                          {bug.task?.status && (
                            <Badge
                              variant="outline"
                              className={statusStyle(bug.task.status)}
                            >
                              {bug.task.status}
                            </Badge>
                          )}
                        </div>
                      </TableCell>

                      <TableCell className="min-w-[180px]">
                        <div className="flex items-center gap-2">
                          <FolderKanban className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm">
                            {bug.project?.name || "Unknown project"}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={severityStyle(bug.severity)}
                        >
                          {bug.severity}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={statusStyle(bug.status)}
                        >
                          {bug.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        <span className="text-sm text-muted-foreground">
                          {formatDate(bug.createdAt)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="py-10 text-center">
              <Bug className="h-10 w-10 mx-auto text-muted-foreground/40" />
              <p className="font-medium mt-3">No bug reports yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Bugs reported during testing will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Overview;
