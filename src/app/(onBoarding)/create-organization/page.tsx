
"use client";

import { useRouter } from "next/navigation";
import {
  Building2,
  Users,
  Clock,
  Mail,
  ArrowRight,
  Plus,
  ShieldCheck,
  CheckCircle2,
  X,
  LoaderCircle,
} from "lucide-react";
import Image from "next/image";
import { useGetOrganizationPendingInvitation } from "@/hooks/useOrganizationInvitationHooks";
import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";
import { useState } from "react";
import { InvitationInterface } from "@/typescript/interface/organizationInvitation.interface";


const JoinOrganizationPage = () => {
  const router = useRouter();
  const [currentTime] = useState(() => Date.now());

  const {
    data: invitations,
    isLoading,
    isError,
    error
  } = useGetOrganizationPendingInvitation();

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">

        {/* Header */}
        <header className="flex shrink-0 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl">
              <Image
                src="/images/logo.png"
                alt="DevSphere Logo"
                width={40}
                height={40}
                priority
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                DevSphere
              </h1>
              <p className="text-[10px] font-medium tracking-[2px] text-muted-foreground">
                BUILD. COLLABORATE. DELIVER.
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground sm:flex">
              <ShieldCheck size={16} className="text-primary" />
              Secure workspace setup
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className="mb-10 mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Join your organization
            </h1>

            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              You have been invited to collaborate with teams. Accept an
              invitation to start working together.
            </p>
          </div>

          <button
            onClick={() => router.push("/create-organization")}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            <Plus size={17} />
            Create organization
          </button>
        </div>

        {/* Invitation Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Pending invitations
              </p>
              <Mail className="text-primary" size={20} />
            </div>

            <h2 className="mt-3 text-3xl font-bold">
              {isLoading ? "..." : invitations?.data?.length || 0}
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              Organizations waiting for your response
            </p>
          </div>

          <div className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Your next step
              </p>
              <Users className="text-primary" size={20} />
            </div>

            <h2 className="mt-3 text-xl font-semibold">
              Start collaborating
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              Accept an invitation to access your workspace
            </p>
          </div>
        </div>

        {/* Invitations */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                Your invitations
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Review invitations sent by organization owners and admins.
              </p>
            </div>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex min-h-87.5 flex-col items-center justify-center rounded-xl border bg-card px-5 text-center">
              <LoaderCircle
                size={35}
                className="animate-spin text-primary"
              />

              <h3 className="mt-5 text-lg font-semibold">
                Loading invitations
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Please wait while we fetch your organization invitations.
              </p>
            </div>
          ) : isError ? (
            /* Error State */
            <div className="flex min-h-87.5 flex-col items-center justify-center rounded-xl border border-destructive/30 bg-card px-5 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-destructive/10">
                <X size={30} className="text-destructive" />
              </div>

              <h3 className="text-xl font-semibold">
                {error.message || "Failed to load invitations"}
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Something went wrong while fetching your organization
                invitations. Please try again later.
              </p>
            </div>
          ) : invitations?.data?.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {invitations?.data?.map(
                (invitation: InvitationInterface) => {
                  const organization = invitation.organizations?.[0];
                  const inviter = invitation.users?.[0];

                  const isExpired =
                    new Date(invitation.expiresAt).getTime() <= currentTime;

                  return (
                    <div
                      key={invitation._id}
                      className="group rounded-xl border bg-card p-5 transition hover:border-primary/40 hover:shadow-md"
                    >
                      {/* Organization Info */}
                      <div className="flex items-start gap-4">
                        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted">
                          {organization?.organization_logo ? (
                            <Image
                              height={10}
                              width={10}
                              src={organization.organization_logo}
                              alt={organization.name}
                              className="size-full object-cover"
                            />
                          ) : (
                            <Building2
                              size={25}
                              className="text-muted-foreground"
                            />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-lg font-semibold">
                            {organization?.name || "Organization"}
                          </h3>

                          <p className="mt-1 text-sm text-muted-foreground">
                            Invitation to join an organization
                          </p>

                          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
                            <ShieldCheck size={13} />
                            {invitation.role.replaceAll("_", " ")}
                          </div>
                        </div>
                      </div>

                      {/* Inviter Details */}
                      <div className="my-5 flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                        {inviter?.profile_image ? (
                          <Image
                            height={10}
                            width={10}
                            src={inviter.profile_image}
                            alt={inviter.name}
                            className="size-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Users size={18} />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground">
                            Invited by
                          </p>
                          <p className="truncate text-sm font-medium">
                            {inviter?.name || "Organization administrator"}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            Invited on
                          </p>
                          <p className="text-xs font-medium">
                            {formatDate(invitation.createdAt)}
                          </p>
                        </div>
                      </div>

                      {/* Expiry */}
                      <div className="mb-5 flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock size={15} />
                        {isExpired
                          ? "This invitation has expired"
                          : `Expires on ${formatDate(invitation.expiresAt)}`}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3">
                        <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
                          <CheckCircle2 size={16} />
                          Accept invitation
                        </button>

                        <button className="flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition hover:bg-destructive/10 hover:text-destructive disabled:opacity-50">
                          <X size={16} />
                          Decline
                        </button>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          ) : (
            /* Empty State */
            <div className="flex min-h-87.5 flex-col items-center justify-center rounded-xl border border-dashed bg-card px-5 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10">
                <Building2 size={30} className="text-primary" />
              </div>

              <h3 className="text-xl font-semibold">
                No invitations yet
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                You dont have any pending organization invitations. You can
                create your own organization and invite your team.
              </p>

              <button
                onClick={() => router.push("/creat-organization")}
                className="mt-6 flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                Create an organization
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default JoinOrganizationPage;
