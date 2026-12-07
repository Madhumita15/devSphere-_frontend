import { axiosInstance } from "@/lib/axiosInstance"
import { getErrorMessage } from "../global.helper"
import { ENDPOINT } from "../endpoint"
import { CreateOrganizationWorkspaceInterface, GetOrganizationWorkspaceByIdInterface, UpdateOrganizationWorkspaceInterface, UpdateOrganizationWorkspaceStatusInterface } from "@/typescript/interface/organizationWorkspace.interface";


export const createOrganizationWorkspace = async({data, organizationId}: CreateOrganizationWorkspaceInterface)=>{
    try {
        const response = await axiosInstance.post(`${ENDPOINT.workspace.get}/${organizationId}/workspaces`, data)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}


export const getOrganizationWorkspace = async({organizationId}: {organizationId: string})=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.workspace.get}/${organizationId}/workspaces`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}



export const getOrganizationWorkspaceById = async({organizationId, workspaceId}:GetOrganizationWorkspaceByIdInterface)=>{
    try {
        const response = await axiosInstance.get(`${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}




export const updateOrganizationWorkspace = async({data, organizationId, workspaceId}:UpdateOrganizationWorkspaceInterface)=>{
    try {
        const response = await axiosInstance.patch(`${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}`, data)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}





export const updateOrganizationWorkspaceStatus = async({status, organizationId, workspaceId}: UpdateOrganizationWorkspaceStatusInterface)=>{
    try {
        const response = await axiosInstance.patch(`${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/status`, {
            status: status
        })
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}


export const archiveOrganizationWorkspace = async({organizationId, workspaceId}:GetOrganizationWorkspaceByIdInterface)=>{
    try {
        const response = await axiosInstance.patch(`${ENDPOINT.workspace.get}/${organizationId}/workspaces/${workspaceId}/archive`)
        return response.data
        
    } catch (error) {
        throw getErrorMessage(error)
        
    }

}