import { createServer } from "node:http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { env } from "./env.js";

const app = createApp();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: env.WEB_ORIGIN,
    credentials: true
  }
});

io.on("connection", (socket) => {
  socket.emit("voice:speaking", {
    avatarState: "idle",
    message: "Assistant connected."
  });

  socket.on("chat:message", async (payload: { message?: string }) => {
    socket.emit("tool:thinking", { avatarState: "thinking" });
    socket.emit("chat:token", {
      token: "I am connected in scaffold mode. Add AI keys to enable live portfolio intelligence.",
      avatarState: "speaking"
    });
    socket.emit("chat:done", { avatarState: "idle", echo: payload?.message ?? "" });
  });
});

httpServer.listen(env.API_PORT, () => {
  console.log(`API listening on http://localhost:${env.API_PORT}`);
});
