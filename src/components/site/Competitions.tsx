import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import { SpotlightCard } from './motion';
import { Bullets, ProofDialog, SectionHeading } from './primitives';

// Color-coded medal for a rank string — gold/silver/bronze for podium
// finishes, a neutral primary badge for everything else (semi-finalist,
// numeric ranks, best delegate, etc).
function rankMeta(rank: string) {
  const r = rank.toLowerCase();
  if (r.includes('1st')) {
    return { Icon: Trophy, classes: 'border-amber-400/40 bg-amber-400/10 text-amber-400' };
  }
  if (r.includes('2nd')) {
    return { Icon: Medal, classes: 'border-slate-300/40 bg-slate-300/10 text-slate-300' };
  }
  if (r.includes('3rd')) {
    return { Icon: Medal, classes: 'border-orange-400/40 bg-orange-400/10 text-orange-400' };
  }
  return { Icon: Award, classes: 'border-primary/30 bg-primary/10 text-primary' };
}

function RankBadge({ rank, size = 'md' }: { rank: string; size?: 'sm' | 'md' }) {
  const { Icon, classes } = rankMeta(rank);
  const dims = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  return (
    <span className={`grid shrink-0 place-items-center rounded-full border ${dims} ${classes}`}>
      <Icon className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
    </span>
  );
}

// National Social Summit 2025 (IIT Roorkee) ran parallel case tracks —
// grouped as one multi-category card. "Changethon / Best Delegate" is
// featured separately in the Gallery honors section, so it's excluded here.
const nssResults = [
  { track: 'Case Study', rank: '1st Position', file: '/certificates/case-study-nss.pdf' },
  { track: 'Bridge-It', rank: '1st Position', file: '/certificates/bridge-it-nss.pdf' },
  { track: 'Debate', rank: '2nd Position', file: '/certificates/debate-nss.pdf' },
  { track: 'Action Plan', rank: '3rd Position', file: '/certificates/action-plan-nss.pdf' },
];

export const items = [
  {
    id: 'gmc-2024',
    title: 'Global Management Challenge 2024',
    rank: 'Rank 6, Round 2 — Student Championship',
    year: '2024',
    organizer: 'EFMD-accredited, EOCCS Recognition',
    problem: 'Simulated 8-quarter global strategy contest — market entry, pricing, production and finance decisions under live competitor pressure.',
    solution: 'Ran the business simulation for Team AIRFALCONS across production, marketing and financial planning modules.',
    impact: 'Advanced to Round 2 of the Student Championship, competing against university teams nationally.',
    highlights: [
      'Represented India as part of Team AIRFALCONS.',
      'Accredited by the European Foundation for Management Development (EFMD).',
      'Competed across multiple quarters of simulated market decisions.',
    ],
    proofTitle: 'Global Management Challenge — Certificate of Achievement',
    proofCaption: 'GMC International Organizing Committee • Date of Issue: 14th November 2024',
    file: '/certificates/gmc-2024.pdf',
  },
  {
    id: 'consilium',
    title: 'Consilium 5.0 — Case Study Competition',
    rank: '1st Position',
    year: '2026',
    organizer: 'Wings of Fire, Shri Ram College of Commerce (SRCC), Delhi University',
    problem: 'Live case-study round judged by SRCC faculty and industry partners (IDFC FIRST Bank, OctoDo).',
    solution: 'Structured the winning case as part of Team Asus, presenting analysis and recommendations to the judging panel.',
    impact: 'Secured 1st position among participating teams on 12th March 2026.',
    highlights: [
      'Competed as part of Team Asus.',
      'Judged by Wings of Fire, SRCC and event sponsors.',
    ],
    proofTitle: 'Consilium 5.0 — Certificate of Achievement',
    proofCaption: 'Wings of Fire, SRCC, Delhi University • 12th March 2026',
    file: '/certificates/consilium-srcc.pdf',
  },
  {
    id: 'project-horizon',
    title: 'Project Horizon',
    rank: 'Rank 3',
    year: '2025',
    organizer: 'Case Club, IIT Madras & Team Turing',
    problem: 'Analytical case competition testing structured problem-solving under the MECE framework.',
    solution: 'Delivered the Rank 3 solution as part of Team MECE & Cheese.',
    impact: 'Recognised for analytical rigour and structured problem-solving among competing teams.',
    highlights: [
      'Competed as Team MECE & Cheese.',
      'Organized jointly by Case Club IIT Madras and Team Turing.',
    ],
    proofTitle: 'Project Horizon — Certificate of Achievement',
    proofCaption: 'Case Club, IIT Madras & Team Turing • 2025',
    file: '/certificates/project-horizon.pdf',
  },
  {
    id: 'sarcathon',
    title: "SARCathon'24 (ConsultQuest)",
    rank: '3rd Position',
    year: '2024',
    organizer: 'Student Alumni Relations Cell (SARC), IIT Bombay — PAN IIT level',
    problem: 'Consulting case challenge run at the PAN-IIT level by SARC, IIT Bombay.',
    solution: 'Delivered the 3rd-placed solution among PAN-IIT teams on 14th October 2024.',
    impact: 'Placed 3rd nationally among IIT teams at the PAN-IIT level.',
    highlights: ['Organized by SARC, IIT Bombay, at the PAN-IIT level.'],
    proofTitle: "SARCathon'24 — Certificate of Appreciation",
    proofCaption: 'Student Alumni Relations Cell, IIT Bombay • 14th October 2024',
    file: '/certificates/sarcathon-iitb.pdf',
  },
  {
    id: 'esummit-msit',
    title: "ESUMMIT'26 — Bid to Build",
    rank: '1st Position',
    year: '2026',
    organizer: 'eCell, MSIT (sponsored by Aalisha Institute)',
    problem: '"Bid to Build" entrepreneurship challenge at ESUMMIT\'26.',
    solution: 'Secured 1st position in the Bid to Build track.',
    impact: 'Commended for commitment and creativity by the eCell MSIT organizing committee.',
    highlights: ['Organized by eCell, MSIT, sponsored by Aalisha Institute.'],
    proofTitle: 'ESUMMIT\'26 — Certificate of Appreciation',
    proofCaption: 'eCell, MSIT • 2026',
    file: '/certificates/esummit-msit.pdf',
  },
  {
    id: 'vittarth',
    title: 'Vittarth',
    rank: 'Semi-Finalist — Round 2',
    year: '2025',
    organizer: 'Finance Club IIT Roorkee, Finance & Economics Club IIT Kharagpur, IIT Guwahati',
    problem: 'Multi-round finance case challenge run jointly across three IIT finance clubs.',
    solution: 'Advanced to the Round 2 semi-final stage of the competition.',
    impact: 'Reached the semi-final round from 5th to 17th June 2025.',
    highlights: ['Jointly organized by Finance Clubs of IIT Roorkee, IIT Kharagpur and IIT Guwahati.'],
    proofTitle: 'Vittarth — Certificate of Merit',
    proofCaption: 'Finance Club IIT Roorkee / IIT Kharagpur / IIT Guwahati • 5–17 June 2025',
    file: '/certificates/vittarth.pdf',
  },
];

export function Competitions() {
  return (
    <section id="competitions" className="py-20 md:py-28 relative grid-backdrop">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Proven Excellence"
          title="Case Competitions & Challenges"
          description="A national footprint across case studies, consulting challenges and finance competitions — every result backed by its certificate."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
          {/* National Social Summit 2025 — multi-category result card */}
          <SpotlightCard delay={0} className="p-6 md:p-8 flex flex-col justify-between md:col-span-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold font-display">
                  <Award className="w-3.5 h-3.5" />
                  <span>{nssResults.length} Category Results</span>
                </div>
                <span className="text-xs font-mono font-semibold text-muted-foreground">
                  2025 • IIT Roorkee, 22nd–23rd Feb
                </span>
              </div>

              <h3 className="text-xl font-bold font-display text-foreground mb-5 leading-snug">
                National Social Summit 2025
              </h3>

              <div className="rounded-2xl border border-border/60 divide-y divide-border/50 overflow-hidden">
                {nssResults.map((r) => (
                  <div
                    key={r.track}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 bg-surface/40 hover:bg-surface/70 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <RankBadge rank={r.rank} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold uppercase tracking-wide text-foreground truncate">
                          {r.track}
                        </p>
                        <p className="text-xs text-muted-foreground">{r.rank}</p>
                      </div>
                    </div>
                    <ProofDialog
                      trigger="View"
                      title={`National Social Summit 2025 — ${r.track}`}
                      caption={`${r.rank} • NSS IIT Roorkee, 22nd–23rd February 2025`}
                      fileUrl={r.file}
                    />
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {items.map((item, idx) => (
            <SpotlightCard key={item.id} delay={idx * 0.1} className="p-6 md:p-8">
              {/* Header Rank Badge */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <RankBadge rank={item.rank} />
                  <span className="text-sm font-bold font-display text-foreground leading-tight">
                    {item.rank}
                  </span>
                </div>
                <span className="text-xs font-mono font-semibold text-muted-foreground text-right shrink-0">
                  {item.year}
                </span>
              </div>

              <h3 className="text-xl font-bold font-display text-foreground mb-1 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-4">{item.organizer}</p>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {item.problem} {item.solution}
              </p>

              <Bullets items={item.highlights} />

              {/* Footer Proof & Impact */}
              <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between gap-4">
                <span className="text-xs text-muted-foreground italic">{item.impact}</span>
                <ProofDialog
                  trigger="Certificate"
                  title={item.proofTitle}
                  caption={item.proofCaption}
                  fileUrl={item.file}
                />
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
