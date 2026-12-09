"use client";

import React from "react";
import {
  Bug,
  Clock3,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  AlertTriangle,
  FolderKanban,
  CalendarDays,
  RefreshCw,
  FileWarning,
} from "lucide-react";
import { format } from "date-fns";

import {
  useGetAllBugByTeamleadAndManager,
  useUpdateBugStatus,
} from "@/hooks/useBugHooks";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Textarea } from "@/components/ui/textarea";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useManageReducer } from "@/hooks/useManageReducer";
import { BugSeverity, BugStatus } from "@/typescript/types/bug.input";
import { BugApiResponse, BugReport } from "@/typescript/interface/bug.interface";
import { toast } from "sonner";

// --------------------------------------------------
// Types
// --------------------------------------------------




const statusConfig: Record<
  BugStatus,
  {
    label: string;
    className: string;
  }
> = {
  pending: {
    label: "Pending",
    className: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  },
  accepted: {
    label: "Accepted",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-500/10 text-red-600 border-red-500/20",
  },
  resolved: {
    label: "Resolved",
    className: "bg-green-500/10 text-green-600 border-green-500/20",
  },
};

const severityConfig: Record<BugSeverity, string> = {
  low: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  critical: "bg-red-500/10 text-red-600 border-red-500/20",
};

const ReportsSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-80" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index}>
            <CardContent className="space-y-3 p-5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-28" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent className="space-y-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-12 w-full" />
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: StatCardProps) => {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>

          <div className={`rounded-lg p-2 ${iconClass}`}>
            <Icon className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-3">
          <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
};

const ReportsClient = ({
  organizationId,
  workspaceId,
}: {
  organizationId: string;
  workspaceId: string;
}) => {
  const {state, dispatch} = useManageReducer()
  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetAllBugByTeamleadAndManager({
      organizationId,
      workspaceId,
    });

  const { mutateAsync: statusMutate, isPending: statusIsPending } =
    useUpdateBugStatus();

  const response = data as BugApiResponse | undefined;

  const bugs = response?.data ?? [];

  const totalBugs = bugs.length;

  const pendingBugs = bugs.filter((bug) => bug.status === "pending").length;

  const acceptedBugs = bugs.filter((bug) => bug.status === "accepted").length;

  const resolvedBugs = bugs.filter((bug) => bug.status === "resolved").length;

  const rejectedBugs = bugs.filter((bug) => bug.status === "rejected").length;

  const handleStatusChange = async (
  bug: BugReport,
  newStatus: "accepted" | "rejected",
  reason?: string
) => {
  try {
    console.log("hello")
    await statusMutate({
      organizationId,
      workspaceId,
      bugId: bug._id,
      status: newStatus,
      projectId: bug.projectId,
      taskId: bug.taskId,
      ...(newStatus === "rejected" && {
        rejectionReason: reason,
      }),
    });

    if (newStatus === "rejected") {
      dispatch({
        type: "SET_OPEN",
        payload: false
      })
      dispatch({
        type: "SET_SELECTED_BUG",
        payload: null
      })
      dispatch({
        type: "SET_IS_REJECTION_REASON",
        payload: ""
      })
      
    }
  } catch (error) {
    // Your mutation hook can handle the error toast.
    console.error("Failed to update bug status:", error);
  }
};

const handleAcceptBug = (bug: BugReport) => {
  handleStatusChange(bug, "accepted");
};

const handleRejectBug = async () => {
  const reason = state.rejectionReason.trim();
  console.log(state.rejectionReason)

  if (!reason) {
    toast.error("Please provide a rejection reason");
    return;
  }
  console.log(state.selectedBug)

  if (!state.selectedBug) return;

  await handleStatusChange(state.selectedBug, "rejected", reason);
};

  if (isLoading) {
    return <ReportsSkeleton />;
  }

  if (isError) {
    return (
      <Card className="border-destructive/30">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <AlertTriangle className="mb-3 h-10 w-10 text-destructive" />

          <h3 className="text-lg font-semibold">Failed to load bug reports</h3>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching bug reports."}
          </p>

          <Button onClick={() => refetch()} variant="outline" className="mt-5">
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-7 pb-8">
      {/* Page Header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <Bug className="h-5 w-5 text-primary" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">Bug Reports</h1>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Review, manage, and track bugs reported by your testing team.
            Monitor bug severity and resolution progress across your workspace.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Statistics */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Bugs"
          value={totalBugs}
          description="All reported bugs"
          icon={Bug}
          iconClass="bg-primary/10 text-primary"
        />

        <StatCard
          title="Pending"
          value={pendingBugs}
          description="Awaiting review"
          icon={Clock3}
          iconClass="bg-yellow-500/10 text-yellow-600"
        />

        <StatCard
          title="Accepted"
          value={acceptedBugs}
          description="Approved for fixing"
          icon={ShieldCheck}
          iconClass="bg-blue-500/10 text-blue-600"
        />

        <StatCard
          title="Resolved"
          value={resolvedBugs}
          description="Successfully resolved"
          icon={CheckCircle2}
          iconClass="bg-green-500/10 text-green-600"
        />

        <StatCard
          title="Rejected"
          value={rejectedBugs}
          description="Rejected bug reports"
          icon={XCircle}
          iconClass="bg-red-500/10 text-red-600"
        />
      </div>

      {/* Bug Reports Table */}

      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <div>
            <CardTitle className="text-lg">All Bug Reports</CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Review reported issues and update their status.
            </p>
          </div>

          <Badge variant="secondary">{totalBugs} Reports</Badge>
        </CardHeader>

        <CardContent>
          {bugs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4">
                <FileWarning className="h-8 w-8 text-muted-foreground" />
              </div>

              <h3 className="mt-4 font-semibold">No bug reports found</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                There are currently no bug reports in this workspace.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bug Details</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reported On</TableHead>
                    <TableHead className="text-right">Update Status</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {bugs.map((bug) => {
                    const currentStatus =
                      statusConfig[bug.status] ?? statusConfig.pending;

                    const currentSeverity =
                      severityConfig[bug.severity] ?? severityConfig.low;

                    return (
                      <TableRow key={bug._id}>
                        {/* Bug Details */}

                        <TableCell className="min-w-[200px]">
                          <div className="space-y-1">
                            <p className="font-medium">{bug.title}</p>

                            <p className="max-w-[220px] truncate text-xs text-muted-foreground">
                              {bug.description}
                            </p>
                          </div>
                        </TableCell>

                        {/* Task */}

                        <TableCell className="min-w-[170px]">
                          <div className="flex items-center gap-2">
                            <FolderKanban className="h-4 w-4 shrink-0 text-muted-foreground" />

                            <span className="text-sm">
                              {bug.task?.title ?? "Task unavailable"}
                            </span>
                          </div>
                        </TableCell>

                        {/* Project */}

                        <TableCell className="min-w-[180px]">
                          <p className="text-sm">
                            {bug.project?.name ?? "Project unavailable"}
                          </p>
                        </TableCell>

                        {/* Severity */}

                        <TableCell>
                          <Badge variant="outline" className={currentSeverity}>
                            {bug.severity}
                          </Badge>
                        </TableCell>

                        {/* Status */}

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={currentStatus.className}
                          >
                            {currentStatus.label}
                          </Badge>
                        </TableCell>

                        {/* Date */}

                        <TableCell className="min-w-[130px]">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays className="h-4 w-4" />

                            {format(new Date(bug.createdAt), "dd MMM yyyy")}
                          </div>
                        </TableCell>

                        {/* Update Status */}

                        <TableCell className="text-right">
                          {bug.status === "pending" ? (
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={statusIsPending}
                                onClick={() => handleAcceptBug(bug)}
                                className="border-green-500/30 text-green-600 hover:bg-green-500/10 hover:text-green-700"
                              >
                                <CheckCircle2 className="mr-1.5 h-4 w-4" />
                                Accept
                              </Button>

                              <Button
                                size="sm"
                                variant="outline"
                                disabled={statusIsPending}
                                onClick={() => {
                                  dispatch({
                                    type: "SET_SELECTED_BUG",
                                    payload: bug
                                  })
                                  dispatch({
                                    type: "SET_IS_REJECTION_REASON",
                                    payload: ""
                                  })
                                  dispatch({
                                    type: "SET_OPEN",
                                    payload: true

                                  });
                                }}
                                className="border-red-500/30 text-red-600 hover:bg-red-500/10 hover:text-red-700"
                              >
                                <XCircle className="mr-1.5 h-4 w-4" />
                                Reject
                              </Button>
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled
                              className="ml-auto cursor-not-allowed opacity-70"
                            >
                              {bug.status === "accepted" && (
                                <>
                                  <CheckCircle2 className="mr-2 h-4 w-4 text-blue-500" />
                                  Accepted
                                </>
                              )}

                              {bug.status === "rejected" && (
                                <>
                                  <XCircle className="mr-2 h-4 w-4 text-red-500" />
                                  Rejected
                                </>
                              )}

                              {bug.status === "resolved" && (
                                <>
                                  <ShieldCheck className="mr-2 h-4 w-4 text-green-500" />
                                  Resolved
                                </>
                              )}
                            </Button>
                          )}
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

<Dialog
  open={state.open}
  onOpenChange={(open) => {
    if (!statusIsPending) {
      dispatch({
        type: "SET_OPEN",
        payload: open
      })
      

      if (!open) {
        dispatch({
        type: "SET_SELECTED_BUG",
        payload: null
      })

      dispatch({
        type: "SET_IS_REJECTION_REASON",
        payload: ""
      })
        
      }
    }
  }}
>
  <DialogContent className="sm:max-w-[480px]">

    <DialogHeader>
      <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-red-500/10">
        <AlertTriangle className="h-5 w-5 text-red-500" />
      </div>

      <DialogTitle>
        Reject Bug Report
      </DialogTitle>

      <DialogDescription>
        You are rejecting this reported bug. Please provide a
        clear reason so the tester understands your decision.
      </DialogDescription>
    </DialogHeader>

    {state.selectedBug && (
      <div className="rounded-lg border bg-muted/40 p-3">
        <p className="text-sm font-semibold">
          {state.selectedBug.title}
        </p>

        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
          {state.selectedBug.description}
        </p>
      </div>
    )}

    <div className="space-y-2">
      <label className="text-sm font-medium">
        Rejection Reason
        <span className="ml-1 text-destructive">*</span>
      </label>

      <Textarea
        placeholder="Explain why this bug report is being rejected..."
        value={state.rejectionReason}
        onChange={(e) => {
          dispatch({
            type: "SET_IS_REJECTION_REASON",
            payload: e.target.value
          })
        }}
        rows={4}
        maxLength={1000}
        disabled={statusIsPending}
        className="resize-none"
      />

      <p className="text-right text-xs text-muted-foreground">
        {state.rejectionReason.length}/1000 characters
      </p>
    </div>

    <DialogFooter>
      <Button
        variant="outline"
        disabled={statusIsPending}
        onClick={() => {
          dispatch({
            type: "SET_OPEN",
            payload: false
          })
        }}
      >
        Cancel
      </Button>

      <Button
        variant="destructive"
        disabled={statusIsPending || !state.rejectionReason.trim()}
        onClick={handleRejectBug}
      >
        {statusIsPending ? (
          <>
            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            Rejecting...
          </>
        ) : (
          <>
            <XCircle className="mr-2 h-4 w-4" />
            Confirm Rejection
          </>
        )}
      </Button>
    </DialogFooter>

  </DialogContent>
</Dialog>

    </div>
    
  );
};

export default ReportsClient;
