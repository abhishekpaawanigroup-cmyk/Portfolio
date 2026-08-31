import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/resume";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden grid-glow"
    >
      {/* background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/25 blur-[110px] animate-blob" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-accent-2/20 blur-[110px] animate-blob [animation-delay:4s]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/40 to-ink" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-[1.2fr_0.8fr] gap-14 items-center w-full">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-xs font-medium text-mist mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for immediate joining
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white"
          >
            Hi, I'm {profile.name.split(" ")[0]} —
            <br />
            <span className="text-gradient">{profile.title}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-mist text-base sm:text-lg leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-white text-ink font-semibold px-6 py-3 text-sm hover:bg-fog transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-fog hover:border-accent hover:text-white transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-5"
          >
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="h-10 w-10 grid place-items-center rounded-full border border-line text-mist hover:text-white hover:border-accent transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="h-10 w-10 grid place-items-center rounded-full border border-line text-mist hover:text-white hover:border-accent transition-colors"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={profile.social.email}
              aria-label="Email"
              className="h-10 w-10 grid place-items-center rounded-full border border-line text-mist hover:text-white hover:border-accent transition-colors"
            >
              <Mail size={18} />
            </a>
            <span className="flex items-center gap-1.5 text-xs text-mist">
              <MapPin size={14} />
              {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto animate-float-slow"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-[2rem] card-glass glow-border grid place-items-center p-8">
            <div className="h-full w-full rounded-2xl bg-white p-6 grid place-items-center">
              <img
                src="/logo-full.png"
                alt="Abhishek Sharma — Frontend Developer logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 card-glass rounded-2xl px-4 py-3 text-xs">
              <p className="text-white font-semibold">1+ Year</p>
              <p className="text-mist">Experience</p>
            </div>
            <div className="absolute -top-4 -right-4 card-glass rounded-2xl px-4 py-3 text-xs">
              <p className="text-white font-semibold">4+</p>
              <p className="text-mist">Live Projects</p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
