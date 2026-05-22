export default function Result({ result, socketId, onPlayAgain, onRematch, rematchStatus }) {
  const isTimeout = result?.type === "timeout";
  const won       = !isTimeout && result?.winnerId === socketId;

  const cfg = isTimeout
    ? { emoji: "⏱", label: "Draw",    sub: "Time ran out. No winner.",                         accent: "#71717a", glow: "none" }
    : won
    ? { emoji: "⚡", label: "Victory", sub: "Your solution was accepted first.",                 accent: "#4ade80", glow: "anim-glow-win" }
    : { emoji: "💀", label: "Defeated",sub: "Your opponent submitted a correct solution first.", accent: "#f87171", glow: "anim-glow-lose" };

  const duration = result?.duration;
  const problem  = result?.problem;
  const nextDiff = result?.nextDiff;
  const round    = result?.round;
  const fmt      = (s) => s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;

  return (
    <div style={{
      minHeight: "100vh", background: "#09090b",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      position: "relative", overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "fixed", top: "30%", left: "50%", transform: "translateX(-50%)",
        width: 500, height: 300, borderRadius: "50%",
        background: `radial-gradient(ellipse, ${cfg.accent}10 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div className="anim-up" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, textAlign: "center", width: "100%", maxWidth: 380, position: "relative", zIndex: 1 }}>

        {/* Icon */}
        <div className={cfg.glow} style={{
          width: 72, height: 72,
          background: "#111113",
          border: `1px solid ${cfg.accent}30`,
          borderRadius: 20,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 30,
        }}>
          {cfg.emoji}
        </div>

        {/* Label */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {round > 1 && (
            <span style={{ fontSize: 11, color: "#cbd5e1", fontFamily: "var(--font-mono)" }}>Round {round}</span>
          )}
          <h1 style={{ fontSize: 52, fontWeight: 800, fontFamily: "var(--font-display)", color: cfg.accent, letterSpacing: "-0.04em", lineHeight: 1 }}>
            {cfg.label}
          </h1>
          <p style={{ fontSize: 14, color: "#cbd5e1", maxWidth: 280, lineHeight: 1.6 }}>
            {cfg.sub}
          </p>
        </div>

        {/* Match summary */}
        {(problem || duration > 0) && (
          <div style={{
            width: "100%", background: "#111113",
            border: "1px solid #1f1f23", borderRadius: 14,
            padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10,
          }}>
            {problem && (
              <SummaryRow label="Problem">
                <span style={{ color: "#fafafa", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13 }}>{problem.title}</span>
                <DiffBadge diff={problem.difficulty} />
              </SummaryRow>
            )}
            {duration > 0 && (
              <SummaryRow label="Time">
                <span style={{ color: "#fafafa", fontFamily: "var(--font-mono)", fontSize: 13 }}>{fmt(duration)}</span>
              </SummaryRow>
            )}
          </div>
        )}

        <div style={{ width: 40, height: 1, background: "#1f1f23" }} />

        {/* Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
          {!isTimeout && onRematch && (
            <>
              {rematchStatus === "waiting" && (
                <div style={{ fontSize: 13, color: "#cbd5e1", fontFamily: "var(--font-display)", fontWeight: 600, padding: "8px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <span className="anim-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#cbd5e1", display: "inline-block" }} />
                  Waiting for opponent…
                </div>
              )}
              {rematchStatus === "requested" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <p style={{ fontSize: 13, color: "#fbbf24" }}>⚡ Opponent wants a rematch!</p>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="cb-btn-primary" onClick={() => onRematch(false)} style={{ flex: 1, padding: "10px 0" }}>Accept</button>
                    {won && nextDiff && nextDiff !== problem?.difficulty && (
                      <button className="cb-btn-ghost" onClick={() => onRematch(true)} style={{ flex: 1 }}>
                        {nextDiff} difficulty →
                      </button>
                    )}
                  </div>
                </div>
              )}
              {!rematchStatus && (
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="cb-btn-primary" onClick={() => onRematch(false)} style={{ flex: 1, padding: "10px 0" }}>
                    Rematch
                  </button>
                  {won && nextDiff && nextDiff !== problem?.difficulty && (
                    <button className="cb-btn-ghost" onClick={() => onRematch(true)} style={{ flex: 1 }}>
                      Try {nextDiff} →
                    </button>
                  )}
                </div>
              )}
            </>
          )}
          <button onClick={onPlayAgain} className="cb-btn-ghost" style={{ width: "100%", padding: "10px 0" }}>
            Back to lobby
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <span style={{ fontSize: 12, color: "#71717a", fontFamily: "var(--font-display)", fontWeight: 600 }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>{children}</div>
    </div>
  );
}

function DiffBadge({ diff }) {
  const c = { easy: "#4ade80", medium: "#fbbf24", hard: "#f87171" };
  const color = c[diff] || "#52525b";
  return (
    <span style={{
      fontSize: 11, fontWeight: 700, fontFamily: "var(--font-display)", padding: "2px 7px", borderRadius: 5,
      color, background: `${color}12`, border: `1px solid ${color}25`,
      textTransform: "capitalize",
    }}>
      {diff}
    </span>
  );
}
