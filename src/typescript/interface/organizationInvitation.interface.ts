import { ManageActionType } from "@/reducer/manageReducer";
import { Dispatch } from "react";
import { reducerInitialStateInterface } from "./reducer.interface";

export interface OrganizationInterface {
  _id: string;
  name: string;
  organization_logo?: string | null;
}

export interface InviterInterface {
  _id: string;
  name: string;
  profile_image?: string | null;
}

export interface InvitationInterface {
  _id: string;
  email: string;
  role: string;
  status: string;
  expiresAt: string;
  createdAt: string;
  organizations: OrganizationInterface[];
  users: InviterInterface[];
  organizationId: string;
}


export interface OrganizationInvitationDialogInterface{
    organizationId: string;
    dispatch:Dispatch<ManageActionType>;
    state: reducerInitialStateInterface;

}


