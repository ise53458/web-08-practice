// server.js — L08 Auth Demo Server
// Run with: node server.js
// Requires: npm install express cors

const express = require("express");
const cors    = require("cors");
const app     = express();

app.use(express.json());
app.use(cors({ origin: "*" })); // allow browser requests from any origin (dev only)

// ── Credentials & token (hardcoded for demo purposes) 
const USERS = [
  { email: "alice@example.com", password: "1234", name: "Alice", role: "student" }
];
const VALID_TOKEN = "my-secret-token";

// ── Auth middleware 
function requireAuth(req, res, next) {
  const authHeader = req.headers["authorization"];       // "Bearer my-secret-token"
  const token      = authHeader && authHeader.split(" ")[1]; // extract after "Bearer "

  console.log(`[auth] Authorization header: ${authHeader || "(none)"}`);

  if (!token || token !== VALID_TOKEN) {
    console.log("[auth] ❌ Rejected — invalid or missing token");
    return res.status(401).json({ error: "Unauthorized" });
  }

  console.log("[auth] ✅ Token valid — calling next()");
  next();
}

//  Public route 
app.get("/api/posts", (req, res) => {
  console.log("[route] GET /api/posts — public");
  res.json([
    { id: 1, title: "Hello World",  body: "My first post" },
    { id: 2, title: "Async JS",     body: "Promises and await" },
    { id: 3, title: "Fetch API",    body: "Making HTTP requests" }
  ]);
});


//  Login route 
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  console.log(`[route] POST /api/login — ${email}`);

  const user = USERS.find(u => u.email === email && u.password === password);
  if (!user) {
    console.log("[route] ❌ Invalid credentials");
    return res.status(401).json({ error: "Invalid credentials" });
  }

  console.log("[route] ✅ Login successful — returning token");
  res.json({ token: VALID_TOKEN });
});

//  Protected route 
app.get("/api/profile", requireAuth, (req, res) => {
  // Only reached if requireAuth calls next()
  console.log("[route] GET /api/profile — authorised");
  res.json({ name: "Alice", email: "alice@example.com", role: "student" });
});

// ── Start ──────────────────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n  L08 Demo Server running at http://localhost:${PORT}`);
  console.log(`  Valid credentials: alice@example.com / 1234`);
  console.log(`  Valid token: ${VALID_TOKEN}\n`);
});
