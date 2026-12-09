import {
  createBug,
  getBugByTeamManager,
  getBugByTester,
  updateBug,
  updateBugStatus,
} from "@/services/helper/api-function/bug.function";
import {
  CreateBugInterface,
  GetBugByTesteInterfacer,
  UpdateBugInterface,
  UpdateBugStatusInterface,
} from "@/typescript/interface/bug.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetAllBugByTester = ({
  organizationId,
  workspaceId,
}: GetBugByTesteInterfacer) => {
  return useQuery({
    queryKey: [`/organization/bug/get/tester/${organizationId}/${workspaceId}`],
    queryFn: () =>
      getBugByTester({
        organizationId,
        workspaceId,
      }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetAllBugByTeamleadAndManager = ({
  organizationId,
  workspaceId,
}: GetBugByTesteInterfacer) => {
  return useQuery({
    queryKey: [
      `/organization/bug/get/teamlead/manager/${organizationId}/${workspaceId}`,
    ],
    queryFn: () =>
      getBugByTeamManager({
        organizationId,
        workspaceId,
      }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useCreateBug = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`/organization/bug/create`],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      taskId,
      data,
    }: CreateBugInterface) =>
      createBug({ organizationId, workspaceId, projectId, taskId, data }),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/bug/get/teamlead/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/tester/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });


      queryClient.invalidateQueries({
        queryKey: [
          `/organization/bug/get/tester/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};



export const useUpdateBug = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`/organization/bug/update`],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      taskId,
      data,
      bugId
    }: UpdateBugInterface) =>
      updateBug({ organizationId, workspaceId, projectId, taskId, data, bugId }),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/bug/get/teamlead/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `/organization/bug/get/tester/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/tester/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};



export const useUpdateBugStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`/organization/bug/update/status`],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      taskId,
      status,
      bugId,
      rejectionReason
    }: UpdateBugStatusInterface) =>
      updateBugStatus({ organizationId, workspaceId, projectId, taskId, status, bugId, rejectionReason }),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/bug/get/teamlead/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `/organization/bug/get/tester/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/tester/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

