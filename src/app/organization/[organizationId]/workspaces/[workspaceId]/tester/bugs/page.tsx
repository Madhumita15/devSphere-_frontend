
"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  Bug,
  CheckCircle2,
  Clock,
  CircleCheck,
  FolderKanban,
  AlertCircle,
} from "lucide-react";

import { useGetAllBugByTester } from "@/hooks/useBugHooks";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

type BugReport = {
  _id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "pending" | "resolved" | "completed";
  createdAt: string;
  task: {
    _id: string;
    title: string;
    description: string;
    status: string;
    priority: string;
  };
  project: {
    _id: string;
    name: string;
    description: string;
    status: string;
  };
};

const Bugs = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const { data, isLoading, isError, error } =
    useGetAllBugByTester({ organizationId, workspaceId });

  const bugs: BugReport[] = data?.data ?? [];

  // Statistics
  const totalBugs = bugs.length;

  const totalPending = bugs.filter(
    (bug) => bug.status === "pending"
  ).length;

  const totalResolved = bugs.filter(
    (bug) => bug.status === "resolved"
  ).length;

  const totalCompleted = bugs.filter(
    (bug) => bug.status === "completed"
  ).length;

  const stats = [
    {
      title: "Total Bugs",
      value: totalBugs,
      icon: Bug,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Pending",
      value: totalPending,
      icon: Clock,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      title: "Resolved",
      value: totalResolved,
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "Completed",
      value: totalCompleted,
      icon: CircleCheck,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "high":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      default:
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "completed":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-4 w-80" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index}>
              <CardContent className="p-5 space-y-3">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-9 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index}>
              <CardContent className="p-5 space-y-4">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-8 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <AlertCircle className="h-10 w-10 text-destructive" />
        <h2 className="text-lg font-semibold">Failed to load bug reports</h2>
        <p className="text-sm text-muted-foreground">
          {error?.message || "Something went wrong while fetching bugs."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3">
            <Bug className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Bug Reports
            </h1>
            <p className="text-sm text-muted-foreground">
              Track and monitor all bugs reported by you across your workspace.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} className="border-border/60">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {stat.title}
                    </p>
                    <h2 className="text-3xl font-bold tabular-nums">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Bug Reports */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Reported Bugs</h2>
            <p className="text-sm text-muted-foreground">
              {totalBugs} bug reports found
            </p>
          </div>
        </div>

        {bugs.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <Bug className="h-12 w-12 text-muted-foreground/50 mb-3" />
              <h3 className="font-semibold text-lg">No bug reports yet</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Your reported bugs will appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {bugs.map((bug) => (
              <Card
                key={bug._id}
                className="border-border/60 hover:border-primary/40 transition-colors"
              >
                <CardContent className="p-5 space-y-4">
                  {/* Bug title and badges */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-semibold text-base">
                        {bug.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Reported on{" "}
                        {new Date(bug.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-end gap-2 shrink-0">
                      <Badge
                        variant="outline"
                        className={getSeverityColor(bug.severity)}
                      >
                        {bug.severity}
                      </Badge>

                      <Badge
                        variant="outline"
                        className={getStatusColor(bug.status)}
                      >
                        {bug.status}
                      </Badge>
                    </div>
                  </div>

                  {/* Bug description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {bug.description}
                  </p>

                  {/* Task information */}
                  <div className="rounded-lg bg-muted/50 p-3 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4" />
                      Related Task
                    </div>

                    <p className="text-sm font-medium">
                      {bug.task?.title || "Task unavailable"}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {bug.task?.status && (
                        <Badge variant="secondary" className="text-xs">
                          Task: {bug.task.status}
                        </Badge>
                      )}
                      {bug.task?.priority && (
                        <Badge variant="secondary" className="text-xs">
                          Priority: {bug.task.priority}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Project information */}
                  <div className="flex items-start gap-3 pt-1">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <FolderKanban className="h-4 w-4 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        Project
                      </p>
                      <p className="text-sm font-medium">
                        {bug.project?.name || "Project unavailable"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Project Status: {bug.project?.status || "N/A"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bugs;
