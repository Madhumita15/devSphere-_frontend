export type OrganizationBugType={
    title: string;
    description: string;
     

}

export type BugStatus = "pending" | "accepted" | "rejected" | "resolved";

export type BugSeverity = "low" | "medium" | "high" | "critical";