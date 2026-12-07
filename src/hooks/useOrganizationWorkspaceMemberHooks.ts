import {
  changeOrganizationWorkspaceMemberRole,
  createOrganizationWorkspaceMember,
  getMyWorkspaceMembership,
  getMyWorkspaces,
  getOrganizationWorkspaceAllMembers,
  getOrganizationWorkspaceMemberById,
  updateOrganizationWorkspaceMemberStatus,
} from "@/services/helper/api-function/organizationWorkspaceMember.function";
import { GetOrganizationWorkspaceByIdInterface } from "@/typescript/interface/organizationWorkspace.interface";
import {
  ChangeOrganizationWorkspaceMemberRoleInterface,
  CreateOrganizationWorkspaceMemberInterface,
  GetOrganizationWorkspaceMemberByIdInterface,
  UpdateOrganizationWorkspaceMemberStatusInterface,
} from "@/typescript/interface/organizationWorkspaceMember.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetMyWorkspaces = (organizationId: string) => {
  return useQuery({
    queryKey: [`my-workspace-${organizationId}`],
    queryFn: () => getMyWorkspaces(organizationId),
    enabled: !!organizationId,
  });
};

export const useGetMyWorkspaceMembership = ({
  organizationId,
  workspaceId,
}: {
  organizationId: string;
  workspaceId: string;
}) => {
  return useQuery({
    queryKey: ["my-workspace-membership", organizationId, workspaceId],
    queryFn: () => getMyWorkspaceMembership({ organizationId, workspaceId }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetOrganizationWorkspaceAllMembers = ({
  organizationId,
  workspaceId,
}: GetOrganizationWorkspaceByIdInterface) => {
  return useQuery({
    queryKey: [
      `organization/workspace/members/get/${organizationId}-${workspaceId}`,
    ],
    queryFn: () =>
      getOrganizationWorkspaceAllMembers({ organizationId, workspaceId }),
    enabled: Boolean(organizationId && workspaceId),
  });
};

export const useGetOrganizationWorkspaceAllMemberById = ({
  organizationId,
  workspaceId,
  workspaceMemberId,
}: GetOrganizationWorkspaceMemberByIdInterface) => {
  return useQuery({
    queryKey: [
      `organization/workspace/members/get/${organizationId}-${workspaceId}-${workspaceMemberId}`,
    ],
    queryFn: () =>
      getOrganizationWorkspaceMemberById({
        organizationId,
        workspaceId,
        workspaceMemberId,
      }),
    enabled: Boolean(organizationId && workspaceId && workspaceMemberId),
  });
};

export const useCreateOrganizationWorkspaceMembers = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`organization/workspace/members/create`],
    mutationFn: ({
      organizationId,
      workspaceId,
      data,
    }: CreateOrganizationWorkspaceMemberInterface) =>
      createOrganizationWorkspaceMember({ organizationId, workspaceId, data }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `organization/workspace/members/get/${variables.organizationId}-${variables.workspaceId}`,
        ],
      });
      
      
      queryClient.invalidateQueries({
        queryKey: [`my-workspace-${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useUpdateOrganizationWorkspaceMemberStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`organization/workspace/members/status`],
    mutationFn: ({
      organizationId,
      workspaceId,
      status,
      workspaceMemberId,
    }: UpdateOrganizationWorkspaceMemberStatusInterface) =>
      updateOrganizationWorkspaceMemberStatus({
        organizationId,
        workspaceId,
        status,
        workspaceMemberId,
      }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `organization/workspace/members/get/${variables.organizationId}-${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/workspace/members/get/${variables.organizationId}-${variables.workspaceId}-${variables.workspaceMemberId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`my-workspace-${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useChangeOrganizationWorkspaceMemberRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`organization/workspace/members/role`],
    mutationFn: ({
      organizationId,
      workspaceId,
      role,
      workspaceMemberId,
    }: ChangeOrganizationWorkspaceMemberRoleInterface) =>
      changeOrganizationWorkspaceMemberRole({
        organizationId,
        workspaceId,
        role,
        workspaceMemberId,
      }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `organization/workspace/members/get/${variables.organizationId}-${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/workspace/members/get/${variables.organizationId}-${variables.workspaceId}-${variables.workspaceMemberId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`my-workspace-${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};
