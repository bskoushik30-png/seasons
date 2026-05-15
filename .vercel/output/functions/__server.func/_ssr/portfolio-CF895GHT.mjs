import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { p as p1, a as p2, b as p3, c as p4 } from "./project-4-C852uvw0.mjs";
import { C as CTA } from "./CTA-p1JFIiNn.mjs";
import { P as PageHero } from "./PageHero-Bp2c07qd.mjs";
import { A as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./Glass-D-W3rOyi.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const projects = [
  { img: p1, title: "Ashford Topiary Estate", place: "Hudson Valley, NY", year: "2024", span: "lg:row-span-2 lg:col-span-2", h: "h-[560px] lg:h-full" },
  { img: p2, title: "Ember Court", place: "Aspen, CO", year: "2023", span: "", h: "h-[360px]" },
  { img: p3, title: "Kōan Garden", place: "Kyoto, JP", year: "2024", span: "", h: "h-[360px]" },
  { img: p4, title: "Palmera Infinity", place: "Maui, HI", year: "2025", span: "lg:col-span-2", h: "h-[440px]" }
];
function Portfolio() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "portfolio", className: "relative py-32 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "Selected work" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl md:text-7xl leading-[0.95] max-w-3xl", children: [
          "Places we have ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gradient", children: "shaped." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "glass rounded-full px-6 py-3 text-sm inline-flex items-center gap-2 hover:bg-white/10 transition-colors w-fit", children: [
        "Full portfolio ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-5 lg:auto-rows-[280px]", children: projects.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.a,
      {
        href: "#",
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.7, delay: i * 0.08 },
        className: `group relative overflow-hidden rounded-3xl ${p.span} ${p.h}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: p.img,
              alt: p.title,
              loading: "lazy",
              className: "absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.02_155/0.85)] via-[oklch(0.1_0.02_155/0.2)] to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-5 right-5 bottom-5 glass rounded-2xl p-5 flex items-center justify-between translate-y-2 opacity-95 group-hover:translate-y-0 group-hover:opacity-100 transition-all", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] uppercase tracking-[0.25em] text-accent mb-1.5", children: [
                p.place,
                " · ",
                p.year
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl", children: p.title })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-primary/30 grid place-items-center group-hover:bg-primary transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4" }) })
          ] })
        ]
      },
      p.title
    )) })
  ] }) });
}
function PortfolioPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Selected work", title: "Places we have", emphasis: "shaped.", intro: "A small archive of recent commissions. Many of our projects remain unpublished, by request." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Portfolio, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CTA, {})
  ] });
}
export {
  PortfolioPage as component
};
