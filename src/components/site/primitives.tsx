import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Image as ImageIcon, ScanEye } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      className="max-w-3xl"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.09 }}
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, y: 14 },
          show: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" />
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
          show: { opacity: 1, y: 0, filter: "blur(0px)" },
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 font-display text-[clamp(2rem,5.5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-foreground"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

/** Org/company logo. Falls back to a monogram tile when no image is supplied yet. */
export function LogoSlot({
  label,
  src,
  className = "",
  size = "md",
}: {
  label: string;
  src?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "lg" ? "h-20 w-20" : size === "sm" ? "h-11 w-11" : "h-14 w-14";
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  if (src) {
    return (
      <div
        title={label}
        className={`grid shrink-0 place-items-center rounded-2xl bg-paper p-2 ${dims} ${className}`}
      >
        <img src={src} alt={`${label} logo`} className="h-full w-full object-contain" />
      </div>
    );
  }

  return (
    <div
      title={`${label} logo`}
      aria-label={`${label} logo placeholder`}
      className={`grid shrink-0 place-items-center rounded-2xl bg-paper font-display text-sm font-extrabold tracking-wide text-paper-foreground ${dims} ${className}`}
    >
      {initials || "•"}
    </div>
  );
}

/** Framed placeholder representing a photo / scan that will be uploaded later. */
export function MediaPlaceholder({
  label,
  aspect = "aspect-[4/3]",
}: {
  label: string;
  aspect?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-dashed border-border bg-secondary/40 grid-backdrop ${aspect}`}
    >
      <div className="absolute inset-0 grid place-items-center px-6 text-center">
        <div className="space-y-2">
          <ImageIcon className="mx-auto h-5 w-5 text-primary" />
          <p className="text-xs leading-relaxed text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}

/** Button + modal lightbox used for certificates, LORs and trophies. */
export function ProofDialog({
  trigger,
  title,
  caption,
  fileUrl,
  children,
}: {
  trigger: ReactNode;
  title: string;
  caption: string;
  fileUrl?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const isPdf = fileUrl?.toLowerCase().endsWith(".pdf");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="group/proof gap-2 rounded-full border-current bg-transparent text-current hover:bg-current/10 hover:text-current"
        >
          <ScanEye className="h-4 w-4 text-primary transition-transform group-hover/proof:scale-110" />
          {trigger}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl border-border bg-popover">
        <DialogHeader>
          <DialogTitle className="font-display">{title}</DialogTitle>
          <DialogDescription>{caption}</DialogDescription>
        </DialogHeader>
        {children ??
          (fileUrl ? (
            isPdf ? (
              <iframe
                src={fileUrl}
                title={title}
                className="h-[70vh] w-full rounded-2xl border border-border bg-white"
              />
            ) : (
              <img
                src={fileUrl}
                alt={title}
                className="max-h-[70vh] w-full rounded-2xl border border-border object-contain"
              />
            )
          ) : (
            <MediaPlaceholder
              label={`${title} — high-resolution certificate / document viewer`}
              aspect="aspect-[4/3]"
            />
          ))}
      </DialogContent>
    </Dialog>
  );
}

export function MetricBadge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-current/10 px-3 py-1 text-xs font-semibold">
      {children}
    </span>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed opacity-75">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary opacity-100" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
