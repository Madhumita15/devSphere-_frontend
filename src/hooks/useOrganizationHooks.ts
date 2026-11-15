import { createOrganization } from "@/services/helper/api-function/organization.function"
import { useMutation } from "@tanstack/react-query"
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