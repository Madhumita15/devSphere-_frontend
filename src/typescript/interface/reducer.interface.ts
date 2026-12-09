import { BugReport } from "./bug.interface";

export interface reducerInitialStateInterface {
    page: number;
    limit: number;
    open: boolean;
    previewImage: string | null;
    selectedOnboardingOption: "create" | "join" | null;
    openById: string | null;
    isEdit: string | null;
    selectedMemberId: string | "";
    isTransferDialogOpen: boolean;
    openDialogById: boolean;
    isProjectId: string | null;
    isDeveloperId: string | null;
    selectedBug: BugReport | null;
    rejectionReason: string | ""

}