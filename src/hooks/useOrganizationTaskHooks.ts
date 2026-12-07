import {
  archiveTask,
  createTask,
  getAllDevelopersTask,
  getInReviewTask,
  getManagerTask,
  getMyDeveloperTask,
  getTaskById,
  getTesterTask,
  updateStatusTask,
  updateTask,
} from "@/services/helper/api-function/organizationTask.function";
import {
  ArchiveTaskInterface,
  CreateTaskInterface,
  GetAllDevelopersTaskInterface,
  GetMyDeveloperTaskInterface,
  GetTaskByIdInterface,
  updateTaskInterface,
  updateTaskStatusInterface,
} from "@/typescript/interface/organizationTask.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/organization/task/create"],
    mutationFn: ({
      organizationId,
      projectId,
      workspaceId,
      developerId,
      data,
    }: CreateTaskInterface) =>
      createTask({ organizationId, projectId, workspaceId, developerId, data }),
    onSuccess(res, variables) {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/${variables.developerId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/my/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/developer/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/organization/task/update"],
    mutationFn: ({
      organizationId,
      projectId,
      workspaceId,
      developerId,
      taskId,
      data,
    }: updateTaskInterface) =>
      updateTask({
        organizationId,
        projectId,
        workspaceId,
        developerId,
        taskId,
        data,
      }),
    onSuccess(res, variables) {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/tester/${variables.organizationId}/${variables.workspaceId}`,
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
          `/organization/task/get/in-review/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/${variables.developerId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/tasks/${variables.taskId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/my/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/developer/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useUpdateStatusTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/organization/task/status"],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      status,
      taskId,
      developerId,
    }: updateTaskStatusInterface) =>
      updateStatusTask({
        organizationId,
        workspaceId,
        projectId,
        status,
        taskId,
        developerId,
      }),
    onSuccess(res, variables) {
      toast.success(res?.message);

      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/tester/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/team-lead/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/tester/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/in-review/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/${variables.developerId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/tasks/${variables.taskId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/my/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/developer/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useArchiveTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/organization/task/status"],
    mutationFn: ({
      organizationId,
      workspaceId,
      projectId,
      taskId,
      developerId,
    }: ArchiveTaskInterface) =>
      archiveTask({
        organizationId,
        workspaceId,
        projectId,
        taskId,
        developerId,
      }),
    onSuccess(res, variables) {
      toast.success(res?.message);
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/tester/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/tester/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/in-review/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/manager/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/${variables.developerId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/my/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `/organization/task/get/${variables.organizationId}/${variables.projectId}/${variables.workspaceId}/tasks/${variables.taskId}`,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/developer/dashboard/${variables.organizationId}/${variables.workspaceId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useGetAllDeveloperTask = ({
  organizationId,
  projectId,
  workspaceId,
  developerId,
}: GetAllDevelopersTaskInterface) => {
  return useQuery({
    queryKey: [
      `/organization/task/get/${organizationId}/${projectId}/${workspaceId}/${developerId}`,
    ],
    queryFn: () =>
      getAllDevelopersTask({
        organizationId,
        projectId,
        workspaceId,
        developerId,
      }),
    enabled: !!organizationId && !!projectId && !!workspaceId && !!developerId,
  });
};

export const useGetTaskById = ({
  organizationId,
  projectId,
  workspaceId,
  taskId,
}: GetTaskByIdInterface) => {
  return useQuery({
    queryKey: [
      `/organization/task/get/${organizationId}/${projectId}/${workspaceId}/tasks/${taskId}`,
    ],
    queryFn: () =>
      getTaskById({ organizationId, projectId, workspaceId, taskId }),
    enabled: !!organizationId && !!projectId && !!workspaceId && !!taskId,
  });
};

export const useGetMyDeveloperTask = ({
  organizationId,
  workspaceId,
}: GetMyDeveloperTaskInterface) => {
  return useQuery({
    queryKey: [`/organization/task/get/my/${organizationId}/${workspaceId}`],
    queryFn: () =>
      getMyDeveloperTask({
        organizationId,
        workspaceId,
      }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetManagerTasks = ({
  organizationId,
  workspaceId,
}: GetMyDeveloperTaskInterface) => {
  return useQuery({
    queryKey: [
      `/organization/task/get/manager/${organizationId}/${workspaceId}`,
    ],
    queryFn: () =>
      getManagerTask({
        organizationId,
        workspaceId,
      }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetInReviewTasks = ({
  organizationId,
  workspaceId,
}: GetMyDeveloperTaskInterface) => {
  return useQuery({
    queryKey: [
      `/organization/task/get/in-review/${organizationId}/${workspaceId}`,
    ],
    queryFn: () =>
      getInReviewTask({
        organizationId,
        workspaceId,
      }),
    enabled: !!organizationId && !!workspaceId,
  });
};

export const useGetTesterTasks = ({
  organizationId,
  workspaceId,
}: GetMyDeveloperTaskInterface) => {
  return useQuery({
    queryKey: [
      `/organization/task/get/tester/${organizationId}/${workspaceId}`,
    ],
    queryFn: () =>
      getTesterTask({
        organizationId,
        workspaceId,
      }),
    enabled: !!organizationId && !!workspaceId,
  });
};
