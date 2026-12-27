"use server";

import { readEnquiry, validateEnquiry, type Enquiry, type Field } from "@/lib/enquiry";
import { mailIsConfigured, sendEnquiry } from "@/lib/mail";

export type FormState = {
  status: "idle" | "invalid" | "failed" | "sent";
  message?: string;
  errors?: Partial<Record<Field, string>>;
  values?: Enquiry;
};

export async function submitEnquiry(_: FormState, form: FormData): Promise<FormState> {
  const values = readEnquiry(form);
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0)
    return { status: "invalid", message: "Some details need another look.", errors, values };

  // Spam checks: a field people never see, and a form filled in under 3 seconds.
  const elapsed = Number(form.get("elapsed"));
  if (form.get("website") || (elapsed > 0 && elapsed < 3000))
    return { status: "failed", message: "This looked like an automated message, so it was not sent. Wait a few seconds and try again.", values };

  if (!mailIsConfigured())
    return { status: "failed", message: "Your message was not sent: this form is not connected to an inbox yet.", values };

  try {
    await sendEnquiry(values);
    return { status: "sent" };
  } catch (error) {
    console.error("Enquiry could not be sent:", error instanceof Error ? error.message : error);
    return { status: "failed", message: "Your message could not be sent. Nothing was lost: try again in a minute.", values };
  }
}
