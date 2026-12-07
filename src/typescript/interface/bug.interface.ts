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
  status: "rejected" | "pending" | "resolved" | "accepted"

}

export interface GetBugByTesteInterfacer{
    organizationId:string,
  workspaceId:string,

}