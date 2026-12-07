import { Suspense } from "react";
import InvitationClient from "./InvitationClient";

interface PageProps {
  params: Promise<{
    organizationId: string;
  }>;
}

// This component accesses the runtime route parameters.
const WorkspaceContent = async ({ params }: PageProps) => {
  const { organizationId } = await params;

  return (
    <InvitationClient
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
            Loading invitations...
          </p>
        </div>
      }
    >
      <WorkspaceContent params={params} />
    </Suspense>
  );
};

export default Page;