import { useState, useRef } from "react";
import Lobby from "./pages/Lobby";
import Battle from "./pages/Battle";
import Result from "./pages/Result";
import Modal from "./components/Modal";
import ErrorBoundary from "./components/ErrorBoundary";
import { useSocket } from "./hooks/useSocket";
import "./App.css";

export default function App() {
  const [screen, setScreen]               = useState("lobby");
  const screenRef                         = useRef("lobby");
  const setScreenSafe = (s) => { screenRef.current = s; setScreen(s); };

  const [roomId, setRoomId]               = useState("");
  const [username, setUsername]           = useState("");
  const [problem, setProblem]             = useState(null);
  const [gameResult, setGameResult]       = useState(null);
  const [playerCount, setPlayerCount]     = useState(1);
  const [players, setPlayers]             = useState([]);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [opponentStatus, setOpponentStatus]     = useState(null);
  const [startedAt, setStartedAt]         = useState(null);
  const [round, setRound]                 = useState(1);
  const [modal, setModal]                 = useState(null);
  const [lobbyError, setLobbyError]       = useState(null);
  const [isSpectating, setIsSpectating]   = useState(false);
  const [rematchStatus, setRematchStatus] = useState(null); // "waiting" | "requested"

  const socket = useSocket({
    onProblem: (prob) => setProblem(prob),

    onStart: (data) => {
      const ps = data?.players ?? [];
      setPlayers(ps);
      setPlayerCount(ps.length || 2);
      setStartedAt(data?.startedAt ?? Date.now());
      setRound(data?.round ?? 1);
      setScreenSafe("battle");
    },

    onWinner: (data) => {
      setModal(null);
      setRematchStatus(null);
      // Store room ref for rematch/progression
      socket.emit("storeRoomRef", {
        roomId,
        problem: data?.problem,
        difficulty: data?.problem?.difficulty,
        round: data?.round,
      });
      setGameResult({
        type:      "winner",
        winnerId:  data?.winnerId ?? data,
        username:  data?.username,
        duration:  data?.duration,
        problem:   data?.problem,
        nextDiff:  data?.nextDiff,
        round:     data?.round,
      });
      setScreenSafe("result");
    },

    onResult: (res) => setSubmissionResult(res),

    onOpponentLeft: () => {
      setModal({
        title: "Opponent left",
        message: "Your opponent disconnected. You win by default.",
        actions: [
          { label: "Claim victory", primary: true, onClick: () => {
            setModal(null);
            setGameResult({ type: "winner", winnerId: socket.id });
            setScreenSafe("result");
          }},
          { label: "Keep playing", onClick: () => setModal(null) },
        ],
      });
    },

    onOpponentSubmitting: () => setOpponentStatus("submitting"),

    onOpponentResult: (res) => {
      setOpponentStatus(res);
      setTimeout(() => setOpponentStatus(null), 3000);
    },

    onTimeout: () => {
      setModal(null);
      setRematchStatus(null);
      setGameResult({ type: "timeout" });
      setScreenSafe("result");
    },

    onError: (msg) => {
      if (screenRef.current === "lobby") {
        setLobbyError(msg);
        setRoomId("");
      } else {
        setModal({ title: "Error", message: msg, actions: [
          { label: "Return to lobby", primary: true, onClick: handlePlayAgain },
        ]});
      }
    },

    onSpectating: (data) => {
      setProblem(data.problem);
      setPlayers(data.players);
      setStartedAt(data.startedAt);
      setIsSpectating(true);
      setScreenSafe("battle");
    },

    onRematchRequested: () => setRematchStatus("requested"),
    onRematchWaiting:   () => setRematchStatus("waiting"),

    onRematchAccepted: ({ roomId: newRoomId, difficulty, round: newRound }) => {
      setRematchStatus(null);
      setModal(null);
      // Reset battle state and rejoin
      setProblem(null);
      setSubmissionResult(null);
      setOpponentStatus(null);
      setStartedAt(null);
      setRound(newRound);
      setRoomId(newRoomId);
      setScreenSafe("lobby");
      // Auto-join with same room
      setTimeout(() => {
        socket.emit("joinRoom", { roomId: newRoomId, username, difficulty });
      }, 100);
    },
  });

  const handleJoin = (id, name, diff, spectate = false) => {
    setLobbyError(null);
    setRoomId(id);
    setUsername(name);
    setIsSpectating(spectate);
    socket.emit("joinRoom", { roomId: id, username: name, difficulty: diff, spectate });
  };

  const handleSubmit = (code) => {
    setSubmissionResult(null);
    setOpponentStatus(null);
    socket.emit("submitCode", { roomId, code });
  };

  const handleRematch = (progression = false) => {
    socket.emit("requestRematch", { roomId, progression });
  };

  const handlePlayAgain = () => {
    setScreenSafe("lobby");
    setProblem(null);
    setGameResult(null);
    setPlayerCount(1);
    setPlayers([]);
    setRoomId("");
    setUsername("");
    setSubmissionResult(null);
    setOpponentStatus(null);
    setStartedAt(null);
    setRound(1);
    setModal(null);
    setLobbyError(null);
    setIsSpectating(false);
    setRematchStatus(null);
  };

  return (
    <ErrorBoundary onReset={handlePlayAgain}>
      <div className="app">
        {modal && <Modal {...modal} />}

        {screen === "lobby" && (
          <Lobby
            onJoin={handleJoin}
            waiting={!!roomId}
            playerCount={playerCount}
            problem={problem}
            error={lobbyError}
            activeRoomId={roomId}
          />
        )}

        {screen === "battle" && (
          <Battle
            problem={problem}
            onSubmit={handleSubmit}
            submissionResult={submissionResult}
            onClearResult={() => setSubmissionResult(null)}
            opponentStatus={opponentStatus}
            startedAt={startedAt}
            players={players}
            socketId={socket.id}
            isSpectating={isSpectating}
            round={round}
            rematchStatus={rematchStatus}
            onRematch={handleRematch}
          />
        )}

        {screen === "result" && (
          <Result
            result={gameResult}
            socketId={socket.id}
            onPlayAgain={handlePlayAgain}
            onRematch={handleRematch}
            rematchStatus={rematchStatus}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}
