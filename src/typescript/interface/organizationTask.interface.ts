import { OrganizationTaskInputType, TaskStatus } from "../types/task.type";

export interface CreateTaskInterface {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  developerId: string;
  data: OrganizationTaskInputType;
}

export interface updateTaskInterface {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  developerId: string;
  taskId: string;
  data: Partial<OrganizationTaskInputType>;
}

export interface updateTaskStatusInterface {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  developerId: string;
  taskId: string;
  status: TaskStatus;
}

export interface ArchiveTaskInterface {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  developerId: string;
  taskId: string;
}

export interface GetAllDevelopersTaskInterface {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  developerId: string;
}

export interface GetTaskByIdInterface {
  organizationId: string;
  workspaceId: string;
  projectId: string;
  taskId: string;
}


export interface GetMyDeveloperTaskInterface{
  organizationId: string;
  workspaceId:string

}



export interface TesterProject {
  _id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
}

export interface TesterTask {
  _id: string;
  organizationId: string;
  workspaceId: string;
  projectId: string;
  assignedBy: string;
  assignedTo: string;
  title: string;
  description: string;
  status:
    | "todo"
    | "in-progress"
    | "in-review"
    | "changes-requested"
    | "testing"
    | "completed"
    | "on-hold";
  priority: "low" | "medium" | "high" | "urgent";
  progress: number;
  startDate: string;
  dueDate: string;
  completedAt: string | null;
  reviewedBy: string | null;
  reviewComment: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  project: TesterProject;
}

export interface TesterTasksResponse {
  success: boolean;
  message: string;
  data: TesterTask[];
}
