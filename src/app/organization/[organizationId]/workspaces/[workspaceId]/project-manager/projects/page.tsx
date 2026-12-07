"use client";

import ProjectDialog from "@/components/projects/ProjectDialog";
import ProjectTable from "@/components/projects/ProjectTable";
import { Button } from "@/components/ui/button";
import { useManageReducer } from "@/hooks/useManageReducer";
import { useParams } from "next/navigation";
import {
  FolderKanban,
  Plus,
  ArrowUpRight,
  CalendarDays,
  Target,
} from "lucide-react";
import React from "react";

const Projects = () => {
  const { state, dispatch } = useManageReducer();

  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  return (
    <div className="space-y-8 pb-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FolderKanban size={16} className="text-primary" />
            Workspace Management
            <ArrowUpRight size={13} />
            <span className="text-foreground">Projects</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            All Projects
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Manage your workspace projects, track progress, organize
            timelines, and keep your team aligned with their goals.
          </p>
        </div>

        <Button
          onClick={() => {
            dispatch({
              type: "SET_IS_EDIT",
              payload: null,
            });
            dispatch({
              type: "SET_OPEN",
              payload: true,
            });
          }}
          className="gap-2 self-start sm:self-center"
        >
          <Plus size={17} />
          Create Project
        </Button>
      </div>

      {/* Project Information Banner */}
      <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Target size={17} />
              Project Management
            </div>

            <h2 className="text-lg font-semibold sm:text-xl">
              Turn your teams ideas into progress.
            </h2>

            <p className="text-sm leading-6 text-muted-foreground">
              Create projects, define realistic deadlines, set priorities,
              and bring your team together to achieve workspace goals.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-lg border border-border bg-card/80 p-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <CalendarDays size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Stay organized</p>
              <p className="text-xs text-muted-foreground">
                Plan. Track. Deliver.
              </p>
            </div>
          </div>
        </div>

        <FolderKanban
          size={150}
          className="absolute -bottom-12 -right-8 rotate-12 text-primary/[0.04]"
        />
      </div>

      {/* Project Table Section */}
      <section className="space-y-4">
        

        <ProjectTable
          dispatch={dispatch}
          organizationId={organizationId}
          workspaceId={workspaceId}
        />
      </section>

      {/* Create / Update Dialog */}
      <ProjectDialog
        organizationId={organizationId}
        workspaceId={workspaceId}
        state={state}
        dispatch={dispatch}
      />
    </div>
  );
};

export default Projects;