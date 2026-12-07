import { InputType } from "@/typescript/types/input.type";
import { OrganizationInvitationType } from "@/typescript/types/invitation.type";
import { Mail } from "lucide-react";

export const SendOrganizationInvitation:InputType<OrganizationInvitationType>[] = [
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "Enter user email",
    icon: Mail,
  },
];
