
"use client";

import { Button } from "@/components/ui/button";
import { useManageReducer } from "@/hooks/useManageReducer";
import { useParams } from "next/navigation";
import OrganizationInvitationTable from "@/components/invitations/OrganizationInvitationTable";
import OrganizationInvitationDialog from "@/components/invitations/OrganizationInvitationDialog";
import {
  MailPlus,
  Users,
  ShieldCheck,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

const Invitation = () => {
  const { state, dispatch } = useManageReducer();
  const { organizationId } = useParams<{ organizationId: string }>();

  return (
    <div className="min-h-screen space-y-7 bg-background p-4 text-foreground sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <MailPlus className="h-4 w-4" />
            Organization Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Invitation Management
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Manage your organizations invitations. Invite team members,
            assign roles, and track their invitation status.
          </p>
        </div>

        <Button
          onClick={() =>
            dispatch({
              type: "SET_OPEN",
              payload: true,
            })
          }
          className="h-10 w-full cursor-pointer gap-2 bg-primary px-5 font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90 sm:w-auto"
        >
          <MailPlus className="h-4 w-4" />
          Send Invitation
        </Button>
      </div>

      {/* Invitation Overview */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {/* Invitation Management */}
        <div className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <MailPlus className="h-5 w-5 text-primary" />
            </div>

            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              Invitations
            </span>
          </div>

          <div className="mt-5">
            <h2 className="text-base font-semibold">
              Team Invitations
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Send invitations to people you want to bring into your
              organization.
            </p>
          </div>
        </div>

        {/* Role Management */}
        <div className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
              <ShieldCheck className="h-5 w-5 text-accent-foreground" />
            </div>

            <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
              Access Control
            </span>
          </div>

          <div className="mt-5">
            <h2 className="text-base font-semibold">
              Role Assignment
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Assign appropriate organization roles to control member
              permissions and responsibilities.
            </p>
          </div>
        </div>

        {/* Invitation Tracking */}
        <div className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:col-span-2 xl:col-span-1">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
              <Clock3 className="h-5 w-5 text-secondary-foreground" />
            </div>

            <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
              Tracking
            </span>
          </div>

          <div className="mt-5">
            <h2 className="text-base font-semibold">
              Invitation Status
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Monitor pending invitations and check whether invited
              members have accepted or declined.
            </p>
          </div>
        </div>
      </div>

      {/* Invitation Workflow Information */}
      <div className="flex flex-col gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h3 className="font-semibold">
              Build your organization team
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Send an invitation to a members email address. They can
              review the assigned role and accept or decline your
              invitation through the secure invitation link.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-primary">
          Email-based invitation
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Invitation Table */}
      <div className="space-y-4">
        

        <div className="overflow-hidden rounded-xl border p-4 border-border bg-card">
          <OrganizationInvitationTable organizationId={organizationId} />
        </div>
      </div>

      {/* Invitation Dialog */}
      <OrganizationInvitationDialog
        organizationId={organizationId}
        dispatch={dispatch}
        state={state}
      />
    </div>
  );
};

export default Invitation;
