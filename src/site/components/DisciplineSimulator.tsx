import { useMemo, useState } from "react";

/**
 * Interactive Discipline & Risk-Reward Simulator (X-Factor module).
 * Shows visually why consistent 1%–2% risk management & structured R:R
 * outperforms emotional guessing over 20 structured sessions.
 */
export function DisciplineSimulator() {
  const [riskPct, setRiskPct] = useState(1.5);
  const [rrRatio, setRrRatio] = useState(2.5);

  const { disciplinedPath, emotionalPath, finalDisciplined } = useMemo(() => {
    // Deterministic 20-trade educational sequence (50% win rate — realistic, not hyped)
    const outcomes = [
      1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, -1, 1, -1, 1, 1, -1, -1, 1, 1,
    ];
    let discBalance = 1000;
    let emoBalance = 1000;
    const discPoints: number[] = [discBalance];
    const emoPoints: number[] = [emoBalance];

    outcomes.forEach((o, i) => {
      const riskAmount = discBalance * (riskPct / 100);
      discBalance += o > 0 ? riskAmount * rrRatio : -riskAmount;
      discPoints.push(discBalance);

      // Emotional trader risks wildly (6%–14%) with poor 1:0.8 R:R
      const wildRisk = emoBalance * (0.07 + (i % 3) * 0.03);
      emoBalance = Math.max(180, emoBalance + (o > 0 ? wildRisk * 0.75 : -wildRisk));
      emoPoints.push(emoBalance);
    });

    const maxVal = Math.max(...discPoints, 1500);
    const minVal = Math.min(...emoPoints, 200);
    const toPath = (pts: number[]) =>
      pts
        .map((v, idx) => {
          const x = 14 + (idx / (pts.length - 1)) * 372;
          const y = 148 - ((v - minVal) / (maxVal - minVal || 1)) * 124;
          return `${idx === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
        })
        .join(" ");

    return {
      disciplinedPath: toPath(discPoints),
      emotionalPath: toPath(emoPoints),
      finalDisciplined: Math.round(discBalance),
    };
  }, [riskPct, rrRatio]);

  return (
    <div className="discipline-sim">
      <div className="sim-header">
        <div>
          <span className="mono-chip">INTERACTIVE RISK ENGINE · DEMO MODEL</span>
          <h3>Discipline vs. Guessing</h3>
        </div>
        <div className="sim-stat">
          <small>20-SESSION MODEL (50% WIN RATE)</small>
          <strong>
            $1,000 → <span>${finalDisciplined.toLocaleString()}</span>
          </strong>
        </div>
      </div>

      <div className="sim-controls">
        <label>
          <span>
            Risk Per Setup <b>{riskPct.toFixed(1)}%</b>
          </span>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.5}
            value={riskPct}
            onChange={(e) => setRiskPct(Number(e.target.value))}
          />
        </label>
        <label>
          <span>
            Reward-to-Risk Ratio <b>1 : {rrRatio.toFixed(1)}</b>
          </span>
          <input
            type="range"
            min={1.5}
            max={4}
            step={0.5}
            value={rrRatio}
            onChange={(e) => setRrRatio(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="sim-chart-box">
        <svg viewBox="0 0 400 164" role="img" aria-label="Illustrative risk discipline curve comparison">
          <path
            className="sim-grid"
            d="M14 34H386M14 74H386M14 114H386M14 148H386"
          />
          <path className="sim-line-emotional" d={emotionalPath} />
          <path className="sim-line-disciplined" d={disciplinedPath} />
        </svg>
        <div className="sim-legend">
          <span>
            <i className="dot-gold" /> Structured Blueprint Risk
          </span>
          <span>
            <i className="dot-deriv" /> Unstructured Over-Leveraging
          </span>
        </div>
      </div>
    </div>
  );
}
