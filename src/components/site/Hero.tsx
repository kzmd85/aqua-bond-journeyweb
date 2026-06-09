import { Button } from "@/components/ui/button";

export function Hero() {
  // Generate floating bubbles with deterministic positions
  const bubbles = Array.from({ length: 14 }, (_, i) => ({
    left: (i * 7.3) % 100,
    size: 8 + ((i * 13) % 40),
    delay: (i * 1.7) % 12,
    duration: 14 + ((i * 3) % 10),
  }));

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero pt-20"
    >
      {/* Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="absolute bottom-[-80px] rounded-full bg-white/40 backdrop-blur-sm border border-white/40 animate-float-bubble"
            style={{
              left: `${b.left}%`,
              width: `${b.size}px`,
              height: `${b.size}px`,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Decorative water molecule */}
      <svg
        aria-hidden
        className="absolute -right-20 -top-10 w-[520px] opacity-30 blur-[1px]"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="46" fill="oklch(0.45 0.18 250)" />
        <circle cx="50" cy="60" r="28" fill="oklch(0.85 0.05 220)" />
        <circle cx="150" cy="60" r="28" fill="oklch(0.85 0.05 220)" />
        <line x1="100" y1="100" x2="50" y2="60" stroke="white" strokeWidth="6" />
        <line x1="100" y1="100" x2="150" y2="60" stroke="white" strokeWidth="6" />
      </svg>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/60 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ocean">
          <span className="size-2 rounded-full bg-primary animate-pulse" />
          Science Fair Project · Class Edition
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold leading-tight text-balance text-ocean">
          How Hydrogen Bonds in Water Change with{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Temperature
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto">
          An interactive journey into the tiny world of H₂O. Slide the temperature
          and watch real-time how hydrogen bonds form, weaken and break.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Button asChild size="lg" className="shadow-glow">
            <a href="#simulation">Try the Simulation</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-white/60 backdrop-blur">
            <a href="#introduction">Read the Project</a>
          </Button>
        </div>
        <a
          href="#introduction"
          className="mt-16 inline-flex flex-col items-center text-xs text-ocean/60 hover:text-ocean transition"
        >
          Scroll to explore
          <span className="mt-1 animate-bounce">↓</span>
        </a>
      </div>

      {/* Wave at bottom */}
      <svg
        aria-hidden
        className="absolute bottom-0 left-0 w-[200%] animate-wave"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ height: 80 }}
      >
        <path
          d="M0,64 C240,120 480,0 720,48 C960,96 1200,32 1440,64 L1440,120 L0,120 Z"
          fill="oklch(0.985 0.012 230)"
        />
      </svg>
    </section>
  );
}
