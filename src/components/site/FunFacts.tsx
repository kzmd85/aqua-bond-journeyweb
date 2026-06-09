import { Card } from "@/components/ui/card";

const facts = [
  { icon: "🧊", title: "Ice is lighter than water", text: "Hydrogen bonds form a hexagonal lattice in ice, leaving gaps that make it less dense." },
  { icon: "💧", title: "Universal solvent", text: "Water's polarity lets it dissolve more substances than any other common liquid." },
  { icon: "🌊", title: "High surface tension", text: "Hydrogen bonds pull surface molecules together — that's why insects can walk on water." },
  { icon: "🔥", title: "High boiling point", text: "Water boils at 100°C — much higher than expected for such a small molecule, thanks to H-bonds." },
  { icon: "🌡", title: "Great heat buffer", text: "Breaking hydrogen bonds absorbs energy, so water resists temperature changes." },
  { icon: "🧬", title: "Essential for life", text: "Every reaction in your cells relies on water's hydrogen-bond network." },
];

export function FunFacts() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((f) => (
        <Card key={f.title} className="p-5 hover:-translate-y-1 transition-transform shadow-card">
          <div className="text-3xl mb-2">{f.icon}</div>
          <h4 className="font-bold mb-1">{f.title}</h4>
          <p className="text-sm text-muted-foreground">{f.text}</p>
        </Card>
      ))}
    </div>
  );
}
