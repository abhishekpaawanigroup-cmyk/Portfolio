import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={center ? "text-center" : ""}
    >
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-2 mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
    </motion.div>
  );
}
