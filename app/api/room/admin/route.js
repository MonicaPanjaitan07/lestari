import { pipeline, redisReady } from "@/lib/redis";

// Kotak masuk Ruang Sapa — khusus Lestari.
// Dilindungi kata sandi dari env INBOX_KEY (diisi sendiri di Vercel → Settings → Environment Variables).
// GET        → daftar semua ruang obrolan
// GET ?id=…  → isi satu obrolan (sekalian ditandai sudah dibaca)
// POST       → kirim balasan { id, text }
// DELETE ?id → hapus satu obrolan

export const dynamic = "force-dynamic";

const validId = (id) => typeof id === "string" && /^[a-z0-9]{16,40}$/.test(id);
const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const parse = (list) => (list || []).map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean);
const toObj = (arr) => { const o = {}; for (let i = 0; i < (arr || []).length; i += 2) o[arr[i]] = arr[i + 1]; return o; };

function guard(req) {
  const key = process.env.INBOX_KEY;
  if (!key) return json({ ok: false, reason: "no-key" }, 503);
  if (!redisReady()) return json({ ok: false, reason: "not-configured" }, 503);
  if ((req.headers.get("x-inbox-key") || "") !== key) return json({ ok: false, reason: "denied" }, 401);
  return null;
}

export async function GET(req) {
  const bad = guard(req); if (bad) return bad;
  const id = new URL(req.url).searchParams.get("id");
  if (validId(id)) {
    const now = Date.now();
    const [list, meta] = await pipeline([
      ["LRANGE", `room:m:${id}`, 0, -1],
      ["HGETALL", `room:meta:${id}`],
      ["HSET", `room:meta:${id}`, "unread", 0, "readAt", now],
    ]);
    return json({ ok: true, msgs: parse(list), meta: toObj(meta) });
  }
  const ids = (await pipeline([["ZREVRANGE", "room:list", 0, 199]]))[0] || [];
  const metas = ids.length ? await pipeline(ids.map((r) => ["HGETALL", `room:meta:${r}`])) : [];
  const rooms = ids.map((r, i) => ({ id: r, ...toObj(metas[i]) }));
  return json({ ok: true, rooms });
}

export async function POST(req) {
  const bad = guard(req); if (bad) return bad;
  let body = {};
  try { body = await req.json(); } catch {}
  const text = String(body.text || "").replace(/\r/g, "").trim().slice(0, 2000);
  if (!validId(body.id) || !text) return json({ ok: false, reason: "invalid" }, 400);
  const now = Date.now();
  const [, , , list] = await pipeline([
    ["RPUSH", `room:m:${body.id}`, JSON.stringify({ f: "l", x: text, t: now })],
    ["HSET", `room:meta:${body.id}`, "last", text.slice(0, 140), "lastAt", now, "lastFrom", "l", "unread", 0, "readAt", now],
    ["ZADD", "room:list", now, body.id],
    ["LRANGE", `room:m:${body.id}`, 0, -1],
  ]);
  return json({ ok: true, msgs: parse(list) });
}

export async function DELETE(req) {
  const bad = guard(req); if (bad) return bad;
  const id = new URL(req.url).searchParams.get("id");
  if (!validId(id)) return json({ ok: false, reason: "invalid" }, 400);
  await pipeline([["DEL", `room:m:${id}`], ["DEL", `room:meta:${id}`], ["ZREM", "room:list", id]]);
  return json({ ok: true });
}
