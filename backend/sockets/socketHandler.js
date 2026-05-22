import redis from "../utils/redisClient.js";
import Problem from "../models/Problem.js";
import Player from "../models/Player.js";
import Match from "../models/Match.js";
import { checkSolution } from "../utils/checkSolution.js";

const ROOM_TTL      = 3600;
const MATCH_DURATION = 600;

// Difficulty progression order
const DIFF_ORDER = ["easy", "medium", "hard"];

const roomKey   = (id) => `room:${id}`;
const playerKey = (id) => `player:${id}`;

async function setPlayerRoom(socketId, roomId) {
  await redis.set(playerKey(socketId), roomId, { EX: ROOM_TTL });
}
async function getPlayerRoom(socketId) {
  return redis.get(playerKey(socketId));
}
async function delPlayerRoom(socketId) {
  await redis.del(playerKey(socketId));
}

/**
 * Upsert player stats in MongoDB.
 * outcome: "win" | "loss" | "draw"
 */
async function recordPlayerStat(username, outcome) {
  if (!username || username === "Player") return;
  const inc = outcome === "win"  ? { wins: 1 }
            : outcome === "loss" ? { losses: 1 }
            : { draws: 1 };
  await Player.findOneAndUpdate(
    { username },
    { $inc: inc },
    { upsert: true, returnDocument: "after" }
  );
}

/**
 * Save a completed match to MongoDB.
 */
async function recordMatch(room, winnerSocketId, outcome, startedAt) {
  const duration = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;
  const winnerPlayer = room.players.find((p) => p.id === winnerSocketId);
  await Match.create({
    roomId:   room.roomId || "unknown",
    players:  room.players.map((p) => ({ username: p.username, socketId: p.id })),
    winner:   winnerPlayer?.username || null,
    problem:  { title: room.problem?.title, difficulty: room.problem?.difficulty },
    duration,
    outcome,
  });
}

/**
 * Get next difficulty for progression mode.
 * If current difficulty is "hard", stay at "hard".
 */
function nextDifficulty(current) {
  const idx = DIFF_ORDER.indexOf(current);
  return DIFF_ORDER[Math.min(idx + 1, DIFF_ORDER.length - 1)];
}

export default function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // ─── JOIN ROOM ────────────────────────────────────────────────────────────
    socket.on("joinRoom", async ({ roomId, username, difficulty, spectate }) => {
      if (!roomId) { socket.emit("error", "No roomId provided"); return; }

      const safeUsername = (username || "Player").slice(0, 20);
      socket.join(roomId);

      // ── Spectator mode ──
      if (spectate) {
        const roomData = await redis.get(roomKey(roomId));
        if (!roomData) { socket.emit("error", "Room not found"); return; }
        const room = JSON.parse(roomData);
        socket.emit("spectating", { problem: room.problem, players: room.players, startedAt: room.startedAt });
        console.log(`[spectate] ${socket.id} watching room ${roomId}`);
        return;
      }

      // ── Normal join ──
      const query = difficulty && difficulty !== "any" ? { difficulty } : {};
      const [problem] = await Problem.aggregate([
        { $match: query },
        { $sample: { size: 1 } },
      ]);

      if (!problem) { socket.emit("error", "No problem found for that difficulty"); return; }

      const newRoom = {
        roomId,
        players:   [{ id: socket.id, username: safeUsername }],
        difficulty: difficulty || "any",
        problem,
        startedAt:  null,
        round:      1,
      };

      const created = await redis.set(
        roomKey(roomId),
        JSON.stringify(newRoom),
        { EX: ROOM_TTL, NX: true }
      );

      console.log(`[join] socket=${socket.id} roomId=${roomId} created=${!!created}`);

      if (created) {
        await setPlayerRoom(socket.id, roomId);
        socket.emit("problem", problem);
        return;
      }

      const roomData = await redis.get(roomKey(roomId));
      if (!roomData) { socket.emit("error", "Room expired, please try again"); return; }

      const room = JSON.parse(roomData);

      // Reconnection
      const existing = room.players.find((p) => p.id === socket.id);
      if (existing) {
        await setPlayerRoom(socket.id, roomId);
        socket.emit("problem", room.problem);
        if (room.players.length >= 2) {
          socket.emit("start", { players: room.players, startedAt: room.startedAt, round: room.round });
        }
        return;
      }

      // Room full
      if (room.players.length >= 2) { socket.emit("error", "Room is full"); return; }

      // Second player joins
      room.players.push({ id: socket.id, username: safeUsername });
      room.startedAt = Date.now();
      await redis.set(roomKey(roomId), JSON.stringify(room), { EX: ROOM_TTL });
      await setPlayerRoom(socket.id, roomId);

      socket.emit("problem", room.problem);

      io.to(roomId).emit("start", {
        players:   room.players,
        startedAt: room.startedAt,
        round:     room.round || 1,
      });

      scheduleTimeout(io, roomId, room.startedAt);
    });

    // ─── SUBMIT CODE ─────────────────────────────────────────────────────────
    socket.on("submitCode", async ({ roomId, code }) => {
      if (!roomId) { socket.emit("result", "ERROR"); return; }

      const roomData = await redis.get(roomKey(roomId));
      if (!roomData) { socket.emit("result", "ERROR"); return; }

      const room = JSON.parse(roomData);
      if (!room?.problem) { socket.emit("result", "ERROR"); return; }

      socket.to(roomId).emit("opponentSubmitting");

      const result = checkSolution(code, room.problem.testCases);

      if (result === "Accepted") {
        const winnerPlayer  = room.players.find((p) => p.id === socket.id);
        const loserPlayer   = room.players.find((p) => p.id !== socket.id);
        const duration      = room.startedAt ? Math.floor((Date.now() - room.startedAt) / 1000) : 0;

        // Save stats
        await recordPlayerStat(winnerPlayer?.username, "win");
        await recordPlayerStat(loserPlayer?.username, "loss");
        await recordMatch(room, socket.id, "winner", room.startedAt);

        await redis.del(roomKey(roomId));
        for (const p of room.players) await delPlayerRoom(p.id);

        io.to(roomId).emit("winner", {
          winnerId:   socket.id,
          username:   winnerPlayer?.username,
          duration,
          problem:    { title: room.problem.title, difficulty: room.problem.difficulty },
          nextDiff:   nextDifficulty(room.problem.difficulty),
          round:      room.round || 1,
        });
      } else {
        socket.emit("result", result);
        socket.to(roomId).emit("opponentResult", result);
      }
    });

    // ─── REMATCH ─────────────────────────────────────────────────────────────
    socket.on("requestRematch", async ({ roomId, progression }) => {
      const roomData = await redis.get(`rematch:${roomId}`);

      if (!roomData) {
        // First player to request — store it
        await redis.set(`rematch:${roomId}`, JSON.stringify({ requestedBy: socket.id, progression }), { EX: 120 });
        socket.to(roomId).emit("rematchRequested");
        socket.emit("rematchWaiting");
      } else {
        // Second player accepts — create new room with same ID
        const rematch = JSON.parse(roomData);
        await redis.del(`rematch:${roomId}`);

        // Determine difficulty for next round
        const prevRoomData = await redis.get(`prevroom:${roomId}`);
        let difficulty = "any";
        let round = 1;

        if (prevRoomData) {
          const prev = JSON.parse(prevRoomData);
          round = (prev.round || 1) + 1;
          difficulty = progression ? nextDifficulty(prev.problem?.difficulty || "easy") : prev.difficulty;
        }

        io.to(roomId).emit("rematchAccepted", { roomId, difficulty, round });
      }
    });

    // Store room info briefly for rematch reference
    socket.on("storeRoomRef", async ({ roomId, problem, difficulty, round }) => {
      await redis.set(`prevroom:${roomId}`, JSON.stringify({ problem, difficulty, round }), { EX: 300 });
    });

    // ─── DISCONNECT ───────────────────────────────────────────────────────────
    socket.on("disconnect", async () => {
      console.log("User disconnected:", socket.id);

      const roomId = await getPlayerRoom(socket.id);
      if (!roomId) return;

      await delPlayerRoom(socket.id);

      const roomData = await redis.get(roomKey(roomId));
      if (!roomData) return;

      const room = JSON.parse(roomData);
      const disconnectedPlayer = room.players.find((p) => p.id === socket.id);
      room.players = room.players.filter((p) => p.id !== socket.id);

      if (room.players.length === 0) {
        await redis.del(roomKey(roomId));
      } else {
        // Record forfeit if match was in progress
        if (room.startedAt) {
          const winner = room.players[0];
          await recordPlayerStat(winner.username, "win");
          await recordPlayerStat(disconnectedPlayer?.username, "loss");
          await recordMatch(room, winner.id, "forfeit", room.startedAt);
        }
        await redis.set(roomKey(roomId), JSON.stringify(room), { EX: ROOM_TTL });
        io.to(roomId).emit("opponentLeft");
      }
    });
  });
}

function scheduleTimeout(io, roomId, startedAt) {
  const elapsed   = Math.floor((Date.now() - startedAt) / 1000);
  const remaining = Math.max(0, MATCH_DURATION - elapsed);

  setTimeout(async () => {
    const roomData = await redis.get(roomKey(roomId));
    if (!roomData) return;

    const room = JSON.parse(roomData);
    await redis.del(roomKey(roomId));
    for (const p of room.players) await redis.del(playerKey(p.id));

    // Record draw
    for (const p of room.players) await recordPlayerStat(p.username, "draw");
    await recordMatch(room, null, "timeout", startedAt);

    io.to(roomId).emit("timeout");
  }, remaining * 1000);
}
