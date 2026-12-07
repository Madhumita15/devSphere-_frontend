import { getActiveSession, getSessionHistory, getUserProfile, updateUserProfile } from "@/services/helper/api-function/user.function"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const useGetUserProfile = ()=>{
    return useQuery({
        queryKey: ["profile/get"],
        queryFn: getUserProfile
    })

}


export const useUpdateUserProfile = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["profile/update"],
        mutationFn: ({data}: {data: FormData})=> updateUserProfile({data}),
        onSuccess: (res)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: ["profile/get"]})
        },
        onError: (error:string)=>{
            toast.error(error)
        }
    })

}


export const useGetActiveSession = ()=>{
    return useQuery({
        queryKey: ["active/session"],
        queryFn: getActiveSession
    })
}


export const useGetSessionsHistory = ()=>{
    return useQuery({
        queryKey: ["session/history"],
        queryFn: getSessionHistory
    })
}