import { axiosInstance } from "@/lib/axiosInstance"
import { getErrorMessage } from "../global.helper"
import { ENDPOINT } from "../endpoint"

export const getUserProfile = async()=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.user.get}`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}


export const updateUserProfile = async({data}: {data: FormData})=>{
    try {
        const response = await axiosInstance.patch(`${ENDPOINT.user.get}`, data)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}



export const getActiveSession = async()=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.auth.activeSession}`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }
}



export const getSessionHistory = async()=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.auth.historySession}`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }
}