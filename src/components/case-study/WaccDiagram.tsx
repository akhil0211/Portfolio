/**
 * Conceptual framework only — shows how a firm's cost of capital is generally
 * built up. It contains no figures from the paper.
 */
export function WaccDiagram() {
  const parts = [
    { t: "Cost of equity", s: "Return shareholders require", w: "× E / (D+E)" },
    { t: "Cost of debt", s: "After-tax interest cost", w: "× D / (D+E)" },
  ];
  return (
    <figure className="card mt-10 max-w-3xl p-6 sm:p-8">
      <figcaption className="mb-6">
        <p className="font-display text-lg font-semibold">How cost of capital is built up</p>
        <p className="text-sm text-muted">A conceptual framework — not results from the paper.</p>
      </figcaption>
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        {parts.map((p, i) => (
          <div key={p.t} className="contents">
            <div className="flex-1 rounded-2xl border border-line/15 bg-surface/40 p-5">
              <p className="font-display font-semibold">{p.t}</p>
              <p className="mt-1 text-xs text-muted">{p.s}</p>
              <p className="mt-3 font-display text-sm text-gold">{p.w}</p>
            </div>
            <span aria-hidden className="text-center font-display text-2xl text-gold">{i === 0 ? "+" : "="}</span>
          </div>
        ))}
        <div className="flex-1 rounded-2xl border border-gold/60 bg-gold/10 p-5 text-center">
          <p className="font-display text-2xl font-bold text-gold">WACC</p>
          <p className="mt-1 text-xs text-muted">Weighted average cost of capital</p>
        </div>
      </div>
    </figure>
  );
}
