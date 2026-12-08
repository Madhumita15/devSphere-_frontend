"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Building2,
  Users,
  ArrowRight,
  Plus,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Globe2,
  ArrowLeft,
} from "lucide-react";

import { useGetOrganizationByUserId } from "@/hooks/useOrganizationHooks";
import ThemeToggle from "@/components/ThemeToggle";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

type Organization = {
  userId: string;
  organizationId: string;
  name: string;
  description?: string;
  role: string;
  memberStatus: string;
};

const roleStyles: Record<string, string> = {
  owner: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  "organization-admin": "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  "project-manager": "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "team-lead": "bg-violet-500/10 text-violet-500 border-violet-500/20",
  developer: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  tester: "bg-orange-500/10 text-orange-600 border-orange-500/20",
};

const formatRole = (role: string) =>
  role
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const OrganizationSkeleton = () => (
  <Card className="overflow-hidden border-border/60 bg-card">
    <CardContent className="space-y-5 p-6">
      <div className="flex items-center justify-between">
        <Skeleton className="size-12 rounded-xl" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <Skeleton className="h-10 w-full rounded-lg" />
    </CardContent>
  </Card>
);

const Organizations = () => {
  const router = useRouter();

  const { data, isLoading, isError, error, refetch } =
    useGetOrganizationByUserId();

  const organizations: Organization[] = data?.data ?? [];

  const handleOrganizationSelect = (organizationId: string) => {
    router.push(`/organization/${organizationId}/overview`);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 size-[450px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -right-40 top-40 size-[400px] rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.08)_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      <div className="relative mx-auto min-h-screen max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="DevSphere Logo"
              width={40}
              height={40}
              priority
              className="size-10 object-contain"
            />

            <div>
              <h1 className="text-xl font-bold tracking-tight">DevSphere</h1>
              <p className="text-[10px] font-medium tracking-[2px] text-muted-foreground">
                BUILD. COLLABORATE. DELIVER.
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground sm:flex">
              <ShieldCheck size={16} className="text-primary" />
              Secure workspace setup
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className="mt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.back()}
            className="gap-2 border-border/70 bg-card/70 hover:border-primary/40 hover:bg-primary/5"
          >
            <ArrowLeft size={16} />
            Go Back
          </Button>
        </div>

        {/* Main Content */}
        <section className="mx-auto mt-16 max-w-6xl">
          {/* Heading */}
          <div className="mb-10 space-y-4 text-center">
            <Badge
              variant="outline"
              className="gap-2 border-primary/20 bg-primary/5 px-4 py-1.5 text-primary"
            >
              <Sparkles size={14} />
              YOUR WORKSPACE STARTS HERE
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Choose your{" "}
              <span className="bg-gradient-to-r from-primary via-violet-500 to-blue-500 bg-clip-text text-transparent">
                organization
              </span>
            </h2>

            <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Select an organization to access your workspace, collaborate with
              your team, manage projects, and keep your work moving.
            </p>
          </div>

          {/* Organization Section */}
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">Your Organizations</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Select an organization to continue working.
              </p>
            </div>

            {!isLoading && !isError && organizations.length > 0 && (
              <Badge
                variant="secondary"
                className="w-fit gap-2 rounded-full px-4 py-2"
              >
                <Building2 size={14} />
                {organizations.length}{" "}
                {organizations.length === 1 ? "Organization" : "Organizations"}
              </Badge>
            )}
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <OrganizationSkeleton key={index} />
              ))}
            </div>
          )}

          {/* Error */}
          {isError && (
            <Card className="border-destructive/20 bg-destructive/5">
              <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10">
                  <AlertCircle className="size-7 text-destructive" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">
                    Unable to load organizations
                  </h3>
                  <p className="max-w-md text-sm text-muted-foreground">
                    {error?.message ||
                      "Something went wrong while fetching your organizations."}
                  </p>
                </div>

                <Button onClick={() => refetch()} className="gap-2">
                  <RefreshCw size={16} />
                  Try Again
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Empty State */}
          {!isLoading && !isError && organizations.length === 0 && (
            <Card className="overflow-hidden border-dashed border-border bg-card/70">
              <CardContent className="flex flex-col items-center px-6 py-14 text-center sm:py-20">
                <div className="relative mb-6">
                  <div className="flex size-24 items-center justify-center rounded-3xl border border-primary/20 bg-primary/5">
                    <Building2 className="size-11 text-primary" />
                  </div>
                  <div className="absolute -right-2 -top-2 flex size-9 items-center justify-center rounded-full border-4 border-background bg-violet-500 text-white">
                    <Plus size={18} />
                  </div>
                </div>

                <Badge variant="outline" className="mb-4">
                  GET STARTED
                </Badge>

                <h3 className="text-2xl font-bold">No organizations yet</h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                  You are not part of any organization yet. Create your own
                  organization or join an existing team through an invitation.
                </p>

                <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                  <Button className="gap-2 cursor-pointer ">
                    <Link
                      className="flex gap-2 flex-row"
                      href="/create-organization"
                    >
                      <Plus size={17} />
                      <span>Create Organization</span>
                    </Link>
                  </Button>

                  <Button variant="outline" className="gap-2 cursor-pointer">
                    <Link
                      className="flex gap-2 flex-row"
                      href="/join-organization"
                    >
                      <Users size={17} />
                      <span>Join Organization</span>
                    </Link>
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  className="mt-5 gap-2 text-muted-foreground"
                >
                  <Link href="/">
                    Back to Home
                    <ArrowRight size={15} />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Organization Cards */}
          {!isLoading && !isError && organizations.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {organizations.map((organization) => (
                <Card
                  key={organization.organizationId}
                  className="group relative overflow-hidden border-border/70 bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-violet-500 to-blue-500 opacity-70 transition-opacity group-hover:opacity-100" />

                  <CardContent className="flex h-full flex-col p-6">
                    <div className="mb-6 flex items-start justify-between">
                      <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 transition-transform duration-300 group-hover:scale-105">
                        <Building2 className="size-7 text-primary" />
                      </div>

                      <Badge
                        variant="outline"
                        className={
                          roleStyles[organization.role] ||
                          "border-border bg-muted text-muted-foreground"
                        }
                      >
                        {formatRole(organization.role)}
                      </Badge>
                    </div>

                    <div className="flex-1 space-y-3">
                      <h3 className="line-clamp-2 text-xl font-bold tracking-tight transition-colors group-hover:text-primary">
                        {organization.name}
                      </h3>

                      <p className="line-clamp-3 min-h-[60px] text-sm leading-6 text-muted-foreground">
                        {organization.description ||
                          "Collaborate and manage your projects with your team."}
                      </p>

                      <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
                        <CheckCircle2 size={15} className="text-emerald-500" />
                        <span className="capitalize">
                          {organization.memberStatus} Member
                        </span>
                      </div>
                    </div>

                    <div className="mt-7 border-t border-border/70 pt-5">
                      <Button
                        className="w-full cursor-pointer justify-between gap-2 group/button"
                        onClick={() =>
                          handleOrganizationSelect(organization.organizationId)
                        }
                        disabled={organization.memberStatus !== "active"}
                      >
                        Open Organization
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover/button:translate-x-1"
                        />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Bottom Actions */}
          {!isLoading && !isError && organizations.length > 0 && (
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card/50 p-5 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                  <Globe2 className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    Looking for another team?
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Create a new organization or join an existing one.
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <Button variant="outline" size="sm">
                  <Link
                    className="flex flex-row gap-2"
                    href="/join-organization"
                  >
                    <Users size={15} />
                    Join Organization
                  </Link>
                </Button>

                <Button size="sm">
                  <Link
                    className="flex flex-row gap-2"
                    href="/create-organization"
                  >
                    <Plus size={15} />
                    Create Organization
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-border/60 py-6">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
            <p>© 2026 DevSphere. Build. Collaborate. Deliver.</p>
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-primary" />
              Secure organization management
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
};

export default Organizations;
