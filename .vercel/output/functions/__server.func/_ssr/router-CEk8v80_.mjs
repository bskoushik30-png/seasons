import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useScroll, a as useTransform, m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const appCss = "/assets/styles-C3fPM5Xd.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const logo = "/assets/seasons-landscapers-logo-D-riRky8.png";
function BrandLogo({ compact = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex shrink-0 items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: logo,
      alt: "Seasons Landscapers",
      className: `block object-contain ${compact ? "h-10 w-44 sm:h-12 sm:w-56 lg:h-14 lg:w-64" : "h-20 w-72 max-w-full sm:h-24 sm:w-80"}`
    }
  ) });
}
const links = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Studio", to: "/about" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" }
];
function Nav() {
  const { scrollY } = useScroll();
  const top = useTransform(scrollY, [0, 100], [24, 12]);
  const width = useTransform(scrollY, [0, 100], ["94%", "88%"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.header,
    {
      style: { top, width },
      className: "fixed left-1/2 -translate-x-1/2 z-50 max-w-7xl",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-nav rounded-full px-4 py-2.5 sm:px-6 sm:py-3 flex items-center justify-between gap-4 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "flex min-w-0 shrink-0 items-center group", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { compact: true }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center justify-center gap-1 text-sm", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: l.to,
            activeProps: { className: "px-4 py-2 rounded-full text-foreground bg-white/10" },
            inactiveProps: { className: "px-4 py-2 rounded-full text-foreground/75 hover:text-foreground hover:bg-white/5 transition-colors" },
            children: l.label
          },
          l.to
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/contact",
            className: "relative hidden lg:inline-flex shrink-0 items-center gap-2 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium transition-all hover:shadow-[0_0_30px_-5px_oklch(0.7_0.1_152)]",
            children: "Book consultation"
          }
        )
      ] })
    }
  );
}
function Footer() {
  const getHref = (item) => {
    if (item.includes("@")) return `mailto:${item}`;
    if (item.startsWith("+91")) return "tel:+918217777927";
    return "#";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "relative px-6 pb-10 pt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto glass rounded-3xl p-10 md:p-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-12 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 max-w-80", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/65 max-w-sm leading-relaxed text-sm", children: "A boutique design–build studio for private landscapes, gardens and outdoor environments of lasting consequence." })
      ] }),
      [
        { h: "Studio", l: ["Services", "Portfolio", "Journal", "About"] },
        { h: "Contact", l: ["SeasonsLandscapers", "+91 821-7777927", "seasonslandscapersmedia@gmail.com"] },
        { h: "Follow", l: ["Instagram", "Pinterest", "AD Pro", "Dezeen"] }
      ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.25em] text-accent mb-4", children: col.h }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 text-sm text-foreground/70", children: col.l.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: getHref(i), className: "break-words hover:text-foreground transition-colors", children: i }) }, i)) })
      ] }, col.h))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-foreground/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "© 2026 SeasonsLandscapers. All rights reserved." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "A legacy written in green." })
    ] })
  ] }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$6 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SeasonsLandscapers — Luxury Landscape Architecture Studio" },
      { name: "description", content: "Boutique design–build studio for private estates and architectural gardens." },
      { name: "author", content: "SeasonsLandscapers" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Inter:wght@300;400;500;600&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$6.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "bg-ambient grain relative min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] }) });
}
const $$splitComponentImporter$5 = () => import("./services-iACeVEWF.mjs");
const Route$5 = createFileRoute("/services")({
  head: () => ({
    meta: [{
      title: "Services — SeasonsLandscapers"
    }, {
      name: "description",
      content: "Six disciplines under one roof: landscape architecture, water features, outdoor living, lighting, hardscape and estate stewardship."
    }, {
      property: "og:title",
      content: "Our Craft — SeasonsLandscapers"
    }, {
      property: "og:description",
      content: "A complete design–build studio for private landscapes of lasting consequence."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./portfolio-CF895GHT.mjs");
const Route$4 = createFileRoute("/portfolio")({
  head: () => ({
    meta: [{
      title: "Portfolio — SeasonsLandscapers"
    }, {
      name: "description",
      content: "Selected private estates and gardens from the Hudson Valley to Kyoto."
    }, {
      property: "og:title",
      content: "Selected Work — SeasonsLandscapers"
    }, {
      property: "og:description",
      content: "Places we have shaped — quietly, slowly, and to last."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./journal-B_ehgjLf.mjs");
const Route$3 = createFileRoute("/journal")({
  head: () => ({
    meta: [{
      title: "Journal — SeasonsLandscapers"
    }, {
      name: "description",
      content: "Field notes, essays and slow observations from the studio."
    }, {
      property: "og:title",
      content: "Journal — SeasonsLandscapers"
    }, {
      property: "og:description",
      content: "On patience, materials, and the long arc of a garden."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./contact-DosyDkNA.mjs");
const Route$2 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — SeasonsLandscapers"
    }, {
      name: "description",
      content: "Reserve a private consultation with a founding partner. By appointment only."
    }, {
      property: "og:title",
      content: "Begin — SeasonsLandscapers"
    }, {
      property: "og:description",
      content: "Tell us about your land. A partner will respond within 48 hours."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./about-BpSQKeYZ.mjs");
const Route$1 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "Studio — SeasonsLandscapers"
    }, {
      name: "description",
      content: "A 22-person atelier of landscape architects, horticulturists, masons and arborists. Twelve commissions a year."
    }, {
      property: "og:title",
      content: "The Studio — SeasonsLandscapers"
    }, {
      property: "og:description",
      content: "Patience is our first material."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-CurX_mwt.mjs");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "SeasonsLandscapers — Luxury Landscape Architecture Studio"
    }, {
      name: "description",
      content: "Boutique design–build studio shaping private estates, architectural gardens and contemplative outdoor environments. By appointment only."
    }, {
      property: "og:title",
      content: "SeasonsLandscapers — Luxury Landscape Architecture"
    }, {
      property: "og:description",
      content: "Landscapes that breathe, gardens that endure. A 22-person atelier accepting twelve commissions a year."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ServicesRoute = Route$5.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$6
});
const PortfolioRoute = Route$4.update({
  id: "/portfolio",
  path: "/portfolio",
  getParentRoute: () => Route$6
});
const JournalRoute = Route$3.update({
  id: "/journal",
  path: "/journal",
  getParentRoute: () => Route$6
});
const ContactRoute = Route$2.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$6
});
const AboutRoute = Route$1.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$6
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$6
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  ContactRoute,
  JournalRoute,
  PortfolioRoute,
  ServicesRoute
};
const routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
