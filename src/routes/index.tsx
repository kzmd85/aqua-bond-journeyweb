import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { WaterSimulation } from "@/components/site/WaterSimulation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hydrogen Bonds in Water — Live Simulation" },
      {
        name: "description",
        content:
          "Interactive live simulation: see how hydrogen bonds between water molecules change with temperature.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen">
      <Section id="simulation" eyebrow="Interactive" title="Live simulation — try the slider!">
        <p className="mb-6">
          Move the <strong>temperature slider</strong> from cold to hot. Watch how the molecules
          move faster and the dashed hydrogen bonds fade and disappear.
        </p>
        <WaterSimulation />
      </Section>
    </main>
  );
}
