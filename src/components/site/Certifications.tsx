import { motion } from "framer-motion";
import { SectionHeading, LogoSlot } from "./primitives";

const certs = [
  {
    org: "BCG",
    logo: "/logos/bcg.png",
    year: "2026",
    title: "Certified in BCG Strategy Frameworks",
    body: "Modeled business diagnostics and engineered data-driven growth strategies.",
  },
  {
    org: "H2 Ventures",
    logo: "/logos/h2-ventures.png",
    year: "2026",
    title: "Venture Capital Certification",
    body: "Trained in startup evaluation, valuation, and growth strategy.",
  },
  {
    org: "London Market Assessment",
    logo: "/logos/london-market.png",
    year: "2026",
    title: "Top-tier placement",
    body: "Recognised for modeling data frameworks and isolating critical bottlenecks.",
  },
  {
    org: "CFI",
    logo: "/logos/cfi.png",
    year: "2024",
    title: "Corporate Finance Institute Certification",
    body: "Awarded for expertise in Financial Statements Analysis.",
  },
  {
    org: "JNVST",
    logo: undefined,
    year: "2019",
    title: "JNVST Merit Selection",
    body: "Cleared JNVST, defeating 500+ district-level contenders for a fully-funded residential seat.",
  },
];

export function Certifications() {
  return (
    <section id="credentials" className="section-shell scroll-mt-20 py-24">
      <SectionHeading
        eyebrow="Proof of rigour"
        title="Scholastic & professional certifications"
        description="Coursework and assessments completed across strategy, venture capital and finance."
      />

      <div className="mt-12 overflow-hidden rounded-3xl border border-border/60">
        {certs.map((c, i) => (
          <motion.div
            key={c.org}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`flex flex-col gap-4 p-5 transition-colors hover:bg-surface/50 sm:flex-row sm:items-center sm:gap-6 sm:p-6 ${
              i > 0 ? "border-t border-border/60" : ""
            }`}
          >
            <LogoSlot label={c.org} src={c.logo} size="md" />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-base font-bold uppercase leading-snug text-foreground">
                  {c.title}
                </h3>
                <span className="shrink-0 text-xs font-semibold text-muted-foreground">
                  {c.year}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-primary/80">
                {c.org}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
