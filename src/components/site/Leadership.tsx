import { SectionHeading, LogoSlot, Bullets, MetricBadge } from "./primitives";
import { SpotlightCard } from "./motion";
import { motion } from "framer-motion";

const pors = [
  {
    org: "Rendezvous",
    logo: "/logos/rendezvous.png",
    blurb:
      "India's largest student-led cultural fest — 1.2k+ colleges, 160k+ attendees.",
    sponsors: [
      { name: "Fast&Up", logo: "/logos/fastandup.png" },
      { name: "EaseMyTrip", logo: "/logos/easemytrip.png" },
    ],
    tags: ["INR 30L closed", "25+ executives led"],
    stat: { value: "INR 30L+", label: "Closed at Rendezvous" },
    roles: [
      {
        title: "Marketing Coordinator",
        period: "May '26 – Present",
        points: [
          "Led team of 25+ executives to secure sponsorships for Rendezvous.",
          "Closed INR 30 Lakh deals including Fast&Up, EaseMyTrip; expanded sponsor pipeline by 50% via targeted outreach.",
          "Reduced promotion costs by 20% through an influencer-led campaign driving engagement across 15+ cities.",
        ],
      },
      {
        title: "Marketing Executive",
        period: "May '25 – Oct '25",
        points: [
          "Led 12 volunteers; prepared 30+ proposals across various domains.",
          "Executed 5+ sponsor activations, managing logistics and budgets for partnerships worth INR 10+ Lakhs.",
        ],
      },
    ],
  },
  {
    org: "SPIC MACAY IIT Delhi",
    logo: "/logos/spic-macay.png",
    blurb: "National youth movement promoting Indian cultural heritage.",
    sponsors: [],
    tags: ["INR 15L funding raised", "10+ campuses"],
    stat: { value: "INR 15L+", label: "Raised for SPIC MACAY" },
    roles: [
      {
        title: "Marketing Director",
        period: "May '26 – Present",
        points: [
          "Scaled Virasat's outreach across 10+ campuses; secured 5+ insti partnerships; leading cross-campus collaborations.",
          "Increased club funding by INR 15 Lakh by conceptualizing Virasat and pitching SPIC MACAY IIT Delhi's proposal to MHRD.",
        ],
      },
    ],
  },
  {
    org: "eDC",
    logo: "/logos/edc.png",
    blurb: "Entrepreneurship Development Cell, IIT Delhi.",
    sponsors: [
      { name: "Canva", logo: "/logos/canva.png" },
      { name: "Notion", logo: "/logos/notion.png" },
      { name: "WestBridge", logo: "/logos/westbridge-capital.png" },
      { name: "Rukam", logo: "/logos/rukam-capital.png" },
    ],
    tags: ["50+ startups onboarded", "500+ attendee expo"],
    stat: { value: "50+", label: "Startups onboarded, eDC" },
    roles: [
      {
        title: "Marketing Executive",
        period: "Jan '24 – Jan '25",
        points: [
          "Streamlined portfolio profiles for 15+ alliances to optimize corporate onboarding.",
          "Secured B2B software stacks from 6 digital giants (Canva, Notion) by designing a strategic corporate utility framework.",
          "Scaled founder ecosystems for 40+ teams and cut onboarding cycles by 25% by standardizing cross-vertical workflows.",
          "Built Startup Expo into 500+ attendee platform; onboarded 50+ startups and secured tier-one VCs (WestBridge, Rukam).",
        ],
      },
    ],
  },
  {
    org: "IITD onAir",
    logo: "/logos/iitd-onair.png",
    blurb: "Media Matrix — campus broadcast and live production.",
    sponsors: [],
    tags: ["1,200+ graduates broadcast", "4 departments directed"],
    stat: { value: "1,200+", label: "Reached, IITD onAir" },
    roles: [
      {
        title: "Program Head",
        period: "Jul '25 – Jul '26",
        points: [
          "Directed a 4-department media matrix to live execution across 3 campus events.",
          "Delivered 100% live broadcast compliance for Convocation '25 via a 14-hour operational blueprint for 1,200+ graduates.",
        ],
      },
    ],
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="section-shell scroll-mt-20 py-24">
      <SectionHeading
        eyebrow="Positions of responsibility"
        title="Leadership that moved revenue, reach and reputation"
      />

      {/* Aggregate scoreboard */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {pors.map((p) => (
          <div
            key={p.org}
            className="rounded-2xl border border-border/60 bg-surface/40 p-4 text-center sm:text-left"
          >
            <p className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              {p.stat.value}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground leading-snug">
              {p.stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        {pors.map((p, idx) => (
          <SpotlightCard
            key={p.org}
            delay={idx * 0.06}
            className={
              idx === 0
                ? "tile-paper p-6 sm:p-8"
                : "glass-card rounded-3xl p-6 sm:p-8"
            }
          >
            <div className="flex flex-col gap-8 lg:flex-row">
              {/* Identity column */}
              <div className="lg:w-64 lg:shrink-0">
                <div className="flex items-center gap-4 lg:block">
                  <LogoSlot
                    label={p.org}
                    src={p.logo}
                    size="lg"
                    className={idx === 0 ? "bg-primary text-primary-foreground" : ""}
                  />
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] lg:mt-4 lg:text-2xl">
                    {p.org}
                  </h3>
                </div>
                <p className="mt-3 text-sm opacity-70">{p.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <MetricBadge key={t}>{t}</MetricBadge>
                  ))}
                </div>

                {p.sponsors.length ? (
                  <div className="mt-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] opacity-60 mb-2.5">
                      Partners &amp; sponsors
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.sponsors.map((s, i) => (
                        <LogoSlot key={`${s.name}-${i}`} label={s.name} src={s.logo} size="sm" />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Roles timeline column */}
              <div className="min-w-0 flex-1 lg:border-l lg:border-current/15 lg:pl-8">
                <div className="space-y-7">
                  {p.roles.map((r, i) => (
                    <motion.div
                      key={r.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="relative pl-6"
                    >
                      <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
                      {i < p.roles.length - 1 ? (
                        <span className="absolute left-[4.5px] top-5 bottom-[-1.75rem] w-px bg-current/15" />
                      ) : null}

                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h4 className="font-display text-base font-bold uppercase">
                          {r.title}
                        </h4>
                        <span className="text-xs font-semibold text-primary shrink-0">
                          {r.period}
                        </span>
                      </div>
                      <div className="mt-3">
                        <Bullets items={r.points} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
