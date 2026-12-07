
import { useGetOrganizationAllInvitation, useResendOrganizationInvitation, useRevokeOrganizationInvitation } from "@/hooks/useOrganizationInvitationHooks";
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
  RefreshCw,
  Ban,
  Mail,
  CalendarDays,
  Clock,
  AlertCircle,
  Loader2,
  Users,
} from "lucide-react";

interface Props {
  organizationId: string;
}

export interface OrganizationInvitation {
  _id: string;
  organizationId: string;
  email: string;
  role:
    | "organizzation-owner"
    | "organizzation-admin"
    | "project-manager"
    | "team-lead"
    | "developer"
    | "tester";
  status: "pending" | "accepted" | "expired" | "revoked";
  createdAt: string;
  expiresAt: string;
}

const OrganizationInvitationTable = ({ organizationId }: Props) => {
  const { data, isLoading, isError, error } =
    useGetOrganizationAllInvitation(organizationId);
    const {mutateAsync: resendMutateAsync, isPending: resendIsPending} = useResendOrganizationInvitation()
    const {mutateAsync: revokeMutateAsync, isPending: revokeIsPending} = useRevokeOrganizationInvitation()

  const invitations = data?.data || [];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-primary/10 text-primary border-primary/20";

      case "accepted":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";

      case "rejected":
        return "bg-destructive/10 text-destructive border-destructive/20";

      case "revoked":
        return "bg-muted text-muted-foreground border-border";

      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">
          Loading organization invitations...
        </p>
      </div>
    );
  }

  // Error state
  if (isError) {
  
      

    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-destructive/10 p-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-destructive">
              Failed to load invitations
            </h3>

            <p className="text-sm text-muted-foreground break-all">
              {error.message || "Something went wrong while fetching invitations."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight">
            Organization Invitations
          </h2>

          <p className="text-sm text-muted-foreground">
            Track and manage invitations sent to your organization members.
          </p>
        </div>

        <Badge
          variant="outline"
          className="w-fit gap-2 px-3 py-1.5 border-primary/20 bg-primary/5 text-primary"
        >
          <Users size={14} />
          {invitations.length} Invitations
        </Badge>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/60 hover:bg-muted/60 border-border">
                <TableHead className="font-semibold text-foreground">
                  Invitations
                </TableHead>

                <TableHead className="font-semibold text-foreground">
                  Assigned Role
                </TableHead>

                <TableHead className="font-semibold text-foreground">
                  Status
                </TableHead>

                <TableHead className="font-semibold text-foreground">
                  Invited On
                </TableHead>

                <TableHead className="font-semibold text-foreground">
                  Expires On
                </TableHead>

                <TableHead className="text-right font-semibold text-foreground">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {invitations.length > 0 ? (
                invitations.map((invitation: OrganizationInvitation) => (
                  <TableRow
                    key={invitation._id}
                    className="border-border transition-colors hover:bg-accent/40"
                  >
                    {/* Member */}
                    <TableCell>
                      <div className="flex items-center gap-3 min-w-50">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 border border-primary/15">
                          <Mail size={17} className="text-primary" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {invitation.email}
                          </p>

                          <p className="text-xs text-muted-foreground mt-0.5">
                            Invited member
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Role */}
                    <TableCell>
                      <span className="inline-flex rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground capitalize">
                        {invitation.role.replaceAll("-", " ")}
                      </span>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`capitalize font-medium ${getStatusStyle(
                          invitation.status
                        )}`}
                      >
                        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                        {invitation.status}
                      </Badge>
                    </TableCell>

                    {/* Invited date */}
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap">
                        <CalendarDays
                          size={15}
                          className="text-primary/70"
                        />
                        {formatDate(invitation.createdAt)}
                      </div>
                    </TableCell>

                    {/* Expiry date */}
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap">
                        <Clock size={15} className="text-muted-foreground" />
                        {formatDate(invitation.expiresAt)}
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell>
                      <div className="flex items-center justify-end gap-1.5">
                        {/* <Button
                          variant="ghost"
                          size="icon"
                          title="View invitation"
                          className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <Eye size={16} />
                        </Button> */}

                        <Button
                        onClick={()=> {
                          resendMutateAsync({invitationId: invitation._id, organizationId: invitation.organizationId})


                        }}
                          variant="ghost"
                          size="icon"
                          title="Resend invitation"
                          disabled={(invitation.status !== "pending") || resendIsPending}
                          className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-primary hover:bg-primary/10 disabled:opacity-40"
                        >
                          <RefreshCw size={16} />
                        </Button>

                        <Button
                        onClick={()=> {
                          revokeMutateAsync({invitationId: invitation._id, organizationId: invitation.organizationId})

                        }}
                          variant="ghost"
                          size="icon"
                          title="Revoke invitation"
                          disabled={(invitation.status !== "pending") || revokeIsPending}
                          className="h-8 cursor-pointer w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 disabled:opacity-40"
                        >
                          <Ban size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow className="border-border hover:bg-transparent">
                  <TableCell colSpan={6} className="h-48 text-center">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="rounded-full bg-primary/10 p-4">
                        <Mail className="h-7 w-7 text-primary" />
                      </div>

                      <div className="space-y-1">
                        <p className="font-semibold">
                          No invitations found
                        </p>

                        <p className="text-sm text-muted-foreground">
                          Invitations sent to organization members will appear here.
                        </p>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default OrganizationInvitationTable;
