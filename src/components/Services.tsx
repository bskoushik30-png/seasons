import { motion } from "motion/react";
import { Trees, Droplets, Flame, Sun, Sparkles, Wrench } from "lucide-react";
import { Glass } from "./Glass";

const services = [
  { icon: Trees, title: "Landscape Architecture", desc: "Master planning, grading and planting design for residential estates and private retreats." },
  { icon: Droplets, title: "Water Features", desc: "Reflecting pools, infinity edges, naturalistic streams and architectural fountains." },
  { icon: Flame, title: "Outdoor Living", desc: "Pergolas, fire elements, summer kitchens — rooms without ceilings, made for slow evenings." },
  { icon: Sun, title: "Architectural Lighting", desc: "Layered, low-voltage moonlight schemes that turn gardens into nocturnal sculpture." },
  { icon: Sparkles, title: "Estate Maintenance", desc: "Year-round horticultural stewardship by a dedicated team of arborists and gardeners." },
  { icon: Wrench, title: "Hardscape & Stone", desc: "Hand-cut limestone, basalt and reclaimed brick — terraces that age into the land." },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-accent/60" />
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Our craft</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              A complete <span className="italic text-gradient">design–build</span> studio.
            </h2>
          </div>
          <p className="text-foreground/65 max-w-md leading-relaxed">
            Six disciplines under one roof, so every leaf, stone and lumen of light
            answers to a single curatorial vision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Glass
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              whileHover={{ y: -8 }}
              className="group p-8 lg:p-10 hover:bg-white/10 transition-all hover:shadow-[0_0_60px_-10px_oklch(0.6_0.1_152/0.5)]"
            >
              <div className="w-14 h-14 rounded-2xl glass grid place-items-center mb-8 group-hover:bg-primary/20 transition-colors">
                <s.icon className="w-6 h-6 text-accent" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl mb-3">{s.title}</h3>
              <p className="text-foreground/65 leading-relaxed text-sm">{s.desc}</p>
              <div className="mt-8 pt-6 border-t border-white/8 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-foreground/45 group-hover:text-accent transition-colors">
                <span>0{i + 1}</span>
                <span>Explore →</span>
              </div>
            </Glass>
          ))}
        </div>
      </div>
    </section>
  );
}
