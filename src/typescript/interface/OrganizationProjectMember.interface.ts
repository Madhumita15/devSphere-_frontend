export interface ProjectMemberData{
    userId: string;
    role: "team-lead" | "developer" | "tester"
}


export interface CreateProjectMembersInterface{
     organizationId: string, 
     workspaceId:string, 
     projectId:string,
     data: ProjectMemberData

}

export interface GetProjectAllMembersInterface{
    organizationId: string;
    workspaceId:string;
    projectId:string;

}

export interface ChangeProjectAllMemberStatus{
    organizationId: string;
    workspaceId:string;
    projectId:string;
    projectMemberId: string;
    status: "active" | "inActive"

}



export interface TeamDeveloperUserType {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

export interface TeamDeveloperType {
  _id: string;
  userId: string;
  role: "developer";
  status: "active" | "inactive";
  user: TeamDeveloperUserType;
}

export interface TeamProjectType {
  _id: string;
  organizationId: string;
  workspaceId: string;
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  status: "planning" | "active" | "on-hold" | "completed" | "cancelled";
  priority: "low" | "medium" | "high" | "urgent";
  isArchived: boolean;
}

export interface TeamWithDevelopersType {
  _id: string;
  projectId: string;
  project: TeamProjectType;
  developers: TeamDeveloperType[];
}

export interface TeamsDeveloperResponseType {
  success: boolean;
  message: string;
  data: TeamWithDevelopersType[];
}


export interface ProjectMemberUser {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
}

export interface ProjectMember {
  _id: string;
  userId: string;
  role: string;
  user: ProjectMemberUser;
}

export interface MyProjectInterface {
  _id: string;
  projectId: string;
  role: string;
  project: {
    _id: string;
    name: string;
    description?: string;
    status: string;
    priority?: string;
    startDate?: string;
    deadline?: string;
    endDate?: string;
  };
  members: ProjectMember[];
}