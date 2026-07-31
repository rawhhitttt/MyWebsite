import React from 'react';
import { Camera, Medal, ZoomIn, Image as ImageIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { SpotlightCard } from './motion';
import { ProofDialog, SectionHeading } from './primitives';

// Stage photos array at top of file
export const stage = [
  {
    id: 'chitraangika-1st',
    title: 'Chitraangika — 1st Prize',
    caption: "Winning trophy for 1st Prize in Chitraangika, a mime competition at Rendezvous, IIT Delhi's annual fest (2025-26).",
    image: '/photos/chitraangika-1st-trophy.jpeg',
    tag: 'Rendezvous 2025-26',
  },
  {
    id: 'chitraangika-2nd',
    title: 'Chitraangika — 2nd Position',
    caption: 'Second Position in Chitraangika, a mime competition at Rendezvous, in association with Asmita Theatre Group.',
    image: '/photos/chitraangika-team.png',
    tag: 'Rendezvous',
  },
  {
    id: 'mime-stage',
    title: 'Live Mime Performance',
    caption: 'On stage with the troupe during the winning mime act — a saluting sequence set to the tricolour.',
    image: '/photos/mime-performance-stage.png',
    tag: 'Stage Performance',
  },
  {
    id: 'team-moment',
    title: 'Team Celebration',
    caption: 'With the performing troupe after another Rendezvous showing.',
    image: '/photos/rendezvous-team-photo.png',
    tag: 'Team Moment',
  },
];

// Institute awards & contributions array at top of file
export const honors = [
  {
    id: 'brca-runner-up',
    title: 'BRCA General Championship Runner-up',
    year: '2025',
    photoLabel: 'Trophy photo',
    image: '/photos/profile-trophy.jpeg',
    proofTitle: 'BRCA General Championship Runner-up',
    proofCaption: 'Board for Recreational and Creative Activities, IIT Delhi • 2025',
  },
  {
    id: 'satpura-hostel',
    title: 'Significant Contribution Award — Maintenance Activities, Satpura Hostel',
    year: '2025',
    photoLabel: 'Award photo',
    image: undefined,
    proofTitle: 'Significant Contribution Award',
    proofCaption: 'Maintenance Activities, Satpura Hostel • 2025',
    highlight: true,
  },
  {
    id: 'bloodconnect-contribution',
    title: 'Outstanding Contribution — BloodConnect Foundation',
    year: '2025',
    photoLabel: 'Certificate photo',
    file: '/certificates/bloodconnect.pdf',
    proofTitle: 'Outstanding Contribution — BloodConnect Foundation',
    proofCaption: 'BloodConnect Foundation • Jun–Jul 2025',
  },
  {
    id: 'changethon-delegate',
    title: 'Best Delegate — Changethon, NSS IITR',
    year: '2025',
    photoLabel: 'Certificate photo',
    file: '/certificates/changethon-nss.pdf',
    proofTitle: 'Best Delegate — Changethon',
    proofCaption: 'National Social Summit, IIT Roorkee • 2025',
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Key Moments"
          title="Gallery & Honors"
          description="On-stage moments from Rendezvous, IIT Delhi's annual fest, and the recognitions that came with them."
        />

        {/* Stage Moments Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-display text-foreground mb-6 flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            <span>Stage Moments</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stage.map((item, idx) => (
              <SpotlightCard key={item.id} delay={idx * 0.1} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="relative group overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-wider border border-border">
                      {item.tag}
                    </div>

                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                      <ProofDialog
                        trigger={
                          <span className="px-4 py-2 rounded-xl bg-background/90 text-foreground font-bold text-xs flex items-center gap-1.5 shadow-lg">
                            <ZoomIn className="w-4 h-4 text-primary" />
                            Expand View
                          </span>
                        }
                        title={item.title}
                        caption={item.caption}
                        fileUrl={item.image}
                      />
                    </div>
                  </div>

                  <h4 className="text-lg font-bold font-display text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1 font-body leading-relaxed">{item.caption}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Institute Awards & Contributions */}
        <div>
          <h3 className="mb-8">
            <span className="inline-block rounded-md bg-[#8b93c4] px-3 py-1.5 font-display text-lg font-extrabold uppercase tracking-tight text-[#14151a] sm:text-xl">
              Institute Awards &amp; Contributions
            </span>
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {honors.map((honor, idx) => (
              <HonorTile key={honor.id} honor={honor} delay={idx * 0.08} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function HonorTile({
  honor,
  delay,
}: {
  honor: (typeof honors)[number];
  delay: number;
}) {
  const proofUrl = honor.image ?? honor.file;
  const [open, setOpen] = React.useState(false);

  const photoBox = (
    <div
      className={`aspect-square w-full overflow-hidden rounded-2xl border border-dashed ${
        honor.highlight ? "border-accent-foreground/25" : "border-border bg-secondary/40"
      }`}
    >
      {honor.image ? (
        <img src={honor.image} alt={honor.title} className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full w-full place-items-center px-4 text-center">
          <div className="space-y-2">
            <ImageIcon className="mx-auto h-6 w-6 text-primary" />
            <p
              className={`text-xs ${honor.highlight ? "text-accent-foreground/70" : "text-muted-foreground"}`}
            >
              {honor.photoLabel}
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <SpotlightCard
      delay={delay}
      className={`rounded-3xl p-5 ${honor.highlight ? "tile-lime" : "glass-card"}`}
    >
      {proofUrl ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button type="button" className="block w-full text-left">
              {photoBox}
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl border-border bg-popover">
            <DialogHeader>
              <DialogTitle className="font-display">{honor.proofTitle}</DialogTitle>
              <DialogDescription>{honor.proofCaption}</DialogDescription>
            </DialogHeader>
            {proofUrl.toLowerCase().endsWith(".pdf") ? (
              <iframe
                src={proofUrl}
                title={honor.proofTitle}
                className="h-[70vh] w-full rounded-2xl border border-border bg-white"
              />
            ) : (
              <img
                src={proofUrl}
                alt={honor.proofTitle}
                className="max-h-[70vh] w-full rounded-2xl border border-border object-contain"
              />
            )}
          </DialogContent>
        </Dialog>
      ) : (
        photoBox
      )}

      <h4 className="mt-4 font-display text-base font-bold uppercase leading-snug">
        {honor.title}
      </h4>
      <p className={`mt-1.5 text-sm ${honor.highlight ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
        {honor.year}
      </p>
    </SpotlightCard>
  );
}
