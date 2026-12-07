"use client";

import { useGetOrganizationMemberShip } from "@/hooks/useOrganizationMemberHooks";
import { OrganizationMemberInterface } from "@/typescript/interface/organizationMember.interface";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function OverviewFunction() {
  const { organizationId } = useParams<{ organizationId: string }>();
  const router = useRouter();

  const {
    data: memberData,
    isLoading,
    isError,
    error,
  } = useGetOrganizationMemberShip(organizationId);
  let role: string | null = null;
  memberData?.data?.forEach((member: OrganizationMemberInterface) => {
    role = member.role;
  });

  useEffect(() => {
    if (!role) return;

    switch (role) {
      case "organization-owner":
        router.replace(`/organization/${organizationId}/owner/overview`);
        break;

      case "organization-admin":
        router.replace(`/organization/${organizationId}/admin/overview`);
        break;

      default:
        // All regular members go to workspace selection
        router.replace(
          `/organization/${organizationId}/workspaces-member`
        );
        break;
    }
  }, [role, organizationId, router]);

  if (isLoading) {
    return <div>Loading your workspace...</div>;
  }

  if (isError) {
    return (
      <div>
        {error.message || "Unable to load your organization membership"}
      </div>
    );
  }

  return <div>Redirecting to your workspace...</div>;
}
