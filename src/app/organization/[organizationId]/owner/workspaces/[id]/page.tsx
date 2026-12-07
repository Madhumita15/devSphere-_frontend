import { Suspense } from "react";
import WorkspaceIdClient from "./WorkspaceIdClient";

interface PageProps {
  params: Promise<{
    id: string;
    organizationId: string;
  }>;
}

// This component accesses the runtime route parameters.
const WorkspaceContent = async ({ params }: PageProps) => {
  const { id, organizationId } = await params;

  return (
    <WorkspaceIdClient
      id={id}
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