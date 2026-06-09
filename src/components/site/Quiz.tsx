import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const questions = [
  {
    q: "What type of bond holds water molecules together?",
    options: ["Ionic bond", "Hydrogen bond", "Metallic bond", "Covalent bond"],
    answer: 1,
  },
  {
    q: "What happens to hydrogen bonds when water is heated?",
    options: ["They get stronger", "They weaken and break", "Nothing changes", "They turn into ice"],
    answer: 1,
  },
  {
    q: "At which temperature are hydrogen bonds the strongest?",
    options: ["100°C", "50°C", "Below 0°C (ice)", "25°C"],
    answer: 2,
  },
  {
    q: "Which atom in water is slightly negative (δ−)?",
    options: ["Hydrogen", "Oxygen", "Both", "Neither"],
    answer: 1,
  },
  {
    q: "Why does ice float on water?",
    options: [
      "Ice has more energy",
      "Hydrogen bonds form an open lattice making ice less dense",
      "Air gets trapped inside",
      "Ice is warmer",
    ],
    answer: 1,
  },
];

export function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[i];

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (i + 1 >= questions.length) {
      setDone(true);
    } else {
      setI(i + 1);
      setPicked(null);
    }
  };

  const reset = () => {
    setI(0); setPicked(null); setScore(0); setDone(false);
  };

  if (done) {
    return (
      <Card className="p-8 text-center shadow-card">
        <div className="text-5xl mb-3">{score >= 4 ? "🏆" : score >= 2 ? "💧" : "📚"}</div>
        <h3 className="text-2xl font-bold mb-2">You scored {score} / {questions.length}</h3>
        <p className="text-muted-foreground mb-6">
          {score === questions.length ? "Perfect! You're a water scientist." :
            score >= 3 ? "Great work — you understand hydrogen bonds!" :
            "Good start — re-read the theory section and try again."}
        </p>
        <Button onClick={reset}>Try again</Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 md:p-8 shadow-card">
      <div className="flex justify-between text-xs text-muted-foreground mb-3 uppercase tracking-wider">
        <span>Question {i + 1} / {questions.length}</span>
        <span>Score: {score}</span>
      </div>
      <h3 className="text-xl md:text-2xl font-semibold mb-5">{q.q}</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {q.options.map((opt, idx) => {
          const isCorrect = picked !== null && idx === q.answer;
          const isWrong = picked === idx && idx !== q.answer;
          return (
            <button
              key={idx}
              onClick={() => handlePick(idx)}
              disabled={picked !== null}
              className={cn(
                "text-left rounded-xl border-2 p-4 transition-all",
                picked === null && "hover:border-primary hover:bg-primary/5 border-border",
                isCorrect && "border-emerald-500 bg-emerald-50",
                isWrong && "border-destructive bg-destructive/10",
                picked !== null && !isCorrect && !isWrong && "border-border opacity-60"
              )}
            >
              <span className="font-medium">{opt}</span>
              {isCorrect && <span className="ml-2 text-emerald-600">✓</span>}
              {isWrong && <span className="ml-2 text-destructive">✕</span>}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-5 flex justify-end">
          <Button onClick={next}>
            {i + 1 >= questions.length ? "See results" : "Next question →"}
          </Button>
        </div>
      )}
    </Card>
  );
}
