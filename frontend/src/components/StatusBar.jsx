export default function StatusBar({ elapsed, lastResult, opponentStatus, me, opponent, round, isSpectating }) {
  return (
    <div style={{
      height: 46, background: "#0d0d10",
      borderBottom: "1px solid #1f1f23",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 20px", flexShrink: 0, position: "relative",
    }}>
      {/* Left */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 800, fontFamily: "var(--font-display)", color: "#fafafa", letterSpacing: "-0.03em" }}>
          Code<span style={{ color: "#cbd5e1" }}>Battle</span>
        </span>
        {round > 1 && (
          <span style={{
            fontSize: 10, fontFamily: "var(--font-mono)",
            color: "#cbd5e1", background: "#111113",
            border: "1px solid #1f1f23", borderRadius: 5, padding: "2px 7px",
          }}>
            R{round}
          </span>
        )}
        {isSpectating && (
          <span style={{
            fontSize: 10, color: "#fbbf24", fontFamily: "var(--font-display)", fontWeight: 600,
            background: "rgba(251,191,36,0.06)", border: "1px solid rgba(251,191,36,0.15)",
            borderRadius: 5, padding: "2px 7px",
          }}>
            👁 Spectating
          </span>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#cbd5e1", fontFamily: "var(--font-display)", fontWeight: 600 }}>
          <span className="anim-pulse" style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", display: "inline-block", boxShadow: "0 0 4px #4ade80" }} />
          Live
        </div>
      </div>

      {/* Center */}
      <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 15, fontWeight: 700, color: "#fafafa", letterSpacing: "0.12em" }}>
          {elapsed}
        </span>
        {me && opponent && (
          <span style={{ fontSize: 10, color: "#cbd5e1", fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {me.username} <span style={{ color: "#71717a" }}>vs</span> {opponent.username}
          </span>
        )}
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {opponentStatus && (
          <span className={opponentStatus === "submitting" ? "cb-badge-warn anim-pulse" : "cb-badge-warn"}
            style={opponentStatus !== "submitting" ? { color: "#52525b", background: "rgba(82,82,91,0.06)", borderColor: "rgba(82,82,91,0.15)" } : {}}>
            {opponentStatus === "submitting" ? "⚡ Opponent submitting" : `Opponent: ${opponentStatus}`}
          </span>
        )}
        {lastResult && (
          <span className={lastResult === "Wrong Answer" ? "cb-badge-wrong" : "cb-badge-error"}>
            {lastResult}
          </span>
        )}
      </div>
    </div>
  );
}
