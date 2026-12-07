export const ENDPOINT = {
    auth: {
        register: "/auth/register",
        login: "/auth/login",
        verifyEmail: "/auth/verify-email",
        logout: "/auth/logout",
        logoutAll: "/auth/logout-all",
        activeSession: "/auth/sessions/active",
        historySession: "/auth/sessions/history"
    },
    user: {
        get: "/user/profile"

    },
    organization: {
        create: "/organizations"

    },
    organization_invitation: {
        getPending: "/invitations/my/pending",
        invitations: "/invitations",
        verifyToken: "/invitations/verify"
    },
    organization_member: {
        getMemberShip: "/organization-members"
    },
    workspace: {
        get: "/organizations"
    }
}