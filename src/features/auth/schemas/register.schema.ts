import { z } from "zod";

export const registerSchema = z
  .object({
    companyName: z
      .string()
      .trim()
      .min(2, "Company name must contain at least 2 characters")
      .max(100, "Company name is too long"),

    fullName: z
      .string()
      .trim()
      .min(2, "Full name must contain at least 2 characters")
      .max(100, "Full name is too long"),

    phoneCountryCode: z
      .string()
      .regex(/^\+\d{1,4}$/, "Select a valid country code"),

    phoneNumber: z
      .string()
      .trim()
      .regex(/^\d[\d\s-]{5,14}$/, "Enter a valid phone number"),

    password: z.string().min(8, "Password must contain at least 8 characters"),

    confirmPassword: z.string().min(1, "Please confirm your password"),

    studentCount: z.enum(["1-10", "11-20", "21-50", "51-100", "100+"]),

    acceptTerms: z
      .boolean()
      .refine(
        (value) => value === true,
        "You must accept the Terms and Privacy Policy",
      ),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
