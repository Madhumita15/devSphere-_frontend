import { getOrganizationChat } from "@/services/helper/api-function/organizationChat.function"
import { useQuery } from "@tanstack/react-query"

export const useGetOrganizationChatHooks =(organizationId:string)=>{
    return useQuery({
        queryKey: [`organization/chats/`,organizationId],
        queryFn: ()=> getOrganizationChat(organizationId),
        enabled: !!organizationId
    })
}