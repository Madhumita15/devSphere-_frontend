import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "../endpoint";
import { getErrorMessage } from "../global.helper";
import { CreateBugInterface, GetBugByTesteInterfacer, UpdateBugInterface, UpdateBugStatusInterface } from "@/typescript/interface/bug.interface";


export const createBug = async ({
  organizationId,
  workspaceId,
  projectId,
  taskId,
  data,
}:CreateBugInterface) => {
  try {
    const response = await axiosInstance.post(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/bugs`,
      data,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};


export const updateBug = async ({
  organizationId,
  workspaceId,
  projectId,
  taskId,
  data,
  bugId
}:UpdateBugInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/bugs/${bugId}`,
      data,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};


export const updateBugStatus = async ({
  organizationId,
  workspaceId,
  projectId,
  taskId,
  status,
  bugId,
  rejectionReason
}:UpdateBugStatusInterface) => {
  try {
    console.log("rejection", rejectionReason)
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}/bugs/${bugId}/status`,{
        status: status,
        rejectionReason: rejectionReason
      }
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getBugByTester = async ({
  organizationId,
  workspaceId
}:GetBugByTesteInterfacer) => {
  try {
    console.log("hello")
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/bugs/tester`);
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};



export const getBugByTeamManager = async ({
  organizationId,
  workspaceId
}:GetBugByTesteInterfacer) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/bugs/manager`);
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};