import React, { useState } from 'react';
import { Mail, Linkedin, FileText, Send, Check, Copy, ArrowUpRight, Sparkles, Heart } from 'lucide-react';
import { Magnetic, Reveal, SpotlightCard } from './motion';
import { ProofDialog } from './primitives';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const email = 'rohit.singh@example.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="py-20 md:py-28 relative grid-backdrop border-t border-border/60">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="section-shell relative z-10">
        
        {/* Main CTA Spotlight Box */}
        <SpotlightCard className="p-8 md:p-14 text-center flex flex-col items-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open for Strategic Roles</span>
          </div>

          <h2 className="text-[clamp(2rem,5vw,3.8rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] font-display text-foreground max-w-3xl mb-6">
            Let's Build Something <span className="text-gradient">Extraordinary</span> Together
          </h2>

          <p className="text-base md:text-lg text-muted-foreground font-body max-w-xl mb-10 leading-relaxed">
            Interested in discussing Corporate Strategy, Business Operations, Product Management, or Leadership roles? Reach out directly.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-lg">
            
            {/* Copy Email Button */}
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-primary text-white font-bold font-display uppercase tracking-wider text-xs shadow-[0_0_25px_rgba(235,94,40,0.4)] hover:bg-primary/90 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
              </button>
            </Magnetic>

            {/* LinkedIn Button */}
            <Magnetic strength={0.2}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-ghost hover:bg-surface border border-border text-foreground font-semibold font-display text-xs transition-all"
              >
                <Linkedin className="w-4 h-4 text-primary" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            </Magnetic>

            {/* CV Lightbox Button */}
            <Magnetic strength={0.2}>
              <ProofDialog
                trigger={
                  <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-ghost hover:bg-surface border border-border text-foreground font-semibold font-display text-xs transition-all">
                    <FileText className="w-4 h-4 text-primary" />
                    <span>Download CV</span>
                  </span>
                }
                title="Rohit Singh — Resume / Curriculum Vitae"
                caption="Official Portfolio Resume PDF"
              />
            </Magnetic>

          </div>
        </SpotlightCard>

        {/* Bottom Footer Meta */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/40 text-xs text-muted-foreground font-body">
          <div className="flex items-center gap-2 font-display font-bold text-foreground">
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
              RS
            </span>
            <span>Rohit Singh Portfolio</span>
          </div>

          <p>© {new Date().getFullYear()} Rohit Singh. Designed & Built for Strategy & Product Leadership.</p>

          <a
            href="#hero"
            className="hover:text-primary transition-colors font-semibold"
          >
            Back to Top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
