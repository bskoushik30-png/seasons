import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "@tanstack/react-router";
import { BrandLogo } from "./BrandLogo";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu } from "lucide-react";
import { useState } from "react";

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
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      style={{ top, width }}
      className="fixed left-1/2 -translate-x-1/2 z-50 max-w-7xl"
    >
      <div className="glass-nav rounded-full px-4 py-2.5 sm:px-6 sm:py-3 flex items-center justify-between gap-2">
        <Link to="/" className="flex min-w-0 shrink-0 items-center group">
          <BrandLogo compact />
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-1 text-sm flex-1">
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

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <button className="shrink-0 p-2 text-white bg-white/15 hover:bg-white/25 rounded-full transition-colors flex items-center justify-center">
              <Menu className="w-5 h-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <div className="flex flex-col gap-6 mt-8">
              <nav className="flex flex-col gap-2">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setIsOpen(false)}
                    activeProps={{ className: "px-4 py-3 rounded-lg text-foreground bg-primary/10" }}
                    inactiveProps={{ className: "px-4 py-3 rounded-lg text-foreground/75 hover:text-foreground hover:bg-white/5 transition-colors" }}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="relative flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium transition-all"
              >
                Book consultation
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
