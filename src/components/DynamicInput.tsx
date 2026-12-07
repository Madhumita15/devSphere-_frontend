
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Eye, EyeOffIcon } from "lucide-react";
import { Button } from "./ui/button";
import { FieldValues } from "react-hook-form";
import { DynamicInputInterface } from "@/typescript/interface/input.interface";

const DynamicInput = <T extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  error,
  required,
  loading,
  placeholder,
  Icon,
}: DynamicInputInterface<T>) => {
  const [viewPassword, setViewPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="space-y-2">
      <Label className="text-xs font-semibold tracking-wider text-foreground">
        {label}
        {required && (
          <span className="ml-1 text-primary">*</span>
        )}
      </Label>

      {(type === "text" || type === "email" ) || isPassword ? (
        <div className="relative">
          {Icon && (
            <Icon className="absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          )}

          <Input
            disabled={loading}
            placeholder={placeholder}
            type={isPassword && !viewPassword ? "password" : "text"}
            {...register(name)}
            className={`h-11 border-input bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 hover:border-primary/60 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 ${
              Icon ? "pl-10" : ""
            } ${isPassword ? "pr-12" : ""}`}
          />

          {isPassword && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={loading}
              aria-label={viewPassword ? "Hide password" : "Show password"}
              className="absolute right-1 top-1/2 h-9 w-9 -translate-y-1/2 cursor-pointer text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={() => setViewPassword(!viewPassword)}
            >
              {viewPassword ? (
                <EyeOffIcon className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </Button>
          )}
        </div>
      ) : (
        <Textarea
          disabled={loading}
          placeholder={placeholder}
          rows={3}
          {...register(name)}
          className="border-input bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 hover:border-primary/60 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        />
      )}

      {error && (
        <p className="mt-1 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};

export default DynamicInput;
