import { Suspense } from "react";
import OrganizationSettingClient from "./SettingClient";

interface PageProps {
  params: Promise<{
    organizationId: string;
  }>;
}
const WorkspaceContent = async ({ params }: PageProps) => {
  const { organizationId } = await params;

  return (
    <OrganizationSettingClient
      organizationId={organizationId}
    />
  );
};

const Page = ({ params }: PageProps) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-75 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Loading overview...
          </p>
        </div>
      }
    >
      <WorkspaceContent params={params} />
    </Suspense>
  );
};

export default Page;