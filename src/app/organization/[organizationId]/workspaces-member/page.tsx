
"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  FolderKanban,
  Home,
  ShieldCheck,
  Users,
  AlertCircle,
} from "lucide-react";

import { useGetMyWorkspaces } from "@/hooks/useOrganizationWorkspaceMemberHooks";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Types based on the updated API response
interface OrganizationInterface {
  _id: string;
  name: string;
  description: string;
  organization_logo: string | null;
  status: "active" | "inactive";
}

interface WorkspaceInterface {
  _id: string;
  organizationId: string;
  name: string;
  description: string;
  status: "active" | "inactive";
  isArchived: boolean;
  workspace_logo?: string | null;
  createdAt: string;
}

interface WorkspaceMemberInterface {
  _id: string;
  organizationId: string;
  workspaceId: string;
  userId: string;
  role: string;
  assignedBy: string;
  status: "active" | "inactive";
  organization: OrganizationInterface;
  workspace: WorkspaceInterface;
}

const WorkspacesMembers = () => {
  const { organizationId } = useParams<{
    organizationId: string;
  }>();

  const router = useRouter();

  const {
    data: workspacesData,
    isLoading,
    isError,
    error,
  } = useGetMyWorkspaces(organizationId);

  // Supports direct API response and Axios response
  const response =
    workspacesData?.data?.data ?? workspacesData?.data;

  const workspaces: WorkspaceMemberInterface[] =
    Array.isArray(response) ? response : [];

  const organization = workspaces[0]?.organization;

  // Navigate using the role of the selected workspace
  const handleWorkspaceDashboard = (
    workspaceId: string,
    role: string
  ) => {
    router.push(
      `/organization/${organizationId}/workspaces/${workspaceId}/${role}/overview`
    );
  };

  const handleGoHome = () => {
    router.push("/");
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background px-5 py-6 md:px-10">
        <div className="mx-auto max-w-7xl space-y-10">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>
            <Skeleton className="h-9 w-28 rounded-full" />
          </header>

          <div className="space-y-3">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-80" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className="space-y-3">
                  <Skeleton className="h-14 w-14 rounded-xl" />
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-32" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full rounded-md" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5">
        <Card className="w-full max-w-md border-destructive/20">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="h-7 w-7 text-destructive" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold">
                Unable to load workspaces
              </h2>
              <p className="text-sm text-muted-foreground">
                {error?.message ||
                  "Something went wrong while fetching your workspaces. Please try again."}
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={handleGoHome}>
                <Home className="mr-2 h-4 w-4" />
                Go Home
              </Button>

              <Button
                onClick={() => window.location.reload()}
              >
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // No workspace state
  if (!workspaces.length) {
    return (
      <div className="flex min-h-screen flex-col bg-background px-5 py-6">
        <div className="flex flex-1 items-center justify-center">
          <Card className="w-full max-w-lg border-border/70 shadow-sm">
            <CardContent className="flex flex-col items-center gap-5 py-12 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                <FolderKanban className="h-10 w-10 text-primary" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">
                  No Workspaces Assigned
                </h2>

                <p className="mx-auto max-w-sm text-sm leading-6 text-muted-foreground">
                  You havent been assigned to any active
                  workspace yet. Please contact your
                  organization administrator to get access.
                </p>
              </div>

              <Button onClick={handleGoHome}>
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Filter active and non-archived workspaces
  const activeWorkspaces = workspaces.filter(
    (item) =>
      item.status === "active" &&
      item.workspace.status === "active" &&
      !item.workspace.isArchived
  );

  // Main workspace page
  return (
    <div className="min-h-screen bg-background px-5 py-6 md:px-10">
      <div className="mx-auto max-w-7xl space-y-10">

        {/* Page Introduction */}
        <section className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Building2 className="h-4 w-4" />
                {organization?.name || "Your Organization"}
              </div>

              <h2 className="text-3xl font-bold tracking-tight">
                My Workspaces
              </h2>

              <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                Select a workspace to continue your work,
                collaborate with your team, and manage
                your assigned responsibilities.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-border bg-card px-4 py-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-lg font-bold">
                  {activeWorkspaces.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  Assigned Workspaces
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Workspace Cards */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Available Workspaces
            </h3>

            <span className="text-xs text-muted-foreground">
              {activeWorkspaces.length} workspace(s)
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeWorkspaces.map((item) => {
              const workspace = item.workspace;

              return (
                <Card
                  key={item._id}
                  className="group overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
                        {workspace.workspace_logo ? (
                          <Image
                            width={100}
                            height={100}
                            src={workspace.workspace_logo}
                            alt={workspace.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <FolderKanban className="h-7 w-7 text-primary" />
                        )}
                      </div>

                      <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600 dark:text-green-400">
                        Active
                      </span>
                    </div>

                    <div className="space-y-2">
                      <CardTitle className="text-xl capitalize transition-colors group-hover:text-primary">
                        {workspace.name}
                      </CardTitle>

                      <CardDescription className="line-clamp-2 min-h-10 leading-5">
                        {workspace.description ||
                          "Collaborate and manage your work in this workspace."}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      <span>Your role:</span>
                      <span className="font-semibold capitalize text-foreground">
                        {item.role.replaceAll("-", " ")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      <span>
                        Created{" "}
                        {new Date(
                          workspace.createdAt
                        ).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </CardContent>

                  <CardFooter>
                    <Button
                      className="w-full gap-2"
                      onClick={() =>
                        handleWorkspaceDashboard(
                          workspace._id,
                          item.role
                        )
                      }
                    >
                      Open Dashboard
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          {activeWorkspaces.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
                <FolderKanban className="h-10 w-10 text-muted-foreground" />
                <h3 className="font-semibold">
                  No active workspaces
                </h3>
                <p className="text-sm text-muted-foreground">
                  Your assigned workspaces are currently
                  inactive or archived.
                </p>
                <Button
                  variant="outline"
                  onClick={handleGoHome}
                >
                  <Home className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Footer */}
        <footer className="border-t border-border pt-5 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DevSphere. Build.
            Collaborate. Deliver.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default WorkspacesMembers;
