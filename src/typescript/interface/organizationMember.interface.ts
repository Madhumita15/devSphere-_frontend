export interface OrganizationMemberInterface {
  _id: string;
  userId: string;
  organizationId: string;
  role: string;
  status: string;
}

export interface getMemberByIdFunctionInterface {
  organizationId: string;
  memberId: string;
}

export interface changeRoleFunctionInterface {
  organizationId: string;
  memberId: string;
  role: string;
}

export interface changeStatusFunctionInterface {
  organizationId: string;
  memberId: string;
  status: "active" | "inActive";
}
