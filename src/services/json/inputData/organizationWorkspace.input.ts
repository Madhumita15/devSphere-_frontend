import { InputType } from "@/typescript/types/input.type";
import { OrganizationWorkspaceType } from "@/typescript/types/workspace.type";
import { UserRound } from "lucide-react";


export const organizationWorkspaceInputData:InputType<OrganizationWorkspaceType>[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    placeholder: "Enter your workspace name",
    icon: UserRound
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: false,
    placeholder: "Enter your workspace description briefly",
  },
]