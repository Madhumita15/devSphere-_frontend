import { OrganizationInvitationType } from "@/typescript/types/invitation.type";
import * as yup from "yup";

export const organizationSendInvitationValidation = yup.object({
  role: yup
    .mixed<OrganizationInvitationType["role"]>()
    .oneOf([
      "team-lead",
      "project-manager",
      "organization-admin",
      "developer",
      "tester",
    ])
    .required("Please select a role"),

  email: yup
    .string()
    .email("Please enter a valid email")
    .required("Email is required"),
});