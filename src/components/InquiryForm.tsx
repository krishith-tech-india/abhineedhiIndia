"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "./Icon";

type Outcome = "idle" | "sending" | "success" | "error";
const options = [
  ["hpdc", "HPDC"],
  ["lpdc", "LPDC"],
  ["gdc", "GDC"],
  ["other", "Other or unsure"],
] as const;

export function InquiryForm({ endpoint, email }: { endpoint: string; email: string }) {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [process, setProcess] = useState("");
  const [project, setProject] = useState("");
  const inFlight = useRef(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const selected = query.get("process");
    if (selected && options.some(([value]) => value === selected)) setProcess(selected);
    setProject((query.get("project") ?? "").trim().slice(0, 100));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || inFlight.current) return;
    const form = event.currentTarget;
    inFlight.current = true;
    setOutcome("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(18000),
      });
      if (!response.ok) throw new Error("Inquiry submission failed");
      form.reset();
      setProcess("");
      setProject("");
      setOutcome("success");
    } catch {
      setOutcome("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form className="inquiry-form" method="post" action={endpoint || undefined} onSubmit={submit} aria-labelledby="form-heading">
      <h2 id="form-heading">Tell us about your project</h2>
      <p>Include the part or application and any relevant tooling or schedule details.</p>
      <div className="form-grid">
        <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Company<input name="company" autoComplete="organization" required maxLength={150} /></label>
        <label>Business email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
        <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label>Tooling process (optional)
          <select name="process" value={process} onChange={(event) => setProcess(event.target.value)}>
            <option value="">Select a process</option>
            {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>Project (optional)<input name="project" value={project} onChange={(event) => setProject(event.target.value)} maxLength={100} /></label>
        <label className="full-width">Project brief<textarea name="message" rows={5} required maxLength={3000} /></label>
        <div hidden><label>Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      </div>
      <div className="form-actions">
        <button type="submit" className="button button-primary" disabled={!endpoint || outcome === "sending"}>
          <Icon name="send" /> {outcome === "sending" ? "Sending…" : "Send inquiry"}
        </button>
        {!endpoint && <p className="form-note">Online submission is being set up. You can email <a href={`mailto:${email}`}>{email}</a>.</p>}
        {outcome === "success" && <p className="form-success" role="status">Your inquiry was submitted. Thank you.</p>}
        {outcome === "error" && <p className="form-error" role="alert">We could not confirm submission. Please try again or email <a href={`mailto:${email}`}>{email}</a>.</p>}
      </div>
    </form>
  );
}
