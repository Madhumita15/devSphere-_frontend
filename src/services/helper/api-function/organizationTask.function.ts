import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "../global.helper";
import { ENDPOINT } from "../endpoint";
import {
  ArchiveTaskInterface,
  CreateTaskInterface,
  GetAllDevelopersTaskInterface,
  GetMyDeveloperTaskInterface,
  GetTaskByIdInterface,
  updateTaskInterface,
  updateTaskStatusInterface,
} from "@/typescript/interface/organizationTask.interface";

export const createTask = async ({
  organizationId,
  workspaceId,
  projectId,
  developerId,
  data,
}: CreateTaskInterface) => {
  try {
    const response = await axiosInstance.post(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/developers/${developerId}`,
      data,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const updateTask = async ({
  organizationId,
  workspaceId,
  projectId,
  developerId,
  data,
  taskId,
}: updateTaskInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/developers/${developerId}`,
      data,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const updateStatusTask = async ({
  organizationId,
  workspaceId,
  projectId,
  taskId,
  status,
  developerId,
}: updateTaskStatusInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/developers/${developerId}/status`,
      {
        status: status,
      },
    );
    console.log("fresponse from function", response)
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const archiveTask = async ({
  organizationId,
  workspaceId,
  projectId,
  taskId,
  developerId,
}: ArchiveTaskInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/developers/${developerId}/archive`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const getAllDevelopersTask = async ({
  organizationId,
  workspaceId,
  projectId,
  developerId,
}: GetAllDevelopersTaskInterface) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/developers/${developerId}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getTaskById = async ({
  organizationId,
  workspaceId,
  projectId,
  taskId
}:GetTaskByIdInterface) => {
 
    
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getMyDeveloperTask = async({organizationId,workspaceId}:GetMyDeveloperTaskInterface)=>{
  try{
  const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/tasks/developers`,
    );
    return response.data; 

  }catch(error){
    throw getErrorMessage(error);
  }
}



export const getInReviewTask = async({organizationId,workspaceId}:GetMyDeveloperTaskInterface)=>{
  try{
  const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/tasks/in-review`,
    );
    return response.data; 

  }catch(error){
    throw getErrorMessage(error);
  }
}




export const getManagerTask = async({organizationId,workspaceId}:GetMyDeveloperTaskInterface)=>{
  try{
  const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/tasks/manager`,
    );
    return response.data; 

  }catch(error){
    throw getErrorMessage(error);
  }
}



export const getTesterTask = async({organizationId,workspaceId}:GetMyDeveloperTaskInterface)=>{
  try{
  const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/tasks/tester`,
    );
    return response.data; 

  }catch(error){
    throw getErrorMessage(error);
  }
}



