import { InputType } from "@/typescript/types/input.type";
import { OrganizationProjectInputType } from "@/typescript/types/project.type";
import { UserRound } from "lucide-react";


export const organizationProjectInputData:InputType<OrganizationProjectInputType>[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    placeholder: "Enter your project name",
    icon: UserRound
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true,
    placeholder: "Enter your project description briefly",
  },
]