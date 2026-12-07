import { ManageActionType } from "@/reducer/manageReducer";
import { Dispatch } from "react";
import { reducerInitialStateInterface } from "./reducer.interface";

export interface MemberDataInputInterface {
  userId: string;
  role: string;
}

export interface CreateOrganizationWorkspaceMemberInterface {
  data: MemberDataInputInterface;
  organizationId: string;
  workspaceId: string;
}

export interface GetOrganizationWorkspaceMemberByIdInterface {
  workspaceMemberId: string;
  organizationId: string;
  workspaceId: string;
}

export interface UpdateOrganizationWorkspaceMemberStatusInterface {
  workspaceMemberId: string;
  organizationId: string;
  workspaceId: string;
  status: string;
}

export interface ChangeOrganizationWorkspaceMemberRoleInterface {
  workspaceMemberId: string;
  organizationId: string;
  workspaceId: string;
  role: string;
}

export interface WorkspaceMemberByIdDialogInterface {
  workspaceId: string;
  organizationId: string;
  dispatch: Dispatch<ManageActionType>;
  state: reducerInitialStateInterface;
}

export interface ProjectMemberDialogInterface {
  dispatch: Dispatch<ManageActionType>;
  state: reducerInitialStateInterface;
  organizationId: string;
  workspaceId: string;
  projectId: string;
}
