import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as Glass } from "./Glass-D-W3rOyi.mjs";
import { a as about } from "./about-DamYcH91.mjs";
import { T as Testimonials } from "./Testimonials-CTuP2wa7.mjs";
import { P as PageHero } from "./PageHero-Bp2c07qd.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const points = [
  { k: "Philosophy", v: "We design slowly. Every project begins with a year of observation — sun, wind, water, wildlife — before a single line is drawn." },
  { k: "Materiality", v: "Stone from local quarries. Plants grown in our own nursery. Steel forged by craftsmen we've worked with for over a decade." },
  { k: "Stewardship", v: "A landscape is never finished. Our maintenance atelier tends each garden as it matures into its intended grace." }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative py-32 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: -40 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.9 },
        className: "lg:col-span-6 relative",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-3xl overflow-hidden h-[680px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: about,
                alt: "Landscape architect in a private garden at golden hour",
                loading: "lazy",
                className: "absolute inset-0 w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-tr from-[oklch(0.13_0.03_155/0.4)] to-transparent" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Glass,
            {
              variant: "strong",
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.8, delay: 0.4 },
              className: "absolute -bottom-8 -right-4 lg:-right-12 p-7 max-w-xs float-slow",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-accent mb-3", children: "Recognition" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl leading-snug mb-3", children: "Best in Show, Chelsea Flower Society — 2023, 2024." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-foreground/55", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-px bg-accent/60" }),
                  " 14 international awards"
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-6 lg:pl-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "The studio" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl md:text-6xl leading-[0.95]", children: [
        "Patience is our ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gradient", children: "first material." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-foreground/70 leading-relaxed text-lg max-w-lg", children: "SeasonsLandscapers is a 22-person atelier of landscape architects, horticulturists, masons and arborists. We accept no more than twelve commissions a year — so that every one of them becomes a place our clients return to, again and again." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 space-y-4", children: points.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Glass,
        {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.6, delay: i * 0.1 },
          className: "p-6 flex gap-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.2em] text-accent shrink-0 w-28 pt-1", children: p.k }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/75 text-sm leading-relaxed", children: p.v })
          ]
        },
        p.k
      )) })
    ] })
  ] }) });
}
const t1 = "/assets/team-1-C18wZlRd.jpg";
const t2 = "/assets/team-2-B_fWR3VE.jpg";
const t3 = "/assets/team-3-3ZaMX4OM.jpg";
const team = [
  { img: t1, name: "Elena Marchetti", role: "Founding Partner, Design Director" },
  { img: t2, name: "August Holloway", role: "Principal Landscape Architect" },
  { img: t3, name: "Mira Hadjari", role: "Head of Horticulture" }
];
function Team() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "team", className: "relative py-32 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "The atelier" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl md:text-7xl leading-[0.95]", children: [
        "People who tend ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gradient", children: "the work." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: team.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, delay: i * 0.1 },
        className: "group relative rounded-3xl overflow-hidden h-[560px]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: m.img,
              alt: m.name,
              loading: "lazy",
              className: "absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.02_155/0.9)] via-transparent to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Glass, { className: "absolute left-4 right-4 bottom-4 p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl", children: m.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.2em] text-accent mt-1.5", children: m.role })
          ] })
        ]
      },
      m.name
    )) })
  ] }) });
}
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "The studio", title: "Patience is our", emphasis: "first material.", intro: "A dedicated landscaping studio designing slowly, building precisely, and tending what we plant." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Team, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {})
  ] });
}
export {
  AboutPage as component
};
