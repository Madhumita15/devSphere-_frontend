"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Building2,
  Mail,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
  ArrowRight,
  Loader2,
  AlertCircle,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import {
  useGetOrganizationInvitationToken,
  useUpdateOrganizationInvitationStatus,
} from "@/hooks/useOrganizationInvitationHooks";
import ThemeToggle from "@/components/ThemeToggle";
import { useAppSeletor } from "@/services/helper/redux";
import { toast } from "sonner";

const InvitationPage = () => {
  const [currentTime, setCurrentTime] = useState<number | null>(null);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { accessToken } = useAppSeletor((state) => state.auth);
  const { isLoading, isError, error, data } = useGetOrganizationInvitationToken(
    token ?? "",
  );
  const { mutateAsync, isPending } = useUpdateOrganizationInvitationStatus();
  const router = useRouter();

  console.log("accessToken", accessToken)

  const invitation = data?.data;
  const organization = invitation?.organizationId;

  const formattedDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const formattedRole = (role: string) =>
    role
      .split("-")
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const handleInvitationStatus = async ({
    status,
    organizationId,
    invitationId,
  }: {
    status: "accepted" | "rejected";
    organizationId: string;
    invitationId: string;
  }) => {
    console.log("accessToken", accessToken)
    if (!accessToken) {
      router.push("/login");
      toast.error("login first to accept or reject invitation")
    }
    const response = await mutateAsync({
      status,
      organizationId,
      invitationId,
    });
    console.log("response", response);
    if (status === "accepted") {
      router.push(`/organization/${organizationId}/overview`);
    }
  };

  useEffect(() => {
    setCurrentTime(Date.now());
  }, []);

  const isExpired =
    invitation && currentTime !== null
      ? new Date(invitation.expiresAt).getTime() <= currentTime
      : false;

  const isValid =
    invitation?.status === "pending" &&
    !isExpired &&
    organization?.status === "active";

  // Missing token
  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-5">
        <div className="max-w-md text-center">
          <AlertCircle className="mx-auto mb-4 size-12 text-destructive" />
          <h2 className="text-2xl font-bold">Invalid Invitation Link</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The invitation token is missing. Please check your invitation email
            and try again.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Go Home <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
        <Loader2 className="size-10 animate-spin text-primary" />
        <p className="text-sm font-medium text-muted-foreground">
          Verifying your invitation...
        </p>
      </div>
    );
  }

  // Error
  if (isError || !invitation || !organization) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-5">
        <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-xl">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-destructive/10">
            <XCircle className="size-8 text-destructive" />
          </div>

          <h2 className="text-2xl font-bold">Invitation Unavailable</h2>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {error?.message ||
              "This invitation is invalid, expired, or no longer available."}
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Full Width Navbar */}
      <header className="w-full border-b border-border bg-background">
        <div className="mx-auto flex max-w-[1500px] shrink-0 items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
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
              <h1 className="text-xl font-bold tracking-tight">DevSphere</h1>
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
        </div>
      </header>

      {/* Main Content */}
      <section className="mx-auto max-w-[1500px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        {/* Page Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
            <Sparkles className="size-7 text-primary" />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-primary">
            Workspace Invitation
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            You are Invited!
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            You have been invited to collaborate with a team on DevSphere.
            Review your invitation and become part of something great.
          </p>
        </div>

        {/* Left Image + Right Details */}
        <div className="grid items-stretch gap-7 lg:grid-cols-2 lg:gap-10">
          {/* LEFT SIDE - Organization Image */}
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-border bg-muted sm:min-h-[500px] lg:min-h-[620px]">
            {organization.organization_logo ? (
              <Image
                src={organization.organization_logo}
                alt={organization.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full min-h-95 items-center justify-center">
                <Building2 className="size-24 text-muted-foreground/40" />
              </div>
            )}

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />

            {/* Organization Image Content */}
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-md">
                <Building2 size={15} />
                Organization Workspace
              </div>

              <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {organization.name}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                {organization.description ||
                  "A new opportunity to connect, collaborate and build something amazing together."}
              </p>

              <div className="mt-7 flex items-center gap-2 text-xs font-medium text-white/70">
                <ShieldCheck size={16} />
                Powered by DevSphere
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Invitation Details */}
          <div className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8 lg:p-9">
            {/* Invitation Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[2px] text-primary">
                  Invitation Details
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  Review your invitation
                </h3>
              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold ${
                  isValid
                    ? "bg-emerald-500/10 text-emerald-600"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                {invitation.status.toUpperCase()}
              </span>
            </div>

            {/* Email Information */}
            <div className="mt-7">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Mail size={15} />
                Invited Email
              </div>

              <p className="break-all rounded-xl border border-border bg-muted/30 px-4 py-3.5 text-sm font-semibold">
                {invitation.email}
              </p>
            </div>

            {/* Assigned Role */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Users size={15} />
                Assigned Role
              </div>

              <div className="flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-4 py-3.5">
                <span className="text-sm font-semibold text-primary">
                  {formattedRole(invitation.role)}
                </span>

                <LockKeyhole size={17} className="text-primary" />
              </div>
            </div>

            {/* Dates */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <CalendarDays size={15} />
                  Invited On
                </div>

                <p className="text-sm font-semibold leading-5">
                  {formattedDate(invitation.createdAt)}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Clock size={15} />
                  Expires On
                </div>

                <p className="text-sm font-semibold leading-5">
                  {formattedDate(invitation.expiresAt)}
                </p>
              </div>
            </div>

            {/* Access Information */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />

              <div>
                <h4 className="text-sm font-semibold">Workspace Access</h4>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  You will join this organization as a{" "}
                  <span className="font-semibold text-foreground">
                    {formattedRole(invitation.role)}
                  </span>
                  . Your access and permissions will be based on your assigned
                  role.
                </p>
              </div>
            </div>

            {/* Invalid Invitation Message */}
            {!isValid && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />

                <p className="text-sm leading-5 text-destructive">
                  {organization.status !== "active"
                    ? "This organization is currently inactive."
                    : isExpired
                      ? "This invitation has expired. Please contact the organization owner."
                      : `This invitation is ${invitation.status}. You cannot accept or reject it again.`}
                </p>
              </div>
            )}

            {/* Accept / Reject Buttons */}
            <div className="mt-auto pt-8">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleInvitationStatus({
                      status: "rejected",
                      organizationId: invitation.organizationId._id,
                      invitationId: invitation._id,
                    });
                  }}
                  disabled={!isValid || isPending}
                  className="flex items-center cursor-pointer justify-center gap-2 rounded-xl border border-border bg-background px-3 py-3.5 text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <XCircle size={17} />
                  Rejected
                </button>

                <button
                  onClick={() => {
                    handleInvitationStatus({
                      status: "accepted",
                      organizationId: invitation.organizationId._id,
                      invitationId: invitation._id,
                    });
                  }}
                  type="button"
                  disabled={!isValid || isPending}
                  className="flex items-center cursor-pointer justify-center gap-2 rounded-xl bg-primary px-3 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Accepted
                  <CheckCircle2 size={17} />
                </button>
              </div>

              <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
                By accepting this invitation, you will become a member of this
                organization and gain access to its workspace.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Powered by{" "}
            <span className="font-bold text-foreground">DevSphere</span> ·
            BUILD. COLLABORATE. DELIVER.
          </p>
        </footer>
      </section>
    </main>
  );
};

export default InvitationPage;
