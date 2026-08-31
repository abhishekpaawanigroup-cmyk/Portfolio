import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Academics" title="Education" />

        <div className="mt-14 grid sm:grid-cols-3 gap-6">
          {education.map((ed, i) => (
            <motion.div
              key={ed.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glass rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="h-11 w-11 rounded-xl bg-accent/10 border border-accent/20 grid place-items-center text-accent-2">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-lg leading-snug">
                  {ed.degree}
                </h3>
                <p className="text-sm text-mist mt-1">{ed.institution}</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-line">
                <span className="text-xs text-mist">{ed.period}</span>
                <span className="text-sm font-semibold text-accent-2">{ed.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
