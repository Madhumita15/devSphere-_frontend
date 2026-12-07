"use client";

import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FolderKanban, ShieldCheck, CalendarDays, Flag } from "lucide-react";

import {
  useCreateProject,
  useGetProjectById,
  useUpdateProject,
} from "@/hooks/useOrganizationProjectsHooks";
import { organizationProjectInputData } from "@/services/json/inputData/OrganizationProject.input";
import { organizationProjectCreationSchema } from "@/services/validation/OrganizationProject.validation";
import {
  OrganizationProjectInputType,
  OrganizationProjectType,
} from "@/typescript/types/project.type";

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
import { ProjectDialogInterface } from "@/typescript/interface/OrganizationProject.interface";

const ProjectDialog: React.FC<ProjectDialogInterface> = ({
  organizationId,
  workspaceId,
  state,
  dispatch,
}) => {
  const { mutateAsync: createMutateAsync, isPending: createIsPending } =
    useCreateProject();
  const { mutateAsync: updateMutateAsync, isPending: updateIsPending } =
    useUpdateProject();
  const { data: editData, isLoading: editIsLoading } = useGetProjectById({
    organizationId,
    workspaceId,
    projectId: state.isEdit as string,
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, dirtyFields },
    reset,
  } = useForm<OrganizationProjectType>({
    resolver: yupResolver(organizationProjectCreationSchema),
    defaultValues: {
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      priority: "medium",
    },
  });

  const onSubmit = async (data: OrganizationProjectType) => {
    const updatedData: Partial<OrganizationProjectType> = {};

    (Object.keys(dirtyFields) as (keyof OrganizationProjectType)[]).forEach(
      (key) => {
        if (dirtyFields[key]) {
          updatedData[key] = data[key] as never;
        }
      },
    );

    let response;

    if (state.isEdit) {
      response = await updateMutateAsync({
        data:updatedData,
        organizationId,
        workspaceId,
        projectId: state.isEdit,
      });
    } else {
      response = await createMutateAsync({
        data,
        organizationId,
        workspaceId,
      });
    }

    if (response?.success === true) {
      reset({
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        priority: "medium",
      });
      dispatch({
        type: "SET_OPEN",
        payload: false,
      });
    }
  };

  const closeDialog = () => {
    reset({
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      priority: "medium",
    });

    dispatch({
      type: "SET_IS_EDIT",
      payload: null,
    });

    dispatch({
      type: "SET_OPEN",
      payload: false,
    });
  };

  useEffect(() => {
    if (!state.isEdit || !editData?.data) return;
    const data = editData?.data;
    if (editData) {
      reset({
        name: data?.name || "",
        description: data?.description || "",
        startDate: data.startDate
          ? new Date(data.startDate).toISOString().split("T")[0]
          : "",
        endDate: data.endDate
          ? new Date(data.endDate).toISOString().split("T")[0]
          : "",
        priority: data?.priority || "",
      });
    }
  }, [state.isEdit, dispatch, reset, editData]);

  return (
    <Dialog
      open={state.open}
      onOpenChange={(value) => {
        if (!value) {
          closeDialog();
        } else {
          dispatch({
            type: "SET_OPEN",
            payload: value,
          });
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10">
            <FolderKanban size={24} className="text-primary" />
          </div>

          <DialogTitle className="text-xl">
            {state.isEdit ? "Update Project" : "Create New Project"}
          </DialogTitle>

          <DialogDescription>
            {state.isEdit
              ? "Update your project details, timeline, and priority."
              : "Add a new project to this workspace. Define its details, timeline, and priority to get started."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          {state.isEdit && editIsLoading ? (
            <div className="flex min-h-87.5 items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <Spinner className="size-8 text-primary" />
                <p className="text-sm text-muted-foreground">
                  Fetching project details...
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-5 py-4">
                {/* Project Name and Description */}
                {organizationProjectInputData.map((input) => (
                  <DynamicInput<OrganizationProjectInputType>
                    key={input.name}
                    label={input.label}
                    register={register}
                    name={input.name}
                    placeholder={input.placeholder}
                    type={input.type}
                    loading={updateIsPending || createIsPending}
                    error={errors[input.name]?.message}
                    required={input.required}
                    Icon={input.icon}
                  />
                ))}

                {/* Project Timeline */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={17} className="text-primary" />
                    <h3 className="text-sm font-semibold">Project Timeline</h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">
                        Start Date <span className="text-destructive">*</span>
                      </Label>

                      <input
                        disabled={updateIsPending || createIsPending}
                        id="startDate"
                        type="date"
                        {...register("startDate")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                      />

                      {errors.startDate && (
                        <p className="text-xs text-destructive">
                          {errors.startDate.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="endDate">
                        End Date <span className="text-destructive">*</span>
                      </Label>

                      <input
                        disabled={updateIsPending || createIsPending}
                        id="endDate"
                        type="date"
                        {...register("endDate")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                      />

                      {errors.endDate && (
                        <p className="text-xs text-destructive">
                          {errors.endDate.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Priority */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Flag size={17} className="text-primary" />
                    <Label htmlFor="priority">
                      Project Priority{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                  </div>

                  <Controller
                    disabled={updateIsPending || createIsPending}
                    name="priority"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id="priority" className="w-full">
                          <SelectValue placeholder="Select project priority" />
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="low">
                            <span className="flex items-center gap-2">
                              <span className="size-2 rounded-full bg-blue-500" />
                              Low
                            </span>
                          </SelectItem>

                          <SelectItem value="medium">
                            <span className="flex items-center gap-2">
                              <span className="size-2 rounded-full bg-yellow-500" />
                              Medium
                            </span>
                          </SelectItem>

                          <SelectItem value="high">
                            <span className="flex items-center gap-2">
                              <span className="size-2 rounded-full bg-orange-500" />
                              High
                            </span>
                          </SelectItem>

                          <SelectItem value="urgent">
                            <span className="flex items-center gap-2">
                              <span className="size-2 rounded-full bg-red-500" />
                              Urgent
                            </span>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />

                  {errors.priority && (
                    <p className="text-xs text-destructive">
                      {errors.priority.message}
                    </p>
                  )}
                </div>

                {/* Information */}
                <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <p className="text-xs leading-5 text-muted-foreground">
                    Set a realistic project timeline and priority. You can
                    manage project progress and team members after creating the
                    project.
                  </p>
                </div>
              </div>

              <DialogFooter className="gap-2 sm:gap-2">
                <Button
                  disabled={updateIsPending || createIsPending}
                  type="button"
                  variant="outline"
                  onClick={closeDialog}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={updateIsPending || createIsPending}
                  className="cursor-pointer gap-2"
                >
                  {updateIsPending || createIsPending ? (
                    <Spinner />
                  ) : state.isEdit ? (
                    "Update Project"
                  ) : (
                    "Create Project"
                  )}
                </Button>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
