
"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  ShieldCheck,
  Building2,
  Users,
  Sparkles,
  ArrowLeft,
} from "lucide-react";

import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useManageReducer } from "@/hooks/useManageReducer";
import OrganizationCreationDialog from "@/components/organization/OrganizationCreationDialog";
import { useRouter } from "next/navigation";

const JoinOrganizationPage = () => {
  const {state, dispatch} = useManageReducer()
  const router = useRouter()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-8 md:px-10">

        {/* Header */}
        <header className="flex shrink-0 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl">
              <Image
                src="/images/logo.png"
                alt="DevSphere Logo"
                width={40}
                height={40}
                priority
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                DevSphere
              </h1>
              <p className="text-[10px] font-medium tracking-[2px] text-muted-foreground">
                BUILD. COLLABORATE. DELIVER.
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground sm:flex">
              <ShieldCheck size={16} className="text-primary" />
              Secure workspace setup
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className="mt-8">
  <Button
    variant="outline"
    size="sm"
    onClick={() => router.back()}
    className="gap-2 border-border/70 bg-card/70 hover:border-primary/40 hover:bg-primary/5"
  >
    <ArrowLeft size={16} />
    Go Back
  </Button>
</div>

        {/* Main Content */}
        <section className="flex flex-1 items-center justify-center py-16">
          <div className="w-full max-w-2xl text-center">

            {/* Illustration */}
            <div className="relative mx-auto mb-8 flex size-28 items-center justify-center rounded-3xl border border-primary/20 bg-primary/10">
              <Building2
                size={48}
                strokeWidth={1.5}
                className="text-primary"
              />

              <div className="absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-xl border border-border bg-card shadow-sm">
                <Sparkles size={19} className="text-primary" />
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Build your organization
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground md:text-base">
              Bring your team together in one place. Create your organization
              to manage projects, collaborate with teammates, and keep your
              development workflow organized.
            </p>

            {/* Features */}
            <div className="mx-auto mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Users size={19} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Team collaboration</p>
                  <p className="text-xs text-muted-foreground">
                    Invite and manage members
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 size={19} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Centralized workspace</p>
                  <p className="text-xs text-muted-foreground">
                    Organize your projects
                  </p>
                </div>
              </div>
            </div>

            {/* Create Button */}
            <Button
              onClick={() => dispatch({
                type: "SET_OPEN",
                payload: true
              })}
              className="mt-9 h-12 cursor-pointer gap-2 px-7 text-sm font-semibold shadow-sm"
            >
              <Plus size={18} />
              Create organization
            </Button>

            <p className="mt-4 text-xs text-muted-foreground">
              You will become the owner of the organization you create.
            </p>
          </div>
        </section>
        <OrganizationCreationDialog state={state} dispatch={dispatch}/>

        
      </div>
    </main>
  );
};

export default JoinOrganizationPage;
