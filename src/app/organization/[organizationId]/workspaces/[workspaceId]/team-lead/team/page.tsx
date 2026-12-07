
"use client";
import { useParams } from "next/navigation";

import { useGetMyTeams } from "@/hooks/useOrganizationProjectMemberHooks";

import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  FolderKanban,
  RefreshCw,
  ShieldCheck,
  Users,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUpdateStatusTask } from "@/hooks/useOrganizationTaskHooks";

// Types
interface TeamUser {
  _id: string;
  name: string;
  email?: string;
  profile_image?: string;
}

interface TeamMember {
  _id: string;
  role: string;
  user: TeamUser;
}

interface MyTeam {
  _id: string;
  name: string;
  description: string;
  status: "planning" | "active" | "on-hold" | "completed" | "cancelled";
  priority: "low" | "medium" | "high" | "urgent";
  startDate?: string;
  dueDate?: string;
  totalMembers: number;
  teamLead: TeamUser;
  projectManager: TeamUser;
  members: TeamMember[];
}

const Teams = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();
  const {isPending:statusIsPending, mutateAsync: statusMutate } = useUpdateStatusTask()

  const {
    data: myTeamsData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetMyTeams({ organizationId, workspaceId });

  const response =
    myTeamsData?.data?.data ?? myTeamsData?.data;

  const teams: MyTeam[] = Array.isArray(response)
    ? response
    : [];

  // Status colors
  const getStatusStyle = (status: string) => {
    const styles: Record<string, string> = {
      planning:
        "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400",
      active:
        "bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400",
      "on-hold":
        "bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400",
      completed:
        "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400",
      cancelled:
        "bg-destructive/10 text-destructive border-destructive/20",
    };

    return styles[status] || "bg-muted text-muted-foreground";
  };

  const getPriorityStyle = (priority: string) => {
    const styles: Record<string, string> = {
      low: "bg-slate-500/10 text-slate-600 border-slate-500/20 dark:text-slate-400",
      medium:
        "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400",
      high:
        "bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400",
      urgent:
        "bg-destructive/10 text-destructive border-destructive/20",
    };

    return styles[priority] || "bg-muted text-muted-foreground";
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader className="space-y-4">
                <div className="flex justify-between">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </CardHeader>

              <CardContent className="space-y-5">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-16 w-full" />
              </CardContent>

              <CardFooter>
                <Skeleton className="h-10 w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

 
  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="w-full max-w-md border-destructive/20 shadow-sm">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="h-7 w-7 text-destructive" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold">
                Unable to load your teams
              </h2>

              <p className="text-sm text-muted-foreground">
                {error?.message ||
                  "Something went wrong while fetching your project teams. Please try again."}
              </p>
            </div>

            <Button
              onClick={() => refetch()}
              disabled={isFetching}
              className="gap-2"
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  isFetching ? "animate-spin" : ""
                }`}
              />
              {isFetching ? "Retrying..." : "Try Again"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }


  if (!teams.length) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="w-full max-w-lg border-border/70 shadow-sm">
          <CardContent className="flex flex-col items-center gap-5 py-12 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
              <Users className="h-10 w-10 text-primary" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight">
                No Teams Assigned
              </h2>

              <p className="mx-auto max-w-sm text-sm leading-6 text-muted-foreground">
                You havent been assigned as a Team Lead
                to any projects in this workspace yet.
                Contact your Project Manager for project
                assignments.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }


  return (
    <div className="space-y-8">

     
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <FolderKanban className="h-4 w-4" />
            Team Management
          </div>

          <h2 className="text-3xl font-bold tracking-tight">
            My Teams
          </h2>

          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Manage your project teams, collaborate with
            members, and organize task assignments.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
          <Users className="h-5 w-5 text-primary" />
          <div>
            <p className="text-lg font-bold">{teams.length}</p>
            <p className="text-xs text-muted-foreground">
              Assigned Projects
            </p>
          </div>
        </div>
      </section>

    
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">
            Your Project Teams
          </h3>

          <span className="text-xs text-muted-foreground">
            {teams.length} project(s)
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {teams.map((team) => (
            <Card
              key={team._id}
              className="group overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
          
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-primary/10">
                    <FolderKanban className="h-6 w-6 text-primary" />
                  </div>

                  <Badge
                    variant="outline"
                    className={`capitalize ${getStatusStyle(
                      team.status
                    )}`}
                  >
                    {team.status.replaceAll("-", " ")}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <CardTitle className="text-xl capitalize transition-colors group-hover:text-primary">
                    {team.name}
                  </CardTitle>

                  <CardDescription className="line-clamp-2 min-h-10 leading-5">
                    {team.description ||
                      "No project description available."}
                  </CardDescription>
                </div>

                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className={`capitalize ${getPriorityStyle(
                      team.priority
                    )}`}
                  >
                    {team.priority} priority
                  </Badge>

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {team.totalMembers} Members
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">

               
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Project Manager
                  </p>

                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={team.projectManager?.profile_image}
                        alt={team.projectManager?.name}
                      />
                      <AvatarFallback>
                        {team.projectManager?.name
                          ?.charAt(0)
                          .toUpperCase() || "P"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {team.projectManager?.name ||
                          "Not available"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Project Manager
                      </p>
                    </div>
                  </div>
                </div>

            
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Team Lead
                  </p>

                  <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={team.teamLead?.profile_image}
                        alt={team.teamLead?.name}
                      />
                      <AvatarFallback>
                        {team.teamLead?.name
                          ?.charAt(0)
                          .toUpperCase() || "T"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {team.teamLead?.name || "Not available"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        You · Team Lead
                      </p>
                    </div>

                    <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                  </div>
                </div>

             
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Team Members
                    </p>

                    <span className="text-xs text-muted-foreground">
                      {team.members.length} people
                    </span>
                  </div>

                  {team.members.length > 0 ? (
                    <div className="space-y-3">
                      {team.members.slice(0, 3).map((member) => (
                        <div
                          key={member._id}
                          className="flex items-center gap-3"
                        >
                          <Avatar className="h-9 w-9">
                            <AvatarImage
                              src={member.user?.profile_image}
                              alt={member.user?.name}
                            />
                            <AvatarFallback>
                              {member.user?.name
                                ?.charAt(0)
                                .toUpperCase() || "U"}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {member.user?.name}
                            </p>
                            <p className="text-xs capitalize text-muted-foreground">
                              {member.role.replaceAll("-", " ")}
                            </p>
                          </div>
                        </div>
                      ))}

                      {team.members.length > 3 && (
                        <p className="pl-12 text-xs font-medium text-primary">
                          +{team.members.length - 3} more members
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border py-5 text-center">
                      <UserRound className="h-6 w-6 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        No other team members assigned yet.
                      </p>
                    </div>
                  )}
                </div>

               
                {team.startDate && (
                  <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    <span>
                      Started{" "}
                      {new Date(team.startDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Teams;
