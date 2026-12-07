import { Suspense } from "react";
import DeveloperTask from "./DeveloperTask";

interface PageProps {
  params: Promise<{
    projectId: string;
    organizationId: string;
    workspaceId: string;
    developerId:string
  }>;
}

// This component accesses the runtime route parameters.
const WorkspaceContent = async ({ params }: PageProps) => {
  const { projectId, workspaceId, developerId, organizationId } = await params;

  return (
    <DeveloperTask
      projectId={projectId}
      developerId={developerId}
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
            Loading workspace...
          </p>
        </div>
      }
    >
      <WorkspaceContent params={params} />
    </Suspense>
  );
};

export default Page;