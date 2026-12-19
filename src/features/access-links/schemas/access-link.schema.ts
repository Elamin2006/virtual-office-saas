import { z } from "zod";
import { ACCESS_LINK_TYPES } from "@/features/access-links/data/access-links-mock";

export const accessLinkSchema = z.object({
  type: z.enum(ACCESS_LINK_TYPES),
  destination: z.string().trim().min(2, "Enter a destination name."),
  targetIdentity: z.string().trim().optional(),
  expiry: z.enum(["never", "15-minutes", "1-day", "7-days", "custom"]),
  customExpiry: z.string().optional(),
  participantLimit: z.string().regex(/^([1-9]\d{0,3}|unlimited)$/, "Enter a limit from 1 to 9999, or choose unlimited."),
  requiresApproval: z.boolean(),
  allowMicrophone: z.boolean(),
  allowCamera: z.boolean(),
  allowScreenShare: z.boolean(),
  allowChat: z.boolean(),
}).superRefine((values, context) => {
  if ((values.type === "Member invite" || values.type === "Passwordless") && !values.targetIdentity?.trim()) {
    context.addIssue({ code: "custom", path: ["targetIdentity"], message: "Enter the invited member or intended user phone number." });
  }
  if (values.type === "Passwordless" && values.expiry !== "15-minutes" && values.expiry !== "1-day") {
    context.addIssue({ code: "custom", path: ["expiry"], message: "Passwordless links must expire within one day." });
  }
  if (values.type === "Passwordless" && values.participantLimit !== "1") {
    context.addIssue({ code: "custom", path: ["participantLimit"], message: "Passwordless links are limited to one person." });
  }
  if (values.expiry === "custom" && !values.customExpiry) {
    context.addIssue({ code: "custom", path: ["customExpiry"], message: "Choose an expiry date." });
  }
  if (values.expiry === "custom" && values.customExpiry) {
    const selected = new Date(`${values.customExpiry}T23:59:59`);
    if (Number.isNaN(selected.getTime()) || selected <= new Date()) {
      context.addIssue({ code: "custom", path: ["customExpiry"], message: "Expiry must be a future date." });
    }
  }
  if (values.type === "Passwordless" && values.expiry === "never") {
    context.addIssue({ code: "custom", path: ["expiry"], message: "Passwordless links must expire." });
  }
});

export type AccessLinkFormValues = z.infer<typeof accessLinkSchema>;
