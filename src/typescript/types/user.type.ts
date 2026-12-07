// export type UserFormValues = {
//      name?: string,
//       phone?: string,
//       skills?: string[],
//       experience?: {
//         company?: string;
//         designation?: string;
//         startDate?: Date;
//         endDate?: Date | null;
//         currentlyWorking?: boolean
//       }[],
//       socialLinks?: {
//         github?: string,
//         linkdin?: string,
//         portfolio?: string,
//       },
//       bio?: string,
//       prefferedLanguage?: string,
//       notificationPreferences?: {
//         email?: boolean,
//         inApp?: boolean,
//       },
//       profile_image?: File | null





// }
import * as yup from 'yup'
import { userValidation } from "@/services/validation/user.validation";

export type UserFormValues = yup.InferType<typeof userValidation>;