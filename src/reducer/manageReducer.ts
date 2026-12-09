import { BugReport } from "@/typescript/interface/bug.interface";
import { reducerInitialStateInterface } from "@/typescript/interface/reducer.interface";

export const reducerInitialState: reducerInitialStateInterface = {
  page: 1,
  limit: 5,
  open: false,
  previewImage: null,
  selectedOnboardingOption: null,
  openById: null,
  isEdit: null,
  selectedMemberId: "",
  isTransferDialogOpen: false,
  openDialogById: false,
  isProjectId: null,
  isDeveloperId: null,
  selectedBug: null,
  rejectionReason: ""

};



export type ManageActionType =
  | { type: "SET_PAGE"; payload: number }
  | { type: "SET_LIMIT"; payload: number }
  | { type: "SET_OPEN"; payload: boolean }
  | { type: "SET_PREVIEW_IMAGE"; payload: string | null}
  | { type: "SET_OPEN_BYID"; payload: string | null}
  | {type: "SET_SELECTED_ONBOARDING_OPTION"; payload: "create" | "join" | null }
  | {type: "SET_IS_EDIT"; payload: string | null}
  | {type: "SET_IS_TRANSFER_DIALOG_OPEN"; payload: boolean}
  | {type: "SET_SELECTED_MEMBER_ID"; payload: string | ""}
  | { type: "SET_OPEN_DIALOG_BY_ID"; payload: boolean }
  | {type: "SET_IS_DEVELOPER_ID", payload: string | null}
  | {type: "SET_IS_PROJECT_ID", payload: string | null}
  | {type: "SET_SELECTED_BUG", payload: BugReport | null}
  | {type: "SET_IS_REJECTION_REASON", payload: string}


export const manageReducer = (
  state: reducerInitialStateInterface,
  action: ManageActionType,
) => {
  switch (action.type) {
    case "SET_PAGE":
      return { ...state, page: action.payload};
    case "SET_LIMIT":
      return { ...state, limit: action.payload};
    case "SET_OPEN":
      return { ...state, open: action.payload };
    case "SET_PREVIEW_IMAGE":
      return { ...state, previewImage: action.payload };
    case "SET_OPEN_BYID":
      return { ...state, openById: action.payload };  
    case "SET_SELECTED_ONBOARDING_OPTION":
      return { ...state, selectedOnboardingOption: action.payload };  
    case "SET_IS_EDIT":
      return {...state, isEdit: action.payload}
    case "SET_IS_TRANSFER_DIALOG_OPEN":
      return {...state, isTransferDialogOpen: action.payload}
    case "SET_SELECTED_MEMBER_ID":
      return {...state, selectedMemberId: action.payload}
    case "SET_OPEN_DIALOG_BY_ID":
      return {...state, openDialogById: action.payload}
    case "SET_IS_DEVELOPER_ID":
      return {...state, isDeveloperId: action.payload}
    case "SET_IS_PROJECT_ID":
      return {...state, isProjectId: action.payload}
    case "SET_SELECTED_BUG":
      return {...state, selectedBug: action.payload}
    case "SET_IS_REJECTION_REASON":
      return {...state, rejectionReason: action.payload}                        

    default:
      return state;
  }
};
