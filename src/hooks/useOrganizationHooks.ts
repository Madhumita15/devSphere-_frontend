import { createOrganization, getOrganization, getOrganizationByUserId, transferOrganizationOwner, updateOrganization, updateOrganizationStatus } from "@/services/helper/api-function/organization.function"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const useCreateOrganization = ()=>{
    return useMutation({
        mutationKey: ["create-organization"],
        mutationFn: ({data}: {data: FormData}) => createOrganization({data}),
        onSuccess: (res)=>{
            toast.success(res?.message)
            
           
        },
        onError: (err:string)=>{
            toast.error(err)
        }
    })
} 


export const useGetOrganizationByUserId = ()=>{
    return useQuery({
        queryKey: [`organizations/get`],
        queryFn: ()=> getOrganizationByUserId(),
    })
} 




export const useGetOrganization = (organizationId: string)=>{
    return useQuery({
        queryKey: [`organization/get/${organizationId}`],
        queryFn: ()=> getOrganization(organizationId),
        enabled: !!organizationId
    })
} 


export const useUpdateOrganizationStatus = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["organization/update/status"],
        mutationFn: ({organizationId, status}: {organizationId: string, status: string}) => updateOrganizationStatus({organizationId, status}),
        onSuccess: (res, variables)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: [`organization/get/${variables.organizationId}`]})
           
        },
        onError: (err:string)=>{
            toast.error(err)
        }
    })
} 


export const useUpdateOrganization = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["organization/update"],
        mutationFn: ({organizationId, data}: {organizationId: string, data: FormData}) => updateOrganization({organizationId, data}),
        onSuccess: (res, variables)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: [`organization/get/${variables.organizationId}`]})
           
        },
        onError: (err:string)=>{
            toast.error(err)
        }
    })
} 




export const useTransferOrganizationOwner = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["organization/update/owner-transfer"],
        mutationFn: ({organizationId, transferId}: {organizationId: string, transferId: string}) => transferOrganizationOwner({organizationId, transferId}),
        onSuccess: (res, variables)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: [`organization/get/${variables.organizationId}`]})
            queryClient.invalidateQueries({queryKey: [`rganization/get/membership`]})
            queryClient.invalidateQueries({queryKey: [`organization/get/members`]})
           
           
        },
        onError: (err:string)=>{
            toast.error(err)
        }
    })
} 





