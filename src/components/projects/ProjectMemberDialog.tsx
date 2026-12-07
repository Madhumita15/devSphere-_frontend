
import React, { useMemo, useState } from "react";
import { useGetEligibleProjectMembers } from "@/hooks/useOrganizationProjectsHooks";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

import {
  AlertCircle,
  Loader2,
  UserPlus,
  Users,
} from "lucide-react";
import { useCreateProjectMember } from "@/hooks/useOrganizationProjectMemberHooks";
import { ProjectMemberDialogInterface } from "@/typescript/interface/organizationWorkspaceMember.interface";

const projectRoles = [
  { label: "Developer", value: "developer" },
  { label: "Tester", value: "tester" },
  { label: "Team Lead", value: "team-lead" },
] as const;

type ProjectRole = (typeof projectRoles)[number]["value"];

const roleStyles: Record<string, string> = {
  developer: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  tester: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  "team-lead": "bg-violet-500/10 text-violet-500 border-violet-500/20",
};

export type EligibleProjectMemberType = {
  _id: string;
  role: "developer" | "tester" | "team-lead";
  userId: string;
  status: "active" | "inactive";
  user: {
    _id: string;
    name: string;
    email: string;
    profile_image?: string;
  };
};



const ProjectMemberDialog:React.FC<ProjectMemberDialogInterface> = ({
  state,
  dispatch,
  organizationId,
  workspaceId,
  projectId,
}) => {
  const {
    data,
    isLoading,
    error,
    isError,
    refetch,
    isFetching,
  } = useGetEligibleProjectMembers({
    organizationId,
    workspaceId,
    projectId,
  });
  const {isPending:createIsPending, mutateAsync:createMutateAsync} = useCreateProjectMember()

  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedRole, setSelectedRole] = useState<ProjectRole | "">("");
  const [submitError, setSubmitError] = useState("");

  // Adjust this according to your API response structure.
  const eligibleMembers = data?.data ?? [];

  const selectedMember = useMemo(
    () => eligibleMembers.find((member:EligibleProjectMemberType) => member.userId === selectedUserId),
    [eligibleMembers, selectedUserId]
  );

  

  const handleClose = (open: boolean) => {
    if (!open) {
      setSelectedUserId("");
      setSelectedRole("");
      setSubmitError("");

      // Replace with your reducer's actual close action.
      dispatch({ type: "SET_OPEN",payload: false });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    if (!selectedUserId || !selectedRole) {
      setSubmitError("Please select a member and project role.");
      return;
    }

    try {
      await createMutateAsync({
        organizationId,
        workspaceId,
        projectId,
        data: {userId: selectedUserId, role: selectedRole},
      });

      console.log({
        userId: selectedUserId,
        role: selectedRole,
      });

      setSelectedUserId("");
      setSelectedRole("");

      handleClose(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Failed to add project member. Please try again."
      );
    }
  };

  return (
    <Dialog open={state.open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2">
            <UserPlus className="size-5" />
          </div>

          <DialogTitle>Add Project Member</DialogTitle>

          <DialogDescription>
            Select a workspace member and assign their responsibility
            in this project.
          </DialogDescription>
        </DialogHeader>

        {isLoading || isFetching ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center gap-3">
            <Loader2 className="size-8 animate-spin text-primary" />
            <p className="text-sm font-medium">
              Loading eligible workspace members...
            </p>
            <p className="text-xs text-muted-foreground">
              Please wait.
            </p>
          </div>
        ) : isError ? (
          <div className="space-y-4 py-5">
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertDescription>
                {error?.message || "Unable to fetch eligible members."}
              </AlertDescription>
            </Alert>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => refetch()}
            >
              Try Again
            </Button>
          </div>
        ) : eligibleMembers.length === 0 ? (
          <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <Users className="size-6 text-muted-foreground" />
            </div>

            <p className="font-medium">No eligible members found</p>

            <p className="max-w-[300px] text-sm text-muted-foreground">
              There are no available workspace members to add to this project.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 py-2">

            {/* Select Member */}
            <div className="space-y-2">
              <Label>Select Workspace Member</Label>

              <Select
                value={selectedUserId}
                onValueChange={(value)=>setSelectedUserId(value ?? "")}
              >
                <SelectTrigger className="w-full h-12">
                  <SelectValue placeholder="Choose a workspace member" />
                </SelectTrigger>

                <SelectContent >
                  {eligibleMembers.map((member:EligibleProjectMemberType) => (
                    <SelectItem
                    disabled={createIsPending}
                      key={member.userId}
                      value={member.userId}
                    >
                      <div className="flex items-center gap-2">
                        <Avatar className="size-8">
                          <AvatarImage
                            src={member.user?.profile_image}
                          />
                          <AvatarFallback>
                            {member.user?.name?.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            {member.user?.name}
                          </span>

                          <span className="text-xs text-muted-foreground">
                            Workspace Role: {member.role}
                          </span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Selected Member Preview */}
            {selectedMember && (
              <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
                <Avatar className="size-10">
                  <AvatarImage src={selectedMember.user?.profile_image} />
                  <AvatarFallback>
                    {selectedMember.user?.name?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {selectedMember.user?.name}
                  </p>

                  <p className="truncate text-xs text-muted-foreground">
                    {selectedMember.user?.email}
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className={roleStyles[selectedMember.role]}
                >
                  {selectedMember.role}
                </Badge>
              </div>
            )}

            {/* Select Project Role */}
            <div className="space-y-2">
              <Label>Project Role</Label>

              <Select
              disabled={createIsPending}
                value={selectedRole}
                onValueChange={(value) =>
                  setSelectedRole(value as ProjectRole)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select project role" />
                </SelectTrigger>

                <SelectContent>
                  {projectRoles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {submitError && (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertDescription>
                  {submitError}
                </AlertDescription>
              </Alert>
            )}

            <DialogFooter>
              <Button
              disabled={createIsPending}
                type="button"
                variant="outline"
                onClick={() => handleClose(false)}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={!selectedUserId || !selectedRole || createIsPending}
              >
                <UserPlus className="mr-2 size-4" />
                Add Member
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProjectMemberDialog;