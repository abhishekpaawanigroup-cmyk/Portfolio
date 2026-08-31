import { motion } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Portfolio" title="Featured Projects" />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              className="group card-glass rounded-2xl p-6 flex flex-col hover:-translate-y-1 hover:border-accent/40 border border-transparent transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="h-11 w-11 rounded-xl bg-accent/10 border border-accent/20 grid place-items-center text-accent-2">
                  <FolderGit2 size={20} />
                </div>
                {proj.badge && (
                  <span className="text-[11px] font-medium text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-full px-2.5 py-0.5">
                    {proj.badge}
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg font-bold text-white mt-4 flex items-center gap-2">
                {proj.name}
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-mist group-hover:text-accent-2 transition-colors"
                    aria-label={`Visit ${proj.name}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </h3>
              <p className="text-xs text-mist mb-4">{proj.company}</p>

              <ul className="space-y-2 text-sm text-mist leading-relaxed flex-1">
                {proj.points.map((pt, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {pt}
                  </li>
                ))}
              </ul>

              {proj.link ? (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-2 hover:text-white transition-colors"
                >
                  Visit live site <ExternalLink size={14} />
                </a>
              ) : (
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-mist">
                  Deployment in progress
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
