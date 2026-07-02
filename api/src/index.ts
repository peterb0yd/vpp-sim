import { Hono } from "hono";
import { cors } from "hono/cors";
import { generateJson } from "./lib/openai";
import price from "./routes/signals/price";
import emissions from "./routes/signals/emissions";
import simulate from "./routes/simulate";

const app = new Hono();

const ALLOWED_CORS_ORIGINS = Bun.env.CORS_ORIGIN?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean) ?? ["http://localhost:3000", "https://localhost:3000"];

app.use(
    "*",
    cors({
        allowHeaders: ["Content-Type"],
        allowMethods: ["GET", "POST", "OPTIONS"],
        origin: ALLOWED_CORS_ORIGINS,
    }),
);

app.get("/", (c) => {
    return c.json({
        message: "VPP API",
    });
});

app.get("/health", (c) => {
    return c.json({
        status: "ok",
    });
});

app.route("/signals/price", price);
app.route("/signals/emissions", emissions);
app.route("/simulate", simulate);

export default {
    port: 8080,
    fetch: app.fetch,
};
