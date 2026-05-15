import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  { img: p1, title: "Ashford Topiary Estate", place: "Hudson Valley, NY", year: "2024", span: "lg:row-span-2 lg:col-span-2", h: "h-[560px] lg:h-full" },
  { img: p2, title: "Ember Court", place: "Aspen, CO", year: "2023", span: "", h: "h-[360px]" },
  { img: p3, title: "Kōan Garden", place: "Kyoto, JP", year: "2024", span: "", h: "h-[360px]" },
  { img: p4, title: "Palmera Infinity", place: "Maui, HI", year: "2025", span: "lg:col-span-2", h: "h-[440px]" },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-accent/60" />
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Selected work</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] max-w-3xl">
              Places we have <span className="italic text-gradient">shaped.</span>
            </h2>
          </div>
          <a href="#" className="glass rounded-full px-6 py-3 text-sm inline-flex items-center gap-2 hover:bg-white/10 transition-colors w-fit">
            Full portfolio <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:auto-rows-[280px]">
          {projects.map((p, i) => (
            <motion.a
              href="#"
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl ${p.span} ${p.h}`}
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.02_155/0.85)] via-[oklch(0.1_0.02_155/0.2)] to-transparent" />

              {/* Glass overlay panel */}
              <div className="absolute left-5 right-5 bottom-5 glass rounded-2xl p-5 flex items-center justify-between translate-y-2 opacity-95 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-accent mb-1.5">{p.place} · {p.year}</div>
                  <div className="font-display text-2xl">{p.title}</div>
                </div>
                <div className="w-11 h-11 rounded-full bg-primary/30 grid place-items-center group-hover:bg-primary transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
