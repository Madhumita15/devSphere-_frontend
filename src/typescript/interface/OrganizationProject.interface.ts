import { Dispatch } from "react";
import { OrganizationProjectType, PriorityType, ProjectStatusType } from "../types/project.type";
import { reducerInitialStateInterface } from "./reducer.interface";
import { ManageActionType } from "@/reducer/manageReducer";



export interface CreateProjectsInterface{
    organizationId: string;
    workspaceId: string;
    data: OrganizationProjectType
}

export interface GetMyProjectsInterface{
    organizationId: string;
    workspaceId: string
}

export interface UpdateProjectsStatusInterface{
    organizationId: string;
    workspaceId:string;
    projectId: string;
    status: ProjectStatusType;

}

export interface ArchiveProjectsInterface{
    organizationId: string;
    workspaceId:string;
    projectId: string

}

export interface UpdateProjectsInterface{
    organizationId: string;
    workspaceId:string;
    projectId: string;
    data: Partial<OrganizationProjectType>

}


export interface ProjectDialogInterface {
    organizationId: string;
    workspaceId: string;
    state: reducerInitialStateInterface;
    dispatch: Dispatch<ManageActionType>;
    
}

export interface ProjectTablePropsInterface {
  organizationId: string;
  workspaceId: string;
  dispatch: Dispatch<ManageActionType>
}