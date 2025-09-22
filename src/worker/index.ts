import { Hono } from "hono";
import chat from "./routes/chat";

const app = new Hono<{ Bindings: Env }>();

// Simple CORS middleware
app.use("*", async (c, next) => {
  await next();
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
});

app.route("/api/chat", chat);

export default app;
