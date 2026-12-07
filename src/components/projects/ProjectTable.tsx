"use client";

import {
  CalendarDays,
  CalendarCheck,
  Clock3,
  Flag,
  Pencil,
  Archive,
  FolderKanban,
  Building2,
  AlertCircle,
  Layers3,
  UserPlus,
} from "lucide-react";

import {
  useArchiveProject,
  useGetMyProjects,
  useUpdateProjectStatus,
} from "@/hooks/useOrganizationProjectsHooks";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

import { Skeleton } from "@/components/ui/skeleton";
import { ProjectTablePropsInterface } from "@/typescript/interface/OrganizationProject.interface";
import { useRouter } from "next/navigation";
import { ProjectStatusType } from "@/typescript/types/project.type";

type ProjectStatus =
  | "planning"
  | "active"
  | "on-hold"
  | "cancelled"
  | "completed";

type ProjectPriority = "low" | "medium" | "high" | "urgent";

interface Project {
  _id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  isArchived: boolean;
  workspace?: {
    name: string;
  };
}

type ProjectDateStatusType =
  | "planning"
  | "active"
  | "on-hold"
  | "cancelled"
  | "completed";

const priorityStyles: Record<ProjectPriority, string> = {
  low: "border-muted-foreground/30 bg-muted text-muted-foreground",
  medium: "border-blue-500/30 bg-blue-500/10 text-blue-500",
  high: "border-orange-500/30 bg-orange-500/10 text-orange-500",
  urgent: "border-destructive/30 bg-destructive/10 text-destructive",
};

const statusStyles: Record<ProjectStatus, string> = {
  planning: "border-violet-500/30 bg-violet-500/10 text-violet-500",
  active: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
  "on-hold": "border-amber-500/30 bg-amber-500/10 text-amber-500",
  cancelled: "border-destructive/30 bg-destructive/10 text-destructive",
  completed: "border-blue-500/30 bg-blue-500/10 text-blue-500",
};

const formatDate = (date?: string) => {
  if (!date) return "Not set";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not set";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
};

// Skeleton
const ProjectCardSkeleton = () => (
  <Card className="overflow-hidden border-border/70">
    <CardHeader className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="size-11 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="h-10 w-full" />
    </CardHeader>

    <CardContent className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-[70px] rounded-lg" />
        <Skeleton className="h-[70px] rounded-lg" />
      </div>

      <div className="flex justify-between">
        <Skeleton className="h-8 w-20 rounded-full" />
        <Skeleton className="h-9 w-32 rounded-md" />
      </div>

      <div className="flex gap-2 border-t pt-4">
        <Skeleton className="h-9 flex-1" />
        <Skeleton className="h-9 w-24" />
      </div>
    </CardContent>
  </Card>
);

const ProjectTable = ({
  organizationId,
  workspaceId,
  dispatch,
}: ProjectTablePropsInterface) => {
  const { data, isLoading, isError, error } = useGetMyProjects({
    organizationId,
    workspaceId,
  });
  const { mutateAsync: statusMutateAsync, isPending: statusIsPending } =
    useUpdateProjectStatus();
  const { mutateAsync: archiveMutateAsync, isPending: archiveIsPending } =
    useArchiveProject();
  const router = useRouter();

  // Adjust this according to your actual API response.
  const projects: Project[] = data?.data ?? [];

  // Loading
  if (isLoading) {
    return (
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-56" />
          </div>
          <Skeleton className="h-5 w-20" />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProjectCardSkeleton key={index} />
          ))}
        </div>
      </section>
    );
  }

  // Error
  if (isError) {
    return (
      <Card className="border-destructive/30">
        <CardContent className="flex min-h-[260px] flex-col items-center justify-center text-center">
          <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
            <AlertCircle className="size-6" />
          </div>

          <h3 className="font-semibold">Unable to load projects</h3>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching projects."}
          </p>
        </CardContent>
      </Card>
    );
  }

  // Empty
  if (!projects.length) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex min-h-[280px] flex-col items-center justify-center text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <FolderKanban className="size-7" />
          </div>

          <h3 className="font-semibold">No projects found</h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            There are no projects available in this workspace yet. Create your
            first project to get started.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <Layers3 className="size-5 text-primary" />
            Projects
          </h2>

          <p className="text-sm text-muted-foreground">
            Manage and track your workspace projects.
          </p>
        </div>

        <Badge variant="secondary" className="px-3 py-1">
          {projects.length} Projects
        </Badge>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => {
          const isDisabled =
            project.status === "cancelled" ||
            project.status === "completed" ||
            project.isArchived;
          return (
            <Card
              key={project._id}
              className="group relative overflow-hidden border-border/70 bg-card shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              {/* Top accent */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />

              <CardHeader className="space-y-4 pb-3 pt-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <FolderKanban className="size-5" />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <CardTitle className="truncate text-base font-semibold">
                        {project.name}
                      </CardTitle>

                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2 className="size-3.5" />
                        {project.workspace?.name || "Workspace"}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className={`shrink-0 capitalize ${priorityStyles[project.priority]}`}
                  >
                    <Flag className="mr-1 size-3" />
                    {project.priority}
                  </Badge>
                </div>

                <CardDescription className="line-clamp-2 min-h-10 text-sm leading-5">
                  {project.description || "No description provided."}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2 rounded-lg border border-border/70 bg-muted/30 p-3">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <CalendarDays className="size-3.5 text-primary" />
                      Start Date
                    </p>

                    <p className="text-sm font-semibold">
                      {formatDate(project.startDate)}
                    </p>
                  </div>

                  <div className="space-y-2 rounded-lg border border-border/70 bg-muted/30 p-3">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <CalendarCheck className="size-3.5 text-primary" />
                      End Date
                    </p>

                    <p className="text-sm font-semibold">
                      {formatDate(project.endDate)}
                    </p>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      Project Status
                    </p>

                    <Badge
                      variant="outline"
                      className={`capitalize ${statusStyles[project.status]}`}
                    >
                      <Clock3 className="mr-1 size-3" />
                      {project.status.replace("-", " ")}
                    </Badge>
                  </div>

                  <Select
                    value={project.status || statusIsPending}
                    onValueChange={async (value) => {
                      await statusMutateAsync({
                        status: value as ProjectStatusType,
                        organizationId,
                        workspaceId,
                        projectId: project._id,
                      });
                    }}
                    disabled={isDisabled}
                  >
                    <SelectTrigger className="h-9 w-[135px] text-xs">
                      <SelectValue placeholder="Change status" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="planning">Planning</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="on-hold">On Hold</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 border-t border-border/70 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-2 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
                    disabled={isDisabled}
                    onClick={() => {
                      dispatch({
                        type: "SET_IS_EDIT",
                        payload: project._id,
                      });
                      dispatch({
                        type: "SET_OPEN",
                        payload: true,
                      });
                    }}
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 cursor-pointer border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    disabled={project.isArchived || archiveIsPending}
                    onClick={async () =>
                      await archiveMutateAsync({
                        organizationId,
                        workspaceId,
                        projectId: project._id,
                      })
                    }
                  >
                    <Archive className="size-3.5" />
                    Archive
                  </Button>

                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1 cursor-pointer gap-2 shadow-sm shadow-primary/20 hover:shadow-md hover:shadow-primary/20"
                    disabled={isDisabled}
                    onClick={() =>
                      router.push(
                        `/organization/${organizationId}/workspaces/${workspaceId}/project-manager/projects/${project._id}`,
                      )
                    }
                  >
                    <UserPlus className="size-3.5" />
                    Add Member
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectTable;
