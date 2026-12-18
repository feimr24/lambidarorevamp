"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { X, Send, Maximize2, Minimize2 } from "lucide-react";
import { help, media } from "./content";

// Static exports can use an operator-provided relay that owns the upstream credential.
const endpoint = process.env.NEXT_PUBLIC_MANGCEK_STREAM_URL;
type Message = { who: string; text: string };
export function Support() {
  const dialog = useRef<HTMLDialogElement>(null);
  const request = useRef<AbortController | null>(null);
  const history = useRef<HTMLDivElement>(null);
  const [large, setLarge] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [messages, busy]);
  async function send(e: FormEvent) {
    e.preventDefault();
    const message = draft.trim();
    if (!endpoint || !message || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setMessages((prev) => [...prev, { who: "Anda", text: message }]);
    setDraft("");
    setBusy(true);
    setError("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id: null }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(65000)]),
      });
      if (!res.ok || !res.body) throw Error();
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let pending = "",
        reply = "";
      function consume(line: string) {
        if (!line.startsWith("data:")) return;
        const value = line.slice(5).trim();
        if (!value || value === "[DONE]") return;
        const event = JSON.parse(value);
        if (typeof event.token === "string") reply += event.token;
      }
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = (pending + value).split("\n");
        pending = lines.pop() ?? "";
        lines.forEach(consume);
      }
      consume(pending);
      if (!reply.trim()) throw Error();
      setMessages((prev) => [...prev, { who: "MangCek AI", text: reply.split("\\n").join("\n") }]);
    } catch {
      setError("Pesan belum mendapat jawaban. Coba kirim kembali atau hubungi WhatsApp LAMBIDARO.");
      setDraft(message);
    } finally {
      request.current = null;
      setBusy(false);
    }
  }
  return (
    <>
      <button className="pill pill-line" type="button" onClick={() => dialog.current?.showModal()}>
        Tanya MangCek AI
      </button>
      <dialog
        ref={dialog}
        className={"ld-dialog " + (large ? "ld-large" : "")}
        aria-labelledby="ld-chat-title"
      >
        <div className="ld-chathead">
          <img src={media + "mangcek.webp"} width="38" height="44" alt="" />
          <strong id="ld-chat-title">MangCek AI</strong>
          <button
            type="button"
            aria-label={large ? "Perkecil" : "Perbesar"}
            onClick={() => setLarge(!large)}
          >
            {large ? <Minimize2 /> : <Maximize2 />}
          </button>
          <button aria-label="Tutup percakapan" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div className="ld-chatbody" ref={history} role="log" aria-label="Percakapan">
          <p>Ada yang bisa saya bantu?</p>
          {messages.map((m, i) => (
            <p key={i}>
              <strong>{m.who}</strong>
              <br />
              {m.text}
            </p>
          ))}
          {busy && <p role="status">MangCek AI sedang mengetik…</p>}
        </div>
        {endpoint ? (
          <form onSubmit={send}>
            <label htmlFor="ld-msg">Pesan Anda</label>
            <div>
              <input
                id="ld-msg"
                disabled={busy}
                autoComplete="off"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button disabled={busy || !draft.trim()} aria-label="Kirim pesan">
                <Send />
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
          </form>
        ) : (
          <p className="ld-chatnote">Percakapan MangCek AI belum tersedia di situs ini.</p>
        )}
        <a className="ld-chatlink" href={help}>
          Hubungi WhatsApp LAMBIDARO
        </a>
      </dialog>
    </>
  );
}
