import { getOrganizationMemberShip } from "@/services/helper/api-function/organizationMemberShip.function"
import { useQuery } from "@tanstack/react-query"

export const useGetOrganizationMemberShip = (organizationId: string)=>{
    return useQuery({
        queryKey: ["organization/get/membership"],
        queryFn: ()=> getOrganizationMemberShip(organizationId)
    })
}