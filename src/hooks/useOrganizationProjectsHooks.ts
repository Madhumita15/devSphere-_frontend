import {
  archiveProjects,
  createProjects,
  getAllProjects,
  getEligibleProjectMembers,
  getMyProjects,
  getMyProjectsTeam,
  getProjectById,
  updateProjects,
  updateProjectsStatus,
} from "@/services/helper/api-function/OrganizationProjects.function";
import {
  ArchiveProjectsInterface,
  CreateProjectsInterface,
  GetMyProjectsInterface,
  UpdateProjectsInterface,
  UpdateProjectsStatusInterface,
} from "@/typescript/interface/OrganizationProject.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCreateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-project"],
    mutationFn: ({
      organizationId,
      workspaceId,
      data
    }: CreateProjectsInterface) =>
      createProjects({ organizationId, workspaceId, data }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/my/projects/${variables.organizationId}/${variables.workspaceId}`,
        ]
      });
      queryClient.invalidateQueries({
        queryKey: [`get/all/projects/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/project/teams/${variables.organizationId}/${variables.workspaceId}`],
      })
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["update-project"],
    mutationFn: ({
      organizationId,
      workspaceId,
      data,
      projectId,
    }: UpdateProjectsInterface) =>
      updateProjects({ organizationId, workspaceId, data, projectId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `get/my/projects/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/project/teams/${variables.organizationId}/${variables.workspaceId}`],
      })
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/project/by/id/${variables.organizationId}/${variables.workspaceId}/${variables.projectId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/all/projects/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useUpdateProjectStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["update-project-status"],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      status,
    }: UpdateProjectsStatusInterface) =>
      updateProjectsStatus({ organizationId, workspaceId, status, projectId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/my/projects/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/project/by/id/${variables.organizationId}/${variables.workspaceId}/${variables.projectId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/all/projects/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/project/teams/${variables.organizationId}/${variables.workspaceId}`],
      })
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useArchiveProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["archive-project"],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
    }: ArchiveProjectsInterface) =>
      archiveProjects({ organizationId, workspaceId, projectId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/my/projects/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `get/project/by/id/${variables.organizationId}/${variables.workspaceId}/${variables.projectId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/all/projects/${variables.organizationId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`get/project/teams/${variables.organizationId}/${variables.workspaceId}`],
      })
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useGetMyProjects = ({
  organizationId,
  workspaceId,
}: GetMyProjectsInterface) => {
  return useQuery({
    queryKey: [`get/my/projects/${organizationId}/${workspaceId}`],
    queryFn: () => getMyProjects({ organizationId, workspaceId }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetMyProjectsTeams = ({
  organizationId,
  workspaceId,
}: GetMyProjectsInterface) => {
  return useQuery({
    queryKey: [
      `get/project/teams/${organizationId}/${workspaceId}`,
    ],
    queryFn: () => getMyProjectsTeam({ organizationId, workspaceId }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetProjectById = ({
  organizationId,
  workspaceId,
  projectId,
}: ArchiveProjectsInterface) => {
  return useQuery({
    queryKey: [
      `get/project/by/id/${organizationId}/${workspaceId}/${projectId}`,
    ],
    queryFn: () => getProjectById({ organizationId, workspaceId, projectId }),
    enabled: !!organizationId && !!workspaceId && !!projectId,
  });
};

export const useGetAllProjects = ({
  organizationId,
}: {
  organizationId: string;
}) => {
  return useQuery({
    queryKey: [`get/all/projects/${organizationId}`],
    queryFn: () => getAllProjects({ organizationId }),
    enabled: !!organizationId,
  });
};


export const useGetEligibleProjectMembers = ({
  organizationId,
  workspaceId,
  projectId,
}: ArchiveProjectsInterface) => {
  return useQuery({
    queryKey: [
      `get/project/eligible/members/${organizationId}/${workspaceId}/${projectId}`,
    ],
    queryFn: () => getEligibleProjectMembers({ organizationId, workspaceId, projectId }),
    enabled: !!organizationId && !!workspaceId && !!projectId,
  });
};
