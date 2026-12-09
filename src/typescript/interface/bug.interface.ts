import { BugSeverity, BugStatus } from "../types/bug.input";

export interface BugData{
    title: string;
    description: string;
    severity: "low" | "medium" | "critical" | "high"
}


export interface CreateBugInterface{
    organizationId:string,
  workspaceId:string,
  projectId:string,
  taskId:string,
  data:BugData,

}


export interface UpdateBugInterface{
    organizationId:string,
  workspaceId:string,
  projectId:string,
  taskId:string,
  data:BugData,
  bugId: string

}


export interface UpdateBugStatusInterface{
    organizationId:string,
  workspaceId:string,
  projectId:string,
  taskId:string,
  bugId: string,
  status: "rejected" | "pending" | "resolved" | "accepted",
  rejectionReason?: string

}

export interface GetBugByTesteInterfacer{
    organizationId:string,
  workspaceId:string,

}


export interface BugReport {
  _id: string;
  title: string;
  description: string;
  severity: BugSeverity;
  status: BugStatus;
  taskId: string;
  projectId: string;
  reportedBy: string;
  reviewComment: string;
  rejectionReason?: string;
  reviewedAt: string | null;
  createdAt: string;
  task: {
    _id: string;
    title: string;
    description: string;
    status: string;
    priority: string;
  };
  project: {
    _id: string;
    name: string;
    description: string;
    status: string;
  };
}

export interface BugApiResponse {
  success: boolean;
  message: string;
  data: BugReport[];
}