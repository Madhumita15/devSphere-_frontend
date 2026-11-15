import * as yup from "yup";

// (?=.*[a-zA-Z]) → At least one alphabet is required.
// [a-zA-Z0-9 ]+ → Allows letters, numbers and spaces.
// ^ and $ → Validates the entire string.

export const organizationCreationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9 ]+$/,
      "Organization name must contain at least one letter and can include numbers and spaces",
    )
    .required("Organization Name is required"),
  description: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,!?'"()&-]+$/,
      "Description must contain letters and can include numbers and common punctuation",
    )
    .required("Organization description is required"),
});
