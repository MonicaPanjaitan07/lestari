import { pipeline, redisReady } from "@/lib/redis";

// Ruang Sapa — ruang obrolan pribadi antara pengunjung dan Lestari.
// Setiap pengunjung punya ID acak (disimpan di browsernya). Pesan disimpan di Upstash Redis:
//   room:m:<id>     → daftar pesan (JSON)  { f: "v" | "l", x: teks, t: waktu, k: topik }
//   room:meta:<id>  → nama, topik, pesan terakhir, jumlah belum dibaca, waktu dibaca
//   room:list       → semua ruang, diurutkan dari pesan terbaru
// GET  ?id=…  → isi obrolan milik pengunjung itu (+ total pesan yang pernah masuk)
// POST        → pengunjung mengirim pesan

export const dynamic = "force-dynamic";

const TOPICS = ["project", "intern", "hi", "ask"];
const MAX_TEXT = 1000;
const MAX_THREAD = 300;
const LIMIT_PER_HOUR = 20;
const validId = (id) => typeof id === "string" && /^[a-z0-9]{16,40}$/.test(id);

async function hash(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const parse = (list) => (list || []).map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean);

export async function GET(req) {
  if (!redisReady()) return json({ configured: false, msgs: [] });
  const id = new URL(req.url).searchParams.get("id");
  if (!validId(id)) {
    const [total] = await pipeline([["GET", "room:total"]]);
    return json({ configured: true, msgs: [], total: Number(total || 0) });
  }
  const [list, readAt, total] = await pipeline([
    ["LRANGE", `room:m:${id}`, 0, -1],
    ["HGET", `room:meta:${id}`, "readAt"],
    ["GET", "room:total"],
  ]);
  return json({ configured: true, msgs: parse(list), readAt: Number(readAt || 0), total: Number(total || 0) });
}

export async function POST(req) {
  if (!redisReady()) return json({ ok: false, reason: "not-configured" }, 503);
  let body = {};
  try { body = await req.json(); } catch {}
  if (body.website) return json({ ok: true }); // jebakan bot

  const id = body.id;
  const text = String(body.text || "").replace(/\r/g, "").trim().slice(0, MAX_TEXT);
  const name = String(body.name || "").replace(/\s+/g, " ").trim().slice(0, 40);
  const topic = TOPICS.includes(body.topic) ? body.topic : "hi";
  if (!validId(id) || !text) return json({ ok: false, reason: "invalid" }, 400);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "0";
  const rl = `room:rl:${await hash(ip)}`;
  const [, count] = await pipeline([["SET", rl, 0, "EX", 3600, "NX"], ["INCR", rl]]);
  if (Number(count) > LIMIT_PER_HOUR) return json({ ok: false, reason: "limit" }, 429);

  const now = Date.now();
  const msg = { f: "v", x: text, t: now, k: topic };
  const meta = ["HSET", `room:meta:${id}`, "topic", topic, "last", text.slice(0, 140), "lastAt", now, "lastFrom", "v"];
  if (name) meta.push("name", name);
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();
  if (country) meta.push("cc", country);

  const [, , , , , , list] = await pipeline([
    ["RPUSH", `room:m:${id}`, JSON.stringify(msg)],
    ["LTRIM", `room:m:${id}`, -MAX_THREAD, -1],
    meta,
    ["HINCRBY", `room:meta:${id}`, "unread", 1],
    ["ZADD", "room:list", now, id],
    ["INCR", "room:total"],
    ["LRANGE", `room:m:${id}`, 0, -1],
  ]);

  // Opsional: kabari Lestari lewat WhatsApp (CallMeBot), kalau env-nya sudah diisi di Vercel.
  const phone = process.env.CALLMEBOT_PHONE;
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (phone && apikey) {
    const note = `💬 Pesan baru di Ruang Sapa${name ? ` dari ${name}` : ""}:\n\n${text}`;
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(note)}&apikey=${encodeURIComponent(apikey)}`;
    try { await fetch(url, { cache: "no-store" }); } catch {}
  }

  return json({ ok: true, msgs: parse(list) });
}
