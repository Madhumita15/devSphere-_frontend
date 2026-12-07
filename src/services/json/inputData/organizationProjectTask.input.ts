import { InputType } from "@/typescript/types/input.type";
import { OrganizationTaskType } from "@/typescript/types/task.type";
import { UserRound } from "lucide-react";


export const organizationTaskInputData:InputType<OrganizationTaskType>[] = [
  {
    name: "title",
    label: "Title",
    type: "text",
    required: true,
    placeholder: "Enter your task title",
    icon: UserRound
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true,
    placeholder: "Enter your task description briefly",
  },
]