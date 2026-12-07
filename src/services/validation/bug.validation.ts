import * as yup from "yup";

export const organizationBugValidationSchema = yup.object({
  title: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,!?'"()&-]+$/,
      "Title  must contain letters and can include numbers and common punctuation",
    )
    .required("Task title is required"),
  description: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,!?'"()&-]+$/,
      "Bug Description must contain letters and can include numbers and common punctuation",
    )
    .required("Description is required"),

  severity: yup
      .string()
      .oneOf(
        ["low", "medium", "high", "critical"],
        "Severity must be low, medium, high, or critical",
      )
      .required("Severity is required"),  

})