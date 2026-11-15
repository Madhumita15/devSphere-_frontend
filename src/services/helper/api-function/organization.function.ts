import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "../endpoint";
import { getErrorMessage } from "../global.helper";

export const createOrganization = async({data}: {data: FormData})=>{
    try {
         const response = await axiosInstance.post(`${ENDPOINT.organization.create}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }
   

}