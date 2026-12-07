
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useGetActiveSession } from "@/hooks/useUserHooks";

import {
  Activity,
  AlertCircle,
  CalendarClock,
  Clock3,
  Globe,
  History,
  Laptop,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Wifi,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { isAfter } from "date-fns";

interface Session {
  _id: string;
  ipAddress: string;
  userAgent: string;
  loginAt: string;
  lastActiveAt: string;
  expiresAt: string;
  isRevoked: boolean;
  revokedAt: string | null;
  isCurrentSession: boolean;
}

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

  const isMobile =
    /Android|iPhone|iPad|Mobile/i.test(userAgent);

  return {
    browser,
    os,
    device: isMobile ? "Mobile Device" : "Desktop / Laptop",
    isMobile,
  };
};

const ActiveSessionsSkeleton = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-80" />
      </div>

      <Skeleton className="h-32 w-full rounded-xl" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-28 rounded-xl" />
        ))}
      </div>

      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  );
};

const ActiveSessions = () => {
  const {
    data: activeSessionData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetActiveSession();

  // Extract API response data.
  const sessions: Session[] = activeSessionData?.data ?? [];

  // Only show non-revoked and non-expired sessions.
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

useEffect(() => {
  setCurrentDate(new Date());
}, []);

const activeSessions = useMemo(() => {
  if (!currentDate) return [];

  return sessions.filter(
    (session) =>
      !session.isRevoked &&
      new Date(session.expiresAt) > currentDate
  );
}, [sessions, currentDate]);

  // Identify the current browser session.
  const currentSession = activeSessions.find(
    (session) => session.isCurrentSession
  );

  // All other active sessions.
  const otherSessions = activeSessions.filter(
    (session) => !session.isCurrentSession
  );

  if (isLoading) {
    return <ActiveSessionsSkeleton />;
  }

  if (isError) {
    return (
      <Card className="border-destructive/30">
        <CardContent className="flex flex-col items-center justify-center gap-3 py-14 text-center">
          <div className="rounded-full bg-destructive/10 p-4">
            <AlertCircle className="h-7 w-7 text-destructive" />
          </div>

          <h3 className="text-lg font-semibold">
            Unable to load active sessions
          </h3>

          <p className="max-w-md text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching your active sessions."}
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

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Wifi className="h-6 w-6 text-primary" />

            <h1 className="text-2xl font-bold tracking-tight">
              Active Sessions
            </h1>
          </div>

          <p className="text-sm text-muted-foreground">
            Monitor devices currently associated with your account.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
          className="gap-2"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              isFetching ? "animate-spin" : ""
            }`}
          />
          Refresh Sessions
        </Button>
      </div>

      {/* Security Banner */}
      <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-primary/10 p-3">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">
              Your account security
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              These are your currently unrevoked sessions.
              Review the devices and browsers connected to
              your account. Your current session is highlighted
              separately.
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Total Active Sessions
              </p>

              <p className="text-2xl font-bold">
                {activeSessions.length}
              </p>
            </div>

            <div className="rounded-xl bg-primary/10 p-3">
              <Activity className="h-5 w-5 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Current Session
              </p>

              <p className="text-2xl font-bold">
                {currentSession ? 1 : 0}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Monitor className="h-5 w-5 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Other Sessions
              </p>

              <p className="text-2xl font-bold">
                {otherSessions.length}
              </p>
            </div>

            <div className="rounded-xl bg-accent p-3">
              <Laptop className="h-5 w-5 text-primary" />
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Current Session */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />

          <h2 className="text-lg font-semibold">
            This Device
          </h2>
        </div>

        {currentSession ? (
          <Card className="overflow-hidden border-primary/40 bg-card shadow-sm">
            <div className="h-1 bg-primary" />

            <CardContent className="p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-4">
                    {getDeviceInfo(currentSession.userAgent).isMobile ? (
                      <Smartphone className="h-7 w-7 text-primary" />
                    ) : (
                      <Monitor className="h-7 w-7 text-primary" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">
                      {getDeviceInfo(currentSession.userAgent).browser}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {getDeviceInfo(currentSession.userAgent).os}
                      {" · "}
                      {getDeviceInfo(currentSession.userAgent).device}
                    </p>

                    <div className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
                      <Globe className="h-3.5 w-3.5" />
                      IP: {currentSession.ipAddress || "Unknown"}
                    </div>
                  </div>
                </div>

                <Badge className="w-fit gap-1.5 border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Current Device
                </Badge>

              </div>

              <Separator className="my-5" />

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarClock className="h-3.5 w-3.5" />
                    Login Time
                  </p>

                  <p className="text-sm font-medium">
                    {formatDate(currentSession.loginAt)}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Activity className="h-3.5 w-3.5" />
                    Last Active
                  </p>

                  <p className="text-sm font-medium">
                    {formatDate(currentSession.lastActiveAt)}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock3 className="h-3.5 w-3.5" />
                    Session Expires
                  </p>

                  <p className="text-sm font-medium">
                    {formatDate(currentSession.expiresAt)}
                  </p>
                </div>

              </div>

              <div className="mt-5 rounded-lg bg-primary/5 p-3">
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  You are currently using this session
                </div>

                <p className="mt-1 break-all text-xs text-muted-foreground">
                  Session ID: {currentSession._id}
                </p>
              </div>

            </CardContent>
          </Card>
        ) : (
          <Card className="border-border">
            <CardContent className="flex flex-col items-center py-8 text-center">
              <Monitor className="mb-3 h-8 w-8 text-muted-foreground" />

              <h3 className="font-semibold">
                Current session not identified
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                We couldnt identify the current browser session.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Other Active Sessions */}
      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <History className="h-5 w-5 text-primary" />
            Other Active Sessions
          </h2>

          <p className="text-sm text-muted-foreground">
            Other devices and browsers associated with your account.
          </p>
        </div>

        {otherSessions.length === 0 ? (
          <Card className="border-border">
            <CardContent className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-3 rounded-full bg-muted p-4">
                <Laptop className="h-7 w-7 text-muted-foreground" />
              </div>

              <h3 className="font-semibold">
                No other active sessions
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Your account has no other unrevoked sessions.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {otherSessions.map((session) => {
              const device = getDeviceInfo(session.userAgent);

              return (
                <Card
                  key={session._id}
                  className="border-border bg-card transition-all hover:border-primary/40"
                >
                  <CardContent className="space-y-4 p-5">

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-muted p-3">
                          {device.isMobile ? (
                            <Smartphone className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <Monitor className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>

                        <div className="min-w-0 space-y-1">
                          <h3 className="font-semibold">
                            {device.browser}
                          </h3>

                          <p className="text-sm text-muted-foreground">
                            {device.os} · {device.device}
                          </p>
                        </div>
                      </div>

                      <Badge
                        variant="outline"
                        className="shrink-0 border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      >
                        Not revoked
                      </Badge>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Login Time
                        </p>

                        <p className="text-sm font-medium">
                          {formatDate(session.loginAt)}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Last Active
                        </p>

                        <p className="text-sm font-medium">
                          {formatDate(session.lastActiveAt)}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          IP Address
                        </p>

                        <p className="break-all text-sm font-medium">
                          {session.ipAddress || "Unknown"}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Expires At
                        </p>

                        <p className="text-sm font-medium">
                          {formatDate(session.expiresAt)}
                        </p>
                      </div>
                    </div>

                    <p className="truncate text-xs text-muted-foreground">
                      Session ID: {session._id}
                    </p>

                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Only unrevoked and unexpired sessions are displayed.
      </p>

    </div>
  );
};

export default ActiveSessions;
