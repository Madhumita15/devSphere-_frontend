"use client";

import { useEffect, useState } from "react";
import { useFieldArray, useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userValidation } from "@/services/validation/user.validation";
import { userInputData } from "@/services/json/inputData/user.input";
import DynamicInput from "../DynamicInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Dialog,
  DialogClose,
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

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  UserRound,
  Camera,
  BriefcaseBusiness,
  Plus,
  Trash2,
  Code2,
  Link2,
  Bell,
  Languages,
  Globe,
} from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { OrganizationCreationDialogInterface } from "@/typescript/interface/organization.interface";
import { useGetUserProfile, useUpdateUserProfile } from "@/hooks/useUserHooks";
import { toast } from "sonner";
import { UserFormValues } from "@/typescript/types/user.type";

const UpdateProfileDialog = ({
  state,
  dispatch,
}: OrganizationCreationDialogInterface) => {
  const [skillInput, setSkillInput] = useState("");
  const { data: userProfile } = useGetUserProfile();
  const { mutateAsync: updateMutateAsync, isPending } = useUpdateUserProfile();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm<UserFormValues>({
    resolver: yupResolver(userValidation),
    defaultValues: {
      name: "",
      phone: "",
      skills: [],
      experience: [],
      socialLinks: {
        github: "",
        linkdin: "",
        portfolio: "",
      },
      bio: "",
      prefferedLanguage: "",
      notificationPreferences: {
        email: true,
        inApp: true,
      },
      profile_image: null,
    },
  });

  // Dynamic experience fields
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  // Populate existing profile data
  useEffect(() => {
    if (state.open && userProfile) {
      reset({
        name: userProfile?.data?.name || "",
        phone: userProfile?.data?.phone || "",
        bio: userProfile?.data?.bio || "",
        skills: userProfile?.data?.skills || [],
        experience: userProfile?.data?.experience || [],
        socialLinks: {
          github: userProfile?.data?.socialLinks?.github || "",
          linkdin: userProfile?.data?.socialLinks?.linkdin || "",
          portfolio: userProfile?.data?.socialLinks?.portfolio || "",
        },
        prefferedLanguage: userProfile?.data?.prefferedLanguage || "",
        notificationPreferences: {
          email: userProfile?.data?.notificationPreferences?.email ?? true,
          inApp: userProfile?.data?.notificationPreferences?.inApp ?? true,
        },
      });
    }
  }, [state.open, userProfile, reset]);

  const onSubmit = async (data: UserFormValues) => {
    console.log("Updated profile:", data);
    const formData = new FormData();
    if (dirtyFields.name && data.name) {
      formData.append("name", data.name);
    }

    if (dirtyFields.bio && data.bio) {
      formData.append("bio", data.bio);
    }

    if (dirtyFields.phone && data.phone) {
      formData.append("phone", data.phone);
    }

    if (dirtyFields.experience && data.experience) {
      formData.append("experience", JSON.stringify(data.experience));
    }

    if (dirtyFields.notificationPreferences && data.notificationPreferences) {
      formData.append(
        "experinotificationPreferencesence",
        JSON.stringify(data.notificationPreferences),
      );
    }
    if (dirtyFields.prefferedLanguage && data.prefferedLanguage) {
      formData.append("prefferedLanguage", data.prefferedLanguage);
    }
    if (dirtyFields.skills && data.skills) {
      formData.append("skills", JSON.stringify(data.skills));
    }

    if (dirtyFields.socialLinks && data.socialLinks) {
      formData.append("socialLinks", JSON.stringify(data.socialLinks));
    }

    if (data.profile_image) {
      formData.append("profile_image", data.profile_image);
    }

    if([...formData.keys()].length === 0){
      toast.info("No changes detected")
      return
    }
    const response = await updateMutateAsync({ data: formData });
    if (response.success === true) {
      reset({
        name: "",
        phone: "",
        bio: "",
        skills: [],
        experience: [],
        socialLinks: {
          github: "",
          linkdin: "",
          portfolio: "",
        },
        prefferedLanguage: "",
        notificationPreferences: {
          email: true,
          inApp: true,
        },
      });
      dispatch({
        type: "SET_PREVIEW_IMAGE",
        payload: null,
      });
      dispatch({
        type: "SET_OPEN",
        payload: false,
      });
    }
  };

  // Add skill
 const handleAddSkill = (field: {
   value: (string | undefined)[] | undefined;
  onChange: (value: (string | undefined)[]) => void;
}) => {
  const skill = skillInput.trim();

  if (!skill) return;

  if (field.value && field.value.includes(skill)) return;

  field.onChange([...field.value as string[], skill]);
  setSkillInput("");
};

  return (
    <Dialog
      open={state.open}
      onOpenChange={(value) =>
        dispatch({
          type: "SET_OPEN",
          payload: value,
        })
      }
    >
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto border-border bg-card">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserRound className="size-5 text-primary" />
              Edit Profile
            </DialogTitle>
            <DialogDescription>
              Update your personal information and professional details.
            </DialogDescription>
          </DialogHeader>

          {/* Profile Image */}
          <section className="flex items-center gap-4 rounded-lg border border-border bg-muted/20 p-4">
            <Avatar className="size-20 border border-border">
              <AvatarImage
                src={
                  userProfile?.data?.profile_image || state.previewImage || ""
                }
                alt="Profile"
              />
              <AvatarFallback className="bg-primary/10 text-primary">
                {userProfile?.data?.name?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-2">
              <Label htmlFor="profileImage" className="cursor-pointer">
                <span className="flex w-fit items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground hover:bg-primary/90">
                  <Camera className="size-4" />
                  Change Profile Picture
                </span>
              </Label>

              <input
                onChange={(e) => {
                  const file = e.target?.files?.[0] || null;
                  if (file && file.size > 1 * 1024 * 1024) {
                    toast.error("File size must be less than 1MB");
                    return;
                  }

                  if (file) {
                    setValue("profile_image", file, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                    dispatch({
                      type: "SET_PREVIEW_IMAGE",
                      payload: URL.createObjectURL(file),
                    });
                  }
                }}
                disabled={isPending}
                type="file"
                id="profileImage"
                accept="image/*"
                className="hidden"
              />

              <p className="text-xs text-muted-foreground">JPG, PNG or WEBP</p>
            </div>
          </section>

          {/* Basic Information */}
          <section className="space-y-4">
            <div className="border-b border-border pb-2">
              <h3 className="text-sm font-semibold">Basic Information</h3>
              <p className="text-xs text-muted-foreground">
                Manage your personal profile details.
              </p>
            </div>

            {userInputData
              .filter((input) => ["name", "phone", "bio"].includes(input.name))
              .map((input) => {
                const fieldError = errors[input.name as keyof UserFormValues];

                return (
                  <DynamicInput<UserFormValues>
                    key={input.name}
                    register={register}
                    label={input.label}
                    type={input.type}
                    required={input.required}
                    Icon={input.icon}
                    loading={isPending}
                    name={input.name as keyof UserFormValues}
                    error={
                      fieldError && "message" in fieldError
                        ? String(fieldError.message || "")
                        : ""
                    }
                    placeholder={input.placeholder}
                  />
                );
              })}

            {/* Preferred Language */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Languages className="size-4 text-primary" />
                Preferred Language
              </Label>

              <Controller
              disabled={isPending}
                name="prefferedLanguage"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value || ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Bengali">Bengali</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </section>

          {/* Professional Information */}
          <section className="space-y-4">
            <div className="border-b border-border pb-2">
              <h3 className="text-sm font-semibold">
                Professional Information
              </h3>
              <p className="text-xs text-muted-foreground">
                Add your skills and work experience.
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Code2 className="size-4 text-primary" />
                Skills
              </Label>

              <Controller
                name="skills"
                control={control}
                 defaultValue={[]}
                render={({ field }) => (
                  <>
                    <div className="flex gap-2">
                      <Input disabled={isPending}
                        placeholder="Enter a skill..."
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddSkill(field);
                          }
                        }}
                      />
                      <Button disabled={isPending || !skillInput.trim()}
                        type="button"
                        size="icon"
                        onClick={() => handleAddSkill(field)}
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>

                    <div className="flex min-h-12 flex-wrap gap-2 rounded-md border border-border p-3">
                      {field.value?.length ? (
                        field.value.map((skill) => (
                          <span
                            key={skill}
                            className="flex items-center gap-2 rounded-md border border-primary/20 bg-primary/10 px-2 py-1 text-xs text-primary"
                          >
                            {skill}
                            <button disabled={isPending}
                              type="button"
                              onClick={() =>
                                field.onChange(
                                 field.value && field.value.filter((item) => item !== skill),
                                )
                              }
                              className="cursor-pointer"
                            >
                              <Trash2 className="size-3" />
                            </button>
                          </span>
                        ))
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          No skills added yet.
                        </p>
                      )}
                    </div>
                  </>
                )}
              />

              {errors.skills && (
                <p className="text-xs text-destructive">
                  {errors.skills.message}
                </p>
              )}
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <BriefcaseBusiness className="size-4 text-primary" />
                  Work Experience
                </Label>

                <Button
                disabled={isPending}
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    append({
                      company: "",
                      designation: "",
                      startDate: new Date(),
                      endDate: null,
                      currentlyWorking: false,
                    })
                  }
                >
                  <Plus className="size-4" />
                  Add Experience
                </Button>
              </div>

              {fields.length === 0 && (
                <div className="rounded-lg border border-dashed border-border p-5 text-center">
                  <BriefcaseBusiness className="mx-auto mb-2 size-6 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    No work experience added.
                  </p>
                </div>
              )}

              {fields.map((item, index) => (
                <div
                  key={item.id}
                  className="space-y-3 rounded-lg border border-border bg-muted/10 p-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">
                      Experience {index + 1}
                    </h4>

                    <Button
                    disabled={isPending}
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="size-8 text-destructive"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input
                    disabled={isPending}
                      placeholder="Company name"
                      {...register(`experience.${index}.company`)}
                    />
                    {errors.experience?.[index]?.company && (
                      <p className="text-xs text-destructive">
                        {errors.experience[index].company.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Designation</Label>
                    <Input
                    disabled={isPending}
                      placeholder="Your designation"
                      {...register(`experience.${index}.designation`)}
                    />
                    {errors.experience?.[index]?.designation && (
                      <p className="text-xs text-destructive">
                        {errors.experience[index].designation.message}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input
                      disabled={isPending}
                        type="date"
                        {...register(`experience.${index}.startDate`)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input
                      disabled={isPending}
                        type="date"
                        {...register(`experience.${index}.endDate`)}
                      />
                    </div>
                  </div>

                  <Controller
                  disabled={isPending}
                    name={`experience.${index}.currentlyWorking`}
                    control={control}
                    render={({ field }) => (
                      <div className="flex items-center gap-2">
                        <Checkbox
                        disabled={isPending}
                          id={`currentlyWorking-${index}`}
                          checked={!!field.value}
                          onCheckedChange={(checked) => {
                            field.onChange(checked === true);

                            if (checked === true) {
                              setValue(`experience.${index}.endDate`, null);
                            }
                          }}
                        />
                        <Label
                          htmlFor={`currentlyWorking-${index}`}
                          className="cursor-pointer text-sm font-normal"
                        >
                          I currently work here
                        </Label>
                      </div>
                    )}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Social Links */}
          <section className="space-y-4">
            <div className="border-b border-border pb-2">
              <h3 className="text-sm font-semibold">Social Links</h3>
              <p className="text-xs text-muted-foreground">
                Add your professional profile links.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <SiGithub className="size-4" />
                GitHub
              </Label>
              <Input
              disabled={isPending}
                placeholder="https://github.com/username"
                {...register("socialLinks.github")}
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Link2 className="size-4" />
                LinkedIn
              </Label>
              <Input
              disabled={isPending}
                placeholder="https://linkedin.com/in/username"
                {...register("socialLinks.linkdin")}
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Globe className="size-4" />
                Portfolio
              </Label>
              <Input
              disabled={isPending}
                placeholder="https://yourportfolio.com"
                {...register("socialLinks.portfolio")}
              />
            </div>
          </section>

          {/* Notification Preferences */}
          <section className="space-y-4">
            <div className="border-b border-border pb-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Bell className="size-4 text-primary" />
                Notification Preferences
              </h3>
            </div>

            <Controller
            disabled={isPending}
              name="notificationPreferences.email"
              control={control}
              render={({ field }) => (
                <div className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-xs text-muted-foreground">
                      Receive updates through email.
                    </p>
                  </div>
                  <Checkbox
                    checked={!!field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                  />
                </div>
              )}
            />

            <Controller
            disabled={isPending}
              name="notificationPreferences.inApp"
              control={control}
              render={({ field }) => (
                <div className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <Label>In-App Notifications</Label>
                    <p className="text-xs text-muted-foreground">
                      Receive updates inside DevSphere.
                    </p>
                  </div>
                  <Checkbox
                    checked={!!field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                  />
                </div>
              )}
            />
          </section>

          <DialogFooter className="border-t border-border pt-4">
            <DialogClose>
              <Button disabled={isPending} type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button  type="submit" disabled={isPending}>
              {isPending ? "Updating..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
