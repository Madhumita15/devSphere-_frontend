import {
  getAllOrganizationInvitation,
  getOrganizationInvitationToken,
  getOrganizationPendingInvitations,
  resendOrganizationInvitation,
  revokeOrganizationInvitation,
  sendOrganizationInvitation,
  updateOrganizationInvitationStatus,
} from "@/services/helper/api-function/organizationInvitations.functon";
import { OrganizationInvitationInputType } from "@/typescript/types/invitation.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetOrganizationPendingInvitation = () => {
  return useQuery({
    queryKey: ["invitations/my/pending"],
    queryFn: getOrganizationPendingInvitations,
  });
};

export const useSendOrganizationInvitation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["invitations/send"],
    mutationFn: ({
      data,
      organizationId,
    }: {
      data: OrganizationInvitationInputType;
      organizationId: string;
    }) => sendOrganizationInvitation({ data, organizationId }),
    onSuccess: (res, variables) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["invitations/my/pending"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/all/get"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/token"] });
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
   
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useGetOrganizationInvitationToken = (token: string) => {
  return useQuery({
    queryKey: ["invitations/token"],
    queryFn: () => getOrganizationInvitationToken(token),
  });
};

export const useUpdateOrganizationInvitationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["invitation/status"],
    mutationFn: ({
      organizationId,
      invitationId,
      status,
    }: {
      organizationId: string;
      invitationId: string;
      status: "accepted" | "rejected";
    }) =>
      updateOrganizationInvitationStatus({
        organizationId,
        invitationId,
        status,
      }),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ["invitations/my/pending"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/token"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/all/get"] });
       queryClient.invalidateQueries({
        queryKey: [`organization/organization-owner/dashboard/${variables.organizationId}`],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useGetOrganizationAllInvitation = (organizationId: string) => {
  return useQuery({
    queryKey: ["invitations/all/get"],
    queryFn: () => getAllOrganizationInvitation(organizationId),
  });
};

export const useResendOrganizationInvitation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["invitations/resend"],
    mutationFn: ({
      organizationId,
      invitationId,
    }: {
      organizationId: string;
      invitationId: string;
    }) => resendOrganizationInvitation({ organizationId, invitationId }),
    onSuccess: (res) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["invitations/my/pending"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/all/get"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/token"] });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useRevokeOrganizationInvitation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["invitations/revoke"],
    mutationFn: ({
      organizationId,
      invitationId,
    }: {
      organizationId: string;
      invitationId: string;
    }) => revokeOrganizationInvitation({ organizationId, invitationId }),
    onSuccess: (res) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["invitations/my/pending"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/all/get"] });
      queryClient.invalidateQueries({ queryKey: ["invitations/token"] });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};
