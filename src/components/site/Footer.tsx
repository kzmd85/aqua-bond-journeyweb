export function Footer() {
  return (
    <footer className="bg-deep text-primary-foreground py-12 px-6">
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-white/10 backdrop-blur font-bold">
            H₂O
          </span>
          <div>
            <div className="font-display font-bold">HydroBonds Science Project</div>
            <div className="text-xs opacity-70">Exploring water, one molecule at a time.</div>
          </div>
        </div>
        <div className="text-xs opacity-60">
          Made for school science fair · Built with HTML, CSS & JavaScript
        </div>
      </div>
    </footer>
  );
}
