"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendEnquiry, type ContactState } from "./actions";
import {
  LIMITS,
  PROJECT_TYPES,
  cleanPhoneInput,
  stripDigits,
  type ContactField,
} from "@/lib/contact";

const initialState: ContactState = { ok: false, message: "", attempt: 0 };

// `!` because globals.css sets `* { border-color }` outside any layer, which
// otherwise beats every border-color utility.
const inputClass =
  "mt-2 w-full border-b bg-transparent py-2 text-base outline-none transition-colors " +
  "placeholder:text-ink-faint focus:border-ink! focus:shadow-[0_1px_0_var(--color-ink)] " +
  "aria-[invalid=true]:border-accent!";

/**
 * The browser checks required fields and formats before sending; the server
 * action checks everything again and returns the first problem it finds.
 */
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const [messageLength, setMessageLength] = useState(0);
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // After the server answers, move focus to where the user needs to be.
  useEffect(() => {
    if (state.ok) successRef.current?.focus();
    else if (state.field) {
      const el = formRef.current?.elements.namedItem(state.field);
      if (el instanceof HTMLElement) el.focus();
    }
  }, [state]);

  if (state.ok && dismissed !== state) {
    return (
      <div className="mt-12 max-w-sm" role="status">
        <h2 ref={successRef} tabIndex={-1} className="text-2xl outline-none">
          {state.message}
        </h2>
        <p className="mt-3 text-ink-soft">
          We usually reply within two working days. If it&apos;s urgent, call
          us on{" "}
          <a href="tel:+919319688233" className="link-sweep hover:text-accent">
            +91 93196 88233
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setDismissed(state);
            setMessageLength(0);
          }}
          className="link-sweep tap mt-6 text-sm font-medium hover:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  const values = state.values;
  const error = state.ok ? "" : state.message;
  // Ties the server's error to the field it is about.
  const invalid = (field: ContactField) =>
    error && state.field === field
      ? { "aria-invalid": true, "aria-describedby": "form-error" }
      : {};

  return (
    <form
      // Remounts after each answer, so every field (the select included)
      // takes the returned values as its defaults.
      key={state.attempt}
      ref={formRef}
      action={formAction}
      className="relative w-full max-w-xl space-y-6"
    >
      <p className="font-sans text-sm text-ink-faint">
        All fields are required unless marked optional.
      </p>

      <Field id="name" label="Name">
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          autoCapitalize="words"
          required
          maxLength={LIMITS.name}
          defaultValue={values?.name}
          onInput={(e) => {
            const el = e.currentTarget;
            const clean = stripDigits(el.value);
            if (clean === el.value) return;
            // Keep the caret where it was, less any digits before it.
            const caret = stripDigits(
              el.value.slice(0, el.selectionStart ?? el.value.length),
            ).length;
            el.value = clean;
            el.setSelectionRange(caret, caret);
          }}
          {...invalid("name")}
          className={inputClass}
        />
      </Field>

      <Field id="phone" label="Phone">
        <div className="flex items-baseline gap-3">
          <span className="font-sans text-base text-ink-soft">+91</span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            pattern="[6-9][0-9]{9}"
            title="10-digit mobile number"
            placeholder="98765 43210"
            defaultValue={values?.phone}
            onInput={(e) => {
              const el = e.currentTarget;
              const clean = cleanPhoneInput(el.value);
              if (clean !== el.value) el.value = clean;
            }}
            {...invalid("phone")}
            className={inputClass}
          />
        </div>
      </Field>

      <Field id="email" label="Email" optional>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={LIMITS.email}
          defaultValue={values?.email}
          {...invalid("email")}
          className={inputClass}
        />
      </Field>

      <Field id="city" label="City" optional>
        <input
          id="city"
          name="city"
          type="text"
          autoComplete="address-level2"
          maxLength={LIMITS.city}
          defaultValue={values?.city}
          {...invalid("city")}
          className={inputClass}
        />
      </Field>

      <Field id="type" label="Project type" optional>
        <div className="relative">
          <select
            id="type"
            name="type"
            defaultValue={values?.type ?? ""}
            className={`${inputClass} cursor-pointer appearance-none pr-8`}
          >
            <option value="">Choose one</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="pointer-events-none absolute right-1 bottom-3.5 size-3 text-ink-faint"
          >
            <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
          </svg>
        </div>
      </Field>

      <Field id="msg" label="Tell us about your project" optional>
        <textarea
          id="msg"
          name="msg"
          rows={5}
          maxLength={LIMITS.msg}
          defaultValue={values?.msg}
          onInput={(e) => setMessageLength(e.currentTarget.value.length)}
          aria-describedby="msg-hint"
          {...invalid("msg")}
          className={`${inputClass} resize-y min-h-28`}
        />
        <p
          id="msg-hint"
          className="mt-1 flex justify-between gap-4 font-sans text-xs text-ink-faint"
        >
          <span>Location, size and timeline, if you know them.</span>
          <span aria-hidden="true" className="tabular-nums shrink-0">
            {messageLength}/{LIMITS.msg}
          </span>
        </p>
      </Field>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          value="yes"
          required
          defaultChecked={values?.consent === "yes"}
          {...invalid("consent")}
          className="mt-1 size-4 shrink-0 accent-ink"
        />
        <label htmlFor="consent" className="text-sm text-ink-soft">
          Voussoir may use these details to reply to me, as described in the{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            className="underline underline-offset-4 hover:text-accent"
          >
            privacy policy
          </Link>
          .
        </label>
      </div>

      {/* Spam trap: people never see this field, bots fill it in. */}
      <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        Leave this empty
        <input name="company" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div>
        <button
          type="submit"
          disabled={pending}
          className="btn text-base sm:text-[0.9375rem] font-medium bg-ink text-paper px-6 py-3 hover:bg-accent disabled:opacity-60 disabled:cursor-wait"
        >
          {pending ? "Sending..." : "Send message"}
        </button>
        {error && (
          <p id="form-error" role="alert" className="mt-4 font-sans text-sm text-accent">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: ContactField;
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink-faint">
        {label}
        {optional && <span className="font-normal"> (optional)</span>}
      </label>
      {children}
    </div>
  );
}
