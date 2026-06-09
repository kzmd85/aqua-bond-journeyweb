import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#introduction", label: "Intro" },
  { href: "#aim", label: "Aim" },
  { href: "#theory", label: "Theory" },
  { href: "#simulation", label: "Simulation" },
  { href: "#process", label: "Process" },
  { href: "#observation", label: "Observation" },
  { href: "#quiz", label: "Quiz" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "backdrop-blur-lg bg-background/70 border-b border-border shadow-card" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-2 font-display font-bold">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow">
            H₂O
          </span>
          <span className="hidden sm:inline">HydroBonds</span>
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center size-10 rounded-full border border-border bg-card"
          aria-label="Menu"
        >
          <span className="i text-lg">{open ? "✕" : "☰"}</span>
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
          <ul className="flex flex-col p-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-lg hover:bg-primary/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
