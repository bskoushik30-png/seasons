import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { G as Glass } from "./Glass-D-W3rOyi.mjs";
import { A as ArrowUpRight } from "../_libs/lucide-react.mjs";
function CTA() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-32 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 rounded-[3rem] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[oklch(0.35_0.07_155)] via-[oklch(0.42_0.08_152)] to-[oklch(0.25_0.05_155)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-accent/40 blur-[140px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-mint/20 blur-[140px]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Glass,
      {
        variant: "strong",
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.9 },
        className: "relative m-2 md:m-10 p-12 md:p-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "Limited commissions · 2026 season" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl md:text-8xl leading-[0.9] max-w-5xl mx-auto", children: [
            "The garden you imagine",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "is ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gradient", children: "closer than you think." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-lg text-foreground/75 max-w-xl mx-auto", children: "Book a private consultation with a founding partner. No fee, no obligation — only an unhurried conversation about possibility." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex flex-wrap items-center justify-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/contact",
                className: "group inline-flex items-center gap-3 rounded-full bg-foreground text-background px-8 py-5 text-sm font-medium hover:bg-mint transition-all",
                children: [
                  "Reserve a consultation",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/portfolio",
                className: "glass rounded-full px-7 py-5 text-sm hover:bg-white/15 transition-colors",
                children: "See more of our work"
              }
            )
          ] })
        ]
      }
    )
  ] }) });
}
export {
  CTA as C
};
