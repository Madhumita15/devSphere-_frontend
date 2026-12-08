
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
  RefreshCw,
  LoaderCircle,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import ThemeToggle from "@/components/ThemeToggle";
import { useAppSeletor } from "@/services/helper/redux";
import {
  useGetOrganizationPendingInvitation,
  useUpdateOrganizationInvitationStatus,
} from "@/hooks/useOrganizationInvitationHooks";
import { InvitationInterface } from "@/typescript/interface/organizationInvitation.interface";
import { Button } from "@/components/ui/button";

const InvitationSkeleton = () => (
    <div className="grid gap-5 lg:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-xl border border-border bg-card p-5"
        >
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-xl bg-muted" />
            <div className="flex-1 space-y-3">
              <div className="h-4 w-2/3 rounded bg-muted" />
              <div className="h-3 w-1/2 rounded bg-muted" />
            </div>
          </div>

          <div className="my-5 h-16 rounded-lg bg-muted" />
          <div className="mb-5 h-3 w-1/2 rounded bg-muted" />

          <div className="flex gap-3">
            <div className="h-11 flex-1 rounded-lg bg-muted" />
            <div className="h-11 w-24 rounded-lg bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );

const JoinOrganizationPage = () => {
  const router = useRouter();
  const { accessToken } = useAppSeletor((state) => state.auth);

  const [currentTime, setCurrentTime] = useState<number | null>(null);

useEffect(() => {
  setCurrentTime(Date.now());
}, []);

  const {
    data: invitations,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetOrganizationPendingInvitation();

  const { mutateAsync, isPending } =
    useUpdateOrganizationInvitationStatus();

  const invitationList = invitations?.data ?? [];

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleInvitationStatus = async ({
    status,
    organizationId,
    invitationId,
  }: {
    status: "accepted" | "rejected";
    organizationId: string;
    invitationId: string;
  }) => {
    if (!accessToken) {
      console.log("access", accessToken)
      router.push("/login");
      toast.error("Please login first.");
      return;
    }
      await mutateAsync({
        status,
        organizationId,
        invitationId,
      });

      if (status === "accepted") {
        router.push(`/organization/${organizationId}/overview`);
      }
    
  };

  

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">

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
              <h1 className="text-xl font-bold tracking-tight">
                DevSphere
              </h1>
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

        {/* Page Heading */}
        <div className="mb-10 mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Join your organization
            </h1>

            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Review your pending invitations and join an organization
              to start collaborating with your team.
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

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Pending invitations
              </p>
              <Mail className="text-primary" size={20} />
            </div>

            <h2 className="mt-3 text-3xl font-bold">
              {isLoading ? "..." : invitationList.length}
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              Organizations waiting for your response
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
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

        {/* Invitations Section */}
        <section>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">
                Your invitations
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Review invitations sent by organization owners and admins.
              </p>
            </div>

            {!isLoading && !isError && (
              <button
                onClick={() => refetch()}
                disabled={isFetching}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition hover:bg-muted disabled:opacity-50"
              >
                <RefreshCw
                  size={15}
                  className={isFetching ? "animate-spin" : ""}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            )}
          </div>

          {/* Loading */}
          {isLoading ? (
            <InvitationSkeleton />
          ) : isError ? (
            <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-destructive/30 bg-card px-5 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-destructive/10">
                <X size={30} className="text-destructive" />
              </div>

              <h3 className="text-xl font-semibold">
                Unable to load invitations
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {error?.message ||
                  "Something went wrong while fetching your organization invitations."}
              </p>

              <button
                onClick={() => refetch()}
                disabled={isFetching}
                className="mt-6 flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={isFetching ? "animate-spin" : ""}
                />
                Try again
              </button>
            </div>
          ) : invitationList.length > 0 ? (
            /* Invitation List */
            <div className="grid gap-5 lg:grid-cols-2">
              {invitationList.map(
                (invitation: InvitationInterface) => {
                  const organization = invitation.organizations?.[0];
                  const inviter = invitation.users?.[0];

                  const isExpired = currentTime !== null &&
                    new Date(invitation.expiresAt).getTime() <= currentTime;

                  return (
                    <div
                      key={invitation._id}
                      className="rounded-xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-md"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
                          {organization?.organization_logo ? (
                            <Image
                              height={56}
                              width={56}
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

                      {/* Inviter */}
                      <div className="my-5 flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                        {inviter?.profile_image ? (
                          <Image
                            height={40}
                            width={40}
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
                        <button
                          disabled={isPending || isExpired}
                          onClick={() =>
                            handleInvitationStatus({
                              status: "accepted",
                              organizationId: invitation.organizationId,
                              invitationId: invitation._id,
                            })
                          }
                          className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isPending ? (
                            <LoaderCircle
                              size={16}
                              className="animate-spin"
                            />
                          ) : (
                            <CheckCircle2 size={16} />
                          )}
                          Accept invitation
                        </button>

                        <button
                          disabled={isPending || isExpired}
                          onClick={() =>
                            handleInvitationStatus({
                              status: "rejected",
                              organizationId: invitation.organizationId,
                              invitationId: invitation._id,
                            })
                          }
                          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium transition hover:bg-destructive/10 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-50"
                        >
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
            <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-5 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10">
                <Building2 size={30} className="text-primary" />
              </div>

              <h3 className="text-xl font-semibold">
                No invitations yet
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                You dont have any pending organization invitations.
                You can create your own organization and invite your team.
              </p>

              <button
                onClick={() => router.push("/create-organization")}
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
