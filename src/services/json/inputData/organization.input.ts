
import { InputType } from "@/typescript/types/input.type";
import { OrganizationCreationType } from "@/typescript/types/organization.type";
import { UserRound } from "lucide-react";

export const organizationInputData:InputType<OrganizationCreationType>[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    placeholder: "Enter your organization name",
    icon: UserRound
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true,
    placeholder: "Enter your organization description briefly",
  },
]