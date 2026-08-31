import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  GitBranch,
  Database,
  LayoutTemplate,
  Braces,
  Globe,
  Boxes,
  PenTool,
} from "lucide-react";
import { skills } from "../data/resume";
import SectionHeading from "./SectionHeading";

const iconMap = {
  "HTML5": Globe,
  "CSS3": Palette,
  "JavaScript": Braces,
  "React.js": Code2,
  "Next.js": LayoutTemplate,
  "Tailwind CSS": Palette,
  "Bootstrap": Boxes,
  "Figma": PenTool,
  "WordPress": Globe,
  "Git & GitHub": GitBranch,
  "MySQL (Basic)": Database,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 bg-panel/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Toolbox" title="Skills & Technologies" />

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill] || Code2;
            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="card-glass rounded-2xl p-5 flex items-center gap-3 hover:border-accent/40 border border-transparent transition-colors"
              >
                <div className="h-10 w-10 shrink-0 rounded-xl bg-accent/10 border border-accent/20 grid place-items-center text-accent-2">
                  <Icon size={18} />
                </div>
                <span className="font-medium text-fog text-sm">{skill}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
