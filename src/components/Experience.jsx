import { motion } from "framer-motion";
import { Briefcase, ExternalLink } from "lucide-react";
import { experience } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 bg-panel/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Career" title="Work Experience" />

        <div className="mt-14 relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-line" />

          <div className="space-y-14">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1.5 h-4 w-4 rounded-full bg-ink border-2 border-accent shadow-[0_0_0_4px_rgba(124,92,255,0.15)]" />

                <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <Briefcase size={18} className="text-accent-2 shrink-0" />
                    {job.company}
                  </h3>
                  <span className="text-xs font-medium text-mist rounded-full border border-line px-3 py-1">
                    {job.period}
                  </span>
                </div>
                <p className="text-sm text-accent-2 font-medium mb-6">{job.role}</p>

                <div className="grid sm:grid-cols-2 gap-5">
                  {job.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="card-glass rounded-2xl p-5 hover:border-accent/40 border border-transparent transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        {proj.link ? (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-white hover:text-accent-2 flex items-center gap-1.5 transition-colors"
                          >
                            {proj.name}
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <span className="font-semibold text-white">{proj.name}</span>
                        )}
                        {proj.badge && (
                          <span className="text-[11px] font-medium text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-full px-2.5 py-0.5 shrink-0">
                            {proj.badge}
                          </span>
                        )}
                      </div>
                      <ul className="space-y-2 text-sm text-mist leading-relaxed">
                        {proj.points.map((pt, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
