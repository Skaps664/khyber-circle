"use client";

import { useState, type FormEvent } from "react";
import { Rich } from "./ui";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
};

const inputCls =
  "mt-1.5 w-full rounded-lg bg-white px-3.5 py-2.5 text-[15px] ring-1 ring-black/15 placeholder:text-black/35 focus:outline-none focus:ring-2 focus:ring-black";

/** No backend yet: submitting opens the visitor's email app with the answers filled in. */
export function MailForm({
  fields,
  subject,
  submitLabel,
  success,
}: {
  fields: Field[];
  subject: string;
  submitLabel: string;
  success: string;
}) {
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields.map((f) => `${f.label}: ${data.get(f.name) ?? ""}`).join("\n");
    window.location.href = `mailto:contact@khybercircle.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="rounded-xl bg-cream ring-1 ring-black/10 p-6 text-[15px] leading-relaxed">
        <Rich text={success} />
        <button type="button" onClick={() => setDone(false)} className="mt-4 block text-sm underline underline-offset-4">
          Edit my answers
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
      {fields.map((f) => (
        <label key={f.name} className={`block text-sm font-medium ${f.type === "textarea" ? "sm:col-span-2" : ""}`}>
          {f.label}
          {f.required ? null : <span className="font-normal text-black/40"> (optional)</span>}
          {f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} placeholder={f.placeholder} rows={3} className={inputCls} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required} defaultValue="" className={inputCls}>
              <option value="" disabled>
                Choose one…
              </option>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              spellCheck={f.type === "email" ? false : undefined}
              className={inputCls}
            />
          )}
        </label>
      ))}
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex h-11 items-center px-6 rounded-lg bg-ink text-white text-sm font-medium hover:bg-black/80 transition-colors"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
