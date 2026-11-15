export interface OrganizationMemberInterface{
    _id: string,
    userId: string;
    organizationId: string;
    role: string;
    status: string
}