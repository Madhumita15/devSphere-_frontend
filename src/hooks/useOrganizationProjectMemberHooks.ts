import { changeProjectAllMemberStatus, createProjectMember, getMyAllProjects, getMyTeams, getProjectAllMembers, getTeamDevelopers } from "@/services/helper/api-function/OrganizationProjectMember.function";
import { ChangeProjectAllMemberStatus, CreateProjectMembersInterface, GetProjectAllMembersInterface } from "@/typescript/interface/OrganizationProjectMember.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCreateProjectMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-project-member"],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      data,
    }: CreateProjectMembersInterface) =>
      createProjectMember({ organizationId, workspaceId, data, projectId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      
      queryClient.invalidateQueries({
        queryKey: [`organization/developer/dashboard/${variables.organizationId}/${variables.workspaceId}`],
      });
      
      queryClient.invalidateQueries({
        queryKey: [
          `get/projects/members/all/${variables.organizationId}/${variables.workspaceId}/${variables.projectId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/teams/developer/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/project/teams/${variables.organizationId}/${variables.workspaceId}`],
      })
      queryClient.invalidateQueries({
        queryKey: [`get/my-teams/${variables.organizationId}/${variables.workspaceId}`],
      })
      queryClient.invalidateQueries({
        queryKey: [`get/my-all-projects/${variables.organizationId}/${variables.workspaceId}`],
      })
      
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};


export const useChangeProjectMemberStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["change-project-member-status"],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      projectMemberId,
      status

    }: ChangeProjectAllMemberStatus) =>
      changeProjectAllMemberStatus({organizationId, workspaceId, projectMemberId, projectId, status }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `get/projects/members/all/${variables.organizationId}/${variables.workspaceId}/${variables.projectId}`,
        ],
      });
       queryClient.invalidateQueries({
        queryKey: [
          `get/teams/developer/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/project/teams/${variables.organizationId}/${variables.workspaceId}`],
      })
      queryClient.invalidateQueries({
        queryKey: [`get/my-teams/${variables.organizationId}/${variables.workspaceId}`],
      })
      queryClient.invalidateQueries({
        queryKey: [`get/my-all-projects/${variables.organizationId}/${variables.workspaceId}`],
      })

       queryClient.invalidateQueries({
        queryKey: [`organization/developer/dashboard/${variables.organizationId}/${variables.workspaceId}`],
      });
      
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};


export const useGetProjectMembers = ({
  organizationId,
  workspaceId,
  projectId
}: GetProjectAllMembersInterface) => {
  return useQuery({
    queryKey: [`get/projects/members/all/${organizationId}/${workspaceId}/${projectId}`],
    queryFn: () => getProjectAllMembers({ organizationId, workspaceId, projectId }),
    enabled: !!organizationId && !!workspaceId && !!projectId,
  });
};


export const useGetMyTeams= ({
  organizationId,
  workspaceId
}: {organizationId:string, workspaceId: string}) => {
  return useQuery({
    queryKey: [`get/my-teams/${organizationId}/${workspaceId}`],
    queryFn: () => getMyTeams({ organizationId, workspaceId }),
    enabled: !!organizationId && !!workspaceId,
  });
};


export const useGetTeamsDeveloper= ({
  organizationId,
  workspaceId
}: {organizationId:string, workspaceId: string}) => {
  return useQuery({
    queryKey: [`get/teams/developer/${organizationId}/${workspaceId}`],
    queryFn: () => getTeamDevelopers({ organizationId, workspaceId }),
    enabled: !!organizationId && !!workspaceId,
  });
};


export const useGetMyAllProjects= ({
  organizationId,
  workspaceId
}: {organizationId:string, workspaceId: string}) => {
  return useQuery({
    queryKey: [`get/my-all-projects/${organizationId}/${workspaceId}`],
    queryFn: () => getMyAllProjects({ organizationId, workspaceId }),
    enabled: !!organizationId && !!workspaceId,
  });
};
