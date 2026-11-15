export interface reducerInitialStateInterface {
    page: number;
    limit: number;
    open: boolean;
    previewImage: string | null,
    selectedOnboardingOption: "create" | "join" | null

}