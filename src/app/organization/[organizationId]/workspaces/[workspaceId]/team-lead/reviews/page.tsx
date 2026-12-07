"use client";
import { useParams } from "next/navigation";
import { useGetInReviewTasks, useUpdateStatusTask } from "@/hooks/useOrganizationTaskHooks";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

import {
  ClipboardCheck,
  Clock3,
  CalendarDays,
  FolderKanban,
  UserRound,
  AlertCircle,
  CheckCircle2,
  MessageSquareText,
  FlaskConical,
} from "lucide-react";

type ReviewDecision = "changes-requested" | "completed" | "testing";

interface ReviewDeveloper {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

interface ReviewProject {
  _id: string;
  name: string;
  description: string;
  status: string;
}

interface InReviewTask {
  _id: string;
  organizationId: string;
  workspaceId: string;
  projectId: string;
  assignedBy: string;
  assignedTo: ReviewDeveloper;
  title: string;
  description: string;
  status: string;
  priority: "low" | "medium" | "high" | "urgent";
  progress: number;
  startDate: string;
  dueDate: string;
  completedAt: string | null;
  reviewedBy: string | null;
  reviewComment: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  project: ReviewProject;
}



const formatDate = (date?: string) => {
  if (!date) return "Not specified";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const priorityStyles: Record<string, string> = {
  low: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  medium: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  urgent: "bg-red-500/10 text-red-500 border-red-500/20",
};



const ReviewSkeleton = () => (
  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: 3 }).map((_, index) => (
      <Card key={index} className="border-border/60">
        <CardHeader className="space-y-3">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </CardHeader>
        <CardContent className="space-y-5">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    ))}
  </div>
);


const Reviews = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const { data, isLoading, isError, error } = useGetInReviewTasks({
    organizationId,
    workspaceId,
  });
  const {mutateAsync:statusMutate, isPending:statusIsPending} = useUpdateStatusTask()


  const tasks: InReviewTask[] = data?.data ?? [];

 const handleStatusChange = async(
  taskId: string,
  status: ReviewDecision,
  projectId: string,
  developerId: string
) => {
    await statusMutate({organizationId, workspaceId, taskId, status, projectId, developerId})
  
};



  if (isLoading) {
    return (
      <div className="space-y-6 p-4 md:p-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-4 w-72" />
        </div>
        <ReviewSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-87.5 flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="rounded-full bg-red-500/10 p-4">
          <AlertCircle className="h-8 w-8 text-red-500" />
        </div>
        <h2 className="text-lg font-semibold">Unable to load review tasks</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          {error instanceof Error
            ? error.message
            : "Something went wrong while fetching your review tasks."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 p-4 md:p-6">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <ClipboardCheck className="h-5 w-5 text-primary" />
            </div>
            <Badge variant="outline" className="text-xs">
              Team Lead
            </Badge>
          </div>

          <h1 className="text-2xl font-bold tracking-tight">Review Tasks</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Review submitted work and decide whether to approve or request
            changes from your developers.
          </p>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-border/60">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Total In Review
              </p>
              <h2 className="mt-2 text-3xl font-bold tabular-nums">
                {tasks.length}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Tasks waiting for your decision
              </p>
            </div>
            <div className="rounded-xl bg-orange-500/10 p-3">
              <Clock3 className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Pending Decisions
              </p>
              <h2 className="mt-2 text-3xl font-bold tabular-nums">
                {tasks.length}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Submitted by developers
              </p>
            </div>
            <div className="rounded-xl bg-primary/10 p-3">
              <MessageSquareText className="h-6 w-6 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Review Status
              </p>
              <h2 className="mt-2 text-3xl font-bold">
                {tasks.length > 0 ? "Pending" : "Clear"}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {tasks.length > 0
                  ? "Your attention is required"
                  : "No pending reviews"}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TASK LIST */}

      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">Submitted Tasks</h2>
            <p className="text-sm text-muted-foreground">
              Review each submission and choose your decision.
            </p>
          </div>

          <Badge variant="secondary" className="w-fit">
            {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
          </Badge>
        </div>

        {tasks.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex min-h-70 flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-muted p-4">
                <ClipboardCheck className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">
                No tasks waiting for review
              </h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                When your developers submit their tasks for review, they will
                appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
              <Card
                key={task._id}
                className="group flex flex-col overflow-hidden border-border/60 transition-all hover:border-primary/40 hover:shadow-md"
              >
                {/* CARD HEADER */}

                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className="border-orange-500/20 bg-orange-500/10 text-orange-600"
                    >
                      In Review
                    </Badge>

                    <Badge
                      variant="outline"
                      className={priorityStyles[task.priority] || ""}
                    >
                      {task.priority}
                    </Badge>
                  </div>

                  <div>
                    <CardTitle className="text-base leading-6">
                      {task.title}
                    </CardTitle>
                    <CardDescription className="mt-2 line-clamp-3 leading-relaxed">
                      {task.description}
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-5">
                  {/* PROJECT */}

                  <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-3">
                    <FolderKanban className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Project</p>
                      <p className="truncate text-sm font-medium">
                        {task.project?.name || "Unknown project"}
                      </p>
                      <Badge variant="secondary" className="mt-1 text-[10px]">
                        {task.project?.status || "Unknown"}
                      </Badge>
                    </div>
                  </div>

                  {/* DEVELOPER */}

                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border">
                      <AvatarImage
                        src={task.assignedTo?.profile_image}
                        alt={task.assignedTo?.name}
                      />
                      <AvatarFallback>
                        {task.assignedTo?.name
                          ?.split(" ")
                          .map((word) => word[0])
                          .join("")
                          .slice(0, 2) || "NA"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">
                        Submitted by
                      </p>
                      <p className="truncate text-sm font-semibold">
                        {task.assignedTo?.name || "Unknown developer"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {task.assignedTo?.email}
                      </p>
                    </div>
                    <UserRound className="h-4 w-4 text-muted-foreground" />
                  </div>

                  {/* DATES */}

                  <div className="grid grid-cols-2 gap-3 rounded-lg border p-3">
                    <div>
                      <div className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        Start Date
                      </div>
                      <p className="text-xs font-medium">
                        {formatDate(task.startDate)}
                      </p>
                    </div>

                    <div>
                      <div className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock3 className="h-3.5 w-3.5" />
                        Due Date
                      </div>
                      <p className="text-xs font-medium">
                        {formatDate(task.dueDate)}
                      </p>
                    </div>
                  </div>

                  {/* PROGRESS */}

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">
                        Task Progress
                      </span>
                      <span className="font-semibold">{task.progress}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, task.progress || 0),
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-auto space-y-3 border-t pt-4">
                    <p className="text-sm font-semibold">Review Decision</p>

                    <Select
                    disabled={statusIsPending}
                      onValueChange={(value) =>
                        handleStatusChange(
                          task._id,
                          value as ReviewDecision,
                          task.projectId,
                          task.assignedTo._id
                        )
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Update task status" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="testing">
                          <span className="flex items-center gap-2">
                            <FlaskConical className="h-4 w-4 text-blue-500" />
                            Testing
                          </span>
                        </SelectItem>

                        <SelectItem value="changes-requested">
                          <span className="flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-orange-500" />
                            Request Changes
                          </span>
                        </SelectItem>

                        <SelectItem value="completed">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            Approve & Complete
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3 text-[11px] text-muted-foreground">
                    <span>Last updated</span>
                    <span>{formatDate(task.updatedAt)}</span>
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

export default Reviews;
