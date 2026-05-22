import { useState, useEffect, useRef } from "react";
import CodeEditor from "../components/CodeEditor";
import ProblemPanel from "../components/ProblemPanel";
import StatusBar from "../components/StatusBar";

const INITIAL_CODE = `// Write your solution here
// 'input' is an array of arguments
// Use return to return your answer

`;

export default function Battle({
  problem, onSubmit, submissionResult, onClearResult,
  opponentStatus, startedAt, players, socketId,
  isSpectating, round, rematchStatus, onRematch,
}) {
  const [code, setCode]             = useState(INITIAL_CODE);
  const [submitting, setSubmitting] = useState(false);
  const [elapsed, setElapsed]       = useState(0);
  const timerRef                    = useRef(null);

  useEffect(() => {
    const base = startedAt ?? Date.now();
    timerRef.current = setInterval(() => setElapsed(Math.floor((Date.now() - base) / 1000)), 1000);
    return () => clearInterval(timerRef.current);
  }, [startedAt]);

  if (submitting && submissionResult !== null) setSubmitting(false);

  const handleSubmit = () => { setSubmitting(true); onClearResult(); onSubmit(code); };

  const fmt = (s) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const me       = players?.find((p) => p.id === socketId);
  const opponent = players?.find((p) => p.id !== socketId);

  if (!problem) {
    return (
      <div style={{ height: "100vh", background: "#09090b", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 13, color: "#cbd5e1", fontFamily: "var(--font-mono)" }}>Loading Arena…</span>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", background: "#09090b" }}>
      <StatusBar
        elapsed={fmt(elapsed)}
        lastResult={submissionResult}
        opponentStatus={opponentStatus}
        me={me}
        opponent={opponent}
        round={round}
        isSpectating={isSpectating}
      />

      {/* Spectator banner */}
      {isSpectating && (
        <div style={{
          background: "rgba(251,191,36,0.08)", borderBottom: "1px solid rgba(251,191,36,0.2)",
          padding: "8px 20px", display: "flex", alignItems: "center", gap: 8,
          fontSize: 12, color: "#fbbf24", flexShrink: 0,
        }}>
          <span>👁</span>
          <span>You are spectating this match — read only</span>
        </div>
      )}

      <div style={{ display: "flex", flex: 1, minHeight: 0, overflow: "hidden" }}>
        <div style={{ width: 360, flexShrink: 0, borderRight: "1px solid #1c1c1f", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <ProblemPanel problem={problem} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
          <CodeEditor value={code} onChange={isSpectating ? () => {} : setCode} language="javascript" />

          <div style={{
            height: 56, background: "#111113", borderTop: "1px solid #1c1c1f",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 16px", flexShrink: 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {submissionResult && (
                <span className={`anim-up ${submissionResult === "Wrong Answer" ? "cb-badge-wrong" : "cb-badge-error"}`}>
                  {submissionResult}
                </span>
              )}
              {/* Rematch status */}
              {rematchStatus === "waiting" && (
                <span style={{ fontSize: 12, color: "#cbd5e1", fontFamily: "var(--font-display)", fontWeight: 600 }}>Waiting for opponent to accept rematch…</span>
              )}
              {rematchStatus === "requested" && (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: "#fbbf24", fontFamily: "var(--font-display)", fontWeight: 600 }}>Opponent wants a rematch!</span>
                  <button className="cb-btn-ghost" onClick={() => onRematch(false)} style={{ padding: "4px 10px", fontSize: 12 }}>Accept</button>
                </div>
              )}
            </div>

            {!isSpectating && (
              <button onClick={handleSubmit} disabled={submitting} className="cb-submit">
                {submitting ? (
                  <>
                    <span className="anim-spin" style={{ width: 13, height: 13, borderRadius: "50%", border: "2px solid #3f3f46", borderTopColor: "#a1a1aa", display: "inline-block" }} />
                    Judging…
                  </>
                ) : "Submit"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
