import { axiosInstance } from "@/lib/axiosInstance"
import { getErrorMessage } from "../global.helper"
import { ENDPOINT } from "../endpoint"
import { ArchiveProjectsInterface, CreateProjectsInterface, GetMyProjectsInterface, UpdateProjectsInterface, UpdateProjectsStatusInterface } from "@/typescript/interface/OrganizationProject.interface"



export const createProjects = async({data, organizationId, workspaceId}: CreateProjectsInterface)=>{
    try{
        const response = await axiosInstance.post(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects`, data)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}

export const getMyProjects = async({ organizationId, workspaceId}:GetMyProjectsInterface)=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}



export const getProjectById = async({ organizationId, workspaceId, projectId}:ArchiveProjectsInterface)=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}


export const getEligibleProjectMembers = async({ organizationId, workspaceId, projectId}:ArchiveProjectsInterface)=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/eligible-members`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }
    
}




export const getAllProjects = async({ organizationId}: {organizationId: string})=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/projects`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}


export const getMyProjectsTeam = async({ organizationId, workspaceId}: GetMyProjectsInterface)=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/teams`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}


export const updateProjects = async({data, organizationId, workspaceId, projectId}: UpdateProjectsInterface)=>{
    try{
        const response = await axiosInstance.patch(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}`, data)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}




export const updateProjectsStatus = async({ organizationId, workspaceId, projectId, status}:UpdateProjectsStatusInterface)=>{
    try{
        const response = await axiosInstance.patch(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/status`, {
            status: status
        })
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}




export const archiveProjects = async({ organizationId, workspaceId, projectId}:ArchiveProjectsInterface)=>{
    try{
        const response = await axiosInstance.patch(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/archive`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}