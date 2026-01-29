import express from "express";
import dotenv from "dotenv";
import path from "path";
import session from "express-session";
import { fileURLToPath } from "url";
import Groq from "groq-sdk";
// import { Ai } from '@cloudflare/ai';
import fetch from "node-fetch";
import connectDB from "./config/db.js";
import historyRoutes from "./routes/historyRoutes.js";
import History from "./models/History.js";

dotenv.config();
connectDB();


// const  = new Ai(...)
// ai.run(...)

console.log("CF ACCOUNT:", process.env.CLOUDFLARE_ACCOUNT_ID);
console.log("CF TOKEN EXISTS:", !!process.env.CLOUDFLARE_API_TOKEN);



// --------------------------------------------------
// App init (MUST be before app.use)
// --------------------------------------------------
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

// --------------------------------------------------
// Path helpers
// --------------------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --------------------------------------------------
// Middleware
// --------------------------------------------------
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "mediamind-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
    },
  })
);

// --------------------------------------------------
// Static assets
// --------------------------------------------------
app.use(
  "/assets",
  express.static(path.join(__dirname, "..", "frontend", "assets"))
);

// Block direct HTML access
app.use((req, res, next) => {
  if (req.path.endsWith(".html")) {
    return res.status(403).send("Forbidden");
  }
  next();
});

// --------------------------------------------------
// Routes
// --------------------------------------------------
app.use("/api/history", historyRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "login.html"));
  // console.log("SESSION IN GENERATE:", req.session);



});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "signup.html"));
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false });
  }

  req.session.loggedIn = true;
  req.session.email = username;

  console.log("SESSION AFTER LOGIN:", req.session);
  res.json({ success: true });
});

app.get("/home", (req, res) => {
  if (!req.session.loggedIn) {
    return res.redirect("/");
  }

  res.sendFile(path.join(__dirname, "..", "frontend", "home.html"));
});

// --------------------------------------------------
// Groq AI
// --------------------------------------------------
const groq = new Groq({
  apiKey: process
.env.GROQ_API_KEY,
});

console.log("🚀 USING MODEL: llama-3.1-8b-instant");

app.post("/api/generate", async (req, res) => {
  console.log("SESSION IN GENERATE:", req.session);

  if (!req.session.loggedIn) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Prompt missing" });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You are a helpful AI assistant." },
        { role: "user", content: prompt },
      ],
    });

    const result = completion.choices[0].message.content;

    await History.create({
      email: req.session.email,
      prompt,
      response: result,
    });

    res.json({ result });
  } catch (err) {
    console.error("🔥 GROQ ERROR:", err);
    res.status(500).json({ error: "Failed to generate content" });
  }
});

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;

app.post("/api/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/run/@cf/stabilityai/stable-diffusion-xl-base-1.0`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      return res.status(500).json({ error: text });
    }

    const buffer = await response.arrayBuffer();
    const base64Image = Buffer.from(buffer).toString("base64");

    res.json({
      image: `data:image/png;base64,${base64Image}`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Image generation failed" });
  }
});


app.get("/history", (req, res) => {
  if (!req.session.loggedIn) {
    return res.redirect("/");
  }

  res.sendFile(path.join(__dirname, "..", "frontend", "history.html"));
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.sendStatus(200);
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});