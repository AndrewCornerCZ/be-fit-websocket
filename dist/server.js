"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_1 = require("socket.io");
const http_1 = __importDefault(require("http"));
const prisma_1 = require("./prisma");
const httpServer = http_1.default.createServer();
const io = new socket_io_1.Server(httpServer, {
    cors: {
        origin: process.env.CLIENT_URL,
        credentials: true,
    },
});
io.on("connection", (socket) => {
    console.log("Connected:", socket.id);
    socket.on("join", (userId) => {
        socket.join(`user-${userId}`);
    });
    socket.on("send_message", async ({ senderId, receiverId, content, chatId }) => {
        const message = await prisma_1.prisma.message.create({
            data: { senderId, receiverId, content, chatId },
        });
        io.to(`user-${senderId}`).emit("receive_message", message);
        io.to(`user-${receiverId}`).emit("receive_message", message);
    });
    socket.on("disconnect", () => {
        console.log("Disconnected:", socket.id);
    });
});
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
    console.log(`🟢 Socket server running on port ${PORT}`);
});
