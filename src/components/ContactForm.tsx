"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry, type FormState } from "@/app/contact/actions";
import type { Field } from "@/lib/enquiry";
import { ArrowIcon, buttonClass } from "./ui";

const control =
  "mt-2.5 block w-full rounded-[3px] border border-steel bg-navy px-4 py-3 text-base text-white transition-colors hover:border-muted focus:border-bright focus:outline-2 focus:outline-offset-0 focus:outline-bright aria-invalid:border-white aria-invalid:border-l-4";

export function ContactForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitEnquiry, { status: "idle" });
  const openedAt = useRef(0);
  const status = useRef<HTMLDivElement>(null);

  useEffect(() => { openedAt.current = Date.now(); }, []);
  useEffect(() => { if (state.status !== "idle") status.current?.focus(); }, [state]);

  if (state.status === "sent")
    return (
      <div ref={status} tabIndex={-1} role="status" className="rounded-md border border-electric bg-surface p-8 sm:p-10">
        <h2 className="text-h3 font-semibold">Thank you. Your message was sent.</h2>
        <p className="mt-4 text-muted">We will read it and reply to the email address you gave.</p>
      </div>
    );

  const props = (name: Field) => ({
    id: name,
    name,
    defaultValue: state.values?.[name] ?? "",
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
    className: control,
  });

  return (
    <form
      noValidate
      action={(form) => {
        form.set("elapsed", String(Date.now() - openedAt.current));
        action(form);
      }}
      className="grid gap-7 sm:grid-cols-2"
    >
      {state.message && (
        <div ref={status} tabIndex={-1} role="alert" className="rounded-[3px] border-l-4 border-bright bg-surface px-5 py-4 sm:col-span-2">
          {state.message}
        </div>
      )}
      <Row name="name" label="Name" error={state.errors?.name}><input {...props("name")} required autoComplete="name" /></Row>
      <Row name="email" label="Work email" error={state.errors?.email}><input {...props("email")} required type="email" autoComplete="email" /></Row>
      <Row name="company" label="Company name" optional error={state.errors?.company}><input {...props("company")} autoComplete="organization" /></Row>
      <Row name="budget" label="Estimated budget" optional error={state.errors?.budget}><input {...props("budget")} /></Row>
      <Row name="project" label="Project description" wide error={state.errors?.project}>
        <textarea {...props("project")} required rows={7} />
      </Row>
      <Row name="timeline" label="Expected timeline" optional wide error={state.errors?.timeline}><input {...props("timeline")} /></Row>

      <div aria-hidden className="absolute left-[-9999px]">
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-5 sm:col-span-2">
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? "Sending…" : "Send enquiry"}
          <ArrowIcon arrow="right" />
        </button>
        <p className="max-w-[44ch] text-sm text-muted">
          We use these details only to respond to you. See the <Link href="/privacy" className="text-white underline underline-offset-4 hover:text-bright">Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}

function Row({ name, label, optional, wide, error, children }: { name: Field; label: string; optional?: boolean; wide?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={name} className="font-semibold">
        {label}
        {optional && <span className="ml-2 font-normal text-steel">Optional</span>}
      </label>
      {children}
      {error && <p id={`${name}-error`} className="mt-2 text-sm text-white">{error}</p>}
    </div>
  );
}
