export type OrganizationTaskType={
    title: string;
    description: string;
     

}

export type OrganizationTaskInputType = {
    startDate: string;
    dueDate: string;
    priority: "low"| "medium"| "high"| "urgent";
    title: string;
    description: string;
}

export type TaskStatus =
  | "todo"
  | "in-progress"
  | "in-review"
  | "changes-requested"
  | "testing"
  | "completed"
  | "on-hold";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface DeveloperInfo {
  _id: string;
  name: string;
  email: string;
  profile_image: string;
}

export interface DeveloperTask {
  _id: string;
  organizationId: string;
  workspaceId: string;
  projectId: string;
  assignedBy: string;
  assignedTo: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  progress: number;
  startDate: string;
  dueDate: string;
  completedAt: string | null;
  reviewedBy: string | null;
  reviewComment: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  developer: DeveloperInfo;
}