"use client";

import { Dispatch, useMemo, useState } from "react";
import { Check, ChevronsUpDown, UserRound, Users } from "lucide-react";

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

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { ManageActionType } from "@/reducer/manageReducer";
import { useCreateOrganizationWorkspaceMembers } from "@/hooks/useOrganizationWorkspaceMemberHooks";

// Adapt this interface if your API uses different field names.
interface OrganizationMember {
  _id: string;
  organizationId: string;
  userId: string;
  role: string;
  status: string;
  user: {
    _id: string;
    name: string;
    email: string;
    profile_image?: string;
  }[];
}

interface AddWorkspaceMemberDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  members: OrganizationMember[];
  dispatch: Dispatch<ManageActionType>;
  workspaceId: string;
  organizationId: string;
}

const workspaceRoles = [
  { label: "Project Manager", value: "project-manager" },
  { label: "Team Lead", value: "team-lead" },
  { label: "Developer", value: "developer" },
  { label: "Tester", value: "tester" },
];

const AddWorkspaceMemberDialog = ({
  open,
  onOpenChange,
  members,
  workspaceId,
  organizationId,
  dispatch,
}: AddWorkspaceMemberDialogProps) => {
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [memberDropdownOpen, setMemberDropdownOpen] = useState(false);
  const { mutateAsync: createMutate, isPending: createIsPending } =
    useCreateOrganizationWorkspaceMembers();

  // Normalize actual API member data.
  const normalizedMembers = useMemo(() => {
    return members
      .filter((member) => member.status === "active")
      .map((member) => {
        const populatedUser = member.user?.[0];

        return {
          userId: member.userId,
          name: populatedUser?.name || "Unknown Member",
          email: populatedUser?.email || "",
          profileImage: populatedUser?.profile_image || "",
          organizationRole: member.role,
        };
      })
      .filter((member) => Boolean(member.userId));
  }, [members]);

  const selectedMember = normalizedMembers.find(
    (member) => member.userId === selectedUserId,
  );

  const handleSubmit = async () => {
    if (!selectedUserId || !selectedRole) return;

    const formData = {
      userId: selectedUserId,
      role: selectedRole,
    };

    const response = await createMutate({
      organizationId,
      workspaceId: workspaceId,
      data: formData,
    });
    if (response.success === true) {
      dispatch({
        type: "SET_OPEN",
        payload: false,
      });
      setSelectedUserId("");
      setSelectedRole("");
      setMemberDropdownOpen(false);
    }
  };

  const handleOpenChange = (value: boolean) => {
    if (!value && !createIsPending) {
      setSelectedUserId("");
      setSelectedRole("");
      setMemberDropdownOpen(false);
    }

    onOpenChange(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-125">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Add Workspace Member
          </DialogTitle>

          <DialogDescription>
            Select an existing organization member and assign their workspace
            role.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-3">
          {/* Organization Member Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Select Organization Member
            </label>

            <Popover
              open={memberDropdownOpen}
              onOpenChange={setMemberDropdownOpen}
            >
              <PopoverTrigger>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={memberDropdownOpen}
                  className="w-full justify-between font-normal"
                  disabled={createIsPending || normalizedMembers.length === 0}
                >
                  {selectedMember ? (
                    <span className="flex min-w-0 items-center gap-2">
                      <UserRound className="h-4 w-4 shrink-0" />
                      <span className="truncate">{selectedMember.name}</span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground">
                      Select a member...
                    </span>
                  )}

                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>

              <PopoverContent
                className="w-(--radix-popover-trigger-width) p-0"
                align="start"
              >
                <Command>
                  <CommandInput placeholder="Search member by name or ID..." />

                  <CommandList>
                    <CommandEmpty>No organization member found.</CommandEmpty>

                    <CommandGroup>
                      {normalizedMembers.map((member) => (
                        <CommandItem
                          key={member.userId}
                          value={`${member.name} ${member.email} ${member.userId} ${member.organizationRole}`}
                          onSelect={() => {
                            setSelectedUserId(member.userId);
                            setMemberDropdownOpen(false);
                          }}
                          className="flex items-center justify-between gap-3 py-3"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10">
                              {member.profileImage ? (
                                <Image
                                  width={10}
                                  height={10}
                                  src={member.profileImage}
                                  alt={member.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <UserRound className="h-4 w-4 text-primary" />
                              )}
                            </div>

                            <div className="min-w-0 space-y-1">
                              <p className="truncate text-sm font-medium">
                                {member.name}
                              </p>

                              <p className="truncate text-xs text-muted-foreground">
                                ID: {member.userId}
                              </p>

                              <p className="truncate text-xs text-muted-foreground">
                                {member.email}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <Badge variant="secondary">
                              {member.organizationRole}
                            </Badge>

                            {selectedUserId === member.userId && (
                              <Check className="h-4 w-4 text-primary" />
                            )}
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            {normalizedMembers.length === 0 && (
              <p className="text-xs text-muted-foreground">
                No eligible organization members available.
              </p>
            )}
          </div>

          {/* Selected Member Information */}
          {selectedMember && (
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Selected Member Information
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-medium">{selectedMember.name}</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">User ID</span>
                  <span className="break-all font-medium">
                    {selectedMember.userId}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Organization Role
                  </span>
                  <Badge variant="secondary">
                    {selectedMember.organizationRole}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* Workspace Role Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Assign Workspace Role</label>

            <Select
              value={selectedRole}
              onValueChange={(value)=>setSelectedRole(value ?? "")}
              disabled={!selectedUserId || createIsPending}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select workspace role" />
              </SelectTrigger>

              <SelectContent>
                {workspaceRoles.map((role) => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={createIsPending}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={!selectedUserId || !selectedRole || createIsPending}
          >
            {createIsPending ? "Adding..." : "Add Member"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddWorkspaceMemberDialog;
