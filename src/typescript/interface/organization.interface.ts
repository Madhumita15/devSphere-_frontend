import { ManageActionType } from "@/reducer/manageReducer";
import { Dispatch } from "react";
import { reducerInitialStateInterface } from "./reducer.interface";

export interface OrganizationCreationInterface{
    name: string;
    description: string;
    organization_logo?: File | null; 

}

export interface OrganizationCreationDialogInterface{
    dispatch:Dispatch<ManageActionType>;
    state: reducerInitialStateInterface;

}