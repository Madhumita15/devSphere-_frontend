import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "../global.helper";
import { ENDPOINT } from "../endpoint";
import { OrganizationInvitationInputType } from "@/typescript/types/invitation.type";

export const getOrganizationPendingInvitations = async () => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_invitation.getPending}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const sendOrganizationInvitation = async ({
  data,
  organizationId,
}: {
  data: OrganizationInvitationInputType;
  organizationId: string;
}) => {
  try {
    const response = await axiosInstance.post(
      `${ENDPOINT.organization_invitation.invitations}/${organizationId}`,
      data,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const getOrganizationInvitationToken = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_invitation.verifyToken}/${token}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const updateOrganizationInvitationStatus = async ({
  organizationId,
  invitationId,
  status,
}: {
  organizationId: string;
  invitationId: string;
  status: "accepted" | "rejected";
}) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization_invitation.invitations}/${organizationId}/${invitationId}/status`,
      {
        status: status,
      },
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const getAllOrganizationInvitation = async (organizationId: string) => {
  try {
    const response = await axiosInstance.get(
      `${ENDPOINT.organization_invitation.invitations}/${organizationId}`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const resendOrganizationInvitation = async ({
  organizationId,
  invitationId,
}: {
  organizationId: string;
  invitationId: string;
}) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization_invitation.invitations}/${organizationId}/${invitationId}/resend`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};

export const revokeOrganizationInvitation = async ({
  organizationId,
  invitationId,
}: {
  organizationId: string;
  invitationId: string;
}) => {
  try {
    const response = await axiosInstance.patch(
      `${ENDPOINT.organization_invitation.invitations}/${organizationId}/${invitationId}/revoke`,
    );
    return response.data;
  } catch (error) {
    throw getErrorMessage(error);
  }
};
