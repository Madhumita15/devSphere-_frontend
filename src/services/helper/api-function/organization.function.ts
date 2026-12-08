import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "../endpoint";
import { getErrorMessage } from "../global.helper";

export const createOrganization = async ({ data }: { data: FormData }) => {
  try {
    const response = await axiosInstance.post(
      `${ENDPOINT.organization.create}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};


export const getOrganizationByUserId = async () => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};




export const getOrganization = async (organizationId: string) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization.create}/${organizationId}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const updateOrganizationStatus = async ({
  organizationId,
  status,
}: {
  organizationId: string;
  status: string;
}) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/status`,
      { status: status },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const updateOrganization = async ({ organizationId, data }:{organizationId: string, data: FormData}) => {
  try {
    console.log("data from function", data)
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}`,
      data
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};






export const transferOrganizationOwner = async ({ organizationId, transferId }: {transferId: string, organizationId:string}) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization.create}/${organizationId}/owner-transfer`, {transferId: transferId}
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};
