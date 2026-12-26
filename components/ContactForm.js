"use client";

import { useState } from "react";
import { CONFIG_LINKS } from "../data/coachingData";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", diagnosis: "", message: "", _honey: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setFailed(false);
    try {
      if (!CONFIG_LINKS.formspreeEndpoint) throw new Error("Form endpoint is not configured");
      const res = await fetch(CONFIG_LINKS.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: AbortSignal.timeout(20000),
      });
      // fetch only rejects on network errors, so rejected submissions (404, 429...) need checking too.
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(`Form rejected with status ${res.status}`);
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <div className="mono text-[11px] text-[var(--color-text-3)] uppercase tracking-wider mb-2">§ INITIAL TRIAGE</div>
        <h2 className="text-4xl font-normal tracking-tight m-0 text-heading">Initiate your intake review</h2>
        <p className="text-sm text-[var(--color-text-2)] mt-3">Provide your system history indicators below to isolate your primary biological bottlenecks.</p>
      </div>

      {submitted ? (
        <div role="status" className="border border-[var(--color-line)] bg-[var(--color-surface)] p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-[var(--color-lime)]/10 text-[var(--color-lime)] flex items-center justify-center mx-auto mb-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3 className="text-xl font-bold tracking-tight m-0 mb-2 text-heading">Your message has been sent</h3>
          <p className="text-sm text-[var(--color-text-2)] m-0">Thank you for getting in touch. Expect a reply within 24 business hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          {/* Honeypot: hidden from people, and SaveForm marks submissions that fill it as spam */}
          <input type="text" name="_honey" value={formData._honey} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
          <div>
            <label className="mono text-[11px] text-[var(--color-text-2)] uppercase tracking-widest block mb-1">Full Name</label>
            <input type="text" name="name" required maxLength={100} placeholder="Identity confirmation" value={formData.name} onChange={handleChange} className="field-input"/>
          </div>
          <div>
            <label className="mono text-[11px] text-[var(--color-text-2)] uppercase tracking-widest block mb-1">Email Address</label>
            <input type="email" name="email" required maxLength={254} placeholder="Secure destination node" value={formData.email} onChange={handleChange} className="field-input"/>
          </div>
          <div>
            <label className="mono text-[11px] text-[var(--color-text-2)] uppercase tracking-widest block mb-1">Primary Diagnosis</label>
            <input type="text" name="diagnosis" maxLength={200} placeholder="e.g. Chronic regional pain syndrome, low back pain, chronic pelvic pain,..." value={formData.diagnosis} onChange={handleChange} className="field-input"/>
          </div>
          <div>
            <label className="mono text-[11px] text-[var(--color-text-2)] uppercase tracking-widest block mb-1">Somatic History / Backstory</label>
            <textarea name="message" rows={4} required maxLength={5000} placeholder="Detail current tracking boundaries, limitations, and historical therapeutic modalities tried..." value={formData.message} onChange={handleChange} className="field-input"/>
          </div>
          <p className="text-xs text-[var(--color-text-2)] leading-relaxed m-0">
            Your details are sent over a secure connection and stored by our form provider, SaveForm.io, so Dr. Ahmed can reply to you. Please share only what you are comfortable sending online.
          </p>
          {failed && (
            <p role="alert" className="text-sm text-[var(--color-coral)] leading-relaxed m-0">
              Your message was not sent. Please try again, email{" "}
              <a href={`mailto:${CONFIG_LINKS.email}`} className="underline">{CONFIG_LINKS.email}</a> or{" "}
              <a href={CONFIG_LINKS.bookingUrl} target="_blank" rel="noopener noreferrer" className="underline">book a free call</a>.
            </p>
          )}
          <button type="submit" disabled={sending} className="btn btn-lime w-full text-center py-4 uppercase mono text-xs tracking-widest font-bold">
            {sending ? "Transmitting Profile..." : "Transmit Strategic Intake Protocol ⌁"}
          </button>
        </form>
      )}
    </section>
  );
}