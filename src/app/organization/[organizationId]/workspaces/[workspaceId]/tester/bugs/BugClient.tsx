"use client";
import {
  Bug,
  CheckCircle2,
  Clock,
  CircleCheck,
  FolderKanban,
  AlertCircle,
  ShieldCheck,
  XCircle,
  CalendarDays,
  ArrowUpRight,
  RefreshCw,
  LockKeyhole,
} from "lucide-react";

import { useUpdateBugStatus } from "@/hooks/useBugHooks";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { useGetAllBugByTester } from "@/hooks/useBugHooks";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

type BugStatus = "pending" | "accepted" | "rejected" | "resolved";

type BugReport = {
  _id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  status: BugStatus;
  taskId: string;
  projectId: string;
  rejectionReason?: string;
  reviewComment?: string;
  reviewedAt?: string | null;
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

const BugClient = ({
  organizationId,
  workspaceId,
}: {
  organizationId: string;
  workspaceId: string;
}) => {
  const { data, isLoading, isError, error } = useGetAllBugByTester({
    organizationId,
    workspaceId,
  });
  const { mutateAsync: statusMutate, isPending: statusIsPending } =
    useUpdateBugStatus();

  const bugs: BugReport[] = data?.data ?? [];

  const handleResolveBug = async (bug: BugReport) => {
    if (bug.status !== "accepted") {
      toast.error("Only accepted bugs can be resolved");
      return;
    }

    if (bug.task?.status !== "testing") {
      toast.error("Task is not available for testing yet");
      return;
    }

    try {
      await statusMutate({
        organizationId,
        workspaceId,
        bugId: bug._id,
        projectId: bug.projectId,
        taskId: bug.taskId,
        status: "resolved",
      });
    } catch (error) {
      console.error("Failed to resolve bug:", error);
    }
  };

  const totalBugs = bugs.length;

  const totalPending = bugs.filter((bug) => bug.status === "pending").length;

  const totalAccepted = bugs.filter((bug) => bug.status === "accepted").length;

  const totalRejected = bugs.filter((bug) => bug.status === "rejected").length;

  const totalResolved = bugs.filter((bug) => bug.status === "resolved").length;

  const stats = [
    {
      title: "Total Reports",
      value: totalBugs,
      icon: Bug,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Awaiting Review",
      value: totalPending,
      icon: Clock,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      title: "Accepted",
      value: totalAccepted,
      icon: ShieldCheck,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Rejected",
      value: totalRejected,
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
    {
      title: "Resolved",
      value: totalResolved,
      icon: CircleCheck,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 text-red-500 border-red-500/20";

      case "high":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";

      case "medium":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";

      default:
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    }
  };

  const getSeverityBorder = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-l-red-500";

      case "high":
        return "border-l-orange-500";

      case "medium":
        return "border-l-yellow-500";

      default:
        return "border-l-blue-500";
    }
  };

  const getStatusColor = (status: BugStatus) => {
    switch (status) {
      case "accepted":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";

      case "rejected":
        return "bg-red-500/10 text-red-500 border-red-500/20";

      case "resolved":
        return "bg-green-500/10 text-green-500 border-green-500/20";

      default:
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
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
            <h1 className="text-2xl font-bold tracking-tight">Bug Reports</h1>
            <p className="text-sm text-muted-foreground">
              Track and monitor all bugs reported by you across your workspace.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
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
            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
              <div className="rounded-2xl bg-muted p-5">
                <Bug className="h-10 w-10 text-muted-foreground/50" />
              </div>

              <h3 className="mt-5 text-lg font-semibold">No bug reports yet</h3>

              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Bugs reported by you will appear here. You can track review
                decisions and verify fixes from this page.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-5 2xl:grid-cols-2">
            {bugs.map((bug) => {
              const canResolve =
                bug.status === "accepted" && bug.task?.status === "testing";

              const statusLabel: Record<BugStatus, string> = {
                pending: "Awaiting Review",
                accepted: "Accepted",
                rejected: "Rejected",
                resolved: "Resolved",
              };

              const actionLabel =
                bug.status === "pending"
                  ? "Waiting for team lead review"
                  : bug.status === "rejected"
                    ? "This bug was rejected"
                    : bug.status === "resolved"
                      ? "Bug successfully resolved"
                      : bug.task?.status !== "testing"
                        ? "Waiting for task to return to testing"
                        : "Ready for verification";

              return (
                <Card
                  key={bug._id}
                  className={`group overflow-hidden border border-border/70 border-l-4 ${getSeverityBorder(
                    bug.severity,
                  )} shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <CardContent className="space-y-5 p-5 sm:p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="rounded-xl bg-primary/10 p-2.5">
                          <Bug className="h-5 w-5 text-primary" />
                        </div>

                        <div className="min-w-0 space-y-1">
                          <h3 className="font-semibold leading-snug">
                            {bug.title}
                          </h3>

                          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5" />
                            Reported on{" "}
                            {new Date(bug.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <Badge
                          variant="outline"
                          className={getSeverityColor(bug.severity)}
                        >
                          {bug.severity.toUpperCase()}
                        </Badge>

                        <Badge
                          variant="outline"
                          className={getStatusColor(bug.status)}
                        >
                          {statusLabel[bug.status]}
                        </Badge>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="rounded-xl bg-muted/40 p-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Bug Description
                      </p>

                      <p className="text-sm leading-relaxed text-foreground/80">
                        {bug.description}
                      </p>
                    </div>

                    {/* Rejection reason */}
                    {bug.status === "rejected" && (
                      <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-red-500">
                          <XCircle className="h-4 w-4" />
                          Team Lead Feedback
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {bug.rejectionReason ||
                            bug.reviewComment ||
                            "No rejection reason was provided."}
                        </p>
                      </div>
                    )}

                    {/* Task information */}
                    <div className="rounded-xl border border-border/70 p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FolderKanban className="h-4 w-4 text-primary" />
                          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Related Task
                          </span>
                        </div>

                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                      </div>

                      <p className="font-medium">
                        {bug.task?.title || "Task unavailable"}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {bug.task?.status && (
                          <Badge variant="secondary" className="text-xs">
                            Task: {bug.task.status.replaceAll("-", " ")}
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
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-2.5">
                        <FolderKanban className="h-4 w-4 text-primary" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Project</p>

                        <p className="truncate text-sm font-medium">
                          {bug.project?.name || "Project unavailable"}
                        </p>
                      </div>
                    </div>

                    {/* Resolution action */}
                    <div className="space-y-3 border-t border-border/70 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold">
                            Verification Action
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {actionLabel}
                          </p>
                        </div>

                        {bug.status === "resolved" && (
                          <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/10">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Verified
                          </Badge>
                        )}
                      </div>

                      <Button
                        className="w-full"
                        variant={canResolve ? "default" : "outline"}
                        disabled={!canResolve || statusIsPending}
                        onClick={() => handleResolveBug(bug)}
                      >
                        {statusIsPending ? (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                            Updating Bug...
                          </>
                        ) : bug.status === "resolved" ? (
                          <>
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            Bug Resolved
                          </>
                        ) : canResolve ? (
                          <>
                            <ShieldCheck className="mr-2 h-4 w-4" />
                            Resolve Bug
                          </>
                        ) : (
                          <>
                            <LockKeyhole className="mr-2 h-4 w-4" />
                            {bug.status === "rejected"
                              ? "Rejected - No Action Required"
                              : bug.status === "pending"
                                ? "Awaiting Review"
                                : "Waiting for Testing"}
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BugClient;
