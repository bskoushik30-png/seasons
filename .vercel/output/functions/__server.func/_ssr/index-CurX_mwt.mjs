import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { G as Glass } from "./Glass-D-W3rOyi.mjs";
import { S as Services } from "./Services-DbC19PVr.mjs";
import { T as Testimonials } from "./Testimonials-CTuP2wa7.mjs";
import { C as CTA } from "./CTA-p1JFIiNn.mjs";
import { u as useScroll, a as useTransform, m as motion } from "../_libs/framer-motion.mjs";
import { A as ArrowUpRight, b as Play } from "../_libs/lucide-react.mjs";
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
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const hero = "/assets/hero-landscape-CFx3P6Un.jpg";
const stats = [
  { value: "98%", label: "Client satisfaction" },
  { value: "15+", label: "Years of craft" },
  { value: "1,200+", label: "Estates designed" },
  { value: "5,000+", label: "Transformations" }
];
function Hero() {
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref, id: "top", className: "relative min-h-screen w-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { style: { scale }, className: "absolute inset-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: hero,
          alt: "Luxury estate landscape at dusk",
          width: 1920,
          height: 1080,
          className: "w-full h-full object-cover"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[oklch(0.13_0.03_155/0.55)] via-[oklch(0.15_0.03_155/0.7)] to-[oklch(0.13_0.02_155)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[oklch(0.13_0.03_155/0.6)] to-transparent" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-32 -left-20 w-[480px] h-[480px] rounded-full bg-primary/30 blur-[120px] pulse-glow pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-accent/25 blur-[140px] pulse-glow pointer-events-none", style: { animationDelay: "2s" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { style: { y, opacity }, className: "relative z-10 max-w-7xl mx-auto px-6 pt-44 pb-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8 },
          className: "flex items-center gap-3 mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-12 bg-accent/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "SeasonsLandscapers · Landscape design" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.h1,
        {
          initial: { opacity: 0, y: 36 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay: 0.1 },
          className: "font-display text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.95] tracking-tight max-w-5xl",
          children: [
            "Landscapes that ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient italic", children: "breathe" }),
            ", gardens that ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient italic", children: "endure." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.3 },
          className: "mt-8 max-w-xl text-lg text-foreground/75 leading-relaxed",
          children: "A boutique design–build studio shaping private estates, architectural gardens and contemplative outdoor environments for clients who measure beauty in decades."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.45 },
          className: "mt-10 flex flex-wrap items-center gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/contact",
                className: "group inline-flex items-center gap-3 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground px-7 py-4 text-sm font-medium transition-all hover:shadow-[0_0_50px_-5px_oklch(0.7_0.1_152)]",
                children: [
                  "Begin your project",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/portfolio",
                className: "group glass rounded-full px-6 py-4 text-sm inline-flex items-center gap-3 hover:bg-white/10 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid place-items-center w-7 h-7 rounded-full bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3 h-3 fill-current" }) }),
                  "Watch our reel"
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Glass,
        {
          initial: { opacity: 0, y: 40 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.6 + i * 0.1 },
          whileHover: { y: -6 },
          className: `p-6 ${i % 2 === 0 ? "float-slow" : "float-slower"}`,
          style: { animationDelay: `${i * 0.8}s` },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl md:text-5xl text-gradient", children: s.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs uppercase tracking-[0.2em] text-foreground/60", children: s.label })
          ]
        },
        s.label
      )) })
    ] })
  ] });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Services, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CTA, {})
  ] });
}
export {
  Index as component
};
