export default function Modal({ title, message, actions = [] }) {
  return (
    <div
      className="anim-in"
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed", inset: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        padding: 16,
      }}
    >
      <div className="anim-up" style={{
        background: "#111113",
        border: "1px solid #27272a",
        borderRadius: 16,
        padding: "24px",
        width: "100%",
        maxWidth: 380,
        boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--font-display)", color: "#fafafa", marginBottom: 8 }}>
          {title}
        </h2>
        {message && (
          <p style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6, marginBottom: 20 }}>
            {message}
          </p>
        )}
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          {actions.map((a) => (
            <button
              key={a.label}
              onClick={a.onClick}
              className={a.primary ? "cb-btn-modal-primary" : "cb-btn-modal-ghost"}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
