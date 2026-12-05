"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Inbox as InboxIcon, Lock, RefreshCw, SendHorizontal, Trash2, LogOut } from "lucide-react";

// Kotak masuk Ruang Sapa — halaman khusus Lestari di /inbox.
// Kata sandinya sama dengan env INBOX_KEY di Vercel; disimpan di browser ini supaya tidak perlu login ulang.

const TOPIC = { project: "Proyek", intern: "Magang", hi: "Say hi", ask: "Tanya" };
const keyStore = {
  get: () => { try { return localStorage.getItem("inbox:key") || ""; } catch { return ""; } },
  set: (v) => { try { v ? localStorage.setItem("inbox:key", v) : localStorage.removeItem("inbox:key"); } catch {} },
};
const when = (t) => {
  const d = new Date(Number(t));
  const today = new Date().toDateString() === d.toDateString();
  return today ? d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
};
const flag = (cc) => (cc && cc.length === 2 ? String.fromCodePoint(...[...cc.toUpperCase()].map((ch) => 127397 + ch.charCodeAt(0))) : "");

export default function Inbox() {
  const [key, setKey] = useState("");
  const [draftKey, setDraftKey] = useState("");
  const [state, setState] = useState("idle"); // idle | loading | in | denied | no-key | off
  const [rooms, setRooms] = useState([]);
  const [open, setOpen] = useState(null);
  const [thread, setThread] = useState([]);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const body = useRef(null);

  const api = (path, opt = {}, k = key) => fetch(path, { ...opt, cache: "no-store", headers: { ...(opt.headers || {}), "x-inbox-key": k, "Content-Type": "application/json" } });

  const loadRooms = async (k = key) => {
    setState((s) => (s === "in" ? s : "loading"));
    try {
      const r = await api("/api/room/admin", {}, k);
      const d = await r.json().catch(() => ({}));
      if (r.status === 401) { setState("denied"); keyStore.set(""); return; }
      if (d.reason === "no-key") { setState("no-key"); return; }
      if (!r.ok) { setState("off"); return; }
      setRooms(d.rooms || []); setState("in"); setKey(k); keyStore.set(k);
    } catch { setState("off"); }
  };

  useEffect(() => { const k = keyStore.get(); if (k) loadRooms(k); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (state !== "in") return;
    const iv = setInterval(() => { if (document.visibilityState === "visible") loadRooms(); }, 30000);
    return () => clearInterval(iv);
  }, [state, key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [thread.length, open]);

  const openRoom = async (room) => {
    setOpen(room); setThread([]);
    const d = await api(`/api/room/admin?id=${room.id}`).then((r) => r.json()).catch(() => ({}));
    setThread(d.msgs || []);
    setRooms((rs) => rs.map((x) => (x.id === room.id ? { ...x, unread: "0" } : x)));
  };

  const send = async () => {
    const text = reply.trim();
    if (!text || !open || busy) return;
    setBusy(true);
    const d = await api("/api/room/admin", { method: "POST", body: JSON.stringify({ id: open.id, text }) }).then((r) => r.json()).catch(() => ({}));
    setBusy(false);
    if (d.ok) { setThread(d.msgs || []); setReply(""); loadRooms(); }
  };

  const remove = async () => {
    if (!open || !window.confirm(`Hapus obrolan dengan ${open.name || "pengunjung ini"}? Tidak bisa dikembalikan.`)) return;
    await api(`/api/room/admin?id=${open.id}`, { method: "DELETE" });
    setOpen(null); setThread([]); loadRooms();
  };

  if (state !== "in") {
    return (
      <main className="inbox-login">
        <form onSubmit={(e) => { e.preventDefault(); if (draftKey.trim()) loadRooms(draftKey.trim()); }}>
          <span className="sapa-logo big"><InboxIcon size={22} /></span>
          <h1>Kotak Masuk Ruang Sapa</h1>
          <p className="muted">Khusus Lestari. Masukkan kata sandi inbox.</p>
          <input type="password" value={draftKey} onChange={(e) => setDraftKey(e.target.value)} placeholder="Kata sandi" autoFocus autoComplete="current-password" />
          <button className="btn solid" type="submit" disabled={state === "loading"}><Lock size={14} /> {state === "loading" ? "Memeriksa..." : "Masuk"}</button>
          {state === "denied" && <p className="sapa-err">Kata sandinya salah.</p>}
          {state === "no-key" && <p className="sapa-err">INBOX_KEY belum diisi di Vercel → Settings → Environment Variables. Setelah diisi, lakukan Redeploy.</p>}
          {state === "off" && <p className="sapa-err">Penyimpanan belum tersambung atau server sedang bermasalah.</p>}
          <a className="inbox-back" href="/"><ArrowLeft size={14} /> Kembali ke portofolio</a>
        </form>
      </main>
    );
  }

  const unread = rooms.reduce((n, r) => n + Number(r.unread || 0), 0);
  return (
    <main className={`inbox${open ? " has-open" : ""}`}>
      <aside className="inbox-list">
        <header>
          <div><strong>Kotak Masuk</strong><small>{rooms.length} obrolan · {unread} belum dibaca</small></div>
          <button className="icon-btn" onClick={() => loadRooms()} aria-label="Muat ulang"><RefreshCw size={16} /></button>
          <button className="icon-btn" onClick={() => { keyStore.set(""); setKey(""); setState("idle"); }} aria-label="Keluar"><LogOut size={16} /></button>
        </header>
        {rooms.length === 0 && <p className="muted inbox-empty">Belum ada pesan masuk. Nanti muncul di sini.</p>}
        {rooms.map((r) => (
          <button key={r.id} className={`inbox-row${open?.id === r.id ? " on" : ""}${Number(r.unread) > 0 ? " new" : ""}`} onClick={() => openRoom(r)}>
            <span className="inbox-ava">{(r.name || "?").slice(0, 1).toUpperCase()}</span>
            <span className="inbox-txt">
              <b>{r.name || "Tanpa nama"} {flag(r.cc)}</b>
              <small>{r.lastFrom === "l" ? "Kamu: " : ""}{r.last}</small>
            </span>
            <span className="inbox-side">
              <time>{r.lastAt ? when(r.lastAt) : ""}</time>
              {Number(r.unread) > 0 ? <i>{r.unread}</i> : <em className={`tp-${r.topic}`}>{TOPIC[r.topic] || ""}</em>}
            </span>
          </button>
        ))}
      </aside>

      <section className="inbox-thread">
        {!open ? (
          <div className="inbox-pick muted"><InboxIcon size={28} /> Pilih obrolan di sebelah kiri.</div>
        ) : (
          <>
            <header>
              <button className="icon-btn inbox-backbtn" onClick={() => setOpen(null)} aria-label="Kembali"><ArrowLeft size={16} /></button>
              <span className="inbox-ava">{(open.name || "?").slice(0, 1).toUpperCase()}</span>
              <div><strong>{open.name || "Tanpa nama"} {flag(open.cc)}</strong><small>Topik: {TOPIC[open.topic] || "-"}</small></div>
              <button className="icon-btn" onClick={remove} aria-label="Hapus obrolan"><Trash2 size={16} /></button>
            </header>
            <div className="chat-body" ref={body}>
              {thread.map((m, i) => (
                <div key={i} className={`bubble ${m.f === "l" ? "me" : "me-not"}`}>
                  <span>{m.x}</span><time>{when(m.t)}</time>
                </div>
              ))}
            </div>
            <form className="sapa-compose" onSubmit={(e) => { e.preventDefault(); send(); }}>
              <div className="sapa-bar">
                <textarea value={reply} rows={2} placeholder="Tulis balasan..." onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
                <button type="submit" className="sapa-send" disabled={!reply.trim() || busy} aria-label="Kirim balasan"><SendHorizontal size={18} /></button>
              </div>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
