"use client";

import React from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Bug, ShieldCheck, Flag } from "lucide-react";

import DynamicInput from "../DynamicInput";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Label } from "@/components/ui/label";
import { Spinner } from "../ui/spinner";
import { organizationBugInputData } from "@/services/json/inputData/bug.validation";
import { OrganizationBugType } from "@/typescript/types/bug.input";
import { organizationBugValidationSchema } from "@/services/validation/bug.validation";
import { useCreateBug } from "@/hooks/useBugHooks";
import { ProjectDialogInterface } from "@/typescript/interface/OrganizationProject.interface";

interface BugInputInterface {
  title: string;
  description: string;
  severity: "medium" | "high" | "critical" | "low";
}



const BugDialog:React.FC<ProjectDialogInterface> = ({
  state,
  dispatch,
  workspaceId,
  organizationId,
}) => {
  const { isPending: createIsPending, mutateAsync: createMutate } =
    useCreateBug();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BugInputInterface>({
    resolver: yupResolver(organizationBugValidationSchema),
    defaultValues: {
      title: "",
      description: "",
      severity: "medium",
    },
  });

  const onSubmit = async (data: BugInputInterface) => {
    console.log("Bug Data:", data);

    await createMutate({
      projectId: state.isProjectId as string,
      taskId: state.isDeveloperId as string,
      workspaceId,
      organizationId,
      data,
    });

    reset({
      title: "",
      description: "",
      severity: "medium",
    });

    dispatch({
      type: "SET_OPEN",
      payload: false
    })

    dispatch({
      type: "SET_IS_PROJECT_ID",
      payload: null
    })

    dispatch({
      type: "SET_IS_DEVELOPER_ID",
      payload: null
    })
  };

  const closeDialog = () => {
    reset({
      title: "",
      description: "",
      severity: "medium",
    });

    dispatch({
      type: "SET_OPEN",
      payload: false,
    });

      dispatch({
      type: "SET_IS_PROJECT_ID",
      payload: null
    })
    dispatch({
      type: "SET_IS_DEVELOPER_ID",
      payload: null
    })
  };

  return (
    <Dialog
      open={state.open}
      onOpenChange={(value) => {
        if (!value) closeDialog();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10">
            <Bug size={24} className="text-primary" />
          </div>

          <DialogTitle className="text-xl">Report a Bug</DialogTitle>

          <DialogDescription>
            Describe the issue you discovered during testing and select its
            severity level.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-5 py-4">
            {/* Title and Description */}

            {organizationBugInputData.map((input) => (
              <DynamicInput<OrganizationBugType>
                key={input.name}
                label={input.label}
                register={register}
                name={input.name}
                placeholder={input.placeholder}
                type={input.type}
                loading={createIsPending || isSubmitting}
                error={errors[input.name]?.message}
                required={input.required}
                Icon={input.icon}
              />
            ))}

            {/* Severity */}

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Flag size={17} className="text-primary" />
                <Label htmlFor="severity">
                  Bug Severity
                  <span className="text-destructive"> *</span>
                </Label>
              </div>

              <Controller
                name="severity"
                control={control}
                render={({ field }) => {
                  console.log("Severity field value:", field.value);

                  return (
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        console.log("Selected severity:", value);
                        field.onChange(value);
                      }}
                      disabled={isSubmitting || createIsPending}
                    >
                      <SelectTrigger id="severity" className="w-full">
                        <SelectValue placeholder="Select bug severity" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  );
                }}
              />

              {errors.severity && (
                <p className="text-xs text-destructive">
                  {errors.severity.message}
                </p>
              )}
            </div>

            {/* Information */}

            <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-primary" />

              <p className="text-xs leading-5 text-muted-foreground">
                Provide clear information about the issue so the development
                team can identify and resolve it.
              </p>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              disabled={isSubmitting || createIsPending}
              type="button"
              variant="outline"
              onClick={closeDialog}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting || createIsPending}
              className="gap-2"
            >
              {isSubmitting || createIsPending ? (
                <Spinner />
              ) : (
                <>
                  <Bug size={16} />
                  Report Bug
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BugDialog;
