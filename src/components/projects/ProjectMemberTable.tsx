
import React from "react";
import { useChangeProjectMemberStatus, useGetProjectMembers } from "@/hooks/useOrganizationProjectMemberHooks";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";

import {
  AlertCircle,
  Loader2,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

const roleStyles: Record<string, string> = {
  developer: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  tester: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  "team-lead": "bg-violet-500/10 text-violet-500 border-violet-500/20",
};

interface ProjectMemberTableInterface{
    organizationId:string,
  workspaceId:string,
  projectId:string

}

interface ProjectMemberInterface{
    _id: string;
    user: {
        email: string;
        name: string;
        profile_image: string;

    },
    role: string;
    status: "active" | "inActive"
}

const ProjectMemberTable:React.FC<ProjectMemberTableInterface> = ({
  organizationId,
  workspaceId,
  projectId
}) => {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetProjectMembers({
    organizationId,
    workspaceId,
    projectId,
  });

  const {mutateAsync:memberMutateAsync, isPending:memberIsPending} = useChangeProjectMemberStatus()

  const members = data?.data ?? [];

  // Replace with your status update mutation.
  const handleStatusChange =async (member: {_id: string, status: "active" | "inActive"}) => {
    await memberMutateAsync({organizationId,workspaceId, projectId, projectMemberId: member._id, status: member.status === "active" ? "inActive" : "active"})
    
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-9 w-28" />
        </div>

        <div className="rounded-xl border">
          <div className="space-y-4 p-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-4">
                <Skeleton className="size-10 rounded-full" />
                <Skeleton className="h-5 flex-1" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-8 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <Alert variant="destructive" className="flex items-start">
        <AlertCircle className="size-4" />

        <AlertDescription className="flex flex-1 flex-col gap-3">
          <span>
            {error?.message || "Something went wrong while fetching project members."}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => refetch()}
          >
            Try Again
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        

        <Badge variant="secondary" className="gap-1.5 px-3 py-1">
          <Users className="size-3.5" />
          {members.length} Members
        </Badge>
      </div>

      {/* Table */}
      {members.length === 0 ? (
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed gap-3 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted">
            <Users className="size-6 text-muted-foreground" />
          </div>

          <div>
            <p className="font-medium">No project members yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Add workspace members to start building your project team.
            </p>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead>Member</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {members.map((member:ProjectMemberInterface) => (
                <TableRow key={member._id}>
                  {/* Member */}
                  <TableCell>
                    <div className="flex items-center gap-3 min-w-[160px]">
                      <Avatar className="size-10">
                        <AvatarImage
                          src={member.user?.profile_image}
                          alt={member.user?.name}
                        />

                        <AvatarFallback>
                          {member.user?.name
                            ?.slice(0, 2)
                            .toUpperCase() || "NA"}
                        </AvatarFallback>
                      </Avatar>

                      <span className="font-medium whitespace-nowrap">
                        {member.user?.name || "Unknown User"}
                      </span>
                    </div>
                  </TableCell>

                  {/* Email */}
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {member.user?.email || "N/A"}
                    </span>
                  </TableCell>

                  {/* Role */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={roleStyles[member.role] || ""}
                    >
                      {member.role}
                    </Badge>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        member.status === "active"
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500"
                          : "border-red-500/20 bg-red-500/10 text-red-500"
                      }
                    >
                      {member.status}
                    </Badge>
                  </TableCell>

                  {/* Action */}
                  <TableCell className="text-right">
                    <Button
                    disabled={memberIsPending}
                      type="button"
                      size="sm"
                      variant="outline"
                      className={
                        member.status === "active"
                          ? "text-destructive hover:text-destructive"
                          : "text-emerald-600 hover:text-emerald-600"
                      }
                      onClick={() => handleStatusChange(member)}
                    >
                      {member.status === "active" ? (
                        <>
                          <UserX className="mr-1.5 size-4" />
                          Deactivate
                        </>
                      ) : (
                        <>
                          <UserCheck className="mr-1.5 size-4" />
                          Activate
                        </>
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {isFetching && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="size-3.5 animate-spin" />
          Refreshing project members...
        </div>
      )}
    </div>
  );
};

export default ProjectMemberTable;
