import { axiosInstance } from "@/lib/axiosInstance"
import { ENDPOINT } from "../endpoint"
import { getErrorMessage } from "../global.helper"
import { ChangeProjectAllMemberStatus, CreateProjectMembersInterface, GetProjectAllMembersInterface } from "@/typescript/interface/OrganizationProjectMember.interface"



export const createProjectMember = async({data, organizationId, workspaceId, projectId}: CreateProjectMembersInterface)=>{
    try{
        const response = await axiosInstance.post(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/members`, data)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }
}


export const getProjectAllMembers = async({ organizationId, workspaceId, projectId}:GetProjectAllMembersInterface)=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/members`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}



export const getMyTeams = async({ organizationId, workspaceId}:{organizationId:string, workspaceId:string})=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/my-teams`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}




export const getTeamDevelopers = async({ organizationId, workspaceId}:{organizationId:string, workspaceId:string})=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/teams-developer`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}



export const getMyAllProjects = async({ organizationId, workspaceId}:{organizationId:string, workspaceId:string})=>{
    try{
        const response = await axiosInstance.get(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/my-projects`)
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}




export const changeProjectAllMemberStatus = async({ organizationId, workspaceId, projectId, projectMemberId, status}:ChangeProjectAllMemberStatus)=>{
    try{
        const response = await axiosInstance.patch(`${ENDPOINT.organization.create}/${organizationId}/workspaces/${workspaceId}/projects/${projectId}/members/${projectMemberId}/status`, {
            status: status
        })
        return response.data

    }catch(error){
        throw getErrorMessage(error)
    }

}

