"use client";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  UsersRound,
  Check,
  Sparkles,
  ShieldCheck,
  Workflow,
  Layers3,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import { useManageReducer } from "@/hooks/useManageReducer";
import { Button } from "@/components/ui/button";

const Onboarding = () => {
  const router = useRouter();

  const { dispatch, state } = useManageReducer();

  const handleContinue = () => {
    if (!state.selectedOnboardingOption) return;

    if (state.selectedOnboardingOption === "create") {
      router.push("/create-organization");
    } else {
      router.push("/join-organization");
    }
  };

  return (
    <main className="relative h-screen overflow-hidden bg-background text-foreground">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto flex h-full max-w-360 flex-col px-5 py-4 sm:px-8 lg:px-12">
        {/* Navbar */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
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
              <h1 className="text-xl font-bold tracking-tight">DevSphere</h1>
              <p className="text-[10px] font-medium tracking-[2px] text-muted-foreground">
                BUILD. COLLABORATE. DELIVER.
              </p>
            </div>
          </div>

          <div className="flex flex-row gap-5">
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
            onClick={() => router.push("/")}
            className="gap-2 border-border/70 bg-card/70 hover:border-primary/40 hover:bg-primary/5"
          >
            <ArrowLeft size={16} />
            Go Back Home
          </Button>
        </div>

        {/* Main Content */}
        <section className="grid min-h-0 flex-1 items-center gap-8 overflow-hidden py-4 lg:grid-cols-2 lg:gap-16">
          {/* Left Section */}
          <div className="mx-auto w-full max-w-xl">
            {/* <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary">
              <Sparkles size={14} />
              LETS GET YOU STARTED
            </div> */}

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your workspace.
              <br />
              <span className="bg-linear-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                Your way.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
              Welcome to DevSphere! Organize your projects, collaborate with
              your team, and turn great ideas into successful products.
            </p>

            <div className="mt-10 space-y-4">
              <h3 className="text-sm font-semibold">
                How would you like to get started?
              </h3>

              {/* Create Organization */}
              <button
                type="button"
                onClick={() => {
                  dispatch({
                    type: "SET_SELECTED_ONBOARDING_OPTION",
                    payload: "create",
                  });
                }}
                aria-pressed={state.selectedOnboardingOption === "create"}
                className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5 ${
                  state.selectedOnboardingOption === "create"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-lg shadow-primary/5"
                    : "border-border bg-card"
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Building2 size={27} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold">Create an organization</h4>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    Start your own organization and invite your team members.
                  </p>
                </div>

                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                    state.selectedOnboardingOption === "create"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border"
                  }`}
                >
                  {state.selectedOnboardingOption === "create" && (
                    <Check size={15} />
                  )}
                </div>
              </button>

              {/* Join Organization */}
              <button
                type="button"
                onClick={() => {
                  dispatch({
                    type: "SET_SELECTED_ONBOARDING_OPTION",
                    payload: "join",
                  });
                }}
                aria-pressed={state.selectedOnboardingOption === "join"}
                className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5 ${
                  state.selectedOnboardingOption === "join"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-lg shadow-primary/5"
                    : "border-border bg-card"
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500 transition-colors group-hover:bg-cyan-500 group-hover:text-white">
                  <UsersRound size={27} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold">Join an organization</h4>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    Join an existing team using your organization invitation.
                  </p>
                </div>

                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                    state.selectedOnboardingOption === "join"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border"
                  }`}
                >
                  {state.selectedOnboardingOption === "join" && (
                    <Check size={15} />
                  )}
                </div>
              </button>
            </div>

            {/* Continue Button */}
            <button
              type="button"
              disabled={!state.selectedOnboardingOption}
              onClick={handleContinue}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              Continue
              <ArrowRight size={18} />
            </button>

            <p className="mt-5 text-center text-xs text-muted-foreground">
              You can manage your workspace and team settings anytime.
            </p>
          </div>

          {/* Right Section - Illustration / Image Area */}
          <div className="relative mx-auto hidden w-full max-w-xl lg:block">
            <div className="relative flex aspect-[4/4.2] items-center justify-center overflow-hidden rounded-[32px] border border-border bg-card shadow-2xl shadow-primary/5">
              {/* Illustration background */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-cyan-500/10" />

              <div className="absolute left-12 top-12 h-36 w-36 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

              {/* Main illustration placeholder */}
              <div className="relative z-10 flex w-[82%] flex-col items-center">
                <div className="relative w-full rounded-2xl border border-border bg-background/90 p-5 shadow-2xl backdrop-blur-xl">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Layers3 size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">DevSphere Workspace</p>
                        <p className="text-[10px] text-muted-foreground">
                          Your team, connected
                        </p>
                      </div>
                    </div>

                    <div className="flex -space-x-2">
                      <div className="h-7 w-7 rounded-full border-2 border-background bg-primary" />
                      <div className="h-7 w-7 rounded-full border-2 border-background bg-cyan-500" />
                      <div className="h-7 w-7 rounded-full border-2 border-background bg-emerald-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-border bg-muted/40 p-4">
                      <Building2 className="mb-3 text-primary" size={22} />
                      <p className="text-xs font-semibold">Organization</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Build your workspace
                      </p>
                    </div>

                    <div className="rounded-xl border border-border bg-muted/40 p-4">
                      <UsersRound className="mb-3 text-cyan-500" size={22} />
                      <p className="text-xs font-semibold">Collaboration</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Connect your team
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold">Project workflow</p>
                      <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-medium text-emerald-600">
                        Active
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div className="h-full w-[75%] rounded-full bg-primary" />
                      </div>
                      <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span>Planning</span>
                        <span>Development</span>
                        <span>Delivery</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-full border border-border bg-background/90 px-5 py-3 shadow-xl">
                  <Sparkles size={16} className="text-primary" />
                  <span className="text-xs font-medium">
                    Everything your team needs in one place
                  </span>
                </div>
              </div>

              {/* Floating decorations */}
              <div className="absolute right-7 top-20 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-primary shadow-lg">
                <Workflow size={23} />
              </div>

              <div className="absolute bottom-24 left-6 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-cyan-500 shadow-lg">
                <UsersRound size={23} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Onboarding;
