import { getAdminDashboard, getDeveloperDashboard, getManagerDashboard, getOwnerDashboard, getTeamLeadDashboard, getTesterDashboard } from "@/services/helper/api-function/dashboard.function"
import { useQuery } from "@tanstack/react-query"

export const useGetDeveloperDashboard = ({organizationId, workspaceId}: {organizationId:string, workspaceId:string})=>{
    return useQuery({
        queryKey: [`organization/developer/dashboard/${organizationId}/${workspaceId}`],
        queryFn: ()=> getDeveloperDashboard({organizationId, workspaceId}),
        enabled: !!organizationId && !!workspaceId
    })
} 


export const useGetTesterDashboard = ({organizationId, workspaceId}: {organizationId:string, workspaceId:string})=>{
    return useQuery({
        queryKey: [`organization/tester/dashboard/${organizationId}/${workspaceId}`],
        queryFn: ()=> getTesterDashboard({organizationId, workspaceId}),
        enabled: !!organizationId && !!workspaceId
    })
} 


export const useGetTeamLeadDashboard = ({organizationId, workspaceId}: {organizationId:string, workspaceId:string})=>{
    return useQuery({
        queryKey: [`organization/team-lead/dashboard/${organizationId}/${workspaceId}`],
        queryFn: ()=> getTeamLeadDashboard({organizationId, workspaceId}),
        enabled: !!organizationId && !!workspaceId
    })
} 


export const useGetProjectManagerDashboard = ({organizationId, workspaceId}: {organizationId:string, workspaceId:string})=>{
    return useQuery({
        queryKey: [`organization/project-manager/dashboard/${organizationId}/${workspaceId}`],
        queryFn: ()=> getManagerDashboard({organizationId, workspaceId}),
        enabled: !!organizationId && !!workspaceId
    })
} 


export const useGetOwnerDashboard = ({organizationId}: {organizationId:string})=>{
    return useQuery({
        queryKey: [`organization/organization-owner/dashboard/${organizationId}`],
        queryFn: ()=> getOwnerDashboard({organizationId}),
        enabled: !!organizationId
    })
} 



export const useGetAdminDashboard = ({organizationId}: {organizationId:string})=>{
    return useQuery({
        queryKey: [`organization/organization-admin/dashboard/${organizationId}`],
        queryFn: ()=> getAdminDashboard({organizationId}),
        enabled: !!organizationId
    })
} 