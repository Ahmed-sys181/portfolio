"use client";

import { useState } from "react";

type Service = {
  title: string;
  desc: string;
};

type ContactFormProps = {
  services: Service[];
  cta: string;
};

export default function ContactForm({ services, cta }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <form
      className="mt-6 grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form).entries());
        setIsSubmitting(true);
        setTimeout(() => {
          setIsSubmitting(false);
          console.log("Lead captured:", data);
          alert("Thanks! Your request is in. We'll respond within 24 hours.");
          form.reset();
        }, 300);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-200">
          Name
          <input
            required
            name="name"
            placeholder="Your full name"
            className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/30"
          />
        </label>
        <label className="grid gap-2 text-sm text-slate-200">
          Email or WhatsApp
          <input
            required
            name="contact"
            placeholder="you@email.com or +216..."
            className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/30"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-slate-200">
        Service type
        <select
          name="service"
          className="h-12 rounded-2xl border border-white/10 bg-slate-900/60 px-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/30"
        >
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm text-slate-200">
        Project details (optional)
        <textarea
          name="details"
          rows={4}
          placeholder="Launch date, usage, deliverables..."
          className="resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/30"
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/20 px-6 text-sm font-semibold text-cyan-50 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-500/30 disabled:cursor-wait disabled:opacity-70"
      >
        {cta}
      </button>
    </form>
  );
}
