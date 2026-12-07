import {
  archiveOrganizationWorkspace,
  createOrganizationWorkspace,
  getOrganizationWorkspace,
  getOrganizationWorkspaceById,
  updateOrganizationWorkspace,
  updateOrganizationWorkspaceStatus,
} from "@/services/helper/api-function/organizationWorkspace.function";
import {
  CreateOrganizationWorkspaceInterface,
  GetOrganizationWorkspaceByIdInterface,
  UpdateOrganizationWorkspaceInterface,
  UpdateOrganizationWorkspaceStatusInterface,
} from "@/typescript/interface/organizationWorkspace.interface";
import {  useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCreateOrganizationWorkspace = () => {
  const queryClient =  useQueryClient();
  return useMutation({
    mutationKey: ["/organization/workspace/create"],
    mutationFn: ({
      data,
      organizationId,
    }: CreateOrganizationWorkspaceInterface) =>
      createOrganizationWorkspace({ data, organizationId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`/organization/workspace/get/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};



export const useUpdateOrganizationWorkspace = () => {
  const queryClient =  useQueryClient();
  return useMutation({
    mutationKey: ["/organization/workspace/update"],
    mutationFn: ({
      data,
      organizationId,
      workspaceId
    }: UpdateOrganizationWorkspaceInterface) =>
      updateOrganizationWorkspace({ data, organizationId, workspaceId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [`/organization/workspace/get/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`/organization/workspace/get/${variables.workspaceId}/${variables.organizationId}`],
      });
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};



export const useGetOrganizationWorkspace = ({
  organizationId,
}: {
  organizationId: string;
}) => {
  return useQuery({
    queryKey: [`/organization/workspace/get/${organizationId}`],
    queryFn: () => getOrganizationWorkspace({ organizationId }),
    enabled: !!organizationId
  });
};

export const useGetOrganizationWorkspaceById = ({
  organizationId,
  workspaceId,
}: GetOrganizationWorkspaceByIdInterface) => {
  return useQuery({
    queryKey: [`/organization/workspace/get/${workspaceId}/${organizationId}`],
    queryFn: () =>
      getOrganizationWorkspaceById({ organizationId, workspaceId }),
    enabled: Boolean(workspaceId && organizationId),
  });
};

export const useUpdateOrganizationWorkspaceStatus = () => {
    const queryClient =  useQueryClient();
  return useMutation({
    mutationKey: ["/organization/workspace/update/status"],
    mutationFn: ({
      organizationId,
      workspaceId,
      status,
    }: UpdateOrganizationWorkspaceStatusInterface) =>
      updateOrganizationWorkspaceStatus({
        organizationId,
        workspaceId,
        status,
      }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [`/organization/workspace/get/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`/organization/workspace/get/${variables.workspaceId}/${variables.organizationId}`],
      });
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useArchiveOrganizationWorkspace = () => {
    const queryClient =  useQueryClient();
  return useMutation({
    mutationKey: ["/organization/workspace/update/status"],
    mutationFn: ({
      organizationId,
      workspaceId,
    }: GetOrganizationWorkspaceByIdInterface) =>
      archiveOrganizationWorkspace({ organizationId, workspaceId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [`/organization/workspace/get/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
      queryKey: [`/organization/workspace/get/${variables.workspaceId}/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};
