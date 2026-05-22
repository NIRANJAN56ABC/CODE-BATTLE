import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import { connectRedis } from "./utils/redisClient.js";
import socketHandler from "./sockets/socketHandler.js";
import apiRoutes from "./routes/leaderboard.js";

dotenv.config();

const app = express();

const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api", apiRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: allowedOrigin },
});

await connectDB();
await connectRedis();

socketHandler(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
