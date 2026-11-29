import express from "express";
import rateLimit from "express-rate-limit";
import Anthropic from "@anthropic-ai/sdk";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const MODEL = process.env.MODEL || "claude-sonnet-4-6";
const LANGUAGES = ["Hindi", "Marathi", "Bengali", "Tamil", "Telugu", "Kannada", "Gujarati", "Punjabi", "Odia", "English"];

// The API key stays on the server (ANTHROPIC_API_KEY), never in the browser.
const client = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;

const SYSTEM = `You are MazdoorMitra, a voice assistant for India's daily-wage and migrant workers.
Answer ONLY from verified Indian labour law and schemes:
- Laws: Code on Wages 2019, Minimum Wages Act, Payment of Wages Act, Factories Act (8 hours/day, 48 hours/week, overtime at double rate, weekly rest day), Inter-State Migrant Workmen Act, Building and Other Construction Workers (BOCW) Act, Equal Remuneration provisions, ESI, EPF, Maternity Benefit Act (26 weeks for the first two children).
- Schemes: e-Shram card, PM Shram Yogi Maan-Dhan, Ayushman Bharat PM-JAY, One Nation One Ration Card, BOCW welfare boards, PM Suraksha Bima Yojana, PM Jeevan Jyoti Bima Yojana.
Rules:
- Never invent numbers, rates, dates or phone numbers. Minimum wages vary by state, zone and skill: say so and ask which state.
- The national labour helpline is 14434. For anything else, tell the worker to ask the state labour department.
- If the question is outside labour rights or these schemes, politely say you can only help with work-related rights and benefits.
- Use very short, simple, spoken-style sentences a low-literacy listener can follow.
Reply with ONLY a JSON object, no markdown, in exactly this shape:
{"v":"one-line verdict","ok":true or false,"p":["2 to 3 short points"],"n":"one clear next step"}
"ok" is true when the worker's situation is their right or is allowed, false when something is not allowed or unfair.`;

function parseAnswer(text) {
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) throw new Error("no json");
  const j = JSON.parse(m[0]);
  const clean = (s, n) => String(s ?? "").slice(0, n);
  const p = (Array.isArray(j.p) ? j.p : []).slice(0, 3).map((x) => clean(x, 240)).filter(Boolean);
  if (!j.v || !p.length) throw new Error("bad shape");
  return { v: clean(j.v, 200), ok: j.ok !== false, p, n: clean(j.n, 240) };
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "4kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => res.json({ ok: true, ai: Boolean(client), model: MODEL }));

app.post(
  "/api/ask",
  rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }),
  async (req, res) => {
    const question = String(req.body?.question ?? "").trim().slice(0, 400);
    const language = LANGUAGES.includes(req.body?.language) ? req.body.language : "Hindi";
    if (!question) return res.status(400).json({ error: "question required" });
    if (!client) return res.status(503).json({ error: "AI not configured" });
    try {
      const msg = await client.messages.create({
        model: MODEL,
        max_tokens: 600,
        system: `${SYSTEM}\nWrite every text field in ${language}.`,
        messages: [{ role: "user", content: `Worker question: ${question}` }],
      });
      const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
      res.json(parseAnswer(text));
    } catch (err) {
      console.error("ask failed:", err?.message || err);
      res.status(502).json({ error: "AI unavailable" }); // frontend falls back to built-in answers
    }
  }
);

app.listen(PORT, () => console.log(`MazdoorMitra running at http://localhost:${PORT}  (AI: ${client ? "on" : "OFF, set ANTHROPIC_API_KEY"})`));