import { motion } from "framer-motion";
import { Languages, Sparkles } from "lucide-react";
import { profile, languages, aiAssisted, aiTools } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="About Me" title="Building clean, user-friendly interfaces" />

        <div className="grid md:grid-cols-5 gap-10 mt-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 space-y-5 text-mist leading-relaxed text-base"
          >
            <p>{profile.summary}</p>
            <p>
              Over the past year I've moved from an internship to a full-time frontend role,
              shipping responsive, production web apps with React.js, Next.js and Tailwind CSS.
              I care about clean component architecture, pixel-accurate UI, and making sure
              every layout holds up across devices.
            </p>
            <p>
              Comfortable owning a feature end-to-end: turning a Figma design into reusable
              components, wiring up frontend state, integrating APIs, and polishing performance
              before it ships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 space-y-4"
          >
            <div className="card-glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-white font-semibold mb-3">
                <Languages size={18} className="text-accent-2" />
                Languages
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-white/5 border border-line px-3 py-1 text-sm text-fog"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="card-glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-white font-semibold mb-3">
                <Sparkles size={18} className="text-accent-2" />
                {aiAssisted.title}
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {aiTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-accent/10 border border-accent/30 px-3 py-1 text-sm text-accent-2"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-mist">
                {aiAssisted.points.map((pt, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
