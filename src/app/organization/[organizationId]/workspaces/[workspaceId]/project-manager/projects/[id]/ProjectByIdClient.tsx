"use client";

import React from "react";
import { format } from "date-fns";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  Clock3,
  FolderKanban,
  Flag,
  Plus,
  RefreshCw,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { useGetProjectById } from "@/hooks/useOrganizationProjectsHooks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ProjectMemberDialog from "@/components/projects/ProjectMemberDialog";
import ProjectMemberTable from "@/components/projects/ProjectMemberTable";
import { useManageReducer } from "@/hooks/useManageReducer";


interface ProjectByIdClinetProps {
  projectId: string;
  workspaceId: string;
  organizationId: string;
}

const statusStyles: Record<string, string> = {
  planning: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  "on-hold": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
};

const priorityStyles: Record<string, string> = {
  low: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  urgent: "bg-red-500/10 text-red-500 border-red-500/20",
};

const ProjectByIdClient: React.FC<ProjectByIdClinetProps> = ({
  projectId,
  workspaceId,
  organizationId,
}) => {
  const router = useRouter();
  const {state, dispatch} = useManageReducer()

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetProjectById({
    projectId,
    workspaceId,
    organizationId,
  });

  const project = data?.data;

  // Loading State
  if (isLoading) {
    return (
      <div className="space-y-7 pb-8">
        <div className="space-y-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-9 w-72" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-xl" />
          ))}
        </div>

        <Skeleton className="h-40 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
          <AlertCircle className="size-7 text-destructive" />
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Unable to load project
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            {error?.message || "Something went wrong while fetching project details."}
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
          className="gap-2"
        >
          <RefreshCw className={`size-4 ${isFetching ? "animate-spin" : ""}`} />
          Try Again
        </Button>
      </div>
    );
  }

  // Empty State
  if (!project) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-3 text-center">
        <FolderKanban className="size-12 text-muted-foreground" />
        <h2 className="text-lg font-semibold">Project not found</h2>
        <p className="text-sm text-muted-foreground">
          This project may have been deleted or is no longer available.
        </p>
        <Button variant="outline" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  const formattedDate = (date?: string) => {
    if (!date) return "Not specified";

    return format(new Date(date), "dd MMM yyyy");
  };

  const status = project.status?.toLowerCase();
  const priority = project.priority?.toLowerCase();

  return (
    <div className="space-y-7 pb-8">

      {/* Breadcrumb and Header */}
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="-ml-2 gap-2 text-muted-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="gap-1.5">
                <FolderKanban className="size-3" />
                Project
              </Badge>

              <Badge
                variant="outline"
                className={statusStyles[status] || ""}
              >
                {project.status}
              </Badge>
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {project.name}
            </h1>

            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              {project.description || "No project description available."}
            </p>
          </div>

          <Badge
            variant="outline"
            className={`w-fit gap-1.5 px-3 py-1.5 capitalize ${priorityStyles[priority] || ""}`}
          >
            <Flag className="size-3.5" />
            {project.priority} Priority
          </Badge>
        </div>
      </div>

      {/* Project Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <Card className="border-border bg-card shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <CalendarDays className="size-5 text-primary" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-xs text-muted-foreground">Start Date</p>
              <p className="font-semibold">
                {formattedDate(project.startDate)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-orange-500/10">
              <Clock3 className="size-5 text-orange-500" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-xs text-muted-foreground">End Date</p>
              <p className="font-semibold">
                {formattedDate(project.endDate)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-none sm:col-span-2 lg:col-span-1">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-green-500/10">
              <Users className="size-5 text-green-500" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-xs text-muted-foreground">Project Team</p>
              <p className="font-semibold">Manage Members</p>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Project Information */}
      <Card className="border-border bg-card shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FolderKanban className="size-4 text-primary" />
            Project Information
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Project Name</p>
              <p className="text-sm font-medium">{project.name}</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Created On</p>
              <p className="text-sm font-medium">
                {formattedDate(project.createdAt)}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Last Updated</p>
              <p className="text-sm font-medium">
                {formattedDate(project.updatedAt)}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Project Status</p>
              <Badge
                variant="outline"
                className={`capitalize ${statusStyles[status] || ""}`}
              >
                {project.status}
              </Badge>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Priority</p>
              <Badge
                variant="outline"
                className={`capitalize ${priorityStyles[priority] || ""}`}
              >
                {project.priority}
              </Badge>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Project ID</p>
              <p className="break-all font-mono text-xs text-muted-foreground">
                {project._id}
              </p>
            </div>

          </div>
        </CardContent>
      </Card>

      {/* Project Members */}
      <Card className="border-border bg-card shadow-none">
        <CardHeader>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="size-4 text-primary" />
                Project Members
              </CardTitle>

              <p className="text-sm text-muted-foreground">
                Manage the members assigned to this project.
              </p>
            </div>

            <Button
              size="sm"
              className="w-fit gap-2"
              disabled={status === "completed" || status === "cancelled"}
              onClick={() => {
                dispatch({
                    type: "SET_OPEN",
                    payload: true
                })
              }}
            >
              <Plus className="size-4" />
              Add Member
            </Button>
          </div>
        </CardHeader>

        <CardContent>
         
          

          <ProjectMemberDialog projectId={projectId} organizationId={organizationId} workspaceId={workspaceId} state={state} dispatch={dispatch} />
          <ProjectMemberTable projectId={projectId} organizationId={organizationId} workspaceId={workspaceId} />
        </CardContent>
      </Card>

    </div>
  );
};

export default ProjectByIdClient;