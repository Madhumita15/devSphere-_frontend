import React from "react";
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Building2 } from "lucide-react";

const OrganizationDialogHeader = ({ type }: {type: "create" | "update"}) => {
  return (
    <>
      <DialogHeader>
        <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10">
          <Building2 size={24} className="text-primary" />
        </div>

        <DialogTitle className="text-xl">
          {type === "create" ? "Create" : "Update"} your organization
        </DialogTitle>

        <DialogDescription>
          {type === "create"
            ? "Set up your organization details. You can update these details later from your organization settings"
            : "update your organization details"}
        </DialogDescription>
      </DialogHeader>
    </>
  );
};

export default OrganizationDialogHeader;
