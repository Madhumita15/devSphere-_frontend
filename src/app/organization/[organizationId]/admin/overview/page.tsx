
"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FolderKanban,
  Mail,
  RefreshCw,
  ShieldCheck,
  Users,
  UserCheck,
  UserX,
  AlertCircle,
  BriefcaseBusiness,
} from "lucide-react";

import { useGetAdminDashboard } from "@/hooks/useDashboardHooks";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { Skeleton } from "@/components/ui/skeleton";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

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

type Statistics = {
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

type Dashboard = {
  statistics: Statistics;
  recentProjects: Project[];
  recentMembers: Member[];
  recentInvitations: Invitation[];
};

const formatDate = (date?: string) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
};

const formatLabel = (value?: string) => {
  if (!value) return "Unknown";

  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const initials = (name?: string) => {
  if (!name) return "NA";

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const statusClass = (status: string) => {
  switch (status?.toLowerCase()) {
    case "active":
    case "accepted":
    case "completed":
      return "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";

    case "pending":
    case "planning":
      return "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400";

    case "cancelled":
    case "expired":
      return "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400";

    case "on-hold":
    case "inactive":
      return "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-400";

    default:
      return "border-primary/20 bg-primary/10 text-primary";
  }
};

const priorityClass = (priority: string) => {
  switch (priority?.toLowerCase()) {
    case "urgent":
      return "border-rose-500/20 bg-rose-500/10 text-rose-600";
    case "high":
      return "border-orange-500/20 bg-orange-500/10 text-orange-600";
    case "medium":
      return "border-amber-500/20 bg-amber-500/10 text-amber-600";
    default:
      return "border-slate-500/20 bg-slate-500/10 text-slate-600";
  }
};

const AdminSkeleton = () => (
  <div className="space-y-6 p-4 md:p-6">
    <Skeleton className="h-36 w-full rounded-2xl" />

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Skeleton key={index} className="h-28 rounded-xl" />
      ))}
    </div>

    {Array.from({ length: 3 }).map((_, index) => (
      <Skeleton key={index} className="h-64 rounded-xl" />
    ))}
  </div>
);

const AdminOverview = () => {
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
  } = useGetAdminDashboard({ organizationId });

  const dashboard = data?.data as Dashboard | undefined;

  const statistics = dashboard?.statistics;

  const recentProjects = dashboard?.recentProjects ?? [];
  const recentMembers = dashboard?.recentMembers ?? [];
  const recentInvitations = dashboard?.recentInvitations ?? [];

  const statCards = [
    {
      title: "Workspaces",
      value: statistics?.totalWorkspace ?? 0,
      icon: Building2,
      color: "text-violet-500",
      bg: "bg-violet-500/10",
    },
    {
      title: "Projects",
      value: statistics?.totalProjects ?? 0,
      icon: FolderKanban,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Members",
      value: statistics?.totalMembers ?? 0,
      icon: Users,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
    },
    {
      title: "Active Members",
      value: statistics?.activeMembers ?? 0,
      icon: UserCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Inactive Members",
      value: statistics?.inactiveMembers ?? 0,
      icon: UserX,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Invitations",
      value: statistics?.totalInvitations ?? 0,
      icon: Mail,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
    },
    {
      title: "Pending",
      value: statistics?.totalPendingInvitation ?? 0,
      icon: Clock3,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Accepted",
      value: statistics?.totalAcceptedInvitation ?? 0,
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
  ];

  if (isLoading) {
    return <AdminSkeleton />;
  }

  if (isError) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="rounded-full bg-destructive/10 p-4">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            Dashboard unavailable
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
          {
              error?.message ||
              "Unable to fetch organization dashboard."}
          </p>
        </div>

        <Button onClick={() => refetch()} disabled={isFetching}>
          <RefreshCw
            className={`mr-2 h-4 w-4 ${
              isFetching ? "animate-spin" : ""
            }`}
          />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-7 p-4 md:p-6">
      <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 p-6 text-white shadow-lg md:p-8">
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-52 w-52 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-3">
            <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/10">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" />
              Organization Admin
            </Badge>

            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Admin Dashboard
              </h1>
              <p className="mt-2 max-w-xl text-sm text-indigo-100/80">
                Monitor organization activity, manage team visibility and
                keep track of projects and invitations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/15 bg-white/10 p-3">
              <Activity className="h-7 w-7" />
            </div>

            <div>
              <p className="text-2xl font-bold">
                {statistics?.totalMembers ?? 0}
              </p>
              <p className="text-xs text-indigo-100/70">
                Organization Members
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-7 flex items-center justify-between border-t border-white/15 pt-4">
          <p className="text-xs text-indigo-100/70">
            Organization activity overview
          </p>

          <Button
            size="sm"
            variant="secondary"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              className={`mr-2 h-3.5 w-3.5 ${
                isFetching ? "animate-spin" : ""
              }`}
            />
            Refresh
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Key Metrics</h2>
            <p className="text-sm text-muted-foreground">
              Organization statistics at a glance.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.title}
                className="group transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="flex items-center justify-between p-5">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-3 transition-transform group-hover:scale-110 ${stat.bg}`}
                  >
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle>Project Activity</CardTitle>
                <CardDescription>
                  Recently created organization projects.
                </CardDescription>
              </div>

              <div className="rounded-lg bg-primary/10 p-2">
                <BriefcaseBusiness className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {recentProjects.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No projects available.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project</TableHead>
                      <TableHead>Manager</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Deadline</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {recentProjects.map((project) => (
                      <TableRow key={project._id}>
                        <TableCell className="min-w-[190px]">
                          <div>
                            <p className="font-medium">{project.name}</p>
                            <p className="max-w-[180px] truncate text-xs text-muted-foreground">
                              {project.description || "No description"}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell className="whitespace-nowrap">
                          {project.manager?.name || "Unknown"}
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={priorityClass(project.priority)}
                          >
                            {formatLabel(project.priority)}
                          </Badge>
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant="outline"
                            className={statusClass(project.status)}
                          >
                            {formatLabel(project.status)}
                          </Badge>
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

        <Card>
          <CardHeader>
            <CardTitle>Invitation Overview</CardTitle>
            <CardDescription>
              Current invitation status distribution.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {[
              {
                label: "Accepted",
                value: statistics?.totalAcceptedInvitation ?? 0,
                color: "bg-emerald-500",
                icon: CheckCircle2,
              },
              {
                label: "Pending",
                value: statistics?.totalPendingInvitation ?? 0,
                color: "bg-amber-500",
                icon: Clock3,
              },
              {
                label: "Expired",
                value: statistics?.totalExpiredInvitation ?? 0,
                color: "bg-rose-500",
                icon: AlertCircle,
              },
            ].map((item) => {
              const Icon = item.icon;
              const total = statistics?.totalInvitations ?? 0;
              const percentage =
                total > 0 ? (item.value / total) * 100 : 0;

              return (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {item.label}
                      </span>
                    </div>

                    <span className="text-sm font-semibold">
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full transition-all ${item.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Total invitations
                </span>
                <span className="text-xl font-bold">
                  {statistics?.totalInvitations ?? 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recently Joined Members</CardTitle>
                <CardDescription>
                  Latest members added to the organization.
                </CardDescription>
              </div>
              <Users className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>

          <CardContent>
            {recentMembers.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">
                No members available.
              </div>
            ) : (
              <div className="space-y-4">
                {recentMembers.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={item.member?.profile_image}
                          alt={item.member?.name || "Member"}
                        />
                        <AvatarFallback>
                          {initials(item.member?.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {item.member?.name || "Unknown member"}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {item.member?.email || "Email unavailable"}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Joined {formatDate(item.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <Badge variant="outline">
                        {formatLabel(item.role)}
                      </Badge>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusClass(item.status)}`}
                      >
                        {formatLabel(item.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Invitations</CardTitle>
                <CardDescription>
                  Latest invitations sent by organization administrators.
                </CardDescription>
              </div>
              <Mail className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>

          <CardContent>
            {recentInvitations.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">
                No invitations available.
              </div>
            ) : (
              <div className="space-y-4">
                {recentInvitations.map((invitation) => (
                  <div
                    key={invitation._id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-sm font-semibold">
                        {invitation.email}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {formatLabel(invitation.role)}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        By {invitation.inviter?.name || "Unknown"}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {formatDate(invitation.createdAt)}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <Badge
                        variant="outline"
                        className={statusClass(invitation.status)}
                      >
                        {formatLabel(invitation.status)}
                      </Badge>

                      <span className="text-[11px] text-muted-foreground">
                        Expires {formatDate(invitation.expiresAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default AdminOverview;
