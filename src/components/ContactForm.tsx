"use client";

import { useState } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { addLocalInquiry } from "@/lib/local-store";
import { Button } from "@/components/ui/Button";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const supabase = createClient();
      if (supabase) {
        const { error: dbError } = await supabase
          .from("contact_inquiries")
          .insert([{ name, email, company, message }]);
        if (dbError) throw dbError;
      } else {
        addLocalInquiry({ name, email, company, message });
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not send message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
        <h3 className="mt-4 text-xl font-bold text-emerald-950">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm text-emerald-900/80 max-w-md mx-auto">
          Thank you for reaching out to Takona Agrovista Limited. Our export
          desk will respond within 24 hours.
        </p>
        <Button
          variant="primary"
          size="md"
          onClick={() => setSubmitted(false)}
          className="mt-6"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-stone-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="border-b border-stone-100 pb-4 mb-2 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Export Desk Inquiry
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Direct response from our Nairobi export team within 24 hours.
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Wholesale Only
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ahmed Al-Mansoor"
            className="w-full h-10 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Work Email <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full h-10 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-company"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Company / Importer Name
        </label>
        <input
          id="contact-company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="e.g. Global Fresh Connections"
          className="w-full h-10 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Order Inquiry / Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the produce varieties, weekly volumes, and destination airport..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={submitting}
        className="w-full"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Sending Inquiry..." : "Send Export Inquiry"}
      </Button>
    </form>
  );
}
