"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Download, Linkedin, Loader2, Mail, MapPin, Send } from "lucide-react";
import { contact, socials } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";
const empty: ContactInput = { name: "", email: "", subject: "", message: "", website: "" };

export function Contact() {
  const [v, setV] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: string) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContact(v));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateContact(v);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setV(empty);
      setTouched({});
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const field = (k: "name" | "email" | "subject" | "message", label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const err = touched[k] ? errors[k] : undefined;
    const common = {
      id: `c-${k}`,
      value: v[k],
      onChange: set(k),
      onBlur: blur(k),
      "aria-invalid": !!err,
      "aria-describedby": err ? `c-${k}-err` : undefined,
      className: `input ${err ? "!border-red-400/70" : ""}`,
      disabled: status === "loading",
    };
    return (
      <div>
        <label htmlFor={`c-${k}`} className="mb-2 block font-display text-[13px] font-medium">{label}</label>
        {k === "message" ? <textarea rows={5} {...common} placeholder="How can I help?" /> : <input {...common} {...props} />}
        {err && <p id={`c-${k}-err`} role="alert" className="mt-1.5 text-xs text-red-400">{err}</p>}
      </div>
    );
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Contact" title="Let's Build Something" accent="Meaningful Together." subtitle="Open to finance and marketing internships. I reply to every message." className="!mb-10 sm:!mb-12" />
            <Reveal>
              <ul className="space-y-4">
                <li><a href={`mailto:${contact.email}`} className="group flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/15 text-gold transition group-hover:bg-gold group-hover:text-[#080F1F]"><Mail size={19} /></span><span><span className="block text-xs text-muted">Email</span><span className="break-all font-medium">{contact.email}</span></span></a></li>
                <li><a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/15 text-gold transition group-hover:bg-gold group-hover:text-[#080F1F]"><Linkedin size={19} /></span><span><span className="block text-xs text-muted">LinkedIn</span><span className="font-medium">akhil-yuvraj</span></span></a></li>
                <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/15 text-gold"><MapPin size={19} /></span><span><span className="block text-xs text-muted">Location</span><span className="font-medium">{contact.location}</span></span></li>
              </ul>
              <div className="mt-10"><Button href={contact.resume} download variant="ghost"><Download size={16} /> Download Resume</Button></div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="card relative overflow-hidden p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[26rem] flex-col items-center justify-center text-center" role="status">
                    <CheckCircle2 size={54} className="text-gold" />
                    <h3 className="mt-6 font-display text-2xl font-semibold">Message sent</h3>
                    <p className="mt-2 max-w-xs text-sm text-muted">Thank you for reaching out — I&apos;ll get back to you soon.</p>
                    <button onClick={() => setStatus("idle")} className="mt-8 font-display text-sm font-semibold text-gold link-underline">Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5" aria-label="Contact form">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {field("name", "Name", { type: "text", autoComplete: "name", placeholder: "Your name" })}
                      {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@company.com" })}
                    </div>
                    {field("subject", "Subject", { type: "text", placeholder: "Internship opportunity" })}
                    {field("message", "Message")}
                    {/* honeypot: hidden from people, tempting to bots */}
                    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label>
                    </div>
                    {status === "error" && (
                      <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-300">
                        <AlertCircle size={17} className="mt-0.5 shrink-0" />
                        <span>{serverMsg} You can also email me directly at <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.</span>
                      </p>
                    )}
                    <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto" magnetic={false}>
                      {status === "loading" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <><Send size={16} /> Send message</>}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
