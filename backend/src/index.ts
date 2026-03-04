import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";

import { connectDB } from "./config/db";
import { SocketService } from "../src/service/socketService/socket.service";

import userRoutes from "../src/routes/userRouters/user.router";
import authRoutes from "../src/routes/authRouter/auth.router";
import departmentRoutes from "../src/routes/departmentRouters/department.router";
import teamRoutes from "../src/routes/teamRouter/team.router";
import taskRoutes from "../src/routes/taskRouter/task.router";
import activityRoutes from "../src/routes/activityRouter/activity.router";

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Root Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/activity", activityRoutes); // ✅ ADD THIS
// ✅ Create HTTP server
const server = http.createServer(app);

// ✅ Initialize Socket
SocketService.init(server);

// Port
const PORT = process.env.PORT || 5000;

// ✅ Listen using server, NOT app
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
