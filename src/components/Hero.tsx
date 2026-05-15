import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Glass } from "./Glass";
import hero from "@/assets/hero-landscape.jpg";

const stats = [
  { value: "98%", label: "Client satisfaction" },
  { value: "15+", label: "Years of craft" },
  { value: "1,200+", label: "Estates designed" },
  { value: "5,000+", label: "Transformations" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src={hero}
          alt="Luxury estate landscape at dusk"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.13_0.03_155/0.55)] via-[oklch(0.15_0.03_155/0.7)] to-[oklch(0.13_0.02_155)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.13_0.03_155/0.6)] to-transparent" />
      </motion.div>

      {/* Soft floating green glow orbs */}
      <div className="absolute -top-32 -left-20 w-[480px] h-[480px] rounded-full bg-primary/30 blur-[120px] pulse-glow pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-accent/25 blur-[140px] pulse-glow pointer-events-none" style={{ animationDelay: "2s" }} />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 pt-44 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="h-px w-12 bg-accent/60" />
          <span className="text-xs uppercase tracking-[0.3em] text-accent">SeasonsLandscapers · Landscape design</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-display text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.95] tracking-tight max-w-5xl"
        >
          Landscapes that <span className="text-gradient italic">breathe</span>,
          gardens that <span className="text-gradient italic">endure.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 max-w-xl text-lg text-foreground/75 leading-relaxed"
        >
          A boutique design–build studio shaping private estates,
          architectural gardens and contemplative outdoor environments
          for clients who measure beauty in decades.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground px-7 py-4 text-sm font-medium transition-all hover:shadow-[0_0_50px_-5px_oklch(0.7_0.1_152)]"
          >
            Begin your project
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/portfolio"
            className="group glass rounded-full px-6 py-4 text-sm inline-flex items-center gap-3 hover:bg-white/10 transition-colors"
          >
            <span className="grid place-items-center w-7 h-7 rounded-full bg-white/10">
              <Play className="w-3 h-3 fill-current" />
            </span>
            Watch our reel
          </Link>
        </motion.div>

        {/* Floating stat cards */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl">
          {stats.map((s, i) => (
            <Glass
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`p-6 ${i % 2 === 0 ? "float-slow" : "float-slower"}`}
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <div className="font-display text-4xl md:text-5xl text-gradient">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-foreground/60">{s.label}</div>
            </Glass>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
