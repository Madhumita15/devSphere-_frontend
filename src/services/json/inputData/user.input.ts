import {  UserType } from "@/typescript/types/auth.type";
import { InputType } from "@/typescript/types/input.type";
import { FileText, Mail, Phone, UserRound } from "lucide-react";

export const userInputData:InputType<UserType>[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    placeholder: "Enter your name",
    icon: UserRound
  },
  {
    name: "phone",
    label: "Phone No",
    type: "text",
    required: true,
    placeholder: "Enter your valid Phone no",
    icon: Phone
  },
  {
    name: "bio",
    label: "Bio",
    type: "textarea",
    required: true,
    placeholder: "Enter your bio",
    icon: FileText
  },
  
];
