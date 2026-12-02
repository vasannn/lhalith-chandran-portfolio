import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "../data/site";

export default function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.2, 0.45, 0.65] },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line/25 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Main navigation">
        <a
          href="#hero"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950"
          aria-label="Go to hero section"
        >
          <span className="brand-mark">
            LC
          </span>
          <span className="hidden font-display text-sm font-semibold uppercase tracking-[0.22em] text-ink sm:inline">
            Lhalith Chandran
          </span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950 ${
                  isActive ? "bg-cleanroom-blue/10 text-cleanroom-blue" : "text-cleanroom-steel hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-md border border-line/35 text-ink transition hover:border-cleanroom-blue hover:text-cleanroom-blue focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950 xl:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "mobile-navigation" : undefined}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div id="mobile-navigation" className="border-t border-line/25 bg-white px-5 py-4 shadow-glow xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                aria-current={activeId === item.id ? "location" : undefined}
                className="rounded-md border border-line/10 px-4 py-3 text-left font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-steel transition hover:border-cleanroom-blue hover:text-ink focus:outline-none focus:ring-2 focus:ring-cleanroom-blue"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
