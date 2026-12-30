import {
  allOrganizationMembers,
  changeOrganizationMembersRole,
  changeOrganizationMembersStatus,
  getAllOrganizationMemberById,
  getAllOrganizationMembers,
  getOrganizationMemberShip,
} from "@/services/helper/api-function/organizationMember.function";
import {
  changeRoleFunctionInterface,
  changeStatusFunctionInterface,
  getMemberByIdFunctionInterface,
} from "@/typescript/interface/organizationMember.interface";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetOrganizationMemberShip = (organizationId: string) => {
  return useQuery({
    queryKey: ["organization/get/membership", organizationId],
    queryFn: () => getOrganizationMemberShip(organizationId),
    enabled: !!organizationId,
  });
};

export const useGetOrganizationAllMembers = ({
  organizationId,
  limit,
  page,
}: {
  organizationId: string;
  limit: number;
  page: number;
}) => {
  return useQuery({
    queryKey: ["organization/get/members", organizationId, page, limit],
    queryFn: () => getAllOrganizationMembers({ organizationId, page, limit }),
    placeholderData: (previousData, previousQuery) => {
      const previousOrganizationId = previousQuery?.queryKey[1];

      return previousOrganizationId === organizationId
        ? previousData
        : undefined;
    },
    enabled: !!organizationId,
  });
};

export const useAllOrganizationAllMembers = ({
  organizationId,
}: {
  organizationId: string;
}) => {
  return useQuery({
    queryKey: ["organization/get/all/members", organizationId],
    queryFn: () => allOrganizationMembers({ organizationId }),
    enabled: !!organizationId,
  });
};

export const useGetOrganizationMemberById = ({
  organizationId,
  memberId,
}: getMemberByIdFunctionInterface) => {
  return useQuery({
    queryKey: [`organization/get/member/${memberId}`],
    queryFn: () => getAllOrganizationMemberById({ organizationId, memberId }),
    enabled: !!memberId,
  });
};

export const useChangeOrganizationMemberStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`organization/get/member/status`],
    mutationFn: ({
      organizationId,
      memberId,
      status,
    }: changeStatusFunctionInterface) =>
      changeOrganizationMembersStatus({ organizationId, memberId, status }),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      queryClient.invalidateQueries({
        queryKey: [`organization/get/members`, variables.organizationId],
      });
      queryClient.invalidateQueries({
        queryKey: [`organization/get/all/members`, variables.organizationId],
      });
      queryClient.invalidateQueries({
        queryKey: [`organization/get/member/${variables.memberId}`],
      });

      queryClient.invalidateQueries({
        queryKey: [
          `organization/organization-owner/dashboard/${variables.organizationId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};

export const useChangeOrganizationMemberRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [`organization/get/member/role`],
    mutationFn: ({
      organizationId,
      memberId,
      role,
    }: changeRoleFunctionInterface) =>
      changeOrganizationMembersRole({ organizationId, memberId, role }),
    onSuccess: (res, variables) => {
      toast.success(res.message);
      queryClient.invalidateQueries({
        queryKey: [`organization/get/members`, variables.organizationId],
      });
      queryClient.invalidateQueries({
        queryKey: [`organization/get/all/members`, variables.organizationId],
      });
      queryClient.invalidateQueries({
        queryKey: [`organization/get/member/${variables.memberId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [
          `organization/organization-owner/dashboard/${variables.organizationId}`,
        ],
      });
    },
    onError: (err: string) => {
      toast.error(err);
    },
  });
};
