import { navItems } from "../data/site";

export default function Footer() {
  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-cleanroom-steel md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.16em]">
          © {new Date().getFullYear()} Lhalith Chandran
        </p>
        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className="font-mono text-xs uppercase tracking-[0.16em] transition hover:text-cleanroom-blue focus:outline-none focus:ring-2 focus:ring-cleanroom-blue"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
