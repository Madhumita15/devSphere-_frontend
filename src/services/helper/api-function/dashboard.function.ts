import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "../endpoint";
import { getErrorMessage } from "../global.helper";

export const getDeveloperDashboard = async ({organizationId, workspaceId}: {organizationId:string, workspaceId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/developers/dashboard`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};




export const getTesterDashboard = async ({organizationId, workspaceId}: {organizationId:string, workspaceId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/testers/dashboard`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getTeamLeadDashboard = async ({organizationId, workspaceId}: {organizationId:string, workspaceId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/team-lead/dashboard`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};


export const getManagerDashboard = async ({organizationId, workspaceId}: {organizationId:string, workspaceId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/project-manager/dashboard`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getOwnerDashboard = async ({organizationId}: {organizationId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/organization-owner/dashboard`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};


export const getAdminDashboard = async ({organizationId}: {organizationId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/organization-admin/dashboard`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};