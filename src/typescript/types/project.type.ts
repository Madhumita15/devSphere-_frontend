export type PriorityType = {
    priority: "low" | "medium" | "high" | "urgent"
}

export type ProjectStatusType = {
    status: "on-hold" | "active" | "planning" | "completed" | "cancelled"
}

export type OrganizationProjectInputType = {
    name: string;
    description: string;
    
}

export type OrganizationProjectType = {
    startDate: string;
    endDate: string;
    priority: "low"| "medium"| "high"| "urgent";
    name: string;
    description: string;
}