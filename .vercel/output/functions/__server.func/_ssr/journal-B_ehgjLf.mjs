import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as Glass } from "./Glass-D-W3rOyi.mjs";
import { P as PageHero } from "./PageHero-Bp2c07qd.mjs";
import { p as p1, a as p2, b as p3, c as p4 } from "./project-4-C852uvw0.mjs";
import { a as about } from "./about-DamYcH91.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { A as ArrowUpRight } from "../_libs/lucide-react.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const posts = [{
  img: p1,
  cat: "Essay",
  date: "May 2026",
  title: "On the slow garden — designing for a fifty-year horizon.",
  read: "8 min"
}, {
  img: about,
  cat: "Field notes",
  date: "Apr 2026",
  title: "Observing a site through four seasons before lifting a shovel.",
  read: "5 min"
}, {
  img: p2,
  cat: "Material",
  date: "Mar 2026",
  title: "Limestone from the same quarry, twelve years apart.",
  read: "6 min"
}, {
  img: p3,
  cat: "Travel",
  date: "Feb 2026",
  title: "Lessons from Kyoto's moss temples and their quiet authority.",
  read: "9 min"
}, {
  img: p4,
  cat: "Studio",
  date: "Jan 2026",
  title: "Why we accept no more than twelve commissions a year.",
  read: "4 min"
}];
function JournalPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Field notes", title: "The", emphasis: "journal.", intro: "Occasional writing from the studio — on patience, materials, and the long arc of a garden." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-20 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto grid md:grid-cols-2 gap-8", children: posts.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.a, { href: "#", initial: {
      opacity: 0,
      y: 30
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      margin: "-60px"
    }, transition: {
      duration: 0.6,
      delay: i * 0.08
    }, className: `group ${i === 0 ? "md:col-span-2" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Glass, { className: "overflow-hidden p-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative overflow-hidden ${i === 0 ? "h-[420px]" : "h-[260px]"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: post.img, alt: post.title, loading: "lazy", className: "absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.02_155/0.7)] to-transparent" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7 md:p-9", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-accent mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.cat }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 h-1 rounded-full bg-accent/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/55", children: post.date }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 h-1 rounded-full bg-accent/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/55", children: post.read })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: `font-display leading-snug ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl"} mb-5`, children: post.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 text-sm text-accent group-hover:gap-3 transition-all", children: [
          "Read entry ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4" })
        ] })
      ] })
    ] }) }, post.title)) }) })
  ] });
}
export {
  JournalPage as component
};
