import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "../global.helper";
import { ENDPOINT } from "../endpoint";
import { GetOrganizationWorkspaceByIdInterface } from "@/typescript/interface/organizationWorkspace.interface";
import {
  ChangeOrganizationWorkspaceMemberRoleInterface,
  CreateOrganizationWorkspaceMemberInterface,
  GetOrganizationWorkspaceMemberByIdInterface,
  UpdateOrganizationWorkspaceMemberStatusInterface,
} from "@/typescript/interface/organizationWorkspaceMember.interface";


export const getMyWorkspaces = async(organizationId:string)=>{
  try {
    const response = await axiosInstance.get(`${ENDPOINT.workspace.get}/${organizationId}/my-workspaces`)
    return response.data
    
  } catch (error) {
    throw getErrorMessage(error)
    
  }
}

export const getMyWorkspaceMembership = async({organizationId, workspaceId}: {organizationId: string, workspaceId:string})=>{
  try {
    const response = await axiosInstance.get(`${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/my-membership`)
    return response.data
    
  } catch (error) {
    throw getErrorMessage(error)
    
  }
}



export const createOrganizationWorkspaceMember = async ({
  data,
  organizationId,
  workspaceId,
}: CreateOrganizationWorkspaceMemberInterface) => {
  try {
    const response = await axiosInstance.post(
      `${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/members`,
      data,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getOrganizationWorkspaceAllMembers = async ({
  organizationId,
  workspaceId,
}: GetOrganizationWorkspaceByIdInterface) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/members`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const getOrganizationWorkspaceMemberById = async ({
  organizationId,
  workspaceId,
  workspaceMemberId,
}: GetOrganizationWorkspaceMemberByIdInterface) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/members/${workspaceMemberId}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const updateOrganizationWorkspaceMemberStatus = async ({
  organizationId,
  workspaceId,
  workspaceMemberId,
  status,
}: UpdateOrganizationWorkspaceMemberStatusInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/members/${workspaceMemberId}/status`,
      {
        status: status,
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const changeOrganizationWorkspaceMemberRole = async ({
  organizationId,
  workspaceId,
  workspaceMemberId,
  role,
}: ChangeOrganizationWorkspaceMemberRoleInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/members/${workspaceMemberId}/role`,
      {
        role: role,
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};
