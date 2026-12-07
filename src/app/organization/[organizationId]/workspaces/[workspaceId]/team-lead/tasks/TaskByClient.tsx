"use client";
import { format } from "date-fns";
import {
  CalendarDays,
  Users,
  Plus,
  FolderKanban,
  Eye,
  ListTodo,
} from "lucide-react";

import { useGetTeamsDeveloper } from "@/hooks/useOrganizationProjectMemberHooks";
import type {
  TeamWithDevelopersType,
  TeamDeveloperType,
  TeamsDeveloperResponseType,
} from "@/typescript/interface/OrganizationProjectMember.interface";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useManageReducer } from "@/hooks/useManageReducer";
import TaskDialog from "@/components/tasks/TaskDialog";
import { useRouter } from "next/navigation";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const getStatusVariant = (
  status: TeamWithDevelopersType["project"]["status"],
) => {
  switch (status) {
    case "active":
      return "default";
    case "planning":
      return "secondary";
    case "on-hold":
      return "outline";
    case "completed":
      return "default";
    case "cancelled":
      return "destructive";
    default:
      return "outline";
  }
};

const canCreateTask = (
  projectStatus: TeamWithDevelopersType["project"]["status"],
  projectArchived: boolean,
  developerStatus: TeamDeveloperType["status"],
) => {
  return (
    !projectArchived &&
    ["planning", "active"].includes(projectStatus) &&
    developerStatus === "active"
  );
};

const TaskByClient = ({
  workspaceId,
  organizationId,
}: {
  workspaceId: string;
  organizationId: string;
}) => {
  const { state, dispatch } = useManageReducer();
  const router = useRouter()

  console.log("work", workspaceId, organizationId);
  const { data, isLoading, isError, error } = useGetTeamsDeveloper({
    organizationId,
    workspaceId,
  });
  console.log("data", data);

  const teams: TeamWithDevelopersType[] =
    (data as TeamsDeveloperResponseType | undefined)?.data ?? [];

  const handleCreateTask = (
    team: TeamWithDevelopersType,
    developer: TeamDeveloperType,
  ) => {
    dispatch({
      type: "SET_OPEN",
      payload: true,
    });
    dispatch({
      type: "SET_IS_DEVELOPER_ID",
      payload: developer.userId,
    });

    dispatch({
      type: "SET_IS_PROJECT_ID",
      payload: team.project._id,
    });
  };

  if (isLoading) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="border-border/60">
            <CardHeader>
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/30 p-6 text-sm text-destructive">
        {error instanceof Error ? error.message : "Failed to fetch your teams."}
      </div>
    );
  }

  if (!teams.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
        <FolderKanban className="mb-3 h-10 w-10 text-muted-foreground" />
        <h3 className="font-semibold">No teams found</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          You dont have any projects assigned as a team lead yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Team Tasks</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your project developers and create tasks for them.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {teams.map((team) => {
          const project = team.project;

          return (
            <Card key={team._id} className="border-border/60">
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <FolderKanban className="h-5 w-5 shrink-0 text-primary" />
                      <span className="truncate">{project.name}</span>
                    </CardTitle>

                    <CardDescription className="mt-2 line-clamp-2">
                      {project.description || "No project description"}
                    </CardDescription>
                  </div>

                  <Badge variant={getStatusVariant(project.status)}>
                    {project.status}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    {team.developers.length} Developers
                  </span>

                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {project.endDate
                      ? format(new Date(project.endDate), "dd MMM yyyy")
                      : "No deadline"}
                  </span>

                  <Badge variant="outline" className="capitalize">
                    {project.priority} priority
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">Project Developers</h3>
                  <span className="text-xs text-muted-foreground">
                    {team.developers.length} members
                  </span>
                </div>

                {team.developers.length === 0 ? (
                  <div className="rounded-lg border border-dashed py-8 text-center">
                    <Users className="mx-auto mb-2 h-7 w-7 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      No developers assigned to this project.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {team.developers.map((developer) => {
                      const user = developer.user;

                      const taskCreationAllowed = canCreateTask(
                        project.status,
                        project.isArchived,
                        developer.status,
                      );

                      return (
                        <div
                          key={developer._id}
                          className="flex flex-col gap-3 rounded-lg border border-border/60 p-3 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage
                                src={user.profile_image}
                                alt={user.name}
                              />
                              <AvatarFallback>
                                {getInitials(user.name)}
                              </AvatarFallback>
                            </Avatar>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">
                                {user.name}
                              </p>
                              <p className="truncate text-xs text-muted-foreground">
                                {user.email}
                              </p>
                              <div className="mt-1 flex items-center gap-2">
                                <Badge
                                  variant={
                                    developer.status === "active"
                                      ? "secondary"
                                      : "outline"
                                  }
                                  className="capitalize"
                                >
                                  {developer.status}
                                </Badge>

                                <Badge variant="outline" className="gap-1">
                                  <ListTodo className="h-3 w-3" />0 Tasks
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                                onClick={()=> {
                                    router.push(`/organization/${organizationId}/workspaces/${workspaceId}/team-lead/tasks/${team.project._id}/${developer.userId}`)
                                }}
                            >
                              <Eye className="mr-1.5 h-4 w-4" />
                              View Tasks
                            </Button>

                            <Button
                              size="sm"
                              disabled={!taskCreationAllowed}
                              onClick={() => handleCreateTask(team, developer)}
                            >
                              <Plus className="mr-1.5 h-4 w-4" />
                              Create
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
      <TaskDialog state={state} dispatch={dispatch} organizationId={organizationId} workspaceId={workspaceId}/>
    </div>
  );
};

export default TaskByClient;
