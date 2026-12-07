import * as yup from "yup";

export const organizationProjectTaskSchema = yup.object({
  title: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,!?'"()&-]+$/,
      "Task title must contain letters and can include numbers and common punctuation",
    )
    .required("Title is required"),
  description: yup
    .string()
    .trim()
    .matches(
      /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,!?'"()&-]+$/,
      "Task Description must contain letters and can include numbers and common punctuation",
    )
    .required("Description is required"),
  startDate: yup
    .string()
    .required("Start date is required")
    .test("valid-date", "Invalid start date", (value) => {
      return !!value && !isNaN(Date.parse(value));
    }),

  dueDate: yup
    .string()
    .required("Due date is required")
    .test("valid-date", "Invalid end date", (value) => {
      return !!value && !isNaN(Date.parse(value));
    })
    .test(
      "end-date-validation",
      "End date must be greater than or equal to start date",
      function (value) {
        const { startDate } = this.parent;

        if (!value || !startDate) return true;

        return value >= startDate;
      },
    ),
  priority: yup
    .string()
    .oneOf(
      ["low", "medium", "high", "urgent"],
      "Priority must be low, medium, high, or urgent",
    )
    .required("Priority is required"),
});
