const DIFF_STYLE = {
  easy:   { color: "#4ade80", bg: "rgba(74,222,128,0.08)",   border: "rgba(74,222,128,0.2)"   },
  medium: { color: "#fbbf24", bg: "rgba(251,191,36,0.08)",   border: "rgba(251,191,36,0.2)"   },
  hard:   { color: "#f87171", bg: "rgba(248,113,113,0.08)",  border: "rgba(248,113,113,0.2)"  },
};

export default function ProblemPanel({ problem }) {
  const d = DIFF_STYLE[problem.difficulty] || { color: "#52525b", bg: "#111113", border: "#1f1f23" };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", background: "#0d0d10" }}>

      {/* Header */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid #1a1a1e", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-display)", color: "#cbd5e1", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            Problem
          </span>
          <span style={{
            fontSize: 11, fontWeight: 700, fontFamily: "var(--font-display)", padding: "3px 9px", borderRadius: 6,
            textTransform: "capitalize", color: d.color,
            background: d.bg, border: `1px solid ${d.border}`,
          }}>
            {problem.difficulty || "any"}
          </span>
        </div>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fafafa", lineHeight: 1.3 }}>
          {problem.title}
        </h2>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: "auto", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 22 }}>

        <p style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.75 }}>
          {problem.description}
        </p>

        {problem.examples?.length > 0 && (
          <section>
            <SectionLabel>Examples</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              {problem.examples.map((ex, i) => (
                <div key={i} style={{
                  background: "#09090b", border: "1px solid #1a1a1e",
                  borderRadius: 10, padding: "12px 14px",
                  display: "flex", flexDirection: "column", gap: 10,
                }}>
                  <IORow label="Input" color="#a5b4fc">
                    {Array.isArray(ex.input)
                      ? ex.input.map((v) => JSON.stringify(v)).join(", ")
                      : JSON.stringify(ex.input)}
                  </IORow>
                  <div style={{ borderTop: "1px solid #1a1a1e" }} />
                  <IORow label="Output" color="#86efac">{JSON.stringify(ex.output)}</IORow>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <SectionLabel>Notes</SectionLabel>
          <ul style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 7 }}>
            {[
              "Code runs inside a function body.",
              <><Code>input</Code> is an array of arguments.</>,
              <>Use <Code>return</Code> for your answer.</>,
              "1 second time limit per test.",
            ].map((n, i) => (
              <li key={i} style={{ display: "flex", gap: 8, fontSize: 12, color: "#a1a1aa" }}>
                <span style={{ color: "#71717a", flexShrink: 0 }}>–</span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p style={{ fontSize: 10, fontWeight: 700, fontFamily: "var(--font-display)", color: "#cbd5e1", textTransform: "uppercase", letterSpacing: "0.12em" }}>
      {children}
    </p>
  );
}

function IORow({ label, color, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ fontSize: 10, color: "#cbd5e1", fontFamily: "var(--font-display)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</span>
      <code style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: color || "#d4d4d8", wordBreak: "break-all" }}>
        {children}
      </code>
    </div>
  );
}

function Code({ children }) {
  return (
    <code style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#e2e8f0", background: "#111113", padding: "1px 5px", borderRadius: 4, border: "1px solid #1f1f23" }}>
      {children}
    </code>
  );
}
