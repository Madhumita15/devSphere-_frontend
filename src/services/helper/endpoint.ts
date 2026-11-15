export const ENDPOINT = {
    auth: {
        register: "/auth/register",
        login: "/auth/login",
        verifyEmail: "/auth/verify-email",
        logout: "/auth/logout"
    },
    organization: {
        create: "/organizations"

    },
    organization_invitation: {
        getPending: "/invitations/my/pending"
    },
    organization_member: {
        getMemberShip: "/organizations"
    }
}