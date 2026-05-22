import { useState, useEffect, useRef } from "react";
import CodeEditor from "../components/CodeEditor";
import ProblemPanel from "../components/ProblemPanel";
import StatusBar from "../components/StatusBar";

const INITIAL_CODE = `// Write your solution here
// 'input' is an array of arguments
// Use return to return your answer

`;

// Simple hook to detect mobile
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

export default function Battle({
  problem, onSubmit, submissionResult, onClearResult,
  opponentStatus, startedAt, players, socketId,
  isSpectating, round, rematchStatus, onRematch,
}) {
  const [code, setCode]             = useState(INITIAL_CODE);
  const [submitting, setSubmitting] = useState(false);
  const [elapsed, setElapsed]       = useState(0);
  const [showProblem, setShowProblem] = useState(false); // mobile drawer
  const timerRef                    = useRef(null);
  const isMobile                    = useIsMobile();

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
        <span style={{ fontSize: 13, color: "#cbd5e1", fontFamily: "monospace" }}>Loading…</span>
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
          padding: "8px 16px", display: "flex", alignItems: "center", gap: 8,
          fontSize: 12, color: "#fbbf24", flexShrink: 0,
        }}>
          <span>👁</span>
          <span>Spectating — read only</span>
        </div>
      )}

      {/* Mobile: problem toggle bar */}
      {isMobile && (
        <button
          onClick={() => setShowProblem((v) => !v)}
          style={{
            background: "#111113", borderBottom: "1px solid #1f1f23",
            padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between",
            fontSize: 13, fontWeight: 600, color: "#fafafa",
            border: "none", cursor: "pointer", flexShrink: 0, width: "100%",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>{problem.title}</span>
            <DiffPill diff={problem.difficulty} />
          </span>
          <span style={{ fontSize: 11, color: "#71717a" }}>{showProblem ? "▲ Hide" : "▼ Problem"}</span>
        </button>
      )}

      {/* Mobile: problem drawer */}
      {isMobile && showProblem && (
        <div style={{
          flexShrink: 0, maxHeight: "45vh", overflow: "hidden",
          borderBottom: "1px solid #1f1f23",
          display: "flex", flexDirection: "column",
        }}>
          <ProblemPanel problem={problem} />
        </div>
      )}

      {/* Desktop + mobile editor area */}
      <div style={{ display: "flex", flex: 1, minHeight: 0, overflow: "hidden" }}>

        {/* Desktop: side panel */}
        {!isMobile && (
          <div style={{
            width: 360, flexShrink: 0,
            borderRight: "1px solid #1c1c1f",
            overflow: "hidden", display: "flex", flexDirection: "column",
          }}>
            <ProblemPanel problem={problem} />
          </div>
        )}

        {/* Editor */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
          <CodeEditor value={code} onChange={isSpectating ? () => {} : setCode} language="javascript" />

          {/* Footer */}
          <div style={{
            background: "#111113", borderTop: "1px solid #1c1c1f",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 12px", flexShrink: 0,
            minHeight: 52,
            flexWrap: "wrap",
            gap: 8,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", padding: "8px 0" }}>
              {submissionResult && (
                <span className={`anim-up ${submissionResult === "Wrong Answer" ? "cb-badge-wrong" : "cb-badge-error"}`}>
                  {submissionResult}
                </span>
              )}
              {rematchStatus === "waiting" && (
                <span style={{ fontSize: 12, color: "#cbd5e1" }}>Waiting for rematch…</span>
              )}
              {rematchStatus === "requested" && (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: "#fbbf24" }}>⚡ Rematch requested!</span>
                  <button className="cb-btn-ghost" onClick={() => onRematch(false)} style={{ padding: "4px 10px", fontSize: 12 }}>Accept</button>
                </div>
              )}
            </div>

            {!isSpectating && (
              <button onClick={handleSubmit} disabled={submitting} className="cb-submit" style={{ margin: "6px 0" }}>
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

function DiffPill({ diff }) {
  const c = { easy: "#4ade80", medium: "#fbbf24", hard: "#f87171" };
  const color = c[diff] || "#71717a";
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
      color, background: `${color}15`, border: `1px solid ${color}30`,
      textTransform: "capitalize",
    }}>
      {diff}
    </span>
  );
}
