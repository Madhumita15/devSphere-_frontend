import { OrganizationBugType } from "@/typescript/types/bug.input";
import { InputType } from "@/typescript/types/input.type";
import { UserRound } from "lucide-react";


export const organizationBugInputData:InputType<OrganizationBugType>[] = [
  {
    name: "title",
    label: "Title",
    type: "text",
    required: true,
    placeholder: "Enter your bug title",
    icon: UserRound
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true,
    placeholder: "Enter your bug description briefly",
  },
]