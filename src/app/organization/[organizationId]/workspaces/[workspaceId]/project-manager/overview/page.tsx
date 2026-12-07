import { Suspense } from "react";
import ProjectManagerOverview from "./ProjectManagerOverview";

interface PageProps {
  params: Promise<{
    organizationId: string;
    workspaceId: string;
  }>;
}

// This component accesses the runtime route parameters.
const WorkspaceContent = async ({ params }: PageProps) => {
  const { workspaceId, organizationId,  } = await params;

  return (
    <ProjectManagerOverview
      workspaceId={workspaceId}
      organizationId={organizationId}
    />
  );
};

// Keep the page itself synchronous.
const Page = ({ params }: PageProps) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Loading task...
          </p>
        </div>
      }
    >
      <WorkspaceContent params={params} />
    </Suspense>
  );
};

export default Page;