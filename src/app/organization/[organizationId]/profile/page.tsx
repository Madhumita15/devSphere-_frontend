
"use client";

import { useGetUserProfile } from "@/hooks/useUserHooks";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  BriefcaseBusiness,
  Code2,
  Globe,
  ExternalLink,
  Pencil,
  Loader2,
  AlertCircle,
  RefreshCw,
  Bell,
  CheckCircle2,
  Languages,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiGithub } from "@icons-pack/react-simple-icons";
import Image from "next/image";
import { useManageReducer } from "@/hooks/useManageReducer";
import UpdateProfileDialog from "@/components/user/UpdateProfileDialog";


export interface UserExperience {
  _id?: string;
  designation: string;
  company: string;
  startDate: string;
  currentlyWorking: boolean;
}

export interface MemberUser {
  _id: string;
  name: string;
  email: string;
  profile_image?: string;
  experience?: UserExperience[];
}

const Profile = () => {
  const {state, dispatch} = useManageReducer()
  const {
    data: userProfile,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetUserProfile();

  const user = userProfile?.data;

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getDuration = (startDate: string, currentlyWorking: boolean) => {
    const start = new Date(startDate);
    const end = currentlyWorking ? new Date() : new Date();

    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth());

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years <= 0 && remainingMonths <= 0) return "Less than a month";

    return [
      years > 0 ? `${years} yr${years > 1 ? "s" : ""}` : "",
      remainingMonths > 0
        ? `${remainingMonths} mo${remainingMonths > 1 ? "s" : ""}`
        : "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  return (
    <div className="min-h-screen space-y-7 bg-background p-4 text-foreground sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
            <UserRound className="h-4 w-4" />
            Account Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage your personal information, professional details, and
            developer identity.
          </p>
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex min-h-[450px] flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          </div>

          <div className="text-center">
            <h3 className="font-semibold">Loading your profile</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Please wait while we fetch your information.
            </p>
          </div>
        </div>
      ) : isError ? (
        /* Error State */
        <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card px-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-7 w-7 text-destructive" />
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              Unable to load your profile
            </h3>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {error?.message ||
                "Something went wrong while fetching your profile information."}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="cursor-pointer border-primary/30 text-primary hover:bg-primary/10"
          >
            {isFetching ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="mr-2 h-4 w-4" />
            )}
            Try Again
          </Button>
        </div>
      ) : !user ? (
        /* Empty State */
        <div className="flex min-h-[350px] flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card text-center">
          <UserRound className="h-10 w-10 text-muted-foreground" />
          <h3 className="font-semibold">Profile not found</h3>
          <p className="text-sm text-muted-foreground">
            Your profile information is currently unavailable.
          </p>
        </div>
      ) : (
        <>
          {/* Profile Hero */}
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="h-2 bg-primary" />

            <div className="flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-primary/20 bg-primary/10">
                {user.profile_image ? (
                  <Image
                  width={100}
                  height={100}
                    src={user.profile_image}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-primary">
                    {getInitials(user.name)}
                  </div>
                 )}
              </div>

              <div className="min-w-0 flex-1 space-y-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold sm:text-2xl">
                      {user.name}
                    </h2>

                    {user.isEmailVerified && (
                      <Badge
                        variant="outline"
                        className="border-blue-500/30 bg-blue-500/10 text-blue-600"
                      >
                        <ShieldCheck className="mr-1 h-3 w-3" />
                        Verified
                      </Badge>
                    )}
                  </div>

                  <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    {user.email}
                  </p>
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {user.bio || "Add a short bio to introduce yourself."}
                </p>

                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary"
                  >
                    <Code2 className="mr-1 h-3 w-3" />
                    Developer
                  </Badge>

                  <Badge
                    variant="outline"
                    className="border-border capitalize"
                  >
                    <Languages className="mr-1 h-3 w-3" />
                    {user.prefferedLanguage || "English"}
                  </Badge>
                </div>
              </div>

              <Button
              onClick={()=> {
                dispatch({
                  type: "SET_OPEN",
                  payload: true
                })
              }}
                className="w-full shrink-0 cursor-pointer gap-2 sm:w-auto"
              >
                <Pencil className="h-4 w-4" />
                Update Profile
              </Button>
            </div>
          </div>

          {/* Personal Information */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">
                Personal Information
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your basic account and contact information.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <UserRound className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">Full Name</p>
                <p className="mt-2 break-words text-sm font-semibold">
                  {user.name}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">Email Address</p>
                <p className="mt-2 break-all text-sm font-semibold">
                  {user.email}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">Phone Number</p>
                <p className="mt-2 text-sm font-semibold">
                  {user.phone || "Not provided"}
                </p>
              </div>

            </div>
          </section>

          {/* Skills */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Technical Skills</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Technologies and tools you work with.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              {user.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill:string, index:string) => (
                    <Badge
                      key={`${skill}-${index}`}
                      variant="secondary"
                      className="border border-primary/15 bg-primary/5 px-4 py-2 text-sm text-primary"
                    >
                      <Code2 className="mr-2 h-3.5 w-3.5" />
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No technical skills added yet.
                </p>
              )}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">
                Professional Experience
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your professional background and work history.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              {user.experience?.length > 0 ? (
                <div className="space-y-6">
                  {user.experience.map((item: UserExperience, index: number) => (
                    <div key={item._id || index} className="relative pl-8">
                      <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                        <BriefcaseBusiness className="h-3.5 w-3.5 text-primary" />
                      </div>

                      {index !== user.experience.length - 1 && (
                        <div className="absolute -bottom-6 left-3 top-8 w-px bg-border" />
                      )}

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold">
                            {item.designation}
                          </h3>

                          {item.currentlyWorking && (
                            <Badge className="border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/10">
                              Currently Working
                            </Badge>
                          )}
                        </div>

                        <p className="text-sm font-medium text-primary">
                          {item.company}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5" />

                          {formatDate(item.startDate)}
                          {" - "}
                          {item.currentlyWorking
                            ? "Present"
                            : "Previous Position"}

                          <span className="text-primary">•</span>

                          {getDuration(
                            item.startDate,
                            item.currentlyWorking
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No professional experience added yet.
                </p>
              )}
            </div>
          </section>

          {/* Social Links */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Social & Portfolio Links</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Explore your developer presence across platforms.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              

              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <SiGithub className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">GitHub</p>
                  {user.socialLinks?.github ? (
                    <a
                      href={user.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 flex items-center gap-1 break-all text-sm font-medium text-primary hover:underline"
                    >
                      Visit GitHub
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm">Not provided</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-5 w-5 text-primary" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">Portfolio</p>
                  {user.socialLinks?.portfolio ? (
                    <a
                      href={user.socialLinks.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 flex items-center gap-1 break-all text-sm font-medium text-primary hover:underline"
                    >
                      Visit Portfolio
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm">Not provided</p>
                  )}
                </div>
              </div>

            </div>
          </section>

          {/* Notification Preferences */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">
                Notification Preferences
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your current notification settings.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">
                      Receive updates through email.
                    </p>
                  </div>
                </div>

                {user.notificationPreferences?.email ? (
                  <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/10">
                    Enabled
                  </Badge>
                ) : (
                  <Badge variant="secondary">Disabled</Badge>
                )}
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">In-App Notifications</p>
                    <p className="text-xs text-muted-foreground">
                      Receive notifications inside DevSphere.
                    </p>
                  </div>
                </div>

                {user.notificationPreferences?.inApp ? (
                  <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/10">
                    Enabled
                  </Badge>
                ) : (
                  <Badge variant="secondary">Disabled</Badge>
                )}
              </div>
            </div>
          </section>

          <UpdateProfileDialog state={state} dispatch={dispatch} />

          {/* Profile Footer */}
          <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

            <div>
              <h3 className="text-sm font-semibold">
                Your Developer Identity
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Keep your profile, technical skills, and professional
                experience updated so your team can understand your
                background and expertise.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
