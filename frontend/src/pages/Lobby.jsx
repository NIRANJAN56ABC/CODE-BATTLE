import { useState, useEffect } from "react";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";

const DIFF = [
  { value: "any",    label: "Any",    cls: "" },
  { value: "easy",   label: "Easy",   cls: "cb-diff-easy" },
  { value: "medium", label: "Medium", cls: "cb-diff-medium" },
  { value: "hard",   label: "Hard",   cls: "cb-diff-hard" },
];

export default function Lobby({ onJoin, waiting, playerCount, problem, error, activeRoomId }) {
  const [tab, setTab]                   = useState("join");
  const [roomInput, setRoomInput]       = useState("");
  const [username, setUsername]         = useState("");
  const [difficulty, setDifficulty]     = useState("any");
  const [spectateRoom, setSpectateRoom] = useState("");
  const [copied, setCopied]             = useState(false);
  const [leaderboard, setLeaderboard]   = useState([]);
  const [lbLoading, setLbLoading]       = useState(false);

  useEffect(() => {
    if (tab === "leaderboard") fetchLeaderboard();
  }, [tab]);

  const fetchLeaderboard = async () => {
    setLbLoading(true);
    try {
      const res  = await fetch(`${SERVER_URL}/api/leaderboard`);
      const data = await res.json();
      setLeaderboard(data);
    } catch { setLeaderboard([]); }
    finally  { setLbLoading(false); }
  };

  const handleJoin = () => {
    const id = roomInput.trim() || Math.random().toString(36).substring(2, 8).toUpperCase();
    onJoin(id, username.trim() || "Player", difficulty, false);
  };

  const handleSpectate = () => {
    if (!spectateRoom.trim()) return;
    onJoin(spectateRoom.trim().toUpperCase(), username.trim() || "Spectator", "any", true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(activeRoomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#09090b",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 400,
        background: "radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="anim-up" style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 1 }}>

        {/* Wordmark */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "var(--font-display)", letterSpacing: "-0.04em", color: "#fafafa", lineHeight: 1 }}>
            Code<span style={{ color: "#cbd5e1" }}>Battle</span>
          </div>
          <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 6, letterSpacing: "0.05em", fontFamily: "var(--font-display)", fontWeight: 500 }}>
            Real-time competitive coding
          </p>
        </div>

        {/* Tabs */}
        {!waiting && (
          <div style={{
            display: "flex", gap: 2, marginBottom: 10,
            background: "#0d0d10", border: "1px solid #1f1f23",
            borderRadius: 12, padding: 3,
          }}>
            {[
              { key: "join", label: "Play" },
              { key: "leaderboard", label: "Leaderboard" },
            ].map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                flex: 1, padding: "8px 0", fontSize: 13, fontWeight: 600,
                fontFamily: "var(--font-display)", cursor: "pointer", borderRadius: 9, border: "none",
                background: tab === t.key ? "#fafafa" : "transparent",
                color: tab === t.key ? "#09090b" : "#cbd5e1",
                transition: "all 0.15s",
              }}>
                {t.label}
              </button>
            ))}
          </div>
        )}

        {/* Card */}
        <div className="cb-card">
          {waiting ? (
            <WaitingPanel playerCount={playerCount} activeRoomId={activeRoomId} problem={problem} copied={copied} onCopy={handleCopy} />
          ) : tab === "join" ? (
            <JoinPanel
              username={username} setUsername={setUsername}
              roomInput={roomInput} setRoomInput={setRoomInput}
              difficulty={difficulty} setDifficulty={setDifficulty}
              spectateRoom={spectateRoom} setSpectateRoom={setSpectateRoom}
              error={error} onJoin={handleJoin} onSpectate={handleSpectate}
            />
          ) : (
            <LeaderboardPanel data={leaderboard} loading={lbLoading} onRefresh={fetchLeaderboard} />
          )}
        </div>

        <p style={{ marginTop: 16, textAlign: "center", fontSize: 11, color: "#71717a", letterSpacing: "0.05em", fontFamily: "var(--font-display)", fontWeight: 500 }}>
          Real-time · Instant judging · Free forever
        </p>
      </div>
    </div>
  );
}

function JoinPanel({ username, setUsername, roomInput, setRoomInput, difficulty, setDifficulty, spectateRoom, setSpectateRoom, error, onJoin, onSpectate }) {
  return (
    <div style={{ padding: "28px 24px" }}>
      <h1 style={{ fontSize: 18, fontWeight: 700, fontFamily: "var(--font-display)", color: "#fafafa", marginBottom: 3 }}>Join a match</h1>
      <p style={{ fontSize: 13, color: "#cbd5e1", marginBottom: 22 }}>First correct solution wins.</p>

      {error && (
        <div style={{ marginBottom: 16, padding: "10px 14px", background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.18)", borderRadius: 10, color: "#f87171", fontSize: 13 }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Username">
          <input className="cb-input" placeholder="Optional" value={username}
            onChange={(e) => setUsername(e.target.value.slice(0, 20))}
            onKeyDown={(e) => e.key === "Enter" && onJoin()} maxLength={20} />
        </Field>

        <Field label="Room ID">
          <input className="cb-input cb-input-mono" placeholder="Leave blank for random" value={roomInput}
            onChange={(e) => setRoomInput(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && onJoin()} maxLength={8} />
        </Field>

        <Field label="Difficulty">
          <div style={{ display: "flex", gap: 6 }}>
            {DIFF.map((d) => (
              <button key={d.value} onClick={() => setDifficulty(d.value)}
                className={`cb-diff ${d.cls} ${difficulty === d.value ? "cb-diff-active" : ""}`}>
                {d.label}
              </button>
            ))}
          </div>
        </Field>

        <button className="cb-btn-primary" onClick={onJoin} style={{ marginTop: 6 }}>
          Enter arena →
        </button>

        <Divider label="or spectate" />

        <Field label="Watch a room">
          <div style={{ display: "flex", gap: 8 }}>
            <input className="cb-input cb-input-mono" placeholder="Room ID" value={spectateRoom}
              onChange={(e) => setSpectateRoom(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && onSpectate()} maxLength={8} style={{ flex: 1 }} />
            <button className="cb-btn-ghost" onClick={onSpectate} style={{ whiteSpace: "nowrap" }}>Watch</button>
          </div>
        </Field>
      </div>
    </div>
  );
}

function WaitingPanel({ playerCount, activeRoomId, problem, copied, onCopy }) {
  return (
    <div style={{ padding: "40px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
      <div style={{ position: "relative", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span className="anim-ring" style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(250,250,250,0.15)" }} />
        <span className="anim-pulse" style={{ width: 10, height: 10, borderRadius: "50%", background: "#fafafa", boxShadow: "0 0 12px rgba(255,255,255,0.3)" }} />
      </div>

      <div>
        <p style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--font-display)", color: "#fafafa" }}>
          {playerCount < 2 ? "Waiting for opponent" : "Opponent found!"}
        </p>
        <p style={{ fontSize: 13, color: "#cbd5e1", marginTop: 4 }}>
          {playerCount < 2 ? "Share your room code below" : "Match starting…"}
        </p>
      </div>

      {activeRoomId && playerCount < 2 && (
        <div style={{
          width: "100%", background: "#0d0d10",
          border: "1px solid #1f1f23", borderRadius: 12,
          padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
        }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 24, fontWeight: 700, letterSpacing: "0.3em", color: "#fafafa" }}>
            {activeRoomId}
          </span>
          <button className="cb-btn-ghost" onClick={onCopy} style={{ fontSize: 12, padding: "5px 12px" }}>
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Chip label="You" online />
        <span style={{ fontSize: 12, fontWeight: 800, color: "#71717a", fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}>VS</span>
        <Chip label={playerCount >= 2 ? "Opponent" : "???"} online={playerCount >= 2} />
      </div>

      {problem && playerCount >= 2 && (
        <p className="anim-pulse" style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#cbd5e1" }}>
          Starting match…
        </p>
      )}
    </div>
  );
}

function LeaderboardPanel({ data, loading, onRefresh }) {
  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <div>
          <h2 style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--font-display)", color: "#fafafa" }}>Leaderboard</h2>
          <p style={{ fontSize: 11, color: "#cbd5e1", marginTop: 2 }}>Top 10 by wins</p>
        </div>
        <button className="cb-btn-ghost" onClick={onRefresh} style={{ padding: "5px 12px", fontSize: 12 }}>↻ Refresh</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "32px 0", color: "#94a3b8", fontSize: 13 }}>Loading…</div>
      ) : data.length === 0 ? (
        <div style={{ textAlign: "center", padding: "32px 0" }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>🏆</div>
          <p style={{ fontSize: 13, color: "#94a3b8" }}>No matches yet. Be the first!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {data.map((p, i) => (
            <LeaderboardRow key={p.username} player={p} rank={i} />
          ))}
        </div>
      )}
    </div>
  );
}

function LeaderboardRow({ player: p, rank: i }) {
  const medals = ["🥇", "🥈", "🥉"];
  const rankColors = ["#fbbf24", "#a1a1aa", "#cd7c2f"];
  const isTop3 = i < 3;

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "10px 12px",
      background: isTop3 ? "rgba(255,255,255,0.02)" : "transparent",
      border: `1px solid ${isTop3 ? "#1f1f23" : "transparent"}`,
      borderRadius: 10,
      transition: "background 0.15s",
    }}>
      <span style={{ width: 22, fontSize: isTop3 ? 16 : 12, fontWeight: 700, fontFamily: "var(--font-display)", color: rankColors[i] || "#71717a", textAlign: "center", flexShrink: 0 }}>
        {isTop3 ? medals[i] : i + 1}
      </span>

      <span style={{ flex: 1, fontSize: 13, fontWeight: 600, fontFamily: "var(--font-display)", color: "#fafafa", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {p.username}
      </span>

      {/* Win rate bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <div className="cb-winbar" style={{ width: 48 }}>
          <div className="cb-winbar-fill" style={{ width: `${p.winRate}%` }} />
        </div>
        <span style={{ fontSize: 11, color: "#94a3b8", minWidth: 28, textAlign: "right", fontFamily: "var(--font-mono)" }}>
          {p.winRate}%
        </span>
      </div>

      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <Stat label="W" value={p.wins}   color="#4ade80" />
        <Stat label="L" value={p.losses} color="#f87171" />
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ textAlign: "center", minWidth: 24 }}>
      <div style={{ fontSize: 10, color: "#8b8b9a", fontFamily: "var(--font-display)", fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 700, fontFamily: "var(--font-mono)", color }}>{value}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: "#cbd5e1", fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}>{label}</label>
      {children}
    </div>
  );
}

function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, height: 1, background: "#1f1f23" }} />
      <span style={{ fontSize: 11, color: "#71717a", fontFamily: "var(--font-display)", fontWeight: 500 }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: "#1f1f23" }} />
    </div>
  );
}

function Chip({ label, online }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 7, padding: "7px 16px", borderRadius: 10,
      border: `1px solid ${online ? "rgba(74,222,128,0.2)" : "#1f1f23"}`,
      background: online ? "rgba(74,222,128,0.05)" : "transparent",
      fontSize: 12, fontWeight: 600,
      fontFamily: "var(--font-display)",
      color: online ? "#4ade80" : "#8b8b9a",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: online ? "#4ade80" : "#27272a", boxShadow: online ? "0 0 6px #4ade80" : "none" }} />
      {label}
    </div>
  );
}
