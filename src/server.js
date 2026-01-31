import express from "express";
import { config } from "dotenv";
import {
  connectToDatabase,
  disconnectFromDatabase,
} from "./config/database.js";

//import routes
import vocabRoutes from "./routes/vocabRoutes.js";

config();
const app = express();

//API
app.use("/api/vocab", vocabRoutes);

const PORT = process.env.PORT || 5002;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disconnectFromDatabase();
  process.exit(1);
});

process.on("unhandledRejection", async (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  server.close(async () => {
    await disconnectFromDatabase();
    process.exit(1);
  });
});

process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(async () => {
    await disconnectFromDatabase();
    //console.log("Process terminated");
    process.exit(0);
  });
});

//AUTH - sign-in, signup
//VOCAB - vocab
//USER
