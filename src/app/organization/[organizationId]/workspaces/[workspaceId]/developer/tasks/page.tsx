"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import {
  useGetMyDeveloperTask,
  useUpdateStatusTask,
} from "@/hooks/useOrganizationTaskHooks";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ClipboardList,
  Clock3,
  Eye,
  FileCheck2,
  RefreshCcw,
  AlertCircle,
  CalendarDays,
} from "lucide-react";
import { useManageReducer } from "@/hooks/useManageReducer";
import TaskDetailsDialog from "@/components/tasks/TaskDetailsDialog";

type TaskStatus =
  | "todo"
  | "in-progress"
  | "in-review"
  | "changes-requested"
  | "testing"
  | "completed"
  | "on-hold";

interface DeveloperTask {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high" | "urgent";
  progress: number;
  startDate: string;
  assignedTo: string;
  dueDate: string;
  project: {
    _id: string;
    name: string;
  };
}

const statusStyles: Record<TaskStatus, string> = {
  todo: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  "in-progress": "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "in-review": "bg-purple-500/10 text-purple-500 border-purple-500/20",
  "changes-requested": "bg-orange-500/10 text-orange-500 border-orange-500/20",
  testing: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  completed: "bg-green-500/10 text-green-600 border-green-500/20",
  "on-hold": "bg-red-500/10 text-red-500 border-red-500/20",
};

const priorityStyles = {
  low: "text-slate-500 bg-slate-500/10",
  medium: "text-blue-500 bg-blue-500/10",
  high: "text-orange-500 bg-orange-500/10",
  urgent: "text-red-500 bg-red-500/10",
};

const statusLabels: Record<TaskStatus, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  "in-review": "In Review",
  "changes-requested": "Changes Requested",
  testing: "Testing",
  completed: "Completed",
  "on-hold": "On Hold",
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const Task = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();
  const { mutateAsync: statusMutate, isPending: statusIsPending } =
    useUpdateStatusTask();
  const { data, isLoading, error, isError } = useGetMyDeveloperTask({
    organizationId,
    workspaceId,
  });
  const { state, dispatch } = useManageReducer();

  // Adjust this according to your query response structure.
  const tasks: DeveloperTask[] = data?.data ?? [];

  const stats = useMemo(
    () => ({
      total: tasks.length,
      inProgress: tasks.filter((task) => task.status === "in-progress").length,
      inReview: tasks.filter((task) => task.status === "in-review").length,
      changesRequested: tasks.filter(
        (task) => task.status === "changes-requested",
      ).length,
    }),
    [tasks],
  );

  const getAvailableStatuses = (status: TaskStatus): TaskStatus[] => {
    switch (status) {
      case "todo":
      case "changes-requested":
        return ["in-progress"];

      case "in-progress":
        return ["in-progress", "in-review"];

      case "in-review":
      case "testing":
      case "completed":
      case "on-hold":
        return [status];

      default:
        return [status];
    }
  };

  const handleStatusChange = (task: DeveloperTask, value: TaskStatus) => {
    if (value === task.status) return;

    statusMutate({
      organizationId,
      workspaceId,
      taskId: task._id,
      status: value,
      projectId: task.project._id,
      developerId: task.assignedTo,
    });
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-5">
        <div className="h-8 w-56 bg-muted animate-pulse rounded" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
        <div className="h-72 rounded-xl bg-muted animate-pulse" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="py-10 text-center">
            <AlertCircle className="mx-auto mb-3 text-destructive" />
            <p className="font-semibold">Failed to load tasks</p>
            <p className="text-sm text-muted-foreground mt-1">
              {error?.message || "Something went wrong."}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const summaryCards = [
    {
      title: "Total Tasks",
      value: stats.total,
      icon: ClipboardList,
      description: "All assigned tasks",
      color: "text-primary",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: RefreshCcw,
      description: "Currently working",
      color: "text-blue-500",
    },
    {
      title: "In Review",
      value: stats.inReview,
      icon: FileCheck2,
      description: "Waiting for review",
      color: "text-purple-500",
    },
    {
      title: "Changes Requested",
      value: stats.changesRequested,
      icon: Clock3,
      description: "Requires modifications",
      color: "text-orange-500",
    },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <ClipboardList className="size-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight">My Tasks</h1>
        </div>

        <p className="text-sm text-muted-foreground max-w-2xl">
          Manage your assigned tasks, track your progress, and submit completed
          work for team lead review.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.title} className="border-border/70">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    {item.title}
                  </p>
                  <Icon className={`size-5 ${item.color}`} />
                </div>

                <div className="mt-3">
                  <h2 className="text-3xl font-bold tabular-nums">
                    {item.value}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Task Table */}
      <Card className="border-border/70">
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <div>
            <CardTitle className="text-lg">Assigned Tasks</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              View and manage all your assigned tasks.
            </p>
          </div>

          <Badge variant="secondary">{tasks.length} Tasks</Badge>
        </CardHeader>

        <CardContent>
          {tasks.length === 0 ? (
            <div className="py-14 text-center">
              <ClipboardList className="size-10 mx-auto text-muted-foreground mb-3" />
              <h3 className="font-semibold">No tasks assigned</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Your assigned tasks will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {tasks.map((task) => {
                    return (
                      <TableRow key={task._id}>
                        <TableCell className="min-w-52.5">
                          <div className="space-y-1">
                            <p className="font-medium">{task.title}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1 max-w-55">
                              {task.description}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell className="min-w-40">
                          <span className="text-sm">
                            {task.project?.name || "N/A"}
                          </span>
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`capitalize border-0 ${priorityStyles[task.priority]}`}
                          >
                            {task.priority}
                          </Badge>
                        </TableCell>

                        <TableCell className="min-w-43.75">
                          <Select
                            value={task.status}
                            onValueChange={(value) =>
                              handleStatusChange(task, value as TaskStatus)
                            }
                            disabled={
                              task.status === "in-review" ||
                              task.status === "testing" ||
                              task.status === "completed" ||
                              task.status === "on-hold" || statusIsPending
                            }
                          >
                            <SelectTrigger className="h-9 w-41.25">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>

                            <SelectContent>
                              {task.status === "todo" ||
                              task.status === "changes-requested" ? (
                                <SelectItem value="in-progress">
                                  In Progress
                                </SelectItem>
                              ) : task.status === "in-progress" ? (
                                <>
                                  <SelectItem value="in-progress">
                                    In Progress
                                  </SelectItem>
                                  <SelectItem value="in-review">
                                    In Review
                                  </SelectItem>
                                </>
                              ) : (
                                <SelectItem value={task.status}>
                                  {statusLabels[task.status]}
                                </SelectItem>
                              )}
                            </SelectContent>
                          </Select>
                        </TableCell>

                        <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                          <CalendarDays className="inline size-3.5 mr-1" />
                          {formatDate(task.startDate)}
                        </TableCell>

                        <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                          {formatDate(task.dueDate)}
                        </TableCell>

                        <TableCell className="text-right">
                          <Button
                            onClick={() => {
                              dispatch({
                                type: "SET_OPEN",
                                payload: true,
                              });
                              dispatch({
                                type: "SET_OPEN_BYID",
                                payload: task._id,
                              });
                              dispatch({
                                type: "SET_IS_PROJECT_ID",
                                payload: task.project._id,
                              });
                            }}
                            className={"flex gap-2"}
                            size="sm"
                            variant="outline"
                          >
                            <Eye className="size-4 mr-1" />
                            View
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
      <TaskDetailsDialog
        state={state}
        dispatch={dispatch}
        workspaceId={workspaceId}
        organizationId={organizationId}
      />
    </div>
  );
};

export default Task;
