
"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  Building2,
  FolderKanban,
  Users,
  UserCheck,
  UserX,
  Mail,
  Clock,
  CheckCircle2,
  RefreshCw,
  CalendarDays,
  ShieldCheck,
  AlertCircle,
  Crown,
  Sparkles,
  ArrowUpRight,
  Activity,
  Layers3,
} from "lucide-react";

import { useGetOwnerDashboard } from "@/hooks/useDashboardHooks";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

type Person = {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
};

type Project = {
  _id: string;
  name: string;
  description?: string;
  status: string;
  priority: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  manager?: Person;
};

type Member = {
  _id: string;
  userId: string;
  role: string;
  status: string;
  createdAt: string;
  member?: Person;
};

type Invitation = {
  _id: string;
  email: string;
  role: string;
  status: string;
  expiresAt?: string;
  createdAt: string;
  inviter?: Person;
};

type DashboardStatistics = {
  totalWorkspace: number;
  totalProjects: number;
  totalMembers: number;
  activeMembers: number;
  inactiveMembers: number;
  totalInvitations: number;
  totalPendingInvitation: number;
  totalAcceptedInvitation: number;
  totalExpiredInvitation: number;
};

type DashboardData = {
  statistics: DashboardStatistics;
  recentProjects: Project[];
  recentMembers: Member[];
  recentInvitations: Invitation[];
};

const formatDate = (date?: string) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

const formatLabel = (value?: string) => {
  if (!value) return "Unknown";

  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const getStatusVariant = (status: string) => {
  switch (status?.toLowerCase()) {
    case "active":
    case "accepted":
    case "completed":
      return "default";

    case "planning":
    case "pending":
      return "secondary";

    case "on-hold":
    case "inactive":
    case "expired":
      return "outline";

    case "cancelled":
      return "destructive";

    default:
      return "secondary";
  }
};

const getPriorityVariant = (priority: string) => {
  switch (priority?.toLowerCase()) {
    case "urgent":
      return "destructive";
    case "high":
      return "default";
    case "medium":
      return "secondary";
    default:
      return "outline";
  }
};

const getInitials = (name?: string) => {
  if (!name) return "NA";

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const DashboardSkeleton = () => (
  <div className="space-y-7">
    <Skeleton className="h-64 w-full rounded-3xl" />

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="space-y-3 p-5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-3 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>

    {Array.from({ length: 3 }).map((_, index) => (
      <Card key={index}>
        <CardHeader>
          <Skeleton className="h-5 w-40" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 3 }).map((__, rowIndex) => (
            <Skeleton key={rowIndex} className="h-10 w-full" />
          ))}
        </CardContent>
      </Card>
    ))}
  </div>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center py-10 text-center">
    <FolderKanban className="mb-3 h-9 w-9 text-muted-foreground/50" />
    <p className="text-sm font-medium">{message}</p>
    <p className="mt-1 text-xs text-muted-foreground">
      New records will appear here when available.
    </p>
  </div>
);

const OwnerOverview = () => {
  const { organizationId } = useParams<{
    organizationId: string;
  }>();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetOwnerDashboard({ organizationId });

  const response = data as
    | {
        data?: DashboardData;
      }
    | undefined;

  const dashboard = response?.data;

  const statistics = dashboard?.statistics;

  const recentProjects = dashboard?.recentProjects ?? [];
  const recentMembers = dashboard?.recentMembers ?? [];
  const recentInvitations = dashboard?.recentInvitations ?? [];

  const statCards = [
    {
      title: "Total Workspaces",
      value: statistics?.totalWorkspace ?? 0,
      description: "Workspaces in organization",
      icon: Building2,
      color: "text-violet-500",
      background: "bg-violet-500/10",
    },
    {
      title: "Total Projects",
      value: statistics?.totalProjects ?? 0,
      description: "Projects across workspaces",
      icon: FolderKanban,
      color: "text-blue-500",
      background: "bg-blue-500/10",
    },
    {
      title: "Total Members",
      value: statistics?.totalMembers ?? 0,
      description: "Organization members",
      icon: Users,
      color: "text-cyan-500",
      background: "bg-cyan-500/10",
    },
    {
      title: "Active Members",
      value: statistics?.activeMembers ?? 0,
      description: "Currently active members",
      icon: UserCheck,
      color: "text-emerald-500",
      background: "bg-emerald-500/10",
    },
    {
      title: "Inactive Members",
      value: statistics?.inactiveMembers ?? 0,
      description: "Inactive organization members",
      icon: UserX,
      color: "text-rose-500",
      background: "bg-rose-500/10",
    },
    {
      title: "Total Invitations",
      value: statistics?.totalInvitations ?? 0,
      description: "All organization invitations",
      icon: Mail,
      color: "text-indigo-500",
      background: "bg-indigo-500/10",
    },
    {
      title: "Pending Invitations",
      value: statistics?.totalPendingInvitation ?? 0,
      description: "Awaiting acceptance",
      icon: Clock,
      color: "text-amber-500",
      background: "bg-amber-500/10",
    },
    {
      title: "Accepted Invitations",
      value: statistics?.totalAcceptedInvitation ?? 0,
      description: "Successfully accepted",
      icon: CheckCircle2,
      color: "text-green-500",
      background: "bg-green-500/10",
    },
  ];

  if (isLoading) {
    return (
      <div className="p-4 md:p-6">
        <DashboardSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="rounded-full bg-destructive/10 p-4">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            Unable to load dashboard
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {String(
              (error as { data?: { message?: string } })?.data?.message ??
                (error as { message?: string })?.message ??
                "Something went wrong while fetching dashboard information."
            )}
          </p>
        </div>

        <Button onClick={() => refetch()} disabled={isFetching}>
          <RefreshCw
            className={`mr-2 h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
          />
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-4 md:p-6">
      <section className="relative overflow-hidden rounded-3xl border bg-card shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.09] via-transparent to-violet-500/[0.08]" />

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-primary/[0.06]" />

        <div className="absolute -right-2 bottom-[-90px] h-56 w-56 rounded-full border-[28px] border-violet-500/[0.06]" />

        <div className="relative grid gap-8 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-9">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1.5 rounded-full px-3 py-1">
                <Crown className="h-3.5 w-3.5" />
                Organization Owner
              </Badge>

              <Badge variant="outline" className="rounded-full gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Executive Overview
              </Badge>
            </div>

            <div className="space-y-2">
              <h1 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                Your organization,
                <span className="block text-primary">
                  all in one place.
                </span>
              </h1>

              <p className="max-w-xl text-sm leading-6 text-muted-foreground md:text-base">
                Get a complete picture of your organization. Monitor
                workspaces, projects, people and invitations from one
                centralized overview.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="outline"
                onClick={() => refetch()}
                disabled={isFetching}
                className="bg-background/70"
              >
                <RefreshCw
                  className={`mr-2 h-4 w-4 ${
                    isFetching ? "animate-spin" : ""
                  }`}
                />
                Refresh overview
              </Button>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Organization overview
              </div>
            </div>
          </div>

          <div className="relative flex flex-col gap-4 md:w-64">
            <div className="rounded-2xl border bg-background/75 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-primary/10 p-3">
                  <Layers3 className="h-6 w-6 text-primary" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
              </div>

              <p className="mt-5 text-sm text-muted-foreground">
                Total workspaces
              </p>

              <div className="mt-1 flex items-end gap-2">
                <span className="text-4xl font-bold tracking-tight">
                  {statistics?.totalWorkspace ?? 0}
                </span>
                <span className="mb-1 text-xs text-muted-foreground">
                  workspaces
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border bg-background/75 p-4 backdrop-blur">
                <FolderKanban className="h-4 w-4 text-blue-500" />
                <p className="mt-3 text-xl font-bold">
                  {statistics?.totalProjects ?? 0}
                </p>
                <p className="text-xs text-muted-foreground">Projects</p>
              </div>

              <div className="rounded-xl border bg-background/75 p-4 backdrop-blur">
                <Users className="h-4 w-4 text-emerald-500" />
                <p className="mt-3 text-xl font-bold">
                  {statistics?.totalMembers ?? 0}
                </p>
                <p className="text-xs text-muted-foreground">Members</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative grid grid-cols-2 border-t bg-muted/30 sm:grid-cols-4">
          {[
            {
              label: "Active Members",
              value: statistics?.activeMembers ?? 0,
              icon: UserCheck,
            },
            {
              label: "Inactive Members",
              value: statistics?.inactiveMembers ?? 0,
              icon: UserX,
            },
            {
              label: "Pending Invitations",
              value: statistics?.totalPendingInvitation ?? 0,
              icon: Clock,
            },
            {
              label: "Accepted Invitations",
              value: statistics?.totalAcceptedInvitation ?? 0,
              icon: CheckCircle2,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center gap-3 border-b p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <div className="rounded-lg bg-background p-2 shadow-sm">
                  <Icon className="h-4 w-4 text-primary" />
                </div>

                <div className="min-w-0">
                  <p className="text-lg font-bold">{item.value}</p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">
                Organization Statistics
              </h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              A summary of your organization current activity.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.title}
                className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/70 to-violet-500/50 opacity-0 transition-opacity group-hover:opacity-100" />

                <CardContent className="flex items-start justify-between p-5">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>

                    <p className="text-3xl font-bold tracking-tight">
                      {stat.value}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {stat.description}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${stat.background}`}
                  >
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>
                Latest projects created across the organization.
              </CardDescription>
            </div>

            <div className="rounded-xl bg-primary/10 p-3">
              <FolderKanban className="h-5 w-5 text-primary" />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {recentProjects.length === 0 ? (
            <EmptyState message="No projects found" />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Project Manager</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {recentProjects.map((project) => (
                    <TableRow key={project._id}>
                      <TableCell className="min-w-[200px]">
                        <div className="space-y-1">
                          <p className="font-medium">{project.name}</p>
                          <p className="max-w-[220px] truncate text-xs text-muted-foreground">
                            {project.description || "No description"}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        {project.manager ? (
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>
                                {getInitials(project.manager.name)}
                              </AvatarFallback>
                            </Avatar>

                            <div>
                              <p className="whitespace-nowrap text-sm font-medium">
                                {project.manager.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {project.manager.email}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            Not available
                          </span>
                        )}
                      </TableCell>

                      <TableCell>
                        <Badge variant={getPriorityVariant(project.priority)}>
                          {formatLabel(project.priority)}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge variant={getStatusVariant(project.status)}>
                          {formatLabel(project.status)}
                        </Badge>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm">
                        {formatDate(project.startDate)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm">
                        {formatDate(project.endDate)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Recent Members</CardTitle>
              <CardDescription>
                Recently added organization members and their roles.
              </CardDescription>
            </div>

            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Users className="h-5 w-5 text-emerald-500" />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {recentMembers.length === 0 ? (
            <EmptyState message="No members found" />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member</TableHead>
                    <TableHead>Organization Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined Date</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {recentMembers.map((item) => (
                    <TableRow key={item._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage
                              src={item.member?.profile_image}
                              alt={item.member?.name || "Member"}
                            />
                            <AvatarFallback>
                              {getInitials(item.member?.name)}
                            </AvatarFallback>
                          </Avatar>

                          <div>
                            <p className="font-medium">
                              {item.member?.name || "Unknown member"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.member?.email || "Email unavailable"}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">
                          <ShieldCheck className="mr-1 h-3 w-3" />
                          {formatLabel(item.role)}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge variant={getStatusVariant(item.status)}>
                          {formatLabel(item.status)}
                        </Badge>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm">
                        {formatDate(item.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Recent Invitations</CardTitle>
              <CardDescription>
                Track invitations sent to organization members.
              </CardDescription>
            </div>

            <div className="rounded-xl bg-indigo-500/10 p-3">
              <Mail className="h-5 w-5 text-indigo-500" />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {recentInvitations.length === 0 ? (
            <EmptyState message="No invitations found" />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invited User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Invited By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Invited Date</TableHead>
                    <TableHead>Expires At</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {recentInvitations.map((invitation) => (
                    <TableRow key={invitation._id}>
                      <TableCell className="min-w-[190px]">
                        <p className="font-medium">{invitation.email}</p>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">
                          {formatLabel(invitation.role)}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div>
                          <p className="whitespace-nowrap text-sm font-medium">
                            {invitation.inviter?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {invitation.inviter?.email || "Email unavailable"}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={getStatusVariant(invitation.status)}
                        >
                          {formatLabel(invitation.status)}
                        </Badge>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm">
                        {formatDate(invitation.createdAt)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-sm">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
                          {formatDate(invitation.expiresAt)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Invitation Summary</CardTitle>
          <CardDescription>
            Overview of the invitation status distribution.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border bg-muted/20 p-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">Pending</span>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.totalPendingInvitation ?? 0}
              </p>
            </div>

            <div className="rounded-xl border bg-muted/20 p-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm font-medium">Accepted</span>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.totalAcceptedInvitation ?? 0}
              </p>
            </div>

            <div className="rounded-xl border bg-muted/20 p-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Expired</span>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.totalExpiredInvitation ?? 0}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OwnerOverview;
