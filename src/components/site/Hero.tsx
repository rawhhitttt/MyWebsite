import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Flame,
  Layers,
  Linkedin,
  LayoutTemplate,
  Mail,
} from "lucide-react";
import { Counter, Magnetic, Marquee, SplitText } from "./motion";

const metrics = [
  { prefix: "+", value: 8, label: "NATIONAL CASE\nPODIUMS" },
  { prefix: "₹", value: 30, suffix: "L+", label: "SPONSORSHIPS\nCLOSED" },
  { prefix: "+", value: 3, label: "STRATEGY & VC\nINTERNSHIPS" },
];

const ticker = [
  "BCG Strategy Certified",
  "Cambridge Judge Business School",
  "H2 Ventures VC",
  "Connectr — Venture Capital",
  "eDC IIT Delhi",
  "Rendezvous",
  "SPIC MACAY",
  "CFI",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{ background: "var(--gradient-halo)" }}
        aria-hidden
      />

      <div className="section-shell relative grid gap-10 pb-16 pt-28 sm:pt-32 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:items-start lg:gap-14">
        {/* Profile card */}
        <motion.aside
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="paper-card relative mx-auto w-full max-w-sm p-5 lg:sticky lg:top-28"
        >
          <svg
            className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]"
            viewBox="0 0 100 140"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.ellipse
              cx="50"
              cy="70"
              rx="47"
              ry="66"
              stroke="var(--primary)"
              strokeWidth="0.6"
              strokeDasharray="3 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.6, delay: 0.5, ease }}
            />
          </svg>

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-primary">
            <img
              src="/photos/profile-trophy.jpeg"
              alt="Rohit Singh"
              className="h-full w-full object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper-foreground">
              IIT Delhi
            </span>
          </div>

          <h2 className="mt-5 text-center font-display text-2xl font-bold text-paper-foreground">
            Rohit Singh
          </h2>

          <div className="mt-3 flex justify-center">
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="grid h-9 w-9 place-items-center rounded-full bg-primary"
            >
              <Flame className="h-4 w-4 text-primary-foreground" />
            </motion.span>
          </div>

          <p className="mt-3 text-center text-sm leading-relaxed text-paper-foreground/65">
            A strategy &amp; venture capital operator who turns analysis into closed
            deals.
          </p>

          <div className="mt-5 flex justify-center gap-3">
            {[
              { Icon: Linkedin, href: "https://www.linkedin.com/", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:rohit.singh@example.com", label: "Email" },
              { Icon: Download, href: "/rohit-singh-cv.pdf", label: "Download CV" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.aside>

        {/* Headline column */}
        <div>
          <h1 className="font-display text-[clamp(2.6rem,7.5vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
            <SplitText text="Strategy &" className="block text-foreground" delay={0.15} />
            <SplitText text="Venture Capital" className="block text-ghost" delay={0.3} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Pre-final year Chemical Engineering undergraduate at IIT Delhi. Engineered
            growth strategies, closed high-value commercial deals and scaled national
            operations across startup ecosystems and cultural platforms.
          </motion.p>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 + i * 0.1, ease }}
              >
                <dt className="font-display text-[clamp(1.9rem,4.4vw,3rem)] font-extrabold leading-none text-foreground">
                  <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                </dt>
                <dd className="mt-2 whitespace-pre-line text-[11px] font-medium uppercase leading-tight tracking-[0.12em] text-muted-foreground">
                  {m.label}
                </dd>
              </motion.div>
            ))}
          </dl>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              {
                Icon: Layers,
                text: "GROWTH STRATEGY, MARKET SIZING, DEAL DILIGENCE",
                href: "#experience",
                cls: "tile-orange",
              },
              {
                Icon: LayoutTemplate,
                text: "SPONSORSHIPS, CAMPUS OPERATIONS, TEAM LEADERSHIP",
                href: "#leadership",
                cls: "tile-lime",
              },
            ].map(({ Icon, text, href, cls }, i) => (
              <motion.a
                key={text}
                href={href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.95 + i * 0.1, ease }}
                className={`${cls} group flex min-h-[190px] flex-col justify-between p-6`}
              >
                <Icon className="h-7 w-7" />
                <div className="flex items-end justify-between gap-4">
                  <span className="font-display text-lg font-bold uppercase leading-tight">
                    {text}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-current transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic>
              <Button asChild size="lg" className="gap-2 rounded-full">
                <a href="#credentials">
                  Explore credentials
                  <motion.span
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </motion.span>
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline" className="gap-2 rounded-full">
                <a href="/rohit-singh-cv.pdf" download>
                  <Download className="h-4 w-4 text-primary" />
                  Download CV
                </a>
              </Button>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      <div className="relative border-y border-border/70 bg-secondary/20 py-4">
        <Marquee speed={38}>
          {ticker.map((t) => (
            <span
              key={t}
              className="flex items-center gap-4 whitespace-nowrap px-2 font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground"
            >
              {t}
              <span className="h-1 w-1 rounded-full bg-primary" />
            </span>
          ))}
        </Marquee>
      </div>
    </header>
  );
}
