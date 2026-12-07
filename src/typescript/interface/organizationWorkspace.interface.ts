export interface UpdateOrganizationWorkspaceStatusInterface{
    status: string;
    organizationId: string;
    workspaceId: string
}

export interface UpdateOrganizationWorkspaceInterface{
    organizationId: string;
    workspaceId: string;
    data: FormData
}

export interface GetOrganizationWorkspaceByIdInterface{
    organizationId: string, 
    workspaceId: string

}

export interface WorkspaceDataInterface{
        name: string;
        description?: string | undefined;
        workspace_logo?: File | null;

    
}


export interface CreateOrganizationWorkspaceInterface{
    organizationId: string;
    data: FormData
}

