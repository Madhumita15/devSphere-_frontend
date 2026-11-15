import { reducerInitialStateInterface } from "@/typescript/interface/reducer.interface";

export const reducerInitialState: reducerInitialStateInterface = {
  page: 1,
  limit: 5,
  open: false,
  previewImage: null,
  selectedOnboardingOption: null
};

export type ManageActionType =
  | { type: "SET_PAGE"; payload: number }
  | { type: "SET_LIMIT"; payload: number }
  | { type: "SET_OPEN"; payload: boolean }
  | { type: "SET_PREVIEW_IMAGE"; payload: string | null}
  | {type: "SET_SELECTED_ONBOARDING_OPTION"; payload: "create" | "join" | null }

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
    case "SET_SELECTED_ONBOARDING_OPTION":
      return { ...state, selectedOnboardingOption: action.payload };  
    default:
      return state;
  }
};
