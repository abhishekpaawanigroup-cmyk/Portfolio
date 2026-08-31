import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "../data/resume";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line/70" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-lg bg-white p-1.5 grid place-items-center shrink-0">
            <img src="/logo-icon.png" alt="Abhishek Sharma logo" className="h-full w-full object-contain" />
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-fog">
            Abhishek<span className="text-gradient">.dev</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`text-sm font-medium transition-colors ${
                  active === l.id ? "text-white" : "text-mist hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.resumeFile}
          download
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-fog hover:border-accent hover:text-white transition-colors"
        >
          <Download size={15} />
          Resume
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-fog"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-panel border-t border-line px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="text-mist hover:text-white text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-2"
          >
            <Download size={15} />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
