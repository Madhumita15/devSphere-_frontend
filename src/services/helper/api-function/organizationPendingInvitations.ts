import { axiosInstance } from "@/lib/axiosInstance"
import { getErrorMessage } from "../global.helper"
import { ENDPOINT } from "../endpoint"

export const getOrganizationPendingInvitations = async()=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.organization_invitation.getPending}`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }
}