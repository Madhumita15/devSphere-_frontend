
"use client";

import { Button } from "@/components/ui/button";
import OrganizationWorkspaceDialog from "@/components/workspace/OrganizationWorkspaceDialog";
import OrganizationWorkspaceTable from "@/components/workspace/OrganizationWorkspaceTable";
import { useManageReducer } from "@/hooks/useManageReducer";
import { Plus, Layers3 } from "lucide-react";
import { useParams } from "next/navigation";

const Workspaces = () => {
  const { state, dispatch } = useManageReducer();
  const { organizationId } = useParams<{ organizationId: string }>();

  return (
    <div className="min-h-screen space-y-6 p-6 md:p-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Layers3 className="h-6 w-6 text-indigo-400" />
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Organization Workspaces
            </h1>
          </div>

          <p className="max-w-2xl text-sm text-gray-400">
            Create and manage workspaces to organize your organizations
            projects, teams, and collaboration activities.
          </p>
        </div>

        <Button
          onClick={() =>
            dispatch({
              type: "SET_OPEN",
              payload: true,
            })
          }
          className="w-full bg-indigo-600 text-white hover:bg-indigo-700 sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Workspace
        </Button>
      </div>

      {/* Workspace Dialog */}
      <OrganizationWorkspaceDialog
        organizationId={organizationId}
        state={state}
        dispatch={dispatch}
      />

      {/* Workspace Listing */}
      <OrganizationWorkspaceTable organizationId={organizationId} dispatch={dispatch} />
    </div>
  );
};

export default Workspaces;
