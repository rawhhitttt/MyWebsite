import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Home, BadgeCheck, Briefcase, Crown, Trophy, Camera } from "lucide-react";

const links = [
  { id: "top", label: "Home", Icon: Home },
  { id: "credentials", label: "Credentials", Icon: BadgeCheck },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "leadership", label: "Leadership", Icon: Crown },
  { id: "competitions", label: "Competitions", Icon: Trophy },
  { id: "stage", label: "Stage", Icon: Camera },
];

export function Dock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-40 flex justify-center px-4"
      aria-label="Section navigation"
    >
      <div className="glass-card flex items-center gap-1 rounded-full px-2 py-2 hover:!translate-y-0">
        {links.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            className="group relative grid h-10 w-10 place-items-center rounded-full transition-colors sm:w-auto sm:gap-2 sm:px-3.5"
          >
            {active === id ? (
              <motion.span
                layoutId="dock-pill"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : null}
            <span className="relative flex items-center gap-2">
              <Icon
                className={`h-4 w-4 transition-colors ${active === id ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
              />
              <span
                className={`hidden text-xs font-semibold sm:inline ${active === id ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
              >
                {label}
              </span>
            </span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
