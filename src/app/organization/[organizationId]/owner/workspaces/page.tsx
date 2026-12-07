import { Suspense } from "react";
import WorkspaceClient from "./WorkspaceClient";

interface PageProps {
  params: Promise<{
    id: string;
    organizationId: string;
  }>;
}

// This component accesses the runtime route parameters.
const WorkspaceContent = async ({ params }: PageProps) => {
  const { organizationId } = await params;

  return (
    <WorkspaceClient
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