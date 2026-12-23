import { z } from "zod";
import { orgSizeOptions, serviceOptions, timelineOptions } from "./enquiry-options";

export { orgSizeOptions, serviceOptions, timelineOptions };

const text = (max: number) => z.string().trim().max(max);
const required = (label: string, max: number) => z.string().trim().min(1, `Please enter your ${label}.`).max(max, `Please keep your ${label} under ${max} characters.`);

const base = {
  name: required("full name", 120),
  email: z.string().trim().min(1, "Please enter your email address.").max(200).email("Please enter a valid email address."),
  consent: z.literal(true, { error: "Please confirm you agree to us using your details to respond." }),
  // spam protection: must stay empty, and the form must not be submitted instantly
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().int().positive(),
  turnstileToken: z.string().max(4000).optional(),
};

export const quoteSchema = z.object({
  kind: z.literal("quote"),
  ...base,
  company: text(160).optional().default(""),
  phone: text(40).optional().default(""),
  service: z.enum(serviceOptions.map((s) => s.value) as [string, ...string[]], { error: "Please choose the service you are interested in." }),
  message: z.string().trim().min(20, "Please tell us a little more about your project (at least 20 characters).").max(5000),
  budget: text(120).optional().default(""),
  timeline: z.union([z.enum(timelineOptions as [string, ...string[]]), z.literal("")]).optional().default(""),
});

export const orgaviaSchema = z.object({
  kind: z.literal("orgaviahr"),
  ...base,
  company: required("organisation name", 160),
  phone: text(40).optional().default(""),
  role: text(120).optional().default(""),
  orgSize: z.union([z.enum(orgSizeOptions as [string, ...string[]]), z.literal("")]).optional().default(""),
  country: text(80).optional().default(""),
  message: text(5000).optional().default(""),
});

export const contactSchema = z.object({
  kind: z.literal("contact"),
  ...base,
  message: z.string().trim().min(10, "Please write a short message (at least 10 characters).").max(5000),
});

export const enquirySchema = z.discriminatedUnion("kind", [quoteSchema, orgaviaSchema, contactSchema]);
export type Enquiry = z.infer<typeof enquirySchema>;
