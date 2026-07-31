import { SectionHeading, LogoSlot, ProofDialog, Bullets, MetricBadge } from "./primitives";
import { SpotlightCard } from "./motion";

const roles = [
  {
    company: "TechVerse Solutions",
    logo: "/logos/techverse.png",
    role: "Founder's Office: Growth & Strategy Intern",
    period: "May '26 – Jun '26",
    tags: ["15+ growth initiatives", "6+ competitors benchmarked"],
    points: [
      "Proposed 15+ growth initiatives by conducting a comparative analysis against 6+ competitors to expand market share.",
      "Projected a 10% improvement in execution efficiency by collaborating with 4+ cross-functional teams to streamline workflows.",
      "Received a formal Letter of Recommendation from the Founder and Co-Founder for excellence in competitor benchmarking and multi-team execution.",
    ],
    proof: "View Letter of Recommendation",
    proofFile: "/certificates/techverse-lor.pdf",
  },
  {
    company: "BloodConnect Foundation",
    logo: undefined,
    role: "Delhi Team Intern",
    period: "Jun '25 – Jul '25",
    tags: ["IIT Delhi team", "Blood-donor outreach"],
    points: [
      "Supported BloodConnect Foundation's Delhi-team operations toward a 'Blood Sufficient India'.",
      "Recognised for outstanding contribution and dedication during the internship tenure.",
    ],
    proof: "View Certificate of Internship",
    proofFile: "/certificates/bloodconnect.pdf",
  },
  {
    company: "Cambridge Judge Business School",
    logo: "/logos/cambridge-judge.png",
    role: "Foreign Research Intern in Market Strategy",
    period: "Dec '25 – Jan '26",
    tags: ["25+ global campaigns", "30+ case studies"],
    points: [
      "Evaluated market performance metrics for 25+ global campaigns to isolate consumer trends across demographics.",
      "Accelerated commercial framework design by 15% by structuring a strategic playbook detailing adoption for APAC platforms.",
      "Optimized project delivery by 20% via systematic literature mapping and benchmarking of 30+ case studies.",
    ],
    proof: null,
    proofFile: undefined,
  },
  {
    company: "Connectr, New Delhi",
    logo: "/logos/connectr.png",
    role: "Investment Banking Internship at Venture Capital",
    period: "Jun '24 – Jul '24",
    tags: ["INR 75L seed closed", "20+ startups audited"],
    points: [
      "Secured INR 75L seed funding for 2 startups by constructing rigorous market-sizing (TAM/SAM) and commercial viability matrices.",
      "Drove a 45% increase in funding rates for 20+ startups by auditing business plans and drafting institutional investment memos.",
      "Expanded active investor portfolio by 30% by synthesizing fund performance data into strategic LP-onboarding frameworks.",
    ],
    proof: null,
    proofFile: undefined,
  },
];

export function Internships() {
  return (
    <section id="experience" className="section-shell scroll-mt-20 py-24">
      <SectionHeading
        eyebrow="Featured experience"
        title="Internships across venture capital, strategy & research"
      />

      <div className="mt-12 space-y-5">
        {roles.map((r, i) => (
          <SpotlightCard
            key={r.company}
            delay={i * 0.08}
            className={
              i === 0
                ? "tile-paper p-6 sm:p-8 lg:flex lg:gap-8"
                : "glass-card rounded-2xl p-6 sm:p-8 lg:flex lg:gap-8"
            }
          >
            <div className="flex items-center gap-4 lg:block lg:w-52 lg:shrink-0">
              <LogoSlot
                label={r.company}
                src={r.logo}
                size="lg"
                className={i === 0 ? "bg-primary text-primary-foreground" : ""}
              />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] opacity-60 lg:mt-4">
                {r.period}
              </p>
            </div>

            <div className="mt-6 flex-1 lg:mt-0">
              <h3 className="font-display text-xl font-bold uppercase leading-tight">
                {r.role}
              </h3>
              <p className="mt-1 text-sm font-semibold text-primary">{r.company}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <MetricBadge key={t}>{t}</MetricBadge>
                ))}
              </div>
              <div className="mt-5">
                <Bullets items={r.points} />
              </div>
              {r.proof ? (
                <div className="mt-6">
                  <ProofDialog
                    trigger={r.proof}
                    title={`${r.company} — ${r.role}`}
                    caption={`${r.period} • ${r.tags.join(", ")}`}
                    fileUrl={r.proofFile}
                  />
                </div>
              ) : null}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
