import * as yup from "yup";

export const userValidation = yup.object({
  name: yup.string().trim(),

  phone: yup
    .string()
    .trim()
    .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit phone number"),

  skills: yup.array().of(
    yup.string().trim()
  ),

  experience: yup.array().of(
    yup.object({
      company: yup.string().trim(),

      designation: yup.string().trim(),

      startDate: yup.date(),

      endDate: yup
        .date()
        .nullable()
        .transform((value, originalValue) =>
          originalValue === "" ? null : value
        ),

      currentlyWorking: yup.boolean(),
    })
  ),

  socialLinks: yup.object({
    github: yup.string().trim().defined(),

    linkdin: yup.string().trim().defined(),

    portfolio: yup.string().trim().defined(),
  }),

  bio: yup.string().trim(),

  prefferedLanguage: yup.string().trim(),

  notificationPreferences: yup.object({
    email: yup.boolean(),

    inApp: yup.boolean(),
  }),
  profile_image: yup.mixed<File | string>().nullable()
});
