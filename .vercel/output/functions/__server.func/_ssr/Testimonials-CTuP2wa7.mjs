import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as Glass } from "./Glass-D-W3rOyi.mjs";
import { Q as Quote, d as Star } from "../_libs/lucide-react.mjs";
const quotes = [
  {
    quote: "They didn't build us a garden — they composed a slow piece of music that plays for twelve months a year.",
    name: "Catherine A.",
    role: "Estate owner, Connecticut"
  },
  {
    quote: "Five years in, every stone has settled exactly where it was meant to. The vision is even more present than at install.",
    name: "Marcus & Elin V.",
    role: "Private clients"
  },
  {
    quote: "SeasonsLandscapers are the only studio I'd trust on a project of this scale. They are absolute masters of restraint.",
    name: "Idris Bouchard",
    role: "Architect, Studio Bouchard"
  }
];
function Testimonials() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "testimonials", className: "relative py-32 px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/15 blur-[160px] pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-3xl mx-auto mb-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "In their words" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl md:text-7xl leading-[0.95]", children: [
          "What our ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gradient", children: "clients" }),
          " say."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: quotes.map((q, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Glass,
        {
          variant: "strong",
          initial: { opacity: 0, y: 40 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.7, delay: i * 0.1 },
          whileHover: { y: -8 },
          className: `p-8 md:p-10 hover:shadow-[0_0_70px_-10px_oklch(0.65_0.1_152/0.55)] transition-shadow ${i === 1 ? "md:-translate-y-6" : ""}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "w-8 h-8 text-accent/70 mb-6", strokeWidth: 1.2 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-xl leading-snug mb-8 text-foreground/90", children: [
              '"',
              q.quote,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mb-5", children: Array.from({ length: 5 }).map((_, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-accent text-accent" }, k)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-5 border-t border-white/10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: q.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.2em] text-foreground/55 mt-1", children: q.role })
            ] })
          ]
        },
        q.name
      )) })
    ] })
  ] });
}
export {
  Testimonials as T
};
