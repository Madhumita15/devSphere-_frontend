import { LucideIcon } from "lucide-react";
import { FieldValues, Path, UseFormRegister } from "react-hook-form";

export interface DynamicInputInterface<T extends FieldValues>{
  register: UseFormRegister<T>;
  error: string | undefined;
  label: string;
  name:  Path<T>;
  type: "text" | "email" | "password" | "number" | "textarea";
  required: boolean;
  loading: boolean;
  placeholder: string;
  Icon?: LucideIcon
}