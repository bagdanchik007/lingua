"use client";

import { FormEvent, useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import {
  createConversation,
  listConversations,
  listMessages,
  sendMessage,
} from "@/lib/api";

type Conv = { id: number; language_code: string; mode: string; title: string | null };
type Msg = { id: number; role: string; content: string };

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conv[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("free");
  const [lang, setLang] = useState("de");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refreshList() {
    const list = await listConversations();
    setConversations(list);
    return list;
  }

  useEffect(() => {
    refreshList()
      .catch((e) => setError(e instanceof Error ? e.message : "Fehler"))
      .finally(() => setLoading(false));
  }, []);

  async function openConversation(id: number) {
    setActiveId(id);
    setError(null);
    try {
      const msgs = await listMessages(id);
      setMessages(msgs);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Nachrichten laden fehlgeschlagen");
    }
  }

  async function onNewChat() {
    setError(null);
    try {
      const conv = await createConversation(lang, mode);
      await refreshList();
      await openConversation(conv.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Chat starten fehlgeschlagen");
    }
  }

  async function onSend(e: FormEvent) {
    e.preventDefault();
    if (!activeId || !input.trim()) return;
    setSending(true);
    setError(null);
    try {
      const res = await sendMessage(activeId, input.trim());
      setMessages((prev) => [...prev, res.user_message, res.assistant_message]);
      setInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Senden fehlgeschlagen");
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthGuard>
      <PageHeader
        title="KI-Chat"
        subtitle="Modi: free · guided · roleplay · correction · Sprachen: DE & EN"
      />
      {error && <Alert variant="warning">{error}</Alert>}
      {loading && <Spinner />}

      <div className="mt-4 grid gap-4 md:grid-cols-[240px_1fr]">
        <aside className="space-y-3 rounded-xl border bg-white p-3 shadow-sm">
          <div className="space-y-2">
            <label className="block text-xs text-slate-500">Sprache</label>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            >
              <option value="de">Deutsch</option>
              <option value="en">Englisch</option>
            </select>
            <label className="block text-xs text-slate-500">Modus</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            >
              <option value="free">free</option>
              <option value="guided">guided</option>
              <option value="roleplay">roleplay</option>
              <option value="correction">correction</option>
            </select>
            <Button className="w-full" onClick={onNewChat}>
              Neuer Chat
            </Button>
          </div>
          <ul className="max-h-80 space-y-1 overflow-y-auto text-sm">
            {conversations.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => openConversation(c.id)}
                  className={`w-full rounded-md px-2 py-1.5 text-left ${
                    activeId === c.id ? "bg-brand-50 text-brand-800" : "hover:bg-slate-50"
                  }`}
                >
                  #{c.id} · {c.language_code} · {c.mode}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="flex min-h-[420px] flex-col rounded-xl border bg-white shadow-sm">
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {!activeId && (
              <p className="text-sm text-slate-500">Wähle einen Chat oder starte einen neuen.</p>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                  m.role === "user"
                    ? "ml-auto bg-brand-600 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                <p className="mb-0.5 text-[10px] uppercase opacity-70">{m.role}</p>
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            ))}
          </div>
          <form onSubmit={onSend} className="flex gap-2 border-t p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!activeId || sending}
              placeholder="Nachricht schreiben…"
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
            <Button type="submit" disabled={!activeId || sending || !input.trim()}>
              {sending ? "…" : "Senden"}
            </Button>
          </form>
        </section>
      </div>
    </AuthGuard>
  );
}
