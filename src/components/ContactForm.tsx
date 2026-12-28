"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { formIsConnected, site } from "@/content/site";
import { ArrowIcon, buttonClass } from "./ui";

type Field = "name" | "company" | "email" | "message";
type Enquiry = Record<Field, string>;
type Status = "idle" | "sending" | "sent" | "drafted" | "failed";

const control =
  "mt-2.5 block w-full scroll-mt-44 rounded-[3px] border border-steel bg-navy px-4 py-3 text-base text-white transition-colors hover:border-muted focus:border-bright focus:outline-2 focus:outline-offset-0 focus:outline-bright aria-invalid:border-white aria-invalid:border-l-4";
const link = "text-white underline underline-offset-4 hover:text-bright";

function validate({ name, email, message }: Enquiry) {
  const errors: Partial<Enquiry> = {};
  if (!name) errors.name = "Enter your name.";
  if (!email) errors.email = "Enter your work email.";
  else if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email)) errors.email = "Enter an email address like name@company.com.";
  if (!message) errors.message = "Tell us what you would like us to build.";
  return errors;
}

/** The site has no server, so Web3Forms delivers the message to the inbox. */
async function deliver(enquiry: Enquiry, botcheck: boolean) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: site.formKey, subject: `Project enquiry from ${enquiry.name}`, from_name: `${site.name} website`, ...(botcheck && { botcheck }), ...enquiry }),
    signal: AbortSignal.timeout(20_000),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error("Not delivered");
}

/** Until the form is connected, it fills in an email for the visitor to send. */
function draftEmail({ name, company, email, message }: Enquiry) {
  const body = [message, "", name, company, email].filter((line, i) => line || i === 1).join("\r\n");
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Enquiry>>({});
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status !== "idle" && status !== "sending") notice.current?.focus(); }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: Field) => String(data.get(field) ?? "").trim();
    const enquiry: Enquiry = { name: read("name"), company: read("company"), email: read("email"), message: read("message") };

    const found = validate(enquiry);
    setErrors(found);
    setStatus("idle");
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLElement>(`#${first}`)?.focus();

    if (!formIsConnected) {
      draftEmail(enquiry);
      return setStatus("drafted");
    }
    setStatus("sending");
    try {
      await deliver(enquiry, data.has("botcheck"));
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent")
    return (
      <div ref={notice} tabIndex={-1} role="status" className="scroll-mt-32 rounded-md border border-electric bg-surface p-8 sm:p-10">
        <h2 className="text-h3 font-semibold">Thank you. Your message was sent.</h2>
        <p className="mt-4 text-muted">We will read it and reply to the email address you gave.</p>
      </div>
    );

  const props = (field: Field) => ({
    id: field,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: control,
  });
  const address = <a href={`mailto:${site.email}`} className={link}>{site.email}</a>;

  return (
    <form noValidate onSubmit={submit} className="grid gap-7 sm:grid-cols-2">
      {(status === "failed" || status === "drafted") && (
        <div ref={notice} tabIndex={-1} role={status === "failed" ? "alert" : "status"} className="scroll-mt-32 rounded-[3px] border-l-4 border-bright bg-surface px-5 py-4 sm:col-span-2">
          {status === "failed"
            ? <>Your message was not sent. Please try again, or email us at {address}.</>
            : <>Your email app should now show this message, ready for you to send. If it did not open, write to {address}.</>}
        </div>
      )}
      <Row field="name" label="Name" error={errors.name}><input {...props("name")} required maxLength={120} autoComplete="name" /></Row>
      <Row field="company" label="Company" optional><input {...props("company")} maxLength={160} autoComplete="organization" /></Row>
      <Row field="email" label="Work email" wide error={errors.email}><input {...props("email")} required type="email" maxLength={254} autoComplete="email" /></Row>
      <Row field="message" label="What would you like us to build?" wide error={errors.message}><textarea {...props("message")} required rows={6} maxLength={5000} /></Row>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />

      <div className="flex flex-wrap items-center gap-x-8 gap-y-5 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className={buttonClass}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowIcon arrow="right" />
        </button>
        <p className="max-w-[44ch] text-sm text-muted">
          {!formIsConnected && "This opens your email app with the message filled in. "}
          We use your details only to respond to you. See the <Link href="/privacy" className={link}>Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}

function Row({ field, label, optional, wide, error, children }: { field: Field; label: string; optional?: boolean; wide?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={field} className="font-semibold">
        {label}
        {optional && <span className="ml-2 font-normal text-steel">Optional</span>}
      </label>
      {children}
      {error && <p id={`${field}-error`} className="mt-2 text-sm text-white">{error}</p>}
    </div>
  );
}
