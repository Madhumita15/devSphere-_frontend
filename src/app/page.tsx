
"use client";
import { useRouter } from "next/navigation";

import Navbar from "@/layout/landing/Navbar";
import Footer from "@/layout/landing/Footer";
import { useGetUserProfile } from "@/hooks/useUserHooks";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Users,
  FolderKanban,
  ClipboardList,
  Bug,
  ShieldCheck,
  Workflow,
  Zap,
  Target,
  Layers3,
  GitBranch,
  ChartNoAxesCombined,
  ChevronDown,
  Rocket,
  CircleCheck,
  LockKeyhole,
} from "lucide-react";

import { useState } from "react";
import { easeOut, motion, useReducedMotion } from "framer-motion";
import { useAppDispatch } from "@/services/helper/redux";
import { useAppSeletor } from "@/services/helper/redux";
import { logout } from "@/store/slices/auth.slice";
import { disconnectSocket } from "@/lib/socket";
import Image from "next/image";

const workflow = [
  {
    step: "01",
    title: "Create an Organization",
    description:
      "Start by creating an organization that represents your company or development team. Establish a centralized place to manage your people and projects.",
    icon: Building2,
    color: "from-indigo-500 to-violet-500",
    details: [
      "Create your organization",
      "Manage organization details",
      "Establish ownership and administration",
    ],
  },
  {
    step: "02",
    title: "Invite and Manage Members",
    description:
      "Invite team members through email invitations. Members can accept invitations and join the organization with their assigned roles.",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
    details: [
      "Send member invitations",
      "Accept or reject invitations",
      "Manage members and permissions",
    ],
  },
  {
    step: "03",
    title: "Create Workspaces",
    description:
      "Organize your organization into workspaces. Each workspace provides a dedicated environment for teams and their development activities.",
    icon: Layers3,
    color: "from-purple-500 to-pink-500",
    details: [
      "Create dedicated workspaces",
      "Add workspace members",
      "Assign workspace responsibilities",
    ],
  },
  {
    step: "04",
    title: "Manage Projects",
    description:
      "Project managers create and manage projects, define deadlines, set priorities, and organize project teams.",
    icon: FolderKanban,
    color: "from-orange-500 to-amber-500",
    details: [
      "Create and manage projects",
      "Set priorities and deadlines",
      "Organize project members",
    ],
  },
  {
    step: "05",
    title: "Assign and Track Tasks",
    description:
      "Team leads distribute tasks among developers, monitor progress, review submissions, and coordinate the development workflow.",
    icon: ClipboardList,
    color: "from-emerald-500 to-teal-500",
    details: [
      "Create and assign tasks",
      "Track task progress",
      "Review developer submissions",
    ],
  },
  {
    step: "06",
    title: "Report and Resolve Bugs",
    description:
      "Testers identify issues, submit bug reports, and help teams track problems through their resolution process.",
    icon: Bug,
    color: "from-rose-500 to-red-500",
    details: [
      "Create bug reports",
      "Track severity and status",
      "Monitor issue resolution",
    ],
  },
];

const features = [
  {
    icon: Building2,
    title: "Organization Management",
    description:
      "Manage organizations, invitations, members, ownership, and administrative permissions.",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    description:
      "Control responsibilities with dedicated roles for owners, admins, managers, team leads, developers, and testers.",
  },
  {
    icon: Layers3,
    title: "Workspace Management",
    description:
      "Create workspaces and organize members around specific areas of development.",
  },
  {
    icon: FolderKanban,
    title: "Project Management",
    description:
      "Plan projects, assign priorities, set deadlines, and manage project teams.",
  },
  {
    icon: ClipboardList,
    title: "Task Management",
    description:
      "Assign tasks, update progress, review work, request changes, and monitor completion.",
  },
  {
    icon: Bug,
    title: "Bug Tracking",
    description:
      "Report bugs, identify severity, track issue status, and coordinate resolutions.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Reports and Analytics",
    description:
      "Understand project activity, task completion, team progress, and reported issues.",
  },
  {
    icon: ShieldCheck,
    title: "Access and Permissions",
    description:
      "Keep organizational and project responsibilities organized with role-based permissions.",
  },
];

const roles = [
  {
    title: "Owner",
    description:
      "Creates and controls the organization, manages administrators, workspaces, and overall organizational activities.",
    icon: ShieldCheck,
  },
  {
    title: "Organization Admin",
    description:
      "Manages organization members, invitations, workspaces, and administrative activities.",
    icon: LockKeyhole,
  },
  {
    title: "Project Manager",
    description:
      "Creates projects, manages project details, organizes project members, and monitors project progress.",
    icon: Target,
  },
  {
    title: "Team Lead",
    description:
      "Coordinates the development team, creates tasks, assigns developers, and reviews submitted work.",
    icon: GitBranch,
  },
  {
    title: "Developer",
    description:
      "Works on assigned tasks, updates progress, submits completed work for review, and handles requested changes.",
    icon: Zap,
  },
  {
    title: "Tester",
    description:
      "Tests submitted work, identifies bugs, and reports issues to support quality assurance.",
    icon: Bug,
  },
];

const featureReveal = {
  hidden: (index: number) => ({
    opacity: 0,
    x: index % 2 === 0 ? -65 : 65,
    y: 24,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 45, scale: 0.96 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: index * 0.1, ease: easeOut },
  }),
};

const taskStatuses = [
  { name: "To Do", color: "bg-slate-500" },
  { name: "In Progress", color: "bg-blue-500" },
  { name: "In Review", color: "bg-violet-500" },
  { name: "Changes Requested", color: "bg-orange-500" },
  { name: "Testing", color: "bg-cyan-500" },
  { name: "Completed", color: "bg-emerald-500" },
  { name: "On Hold", color: "bg-rose-500" },
];

const faqs = [
  {
    question: "What is DevSphere?",
    answer:
      "DevSphere is a centralized project management platform that helps organizations manage members, workspaces, projects, development teams, tasks, and bug reports.",
  },
  {
    question: "How does an organization get started?",
    answer:
      "An organization owner creates an organization and invites members. Invited users accept their invitations and join with the roles assigned to them.",
  },
  {
    question: "What is the difference between a workspace and a project?",
    answer:
      "A workspace organizes members and development activities within an organization. Projects are created inside workspaces and represent specific development initiatives.",
  },
  {
    question: "Who can assign tasks to developers?",
    answer:
      "Team leads coordinate project development by creating tasks and assigning them to developers.",
  },
  {
    question: "How does task review work?",
    answer:
      "Developers submit tasks for review. Team leads can review the work, approve it, or request changes. Tasks can also move into testing before completion.",
  },
  {
    question: "Can testers report bugs?",
    answer:
      "Yes. Testers can identify issues and create bug reports so the development team can track and resolve them.",
  },
];

export default function Home() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const shouldReduceMotion = useReducedMotion();

  const {accessToken} = useAppSeletor((state) => state.auth);

  const {
    data: userProfile,
    isLoading,
    isError,
  } = useGetUserProfile();

  const user = userProfile?.data;

  const isAuthenticated = Boolean(accessToken);

  const handleLogout = async () => {
    try {
      disconnectSocket()
      await dispatch(logout()).unwrap();
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden z-0 bg-background text-foreground">
      <Navbar
        user={user}
        isAuthenticated={isAuthenticated}
        isLoading={isLoading}
        isError={isError}
        onLogout={handleLogout}
      />

      {/* HERO */}
      <section
        id="home"
        className="relative scroll-mt-24 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />
          <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-24 md:px-8 lg:grid-cols-2 lg:pb-32 lg:pt-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-500">
              <Zap size={15} />
              One Platform. Every Workflow.
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              Manage Projects.
              <span className="block bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 bg-clip-text text-transparent">
                Empower Teams.
              </span>
              Deliver Better.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Bring your organization, teams, projects, tasks, and bug
              tracking together in one centralized workspace. DevSphere
              helps your development teams stay organized and move
              forward with confidence.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={() => router.push("/register")}
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500"
              >
                Get Started
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <a
                href="#workflow"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold transition hover:border-indigo-500/50 hover:bg-muted"
              >
                Explore Platform
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Role-based access
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Organized workflows
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Team collaboration
              </span>
            </div>
          </div>

          {/* LAYERED DASHBOARD VISUAL */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="pointer-events-none absolute -right-3 -top-8 z-20 hidden w-36 rotate-6 overflow-hidden rounded-2xl border-4 border-background shadow-2xl sm:block">
              <Image width={100} height={100} src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500&auto=format&fit=crop&q=85" alt="Team collaborating" className="h-28 w-full object-cover" />
            </div>
            <div className="pointer-events-none absolute -bottom-9 -left-5 z-20 hidden w-40 -rotate-6 overflow-hidden rounded-2xl border-4 border-background shadow-2xl sm:block">
              <Image width={100} height={100} src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&auto=format&fit=crop&q=85" alt="Team planning a project" className="h-28 w-full object-cover" />
            </div>
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Workflow size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">DevSphere+</p>
                    <p className="text-xs text-muted-foreground">
                      Workspace Overview
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
                  Active
                </span>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <p className="text-lg font-bold">
                    Welcome to your workspace
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your development workflow, organized.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Projects", value: "12", icon: FolderKanban },
                    { label: "Tasks", value: "48", icon: ClipboardList },
                    { label: "Members", value: "18", icon: Users },
                    { label: "Bugs", value: "06", icon: Bug },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border bg-muted/40 p-3"
                    >
                      <item.icon
                        size={18}
                        className="mb-3 text-indigo-500"
                      />
                      <p className="text-xl font-bold">{item.value}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-border p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold">
                      Development Progress
                    </p>
                    <span className="text-xs text-indigo-500">
                      Overview
                    </span>
                  </div>

                  {[
                    { label: "Frontend Development", value: 85 },
                    { label: "Backend Development", value: 65 },
                    { label: "Quality Testing", value: 45 },
                  ].map((item) => (
                    <div key={item.label} className="mb-4 last:mb-0">
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-muted-foreground">
                          {item.label}
                        </span>
                        <span className="font-semibold">
                          {item.value}%
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-indigo-500/10 p-4">
                    <div className="mb-2 flex items-center gap-2 text-indigo-500">
                      <CircleCheck size={17} />
                      <span className="text-xs font-semibold">
                        Task Tracking
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Follow every development stage.
                    </p>
                  </div>
                  <div className="rounded-xl bg-emerald-500/10 p-4">
                    <div className="mb-2 flex items-center gap-2 text-emerald-500">
                      <ShieldCheck size={17} />
                      <span className="text-xs font-semibold">
                        Team Access
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Organized role permissions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-xl sm:flex">
              <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-sm font-bold">Workflow Organized</p>
                <p className="text-xs text-muted-foreground">
                  From planning to completion
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 relative overflow-hidden border-y border-indigo-500/10 bg-gradient-to-br from-indigo-500/[0.07] via-background to-violet-500/[0.08] py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              About DevSphere
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything your development team needs, in one place.
            </h2>
            <p className="mt-6 leading-8 text-muted-foreground">
              Managing software development requires coordination
              between multiple people, responsibilities, and activities.
              DevSphere brings these processes together through a
              structured organization and project management workflow.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              From creating an organization and inviting members to
              managing workspaces, assigning tasks, reviewing work,
              and tracking bugs, DevSphere provides a centralized
              environment for your entire development journey.
            </p>

            <a
              href="#workflow"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-indigo-500 hover:text-indigo-400"
            >
              Discover how it works <ArrowRight size={17} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Building2, title: "Organization", text: "Centralized management" },
              { icon: Users, title: "People", text: "Structured team roles" },
              { icon: FolderKanban, title: "Projects", text: "Organized execution" },
              { icon: Workflow, title: "Workflow", text: "End-to-end tracking" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                custom={index}
                variants={featureReveal}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { y: -7 }}
                className="rounded-2xl border border-indigo-500/15 bg-gradient-to-br from-card to-violet-500/[0.06] p-5 shadow-lg shadow-indigo-950/[0.04] transition-colors hover:border-indigo-500/50"
              >
                <div className="mb-5 inline-flex rounded-xl bg-indigo-500/10 p-3 text-indigo-500">
                  <item.icon size={23} />
                </div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="scroll-mt-24 relative overflow-hidden py-28"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.10),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              Platform Features
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Everything connected. Nothing scattered.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Manage every important part of your software development
              lifecycle through one organized platform.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                custom={index}
                variants={featureReveal}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl border border-indigo-500/15 bg-gradient-to-br from-card via-card to-indigo-500/[0.06] p-6 shadow-lg shadow-indigo-950/[0.04] transition-colors hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 transition group-hover:bg-indigo-600 group-hover:text-white">
                  <feature.icon size={23} />
                </div>
                <p className="mb-3 text-xs font-semibold text-muted-foreground">
                  FEATURE 0{index + 1}
                </p>
                <h3 className="text-lg font-bold">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section
        id="workflow"
        className="scroll-mt-24 border-y border-border bg-muted/30 py-24"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              How It Works
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              From organization setup to successful delivery.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Follow a structured development workflow that connects
              people, responsibilities, projects, and tasks.
            </p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workflow.map((item, index) => (
              <motion.div
                key={item.step}
                custom={index}
                variants={cardReveal}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.16 }}
                whileHover={shouldReduceMotion ? undefined : { y: -9 }}
                className="group relative overflow-hidden rounded-3xl border border-indigo-500/15 bg-card p-7 shadow-lg shadow-indigo-950/[0.04] transition-colors hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
                <div className="mb-6 flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white`}>
                    <item.icon size={24} />
                  </div>
                  <span className="text-3xl font-bold text-muted-foreground/20">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2 text-sm"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-indigo-500"
                      />
                      <span className="text-muted-foreground">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section
        id="roles"
        className="scroll-mt-24 relative overflow-hidden py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              Role-Based Management
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Every role has a responsibility.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              DevSphere organizes responsibilities across the
              organization and project hierarchy.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                custom={index}
                variants={cardReveal}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                whileHover={shouldReduceMotion ? undefined : { y: -10, scale: 1.025 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-md shadow-indigo-950/[0.03] transition-colors hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400" />
                <div className="mb-5 inline-flex rounded-xl bg-indigo-500/10 p-3 text-indigo-500 transition duration-300 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white">
                  <role.icon size={24} />
                </div>
                <h3 className="text-lg font-bold">{role.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {role.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TASK MANAGEMENT */}
      <section
        id="task-management"
        className="scroll-mt-24 border-y border-border bg-muted/30 py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              Task Lifecycle
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Every task has a clear journey.
            </h2>
            <p className="mt-6 leading-8 text-muted-foreground">
              Team leads assign work, developers update their progress,
              and submitted tasks move through review and testing.
              Everyone can understand where work stands.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Team leads create and assign tasks.",
                "Developers work on assigned tasks.",
                "Developers submit completed work for review.",
                "Team leads approve work or request changes.",
                "Testing and completion bring the workflow forward.",
              ].map((item, index) => (
                <div key={item} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-xs font-bold text-indigo-500">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Task Status Board</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Development workflow stages
                </p>
              </div>
              <ClipboardList className="text-indigo-500" size={24} />
            </div>

            <div className="space-y-3">
              {taskStatuses.map((status, index) => (
                <div
                  key={status.name}
                  className="flex items-center justify-between rounded-xl border border-border p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${status.color}`} />
                    <span className="text-sm font-medium">
                      {status.name}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Stage 0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BUG TRACKING */}
      <section
        id="bug-tracking"
        className="scroll-mt-24 py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-rose-500/10 p-3 text-rose-500">
                <Bug size={25} />
              </div>
              <div>
                <h3 className="font-bold">Bug Tracking</h3>
                <p className="text-xs text-muted-foreground">
                  Quality assurance workflow
                </p>
              </div>
            </div>

            {[
              {
                title: "Login validation issue",
                severity: "Critical",
                status: "Pending",
                color: "text-rose-500 bg-rose-500/10",
              },
              {
                title: "Dashboard layout issue",
                severity: "Medium",
                status: "In Progress",
                color: "text-amber-500 bg-amber-500/10",
              },
              {
                title: "Profile image issue",
                severity: "Low",
                status: "Resolved",
                color: "text-emerald-500 bg-emerald-500/10",
              },
            ].map((bug) => (
              <div
                key={bug.title}
                className="mb-3 rounded-xl border border-border p-4 last:mb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{bug.title}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${bug.color}`}>
                    {bug.severity}
                  </span>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Status: {bug.status}
                </p>
              </div>
            ))}
            <p className="mt-4 text-xs text-muted-foreground">
              Illustrative example of bug tracking. Not live project data.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              Quality Assurance
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Identify issues. Track resolutions. Improve quality.
            </h2>
            <p className="mt-6 leading-8 text-muted-foreground">
              Software quality is an important part of every development
              process. DevSphere brings bug reporting into the project
              workflow so testing teams can report issues and development
              teams can monitor their resolution.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Report issues against development tasks.",
                "Identify bug severity and priority.",
                "Track pending and resolved reports.",
                "Coordinate fixes between testing and development teams.",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-emerald-500"
                  />
                  <p className="text-sm text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 border-y border-border bg-muted/30 py-24"
      >
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Questions about DevSphere?
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="scroll-mt-24 px-5 py-24 md:px-8"
      >
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 px-6 py-16 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Rocket size={28} />
            </div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to organize your development workflow?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">
              Bring your people, projects, and development activities
              together with DevSphere.
            </p>
            <button
              onClick={() => router.push("/register")}
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
            >
              Get Started <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="text-sm font-semibold sm:text-base">
          {question}
        </span>
        <ChevronDown
          size={19}
          className={`shrink-0 text-indigo-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="border-t border-border px-5 pb-5 pt-4 text-sm leading-7 text-muted-foreground">
          {answer}
        </div>
      )}
    </div>
  );
}