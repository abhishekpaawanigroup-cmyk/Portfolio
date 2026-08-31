import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/resume";
import SectionHeading from "./SectionHeading";

const contactCards = [
  { icon: Mail, label: "Email", value: profile.email, href: profile.social.email },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.social.phone },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${form.name || "a visitor"}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-28 bg-panel/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Contact" title="Let's build something together" center />

        <div className="mt-14 grid md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="md:col-span-2 space-y-4"
          >
            {contactCards.map((c) => (
              <div key={c.label} className="card-glass rounded-2xl p-5 flex items-center gap-4">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-accent/10 border border-accent/20 grid place-items-center text-accent-2">
                  <c.icon size={19} />
                </div>
                <div>
                  <p className="text-xs text-mist">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-white font-medium hover:text-accent-2 transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium">{c.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-4 pt-2">
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 card-glass rounded-2xl p-4 flex items-center justify-center gap-2 text-fog hover:text-white hover:border-accent/40 border border-transparent transition-colors font-medium text-sm"
              >
                <FaLinkedin size={17} /> LinkedIn
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 card-glass rounded-2xl p-4 flex items-center justify-center gap-2 text-fog hover:text-white hover:border-accent/40 border border-transparent transition-colors font-medium text-sm"
              >
                <FaGithub size={17} /> GitHub
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            action={mailtoHref}
            method="get"
            encType="text/plain"
            className="md:col-span-3 card-glass rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-line px-4 py-3 text-sm text-white placeholder:text-mist focus:outline-none focus:border-accent transition-colors"
              />
              <input
                type="email"
                required
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-line px-4 py-3 text-sm text-white placeholder:text-mist focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="Tell me about your project or role..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl bg-white/5 border border-line px-4 py-3 text-sm text-white placeholder:text-mist focus:outline-none focus:border-accent transition-colors resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-white text-ink font-semibold px-6 py-3 text-sm hover:bg-fog transition-colors"
            >
              Send Message <Send size={15} />
            </button>
            <p className="text-xs text-mist">
              Opens your email app with this message pre-filled — nothing is sent from this page.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
