import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";

const navItems = [
  { label: "Home", href: "#home", isRoute: false },
  { label: "Projects", href: "/projects", isRoute: true },
  { label: "Services", href: "#services", isRoute: false },
  { label: "About", href: "#about", isRoute: false },
  { label: "Contact", href: "#contact", isRoute: false },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#home" className="font-heading text-2xl font-bold tracking-tight">
          <span className="text-foreground">Sushank</span>
          <span className="text-neon-mint">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className="hover-neon relative text-sm font-medium text-muted-foreground transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-neon-mint after:transition-all after:duration-300 hover:text-foreground hover:after:w-full"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="hover-neon relative text-sm font-medium text-muted-foreground transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-neon-mint after:transition-all after:duration-300 hover:text-foreground hover:after:w-full"
              >
                {item.label}
              </a>
            ),
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="glass mt-2 mx-4 rounded-xl p-6 md:hidden">
          {navItems.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className="block py-3 text-lg font-medium text-muted-foreground transition-colors hover:text-neon-mint"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-lg font-medium text-muted-foreground transition-colors hover:text-neon-mint"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ),
          )}
        </div>
      )}
    </nav>
  );
}
