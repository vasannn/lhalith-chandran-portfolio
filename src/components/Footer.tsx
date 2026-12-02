import { navItems } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.16em]">
          © {new Date().getFullYear()} Lhalith Chandran
        </p>
        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-xs uppercase tracking-[0.16em] transition hover:underline focus:outline-none focus:ring-2 focus:ring-cleanroom-blue"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
