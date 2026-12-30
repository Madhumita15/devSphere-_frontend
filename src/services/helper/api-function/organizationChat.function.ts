import { axiosInstance } from "@/lib/axiosInstance"
import { getErrorMessage } from "../global.helper"
import { ENDPOINT } from "../endpoint"

export const getOrganizationChat =async (organizationId:string)=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/chats`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }
}