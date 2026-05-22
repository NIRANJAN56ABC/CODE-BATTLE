import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";

export function useSocket({
  onProblem, onStart, onWinner, onResult,
  onOpponentLeft, onOpponentSubmitting, onOpponentResult,
  onTimeout, onError, onSpectating,
  onRematchRequested, onRematchWaiting, onRematchAccepted,
}) {
  const socketRef    = useRef(null);
  const callbacksRef = useRef({});

  useEffect(() => {
    callbacksRef.current = {
      onProblem, onStart, onWinner, onResult,
      onOpponentLeft, onOpponentSubmitting, onOpponentResult,
      onTimeout, onError, onSpectating,
      onRematchRequested, onRematchWaiting, onRematchAccepted,
    };
  });

  useEffect(() => {
    const socket = io(SERVER_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("connect",    () => console.log("Socket connected:", socket.id));
    socket.on("disconnect", (r) => console.log("Socket disconnected:", r));

    socket.on("problem",           (d) => callbacksRef.current.onProblem?.(d));
    socket.on("start",             (d) => callbacksRef.current.onStart?.(d));
    socket.on("winner",            (d) => callbacksRef.current.onWinner?.(d));
    socket.on("result",            (d) => callbacksRef.current.onResult?.(d));
    socket.on("opponentLeft",      ()  => callbacksRef.current.onOpponentLeft?.());
    socket.on("opponentSubmitting",()  => callbacksRef.current.onOpponentSubmitting?.());
    socket.on("opponentResult",    (d) => callbacksRef.current.onOpponentResult?.(d));
    socket.on("timeout",           ()  => callbacksRef.current.onTimeout?.());
    socket.on("error",             (d) => callbacksRef.current.onError?.(d));
    socket.on("spectating",        (d) => callbacksRef.current.onSpectating?.(d));
    socket.on("rematchRequested",  ()  => callbacksRef.current.onRematchRequested?.());
    socket.on("rematchWaiting",    ()  => callbacksRef.current.onRematchWaiting?.());
    socket.on("rematchAccepted",   (d) => callbacksRef.current.onRematchAccepted?.(d));

    return () => socket.disconnect();
  }, []);

  const emit = (event, data) => {
    const s = socketRef.current;
    if (!s) return;
    if (s.connected) s.emit(event, data);
    else s.once("connect", () => s.emit(event, data));
  };

  return {
    emit,
    get id() { return socketRef.current?.id; },
  };
}
