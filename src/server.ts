import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
const httpServer = createServer(app);

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Socket server is running",
    time: new Date().toISOString(),
  });
});

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("🟢 Connected:", socket.id);

  // --- JOIN CHAT ---
  socket.on("join_chat", ({ chatId, userId }) => {
    socket.join(`chat-${chatId}`);
    socket.join(`user-${userId}`);

    console.log(`👤 User ${userId} joined chat ${chatId}`);
  });

  // Send message
  socket.on("send_message", async ({ chatId, senderId, receiverId, content }) => {
    try {
      // create message into database
      const message = await prisma.message.create({
        data: {
          chatId,
          senderId,
          receiverId,
          content,
        },
      });

      // emit information to chat, by chatId
      io.to(`chat-${chatId}`).emit("receive_message", message);
    } catch (err) {
      console.error("Send_message error:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 Disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🟢 Server running on port ${PORT}`);
});
