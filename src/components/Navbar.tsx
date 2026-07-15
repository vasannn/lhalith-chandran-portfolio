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

  const navigate = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-graphite-950/82 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => navigate("hero")}
          className="group flex items-center gap-3 rounded-sm focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950"
          aria-label="Go to hero section"
        >
          <span className="grid h-9 w-9 place-items-center border border-cleanroom-blue/50 bg-cleanroom-blue/10 font-mono text-sm text-cleanroom-blue">
            LC
          </span>
          <span className="hidden font-display text-sm font-semibold uppercase tracking-[0.22em] text-white sm:inline">
            Lhalith Chandran
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] transition focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950 ${
                  isActive ? "bg-cleanroom-blue/10 text-cleanroom-blue" : "text-cleanroom-steel hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-white/15 text-white transition hover:border-cleanroom-blue hover:text-cleanroom-blue focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950 md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-white/10 bg-graphite-900 px-5 py-4 shadow-glow md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className="border border-white/10 px-4 py-3 text-left font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-steel transition hover:border-cleanroom-blue hover:text-white focus:outline-none focus:ring-2 focus:ring-cleanroom-blue"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
