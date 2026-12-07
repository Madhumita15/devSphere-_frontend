
"use client";

import { useMemo, useState } from "react";
import { useGetSessionsHistory } from "@/hooks/useUserHooks";
import {
  Activity,
  CalendarClock,
  Clock3,
  Globe,
  History,
  Laptop,
  LogIn,
  Monitor,
  RefreshCw,
  ShieldCheck,
  ShieldX,
  Smartphone,
  AlertCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface Session {
  _id: string;
  ipAddress: string;
  userAgent: string;
  loginAt: string;
  lastActiveAt: string;
  expiresAt: string;
  isRevoked: boolean;
  revokedAt: string | null;
}

type FilterType = "all" | "active" | "revoked" | "expired";

const formatDate = (date?: string | null) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
};

const getDeviceInfo = (userAgent: string) => {
  const browser = userAgent.includes("Edg/")
    ? "Microsoft Edge"
    : userAgent.includes("Chrome/")
      ? "Google Chrome"
      : userAgent.includes("Firefox/")
        ? "Mozilla Firefox"
        : userAgent.includes("Safari/")
          ? "Safari"
          : "Unknown Browser";

  const os = userAgent.includes("Windows")
    ? "Windows"
    : userAgent.includes("Mac OS")
      ? "macOS"
      : userAgent.includes("Android")
        ? "Android"
        : userAgent.includes("iPhone") ||
            userAgent.includes("iPad")
          ? "iOS"
          : userAgent.includes("Linux")
            ? "Linux"
            : "Unknown OS";

  const device =
    /Android|iPhone|iPad|Mobile/i.test(userAgent)
      ? "Mobile Device"
      : "Desktop / Laptop";

  return { browser, os, device };
};

const getSessionStatus = (session: Session) => {
  if (session.isRevoked) {
    return "revoked";
  }

  if (
    session.expiresAt &&
    new Date(session.expiresAt).getTime() <= Date.now()
  ) {
    return "expired";
  }

  return "active";
};

const LoginHistory = () => {
  const {
    data: historyData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetSessionsHistory();

  const [filter, setFilter] = useState<FilterType>("all");

  const sessions: Session[] = historyData?.data ?? [];

  const stats = useMemo(() => {
    const active = sessions.filter(
      (session) => getSessionStatus(session) === "active"
    ).length;

    const revoked = sessions.filter(
      (session) => getSessionStatus(session) === "revoked"
    ).length;

    const expired = sessions.filter(
      (session) => getSessionStatus(session) === "expired"
    ).length;

    return {
      total: sessions.length,
      active,
      revoked,
      expired,
    };
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    if (filter === "all") return sessions;

    return sessions.filter(
      (session) => getSessionStatus(session) === filter
    );
  }, [sessions, filter]);

  const filters: {
    label: string;
    value: FilterType;
    count: number;
  }[] = [
    { label: "All sessions", value: "all", count: stats.total },
    { label: "Active", value: "active", count: stats.active },
    { label: "Revoked", value: "revoked", count: stats.revoked },
    { label: "Expired", value: "expired", count: stats.expired },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-80" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-xl" />
          ))}
        </div>

        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <Card className="border-destructive/30 bg-card">
        <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <div className="rounded-full bg-destructive/10 p-3">
            <AlertCircle className="h-7 w-7 text-destructive" />
          </div>

          <h3 className="text-lg font-semibold">
            Unable to load login history
          </h3>

          <p className="max-w-md text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching your session history."}
          </p>

          <Button
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-2 gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                isFetching ? "animate-spin" : ""
              }`}
            />
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 pb-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <History className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">
              Login & Session History
            </h1>
          </div>

          <p className="text-sm text-muted-foreground">
            Monitor your account sign-ins, devices and session activity.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
          className="gap-2 border-border"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              isFetching ? "animate-spin" : ""
            }`}
          />
          Refresh history
        </Button>
      </div>

      {/* Security Information */}
      <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

        <div className="space-y-1">
          <p className="text-sm font-semibold">
            Keep your account secure
          </p>
          <p className="text-sm text-muted-foreground">
            Review your login activity regularly. If you notice
            an unfamiliar device or login, take steps to secure
            your account.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <Card className="border-border bg-card shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Total Sessions
              </p>
              <p className="text-2xl font-bold">
                {stats.total}
              </p>
            </div>
            <div className="rounded-xl bg-primary/10 p-3">
              <History className="h-5 w-5 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Active Sessions
              </p>
              <p className="text-2xl font-bold">
                {stats.active}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Activity className="h-5 w-5 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Revoked Sessions
              </p>
              <p className="text-2xl font-bold">
                {stats.revoked}
              </p>
            </div>
            <div className="rounded-xl bg-destructive/10 p-3">
              <ShieldX className="h-5 w-5 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Expired Sessions
              </p>
              <p className="text-2xl font-bold">
                {stats.expired}
              </p>
            </div>
            <div className="rounded-xl bg-muted p-3">
              <Clock3 className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Session History */}
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="space-y-4">
          <div>
            <CardTitle className="text-lg">
              Session Activity
            </CardTitle>
            <CardDescription className="mt-1">
              A detailed overview of your previous login sessions.
            </CardDescription>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <Button
                key={item.value}
                size="sm"
                variant={
                  filter === item.value ? "default" : "outline"
                }
                onClick={() => setFilter(item.value)}
                className="gap-2"
              >
                {item.label}
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs ${
                    filter === item.value
                      ? "bg-primary-foreground/20"
                      : "bg-muted"
                  }`}
                >
                  {item.count}
                </span>
              </Button>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          {filteredSessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 rounded-full bg-muted p-4">
                <History className="h-7 w-7 text-muted-foreground" />
              </div>

              <h3 className="font-semibold">
                No sessions found
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                There are no sessions available in this category.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSessions.map((session) => {
                const status = getSessionStatus(session);
                const device = getDeviceInfo(session.userAgent);

                return (
                  <div
                    key={session._id}
                    className="rounded-xl border border-border p-4 transition-colors hover:bg-accent/30"
                  >
                    <div className="flex flex-col gap-4">

                      {/* Device & Status */}
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                        <div className="flex items-start gap-3">
                          <div className="rounded-xl bg-primary/10 p-3">
                            {device.device === "Mobile Device" ? (
                              <Smartphone className="h-5 w-5 text-primary" />
                            ) : (
                              <Monitor className="h-5 w-5 text-primary" />
                            )}
                          </div>

                          <div className="min-w-0 space-y-1">
                            <h3 className="font-semibold">
                              {device.browser}
                            </h3>

                            <p className="text-sm text-muted-foreground">
                              {device.os} · {device.device}
                            </p>

                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Globe className="h-3.5 w-3.5" />
                              IP: {session.ipAddress || "Unknown"}
                            </div>
                          </div>
                        </div>

                        <Badge
                          variant="outline"
                          className={
                            status === "active"
                              ? "w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : status === "revoked"
                                ? "w-fit border-destructive/30 bg-destructive/10 text-destructive"
                                : "w-fit border-border bg-muted text-muted-foreground"
                          }
                        >
                          {status === "active"
                            ? "Not revoked"
                            : status === "revoked"
                              ? "Revoked"
                              : "Expired"}
                        </Badge>
                      </div>

                      <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2 xl:grid-cols-4">

                        <div className="space-y-1">
                          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <LogIn className="h-3.5 w-3.5" />
                            Login Time
                          </p>
                          <p className="text-sm font-medium">
                            {formatDate(session.loginAt)}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Activity className="h-3.5 w-3.5" />
                            Last Active
                          </p>
                          <p className="text-sm font-medium">
                            {formatDate(session.lastActiveAt)}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CalendarClock className="h-3.5 w-3.5" />
                            Expires At
                          </p>
                          <p className="text-sm font-medium">
                            {formatDate(session.expiresAt)}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Laptop className="h-3.5 w-3.5" />
                            Session ID
                          </p>
                          <p
                            className="truncate text-sm font-medium"
                            title={session._id}
                          >
                            {session._id}
                          </p>
                        </div>

                      </div>

                      {session.isRevoked && session.revokedAt && (
                        <div className="border-t border-border pt-3 text-xs text-muted-foreground">
                          Revoked on: {formatDate(session.revokedAt)}
                        </div>
                      )}

                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Session information is based on the login records stored by DevSphere.
      </p>

    </div>
  );
};

export default LoginHistory;
