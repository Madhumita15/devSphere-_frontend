
"use client";

import React from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import {
  CalendarDays,
  Users,
  Crown,
  Mail,
  FolderKanban,
  UserRound,
  UsersRound,
} from "lucide-react";

import { useGetMyProjectsTeams } from "@/hooks/useOrganizationProjectsHooks";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

// Types
interface TeamUser {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

interface TeamMember {
  _id: string;
  role: "project-manager" | "team-lead" | "developer" | "tester";
  user: TeamUser;
}

interface ProjectTeam {
  _id: string;
  name: string;
  status: string;
  priority: string;
  startDate: string;
  dueDate?: string;
  projectManager: TeamUser;
  teamLead: TeamUser | null;
  totalMembers: number;
  members: TeamMember[];
}

interface TeamResponse {
  success: boolean;
  message: string;
  data: ProjectTeam[];
}

const statusStyles: Record<string, string> = {
  planning: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "on-hold": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  completed: "bg-green-500/10 text-green-400 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
};

const priorityStyles: Record<string, string> = {
  low: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  medium: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  urgent: "bg-red-500/10 text-red-400 border-red-500/20",
};

const getInitials = (name?: string) => {
  return (
    name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "NA"
  );
};

const TeamSkeleton = () => (
  <Card className="border-border/60 bg-card">
    <CardHeader className="space-y-3">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-4 w-32" />
    </CardHeader>
    <CardContent className="space-y-5">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-32 w-full" />
    </CardContent>
  </Card>
);

const Teams = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const {
    data: teamsData,
    isLoading,
    isError,
    error,
  } = useGetMyProjectsTeams({ organizationId, workspaceId });
  const response = teamsData as TeamResponse | undefined;
  const teams = response?.data ?? [];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <TeamSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <Card className="border-destructive/30 bg-card">
        <CardContent className="py-10 text-center">
          <UsersRound className="mx-auto mb-3 size-10 text-destructive" />
          <h3 className="font-semibold text-lg">Unable to load teams</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching project teams."}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Project Teams
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            View your project teams, team leads, and assigned members.
          </p>
        </div>

        <Badge variant="outline" className="w-fit gap-2 px-3 py-1.5">
          <FolderKanban className="size-4" />
          {teams.length} Projects
        </Badge>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-border/60 bg-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-primary/10 p-3">
              <FolderKanban className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Total Projects
              </p>
              <h2 className="text-2xl font-bold">{teams.length}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Users className="size-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Total Team Members
              </p>
              <h2 className="text-2xl font-bold">
                {teams.reduce(
                  (total, team) => total + team.totalMembers,
                  0
                )}
              </h2>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Team Cards */}
      {teams.length === 0 ? (
        <Card className="border-dashed border-border/70">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <UsersRound className="size-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg">
              No project teams yet
            </h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Create a project and assign members to see your project
              teams here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {teams.map((team) => (
            <Card
              key={team._id}
              className="border-border/60 bg-card shadow-sm hover:border-primary/30 transition-colors"
            >
              {/* Project Header */}
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <CardTitle className="text-lg font-semibold truncate">
                      {team.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1.5">
                      <CalendarDays className="size-3.5" />
                      Started{" "}
                      {team.startDate
                        ? format(new Date(team.startDate), "dd MMM yyyy")
                        : "Not specified"}
                    </CardDescription>
                  </div>

                  <div className="flex flex-wrap justify-end gap-2 shrink-0">
                    <Badge
                      variant="outline"
                      className={
                        statusStyles[team.status] ??
                        "bg-muted text-muted-foreground"
                      }
                    >
                      {team.status}
                    </Badge>

                    <Badge
                      variant="outline"
                      className={
                        priorityStyles[team.priority] ??
                        "bg-muted text-muted-foreground"
                      }
                    >
                      {team.priority}
                    </Badge>
                  </div>
                </div>

                <Separator />

                {/* Project Manager */}
                <div className="flex items-center gap-3">
                  <Avatar className="size-11 border border-border">
                    <AvatarImage
                      src={team.projectManager?.profile_image}
                      alt={team.projectManager?.name}
                    />
                    <AvatarFallback>
                      {getInitials(team.projectManager?.name)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <UserRound className="size-3.5" />
                      Project Manager
                    </p>
                    <p className="text-sm font-semibold truncate mt-0.5">
                      {team.projectManager?.name ?? "Not assigned"}
                    </p>
                  </div>

                  <Badge variant="secondary">Manager</Badge>
                </div>

                {/* Team Lead */}
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-11 border border-amber-500/20">
                      <AvatarImage
                        src={team.teamLead?.profile_image}
                        alt={team.teamLead?.name}
                      />
                      <AvatarFallback className="bg-amber-500/10 text-amber-500">
                        {getInitials(team.teamLead?.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Crown className="size-3.5 text-amber-500" />
                        Team Lead
                      </p>
                      <p className="text-sm font-semibold truncate mt-0.5">
                        {team.teamLead?.name ?? "Not assigned"}
                      </p>
                      {team.teamLead?.email && (
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {team.teamLead.email}
                        </p>
                      )}
                    </div>

                    {team.teamLead && (
                      <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/20 hover:bg-amber-500/10">
                        Lead
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>

              {/* Team Members */}
              <CardContent className="space-y-4">
                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="size-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold">
                      Team Members
                    </h3>
                  </div>

                  <Badge variant="secondary">
                    {team.totalMembers} Members
                  </Badge>
                </div>

                {team.members.length === 0 ? (
                  <div className="rounded-lg border border-dashed py-7 text-center">
                    <UsersRound className="size-7 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">
                      No active members
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      No members have been assigned to this project yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {team.members.map((member) => (
                      <div
                        key={member._id}
                        className="flex items-center gap-3 rounded-lg border border-border/50 p-3 hover:bg-muted/30 transition-colors"
                      >
                        <Avatar className="size-10 border border-border">
                          <AvatarImage
                            src={member.user?.profile_image}
                            alt={member.user?.name}
                          />
                          <AvatarFallback>
                            {getInitials(member.user?.name)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">
                            {member.user?.name ?? "Unknown member"}
                          </p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 truncate mt-0.5">
                            <Mail className="size-3 shrink-0" />
                            {member.user?.email ?? "No email"}
                          </p>
                        </div>

                        <Badge
                          variant="outline"
                          className="capitalize text-xs shrink-0"
                        >
                          {member.role.replace("-", " ")}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Teams;
