import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "@tanstack/react-router";
import { BrandLogo } from "./BrandLogo";

const links = [
  { label: "Services", to: "/services" as const },
  { label: "Portfolio", to: "/portfolio" as const },
  { label: "Studio", to: "/about" as const },
  { label: "Journal", to: "/journal" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Nav() {
  const { scrollY } = useScroll();
  const top = useTransform(scrollY, [0, 100], [24, 12]);
  const width = useTransform(scrollY, [0, 100], ["94%", "88%"]);

  return (
    <motion.header
      style={{ top, width }}
      className="fixed left-1/2 -translate-x-1/2 z-50 max-w-7xl"
    >
      <div className="glass-nav rounded-full px-4 py-2.5 sm:px-6 sm:py-3 flex items-center justify-between gap-4 overflow-hidden">
        <Link to="/" className="flex min-w-0 shrink-0 items-center group">
          <BrandLogo compact />
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-1 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "px-4 py-2 rounded-full text-foreground bg-white/10" }}
              inactiveProps={{ className: "px-4 py-2 rounded-full text-foreground/75 hover:text-foreground hover:bg-white/5 transition-colors" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="relative hidden lg:inline-flex shrink-0 items-center gap-2 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium transition-all hover:shadow-[0_0_30px_-5px_oklch(0.7_0.1_152)]"
        >
          Book consultation
        </Link>
      </div>
    </motion.header>
  );
}
