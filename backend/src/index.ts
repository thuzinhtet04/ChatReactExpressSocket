import { connectDB } from "./lib/db";
import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route";
import messageRoutes from "./routes/message.route";
import cors from "cors";
import cookieParser from "cookie-parser";
import { app, server } from "./lib/socket";

dotenv.config();
const PORT = process.env.PORT;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api", (req: Request, res: Response) => {
  res.send("Hello from TypeScript Express!");
});
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  connectDB();
});
