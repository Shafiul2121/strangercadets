const http = require("http"), fs = require("fs"), path = require("path");
const { WebSocketServer } = require("ws");
const PORT = process.env.PORT || 3000;
const ADMIN = process.env.ADMIN_TOKEN || "";    // password for /admin/reports

const rootIndex = path.join(__dirname, "index.html");
const publicIndex = path.join(__dirname, "public", "index.html");
const indexPath = fs.existsSync(rootIndex) ? rootIndex : publicIndex;
const INDEX = fs.readFileSync(indexPath);

const REPORTS_FILE = process.env.REPORTS_FILE || path.join(__dirname, "reports.jsonl");

const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/healthz") { res.writeHead(200); return res.end("ok"); }
  if (u.pathname === "/admin/reports") {
    if (!ADMIN || u.searchParams.get("token") !== ADMIN) { res.writeHead(403); return res.end("Forbidden"); }
    let out = "[]";
    try {
      const lines = fs.readFileSync(REPORTS_FILE, "utf8").trim().split("\n").filter(Boolean);
      out = "[" + lines.join(",") + "]";
    } catch (e) {}
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    return res.end(out);
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(INDEX);
});

const wss = new WebSocketServer({ server, maxPayload: 2048 });
const queues = { adult: [] };            // 18+ only: everyone is matched from this one queue
const bans = new Map();                  // ip -> banned until (ms)
const animals = ["Falcon", "Eagle", "Cobra", "Tiger", "Hawk", "Wolf", "Viper", "Lion", "Panther", "Jaguar"];
let nextId = 1;

const ipOf = req => (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
const send = (s, o) => { if (s && s.readyState === 1) s.send(JSON.stringify(o)); };
function online() {
  const n = [...wss.clients].filter(c => c.ready).length;
  wss.clients.forEach(c => send(c, { t: "online", n }));
}
function leave(s) {
  for (const k in queues) queues[k] = queues[k].filter(x => x !== s);
  const p = s.partner; s.partner = null;
  if (p) { p.partner = null; send(p, { t: "left" }); }
}
function match(s) {
  const q = queues[s.group];
  if (!q) return;
  const i = q.findIndex(o => o !== s && !s.blocked.has(o.id) && !o.blocked.has(s.id));
  if (i < 0) { if (!q.includes(s)) q.push(s); return send(s, { t: "wait" }); }
  const o = q.splice(i, 1)[0];
  s.partner = o; o.partner = s; s.log = o.log = [];
  send(s, { t: "matched", me: s.name, them: o.name });
  send(o, { t: "matched", me: o.name, them: s.name });
}

wss.on("connection", (s, req) => {
  Object.assign(s, { ip: ipOf(req), id: nextId++, blocked: new Set(), last: 0, ready: false, alive: true, partner: null, reports: 0 });
  s.on("pong", () => { s.alive = true; });
  s.on("message", raw => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (m.t === "join" && !s.ready) {
      if ((bans.get(s.ip) || 0) > Date.now()) return send(s, { t: "err", m: "You have been blocked after reports from other cadets." });
      s.group = "adult";   // the site is 18+ only, so everyone joins the adult queue
      s.name = "Cadet " + animals[Math.floor(Math.random() * animals.length)] + "-" + (10 + Math.floor(Math.random() * 90));
      s.ready = true; online(); match(s);
    } else if (!s.ready) { return; }
    else if (m.t === "next") { leave(s); match(s); }
    else if (m.t === "msg" && s.partner && typeof m.x === "string") {
      const x = m.x.trim().slice(0, 500), now = Date.now();
      if (!x || now - s.last < 500) return;
      s.last = now;
      if (/https?:|www\.|\.com\b|\.net\b|\.xyz\b|(\d[\s-]*){8,}/i.test(x))
        return send(s, { t: "sys", m: "Links and phone numbers can’t be sent. Stay safe." });
      s.log.push({ from: s.name, x, at: now }); if (s.log.length > 200) s.log.shift();
      send(s.partner, { t: "msg", x });
    }
    else if (m.t === "block" && s.partner) { s.blocked.add(s.partner.id); leave(s); match(s); }
    else if (m.t === "report" && s.partner) {
      const o = s.partner;
      fs.appendFile(REPORTS_FILE, JSON.stringify({ at: new Date().toISOString(), reporter: s.name, reported: o.name,
        reportedIp: o.ip, group: s.group, reason: String(m.r || "").slice(0, 40), log: s.log.slice(-30) }) + "\n", () => {});
      if (++o.reports >= 3) { bans.set(o.ip, Date.now() + 864e5); send(o, { t: "err", m: "You have been blocked." }); o.close(); }
      s.blocked.add(o.id); leave(s); match(s);
    }
  });
  s.on("close", () => { leave(s); online(); });
});
setInterval(() => wss.clients.forEach(c => { if (!c.alive) return c.terminate(); c.alive = false; c.ping(); }), 30000);
server.listen(PORT, () => console.log("Stranger Cadets running on port " + PORT));
