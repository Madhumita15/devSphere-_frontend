import { getOrganizationPendingInvitations } from "@/services/helper/api-function/organizationPendingInvitations"
import { useQuery } from "@tanstack/react-query"

export const useGetOrganizationPendingInvitation = ()=>{
    return useQuery({
        queryKey: ["invitations/my/pending"],
        queryFn: getOrganizationPendingInvitations
    })
}

