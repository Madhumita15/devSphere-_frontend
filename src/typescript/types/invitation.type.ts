
export type InvitationRole =
  | "team-lead"
  | "project-manager"
  | "organization-admin"
  | "developer"
  | "tester";

export type OrganizationInvitationType = {
    role: InvitationRole | "";
    email: string
}


export type OrganizationInvitationInputType = {
    role: InvitationRole;
    email: string;
}