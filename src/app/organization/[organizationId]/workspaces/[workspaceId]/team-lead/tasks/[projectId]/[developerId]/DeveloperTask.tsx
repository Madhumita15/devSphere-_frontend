"use client";

import {
  useArchiveTask,
  useGetAllDeveloperTask,
  useUpdateStatusTask,
} from "@/hooks/useOrganizationTaskHooks";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Archive,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  ListTodo,
  Mail,
  Pencil,
  UserRound,
} from "lucide-react";
import { DeveloperTask, TaskStatus } from "@/typescript/types/task.type";
import { useManageReducer } from "@/hooks/useManageReducer";
import TaskDialog from "@/components/tasks/TaskDialog";

const taskStatuses = ["todo", "on-hold"] as const;

const reviewTaskStatuses = [
  "changes-requested",
  "completed",
  "testing",
] as const;

const statusStyles: Record<string, string> = {
  todo: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  "in-progress": "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "in-review": "bg-purple-500/10 text-purple-500 border-purple-500/20",
  "changes-requested": "bg-orange-500/10 text-orange-500 border-orange-500/20",
  testing: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
  "on-hold": "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
};

const priorityStyles: Record<string, string> = {
  low: "bg-slate-500/10 text-slate-500",
  medium: "bg-blue-500/10 text-blue-500",
  high: "bg-orange-500/10 text-orange-500",
  urgent: "bg-red-500/10 text-red-500",
};

const formatLabel = (value: string) =>
  value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const DeveloperTasksPage = ({
  organizationId,
  workspaceId,
  projectId,
  developerId,
}: {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  developerId: string;
}) => {
  const { state, dispatch } = useManageReducer();
  const { data, isLoading, isError, error } = useGetAllDeveloperTask({
    organizationId,
    workspaceId,
    projectId,
    developerId,
  });

  const { isPending: statusIsPending, mutateAsync: statusMutate } =
    useUpdateStatusTask();
  const { isPending: archiveIsPending, mutateAsync: archiveMutate } =
    useArchiveTask();

  const tasks = data?.data || [];

  const developer = tasks[0]?.developer;

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task: DeveloperTask) => task.status === "completed",
  ).length;

  const inProgressTasks = tasks.filter(
    (task: DeveloperTask) => task.status === "in-progress",
  ).length;

  const archivedTasks = tasks.filter(
    (task: DeveloperTask) => task.isArchived,
  ).length;

  const handleStatusChange = async (
    taskId: string,
    status: TaskStatus | null,
  ) => {
    if (status) {
      await statusMutate({
        organizationId,
        workspaceId,
        developerId,
        projectId,
        status,
        taskId,
      });
    }
  };

  const handleEditTask = (taskId: string) => {
    dispatch({
      type: "SET_IS_EDIT",
      payload: taskId,
    });
    dispatch({
      type: "SET_OPEN",
      payload: true,
    });
    dispatch({
      type: "SET_IS_DEVELOPER_ID",
      payload: developerId,
    });
    dispatch({
      type: "SET_IS_PROJECT_ID",
      payload: projectId,
    });
  };

  const handleArchiveTask = async (taskId: string) => {
    await archiveMutate({
      organizationId,
      workspaceId,
      developerId,
      projectId,
      taskId,
    });
  };

  if (isLoading) {
    return (
      <div className="p-6 text-sm text-muted-foreground">
        Loading developer tasks...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 text-sm text-destructive">
        {error?.message || "Failed to fetch developer tasks."}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 gap-2 text-muted-foreground"
        onClick={() => window.history.back()}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Developer Details</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View developer information and manage assigned tasks.
        </p>
      </div>

      {/* Developer Information */}
      {developer && (
        <Card>
          <CardContent className="p-5">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 rounded-xl">
                  <AvatarImage
                    src={developer.profile_image}
                    alt={developer.name}
                  />
                  <AvatarFallback className="rounded-xl text-lg font-semibold">
                    {developer.name?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold">{developer.name}</h2>
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                      Developer
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {developer.email}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <UserRound className="h-3.5 w-3.5" />
                    {developer._id}
                  </div>
                </div>
              </div>

              <Badge variant="outline" className="w-fit">
                Project Developer
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Task Statistics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
              <h3 className="mt-1 text-2xl font-bold">{totalTasks}</h3>
            </div>
            <div className="rounded-lg bg-primary/10 p-3 text-primary">
              <ListTodo className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <h3 className="mt-1 text-2xl font-bold">{inProgressTasks}</h3>
            </div>
            <div className="rounded-lg bg-blue-500/10 p-3 text-blue-500">
              <Clock3 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <h3 className="mt-1 text-2xl font-bold">{completedTasks}</h3>
            </div>
            <div className="rounded-lg bg-green-500/10 p-3 text-green-500">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm text-muted-foreground">Archived</p>
              <h3 className="mt-1 text-2xl font-bold">{archivedTasks}</h3>
            </div>
            <div className="rounded-lg bg-orange-500/10 p-3 text-orange-500">
              <Archive className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <div>
            <CardTitle className="text-lg">Assigned Tasks</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage tasks assigned to {developer?.name || "this developer"}.
            </p>
          </div>

          <Badge variant="secondary">{totalTasks} Tasks</Badge>
        </CardHeader>

        <CardContent className="p-0">
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-55 pl-6">Task Details</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {tasks.length > 0 ? (
                  tasks.map((task: DeveloperTask) => (
                    <TableRow
                      key={task._id}
                      className={task.isArchived ? "opacity-60" : ""}
                    >
                      {/* Task Details */}
                      <TableCell className="py-4 pl-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{task.title}</p>

                            {task.isArchived && (
                              <Badge variant="outline" className="text-xs">
                                Archived
                              </Badge>
                            )}
                          </div>

                          <p className="max-w-[220px] truncate text-xs text-muted-foreground">
                            {task.description}
                          </p>
                        </div>
                      </TableCell>

                      {/* Priority */}
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`border-transparent ${priorityStyles[task.priority] || ""}`}
                        >
                          {formatLabel(task.priority)}
                        </Badge>
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        <Select
                          value={task.status === "in-review" ? "" : task.status}
                          disabled={task.isArchived ||  task.status === "completed" || statusIsPending}
                          onValueChange={(value) =>
                            handleStatusChange(task._id, value as TaskStatus)
                          }
                        >
                          <SelectTrigger
                            className={`h-8 w-44 ${statusStyles[task.status] || ""}`}
                          >
                            <SelectValue
                              placeholder={
                                task.status === "in-review"
                                  ? "Choose review action"
                                  : formatLabel(task.status)
                              }
                            />
                          </SelectTrigger>

                          <SelectContent>
                            {task.status === "in-review"
                              ? reviewTaskStatuses.map((status) => (
                                  <SelectItem key={status} value={status}>
                                    {formatLabel(status)}
                                  </SelectItem>
                                ))
                              : taskStatuses.map((status) => (
                                  <SelectItem key={status} value={status}>
                                    {formatLabel(status)}
                                  </SelectItem>
                                ))}
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Progress */}
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{
                                width: `${task.progress}%`,
                              }}
                            />
                          </div>

                          <span className="text-xs text-muted-foreground">
                            {task.progress}%
                          </span>
                        </div>
                      </TableCell>

                      {/* Start Date */}
                      <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                        {formatDate(task.startDate)}
                      </TableCell>

                      {/* Due Date */}
                      <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                        {formatDate(task.dueDate)}
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="pr-6">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            title="Edit Task"
                            disabled={task.isArchived}
                            onClick={() => handleEditTask(task._id)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            title="Archive Task"
                            disabled={task.isArchived || archiveIsPending}
                            onClick={() => handleArchiveTask(task._id)}
                          >
                            <Archive className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-40 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <ListTodo className="h-8 w-8 text-muted-foreground/50" />
                        <p className="font-medium">No tasks found</p>
                        <p className="text-sm text-muted-foreground">
                          No tasks have been assigned to this developer yet.
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <TaskDialog
        state={state}
        dispatch={dispatch}
        workspaceId={workspaceId}
        organizationId={organizationId}
      />
    </div>
  );
};

export default DeveloperTasksPage;
