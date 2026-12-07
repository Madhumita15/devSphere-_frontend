
"use client";

import { useGetMyAllProjects } from "@/hooks/useOrganizationProjectMemberHooks";
import { useParams } from "next/navigation";
import {
  FolderKanban,
  Users,
  CalendarDays,
  Layers3,
  BriefcaseBusiness,
  CircleAlert,
  Clock3,
  CheckCircle2,
  PauseCircle,
  CircleDashed,
} from "lucide-react";
import Image from "next/image";
import { MyProjectInterface, ProjectMember } from "@/typescript/interface/OrganizationProjectMember.interface";

const Projects = () => {
  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const {
    data: projectData,
    isLoading,
    isError,
    error,
  } = useGetMyAllProjects({ organizationId, workspaceId });

  const projects = Array.isArray(projectData)
    ? projectData
    : projectData?.data ?? [];

  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
        return {
          color: "text-emerald-400",
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/20",
          icon: CheckCircle2,
        };
      case "completed":
        return {
          color: "text-sky-400",
          bg: "bg-sky-500/10",
          border: "border-sky-500/20",
          icon: CheckCircle2,
        };
      case "on-hold":
        return {
          color: "text-amber-400",
          bg: "bg-amber-500/10",
          border: "border-amber-500/20",
          icon: PauseCircle,
        };
      case "cancelled":
        return {
          color: "text-rose-400",
          bg: "bg-rose-500/10",
          border: "border-rose-500/20",
          icon: CircleAlert,
        };
      default:
        return {
          color: "text-violet-400",
          bg: "bg-violet-500/10",
          border: "border-violet-500/20",
          icon: CircleDashed,
        };
    }
  };

  const accents = [
    "from-violet-500/15 to-indigo-500/5",
    "from-cyan-500/15 to-blue-500/5",
    "from-emerald-500/15 to-teal-500/5",
    "from-amber-500/15 to-orange-500/5",
    "from-pink-500/15 to-rose-500/5",
  ];

  const avatarColors = [
    "bg-violet-500/20 text-violet-300",
    "bg-cyan-500/20 text-cyan-300",
    "bg-emerald-500/20 text-emerald-300",
    "bg-amber-500/20 text-amber-300",
    "bg-pink-500/20 text-pink-300",
  ];

  const formatDate = (date?: string) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatRole = (role?: string) => {
    if (!role) return "Member";

    return role
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (isLoading) {
    return (
      <div className="space-y-7 animate-pulse">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-muted" />
          <div className="h-4 w-72 rounded-lg bg-muted" />
        </div>

        <div className="h-32 rounded-2xl bg-muted" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-72 rounded-2xl border border-border bg-card p-5"
            >
              <div className="h-5 w-32 rounded bg-muted" />
              <div className="mt-5 h-8 w-3/4 rounded bg-muted" />
              <div className="mt-3 h-4 w-full rounded bg-muted" />
              <div className="mt-10 h-10 w-full rounded bg-muted" />
              <div className="mt-6 h-8 w-1/2 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-8 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10">
          <CircleAlert className="h-7 w-7 text-rose-400" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">
          Unable to load projects
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {error instanceof Error
            ? error.message
            : "Something went wrong while fetching your projects. Please try again later."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <FolderKanban className="h-4 w-4" />
          Workspace Projects
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          My Projects
        </h1>

        <p className="max-w-2xl text-sm text-muted-foreground">
          All your assigned projects, teammates and project information in one
          place.
        </p>
      </div>

      {/* Project Statistics */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-card p-6">
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Total Assigned Projects
            </p>

            <div className="flex items-end gap-3">
              <span className="text-4xl font-bold tracking-tight text-foreground">
                {projects.length.toString().padStart(2, "0")}
              </span>
              <span className="mb-1 text-sm text-muted-foreground">
                {projects.length === 1 ? "Project" : "Projects"} in this workspace
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              Your project assignments at a glance
            </p>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
            <Layers3 className="h-8 w-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Empty State */}
      {projects.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 px-6 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <BriefcaseBusiness className="h-8 w-8 text-primary" />
          </div>

          <h2 className="text-lg font-semibold text-foreground">
            No projects assigned yet
          </h2>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            You are not currently assigned to any projects in this workspace.
            Your projects will appear here once you become a project member.
          </p>
        </div>
      ) : (
        <>
          {/* Projects Section */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Your Projects
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Projects you are currently part of
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
              {projects.length} Total
            </div>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((item: MyProjectInterface, index: number) => {
              const project = item.project;
              const members = item.members ?? [];
              const status = getStatusStyle(project?.status);
              const StatusIcon = status.icon;

              return (
                <div
                  key={item._id}
                  className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${
                    accents[index % accents.length]
                  } bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5`}
                >
                  {/* Top Card Decoration */}
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/[0.04] blur-2xl transition-all group-hover:bg-primary/10" />

                  <div className="relative space-y-5 p-5">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-background/60">
                        <FolderKanban className="h-5 w-5 text-primary" />
                      </div>

                      <div
                        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${status.bg} ${status.color} ${status.border}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {project?.status?.replaceAll("-", " ") || "Unknown"}
                      </div>
                    </div>

                    {/* Project Information */}
                    <div className="space-y-2">
                      <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-foreground">
                        {project?.name  || "Untitled Project"}
                      </h3>

                      <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
                        {project?.description ||
                          "No project description available."}
                      </p>
                    </div>

                    {/* Your Role */}
                    <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/50 px-3 py-2.5">
                      <span className="text-xs text-muted-foreground">
                        Your Role
                      </span>

                      <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold capitalize text-primary">
                        {formatRole(item.role)}
                      </span>
                    </div>

                    {/* Project Details */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5" />
                          <span className="text-[11px]">Deadline</span>
                        </div>
                        <p className="text-xs font-semibold text-foreground">
                          {formatDate(project?.deadline || project?.endDate)}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Users className="h-3.5 w-3.5" />
                          <span className="text-[11px]">Team Members</span>
                        </div>
                        <p className="text-xs font-semibold text-foreground">
                          {members.length} Members
                        </p>
                      </div>
                    </div>

                    {/* Team Members */}
                    <div className="border-t border-border/70 pt-4">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-semibold text-foreground">
                          Project Team
                        </p>
                        <span className="text-[10px] text-muted-foreground">
                          {members.length} People
                        </span>
                      </div>

                      {members.length > 0 ? (
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center">
                            {members.slice(0, 5).map((member: ProjectMember, i: number) => {
                              const name = member.user?.name || "U";

                              return (
                                <div
                                  key={member._id}
                                  title={`${name} - ${formatRole(member.role)}`}
                                  className={`-ml-2 first:ml-0 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-card text-xs font-bold ${
                                    avatarColors[i % avatarColors.length]
                                  }`}
                                >
                                  {member.user?.profile_image ? (
                                    <Image
                                    width={100}
                                    height={100}
                                      src={member.user.profile_image}
                                      alt={name}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    name.charAt(0).toUpperCase()
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {members.length > 5 && (
                            <span className="flex h-8 min-w-8 items-center justify-center rounded-full border border-border bg-background/70 px-2 text-[10px] font-semibold text-muted-foreground">
                              +{members.length - 5}
                            </span>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          No team members available.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default Projects;
