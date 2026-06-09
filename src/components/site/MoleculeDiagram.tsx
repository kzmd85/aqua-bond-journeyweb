// Static labeled diagram of a water molecule showing polarity & hydrogen bonding.
export function MoleculeDiagram() {
  return (
    <svg
      viewBox="0 0 460 320"
      className="w-full h-auto max-w-xl mx-auto"
      role="img"
      aria-label="Diagram of two water molecules showing hydrogen bonding"
    >
      <defs>
        <radialGradient id="ox" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="oklch(0.7 0.18 250)" />
          <stop offset="100%" stopColor="oklch(0.32 0.14 255)" />
        </radialGradient>
        <radialGradient id="hy" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="oklch(0.97 0.03 220)" />
          <stop offset="100%" stopColor="oklch(0.78 0.07 220)" />
        </radialGradient>
      </defs>

      {/* Molecule 1 */}
      <line x1="120" y1="120" x2="70" y2="70" stroke="oklch(0.4 0.05 250)" strokeWidth="6" />
      <line x1="120" y1="120" x2="180" y2="70" stroke="oklch(0.4 0.05 250)" strokeWidth="6" />
      <circle cx="120" cy="120" r="36" fill="url(#ox)" />
      <text x="120" y="127" textAnchor="middle" fill="white" fontWeight="700" fontSize="20">O</text>
      <text x="120" y="170" textAnchor="middle" fontSize="12" fill="oklch(0.5 0.1 25)">δ−</text>
      <circle cx="70" cy="70" r="22" fill="url(#hy)" />
      <text x="70" y="76" textAnchor="middle" fontWeight="700" fontSize="16" fill="oklch(0.25 0.05 250)">H</text>
      <circle cx="180" cy="70" r="22" fill="url(#hy)" />
      <text x="180" y="76" textAnchor="middle" fontWeight="700" fontSize="16" fill="oklch(0.25 0.05 250)">H</text>
      <text x="200" y="55" fontSize="12" fill="oklch(0.45 0.15 50)">δ+</text>

      {/* H-bond (dashed) */}
      <line
        x1="200" y1="80" x2="290" y2="180"
        stroke="oklch(0.55 0.18 245)" strokeWidth="3" strokeDasharray="6 6"
      />
      <text x="240" y="120" fontSize="12" fill="oklch(0.4 0.12 250)" fontStyle="italic">
        hydrogen bond
      </text>

      {/* Molecule 2 */}
      <line x1="320" y1="210" x2="380" y2="260" stroke="oklch(0.4 0.05 250)" strokeWidth="6" />
      <line x1="320" y1="210" x2="270" y2="260" stroke="oklch(0.4 0.05 250)" strokeWidth="6" />
      <circle cx="320" cy="210" r="36" fill="url(#ox)" />
      <text x="320" y="217" textAnchor="middle" fill="white" fontWeight="700" fontSize="20">O</text>
      <circle cx="380" cy="260" r="22" fill="url(#hy)" />
      <text x="380" y="266" textAnchor="middle" fontWeight="700" fontSize="16" fill="oklch(0.25 0.05 250)">H</text>
      <circle cx="270" cy="260" r="22" fill="url(#hy)" />
      <text x="270" y="266" textAnchor="middle" fontWeight="700" fontSize="16" fill="oklch(0.25 0.05 250)">H</text>
    </svg>
  );
}
