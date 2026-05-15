import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Glass } from "./Glass";

export function CTA() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto relative">
        <div className="absolute inset-0 rounded-[3rem] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.35_0.07_155)] via-[oklch(0.42_0.08_152)] to-[oklch(0.25_0.05_155)]" />
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-accent/40 blur-[140px]" />
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-mint/20 blur-[140px]" />
        </div>

        <Glass
          variant="strong"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative m-2 md:m-10 p-12 md:p-20 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-10 bg-accent/60" />
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Limited commissions · 2026 season</span>
            <span className="h-px w-10 bg-accent/60" />
          </div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] max-w-5xl mx-auto">
            The garden you imagine
            <br />
            is <span className="italic text-gradient">closer than you think.</span>
          </h2>
          <p className="mt-8 text-lg text-foreground/75 max-w-xl mx-auto">
            Book a private consultation with a founding partner. No fee,
            no obligation — only an unhurried conversation about possibility.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background px-8 py-5 text-sm font-medium hover:bg-mint transition-all"
            >
              Reserve a consultation
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/portfolio"
              className="glass rounded-full px-7 py-5 text-sm hover:bg-white/15 transition-colors"
            >
              See more of our work
            </Link>
          </div>
        </Glass>
      </div>
    </section>
  );
}
