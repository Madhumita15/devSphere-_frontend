import { axiosInstance } from "@/lib/axiosInstance"
import { getErrorMessage } from "../global.helper"
import { ENDPOINT } from "../endpoint"

export const getOrganizationMemberShip = async(organizationId: string)=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.organization_member.getMemberShip}/${organizationId}/membership`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
        
    }

}