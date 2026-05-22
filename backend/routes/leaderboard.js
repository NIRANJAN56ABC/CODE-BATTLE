import { Router } from "express";
import Player from "../models/Player.js";
import Match from "../models/Match.js";

const router = Router();

// GET /api/leaderboard — top 10 players by wins
router.get("/leaderboard", async (_req, res) => {
  try {
    const players = await Player.find()
      .sort({ wins: -1, losses: 1 })
      .limit(10)
      .select("username wins losses draws");

    res.json(players.map((p, i) => ({
      rank:     i + 1,
      username: p.username,
      wins:     p.wins,
      losses:   p.losses,
      draws:    p.draws,
      total:    p.wins + p.losses + p.draws,
      winRate:  p.wins + p.losses + p.draws === 0
        ? 0
        : Math.round((p.wins / (p.wins + p.losses + p.draws)) * 100),
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/matches/recent — last 10 completed matches
router.get("/matches/recent", async (_req, res) => {
  try {
    const matches = await Match.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select("players winner problem duration outcome createdAt");
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
