import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "../global.helper";
import { ENDPOINT } from "../endpoint";
import {
  changeRoleFunctionInterface,
  changeStatusFunctionInterface,
  getMemberByIdFunctionInterface,
} from "@/typescript/interface/organizationMember.interface";

export const getOrganizationMemberShip = async (organizationId: string) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_member.getMemberShip}/${organizationId}/membership`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const getAllOrganizationMembers = async ({organizationId, limit, page}: {organizationId:string, limit:number, page: number}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_member.getMemberShip}/${organizationId}/members`, {
        params: {page, limit}
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const getAllOrganizationMemberById = async ({
  organizationId,
  memberId,
}: getMemberByIdFunctionInterface) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_member.getMemberShip}/${organizationId}/${memberId}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const changeOrganizationMembersRole = async ({
  organizationId,
  memberId,
  role,
}: changeRoleFunctionInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization_member.getMemberShip}/${organizationId}/${memberId}/change-role`,
      {
        role: role,
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const changeOrganizationMembersStatus = async ({
  organizationId,
  memberId,
  status,
}: changeStatusFunctionInterface) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization_member.getMemberShip}/${organizationId}/${memberId}/status`,
      {
        status: status,
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};


export const allOrganizationMembers = async ({organizationId}: {organizationId:string}) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_member.getMemberShip}/${organizationId}/all-members`
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};
