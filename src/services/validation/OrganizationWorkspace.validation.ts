import * as yup from 'yup'

export const organizationWorkspaceCreationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9 ]+$/,
      "Workspace name must contain at least one letter and can include numbers and spaces",
    )
    .required("Organization Name is required"),
  description: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,!?'"()&-]+$/,
      "Workspace Description must contain letters and can include numbers and common punctuation",
    ).optional()
});