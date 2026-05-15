import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as Glass } from "./Glass-D-W3rOyi.mjs";
import { P as PageHero } from "./PageHero-Bp2c07qd.mjs";
import { M as MapPin, P as Phone, a as Mail, A as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function Contact() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "relative py-32 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Glass,
    {
      variant: "strong",
      initial: { opacity: 0, y: 40 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.8 },
      className: "p-8 md:p-14 grid lg:grid-cols-12 gap-12 relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-primary/30 blur-[120px] pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-accent/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.3em] text-accent", children: "Begin" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl md:text-6xl leading-[0.95] mb-8", children: [
            "Tell us about ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-gradient", children: "your land." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 leading-relaxed mb-10", children: "We accept a small number of new commissions each season. Share a few details and a partner will reach out within 48 hours to arrange a private consultation." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: [
            { icon: MapPin, label: "Company", value: "SeasonsLandscapers" },
            { icon: Phone, label: "Direct", value: "+91 821-7777927", href: "tel:+918217777927" },
            { icon: Mail, label: "Inquiries", value: "seasonslandscapersmedia@gmail.com", href: "mailto:seasonslandscapersmedia@gmail.com" }
          ].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-2xl glass grid place-items-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "w-4 h-4 text-accent", strokeWidth: 1.5 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.25em] text-foreground/55", children: c.label }),
              "href" in c ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: c.href, className: "break-words text-sm hover:text-accent transition-colors", children: c.value }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "break-words text-sm", children: c.value })
            ] })
          ] }, c.label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Glass, { className: "mt-10 p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-accent mb-3", children: "Quick contact" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-foreground/70", children: "Call us directly or send your project details by email. We will get back to you with the next steps." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Glass, { className: "mt-6 overflow-hidden p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-64 overflow-hidden rounded-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "iframe",
              {
                title: "Seasons Landscapers location",
                src: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3897.7090628313763!2d76.6105628!3d12.3353587!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf7b003b6adb23%3A0x893567e04285d5f5!2sSeasons%20Landscapers!5e0!3m2!1sen!2sin!4v1778851262830!5m2!1sen!2sin",
                className: "h-full w-full",
                style: { border: 0 },
                allowFullScreen: true,
                loading: "lazy",
                referrerPolicy: "no-referrer-when-downgrade"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-primary/10 mix-blend-multiply" })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: (e) => e.preventDefault(),
            className: "lg:col-span-7 relative grid sm:grid-cols-2 gap-5",
            children: [
              [
                { id: "name", label: "Your name", type: "text", span: "sm:col-span-1" },
                { id: "email", label: "Email", type: "email", span: "sm:col-span-1" },
                { id: "phone", label: "Phone", type: "tel", span: "sm:col-span-1" },
                { id: "location", label: "Project location", type: "text", span: "sm:col-span-1" }
              ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: f.span, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: f.id, className: "text-[10px] uppercase tracking-[0.25em] text-foreground/55 block mb-2", children: f.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: f.id,
                    type: f.type,
                    className: "w-full glass rounded-2xl px-5 py-4 text-sm bg-white/5 border border-white/10 focus:border-accent/60 focus:outline-none focus:bg-white/8 transition-all"
                  }
                )
              ] }, f.id)),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "scope", className: "text-[10px] uppercase tracking-[0.25em] text-foreground/55 block mb-2", children: "Scope of work" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("select", { id: "scope", className: "w-full glass rounded-2xl px-5 py-4 text-sm bg-white/5 border border-white/10 focus:border-accent/60 focus:outline-none", children: ["Full estate design", "Garden refresh", "Outdoor living build", "Maintenance only", "Just exploring"].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { className: "bg-[#1a2a22]", children: o }, o)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "msg", className: "text-[10px] uppercase tracking-[0.25em] text-foreground/55 block mb-2", children: "Tell us about your vision" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "msg",
                    rows: 5,
                    className: "w-full glass rounded-2xl px-5 py-4 text-sm bg-white/5 border border-white/10 focus:border-accent/60 focus:outline-none resize-none"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 flex items-center justify-between flex-wrap gap-4 pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/55 max-w-xs", children: "Your inquiry is reviewed personally by a founding partner." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.button,
                  {
                    whileHover: { y: -2 },
                    whileTap: { scale: 0.98 },
                    type: "submit",
                    className: "group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm font-medium hover:shadow-[0_0_50px_-5px_oklch(0.7_0.1_152)] transition-all",
                    children: [
                      "Send inquiry",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  ) }) });
}
function ContactPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Begin", title: "Tell us about", emphasis: "your land.", intro: "A founding partner reads every inquiry personally. We respond within forty-eight hours." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {})
  ] });
}
export {
  ContactPage as component
};
