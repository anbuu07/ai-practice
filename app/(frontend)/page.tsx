"use client";

import { useState, useRef, useEffect } from "react";
import { Chat, Message } from "../components/types";
import Sidebar from "../components/Sidebar";
import EmptyState from "../components/EmptyState";
import ChatInput from "../components/ChatInput";
import MessageBubble from "../components/MessageBubble";
import SuggestedCards from "../components/SuggestedCards";

const MODELS = [
  { id: "openrouter/free",                              label: "Auto (Free)",       desc: "Best available free model" },
  { id: "nvidia/nemotron-3-super-120b-a12b:free",       label: "Nemotron 120B",     desc: "NVIDIA · 120B model" },
  { id: "poolside/laguna-m.1:free",                     label: "Laguna M",          desc: "Poolside · code & reasoning" },
  { id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", label: "Nemotron Nano", desc: "NVIDIA · reasoning model" },
];

const glass = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(180,120,255,0.25)",
  backdropFilter: "blur(16px)",
} as const;

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const modelRef = useRef<HTMLDivElement>(null);
  const mobileModelRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const t = e.target as Node;
      if (!modelRef.current?.contains(t) && !mobileModelRef.current?.contains(t)) {
        setModelOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages.length]);

  async function sendMessage(text: string) {
    if (!text.trim() || streaming) return;
    setInput("");

    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: text };
    const aiMsgId = `a-${Date.now() + 1}`;
    const aiMsg: Message = { id: aiMsgId, role: "ai", content: "", loading: true };

    let chatId: string;
    if (!activeChatId) {
      chatId = `chat-${Date.now()}`;
      setChats((prev) => [{ id: chatId, title: text.slice(0, 34), messages: [userMsg, aiMsg] }, ...prev]);
      setActiveChatId(chatId);
    } else {
      chatId = activeChatId;
      setChats((prev) =>
        prev.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, userMsg, aiMsg] } : c))
      );
    }

    setStreaming(true);

    const patch = (fn: (m: Message) => Message) =>
      setChats((prev) =>
        prev.map((c) =>
          c.id === chatId ? { ...c, messages: c.messages.map((m) => (m.id === aiMsgId ? fn(m) : m)) } : c
        )
      );

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom: text, model: selectedModel.id }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        patch((m) => ({ ...m, content: (data as { error?: string }).error ?? `Error ${res.status}`, loading: false }));
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const line of decoder.decode(value, { stream: true }).split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (raw === "[DONE]") break;
          try {
            const delta = JSON.parse(raw).choices?.[0]?.delta?.content;
            if (delta) patch((m) => ({ ...m, content: m.content + delta }));
          } catch { /* skip */ }
        }
      }
    } catch {
      patch((m) => ({ ...m, content: "Network error. Please try again.", loading: false }));
    } finally {
      patch((m) => ({ ...m, loading: false }));
      setStreaming(false);
    }
  }

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div
      style={{
        background: "radial-gradient(ellipse at 50% 38%, #1a0533 0%, #0d0120 50%, #050008 100%)",
        color: "white",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
      className="flex h-screen overflow-hidden"
    >
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={() => setActiveChatId(null)}
        onSelectChat={setActiveChatId}
      />

      <main className="flex-1 flex flex-col min-w-0 py-3 px-3 md:pl-0 md:pr-3 overflow-hidden">

        {/* Mobile: chat header — back | title | model */}
        {activeChat && (
          <div className="flex md:hidden items-center gap-2 mb-3">
            <button
              onClick={() => setActiveChatId(null)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "white", padding: "4px 2px", flexShrink: 0, display: "flex", alignItems: "center" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <span className="flex-1 text-center truncate" style={{ fontSize: 15, fontWeight: 600 }}>
              {activeChat.title || "Symptom AI"}
            </span>
            <div ref={mobileModelRef} style={{ position: "relative", flexShrink: 0 }}>
              <button
                onClick={() => setModelOpen((o) => !o)}
                style={{ ...glass, borderRadius: 20, display: "flex", alignItems: "center", gap: 5, padding: "5px 10px", fontSize: 11, color: "rgba(255,255,255,0.75)", cursor: "pointer", border: modelOpen ? "1px solid rgba(168,85,247,0.5)" : glass.border }}
              >
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#a855f7", flexShrink: 0 }} />
                {selectedModel.label}
                <svg width="8" height="5" viewBox="0 0 10 6" fill="none" style={{ transform: modelOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                  <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
              {modelOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, minWidth: 220, ...glass, borderRadius: 12, overflow: "hidden", zIndex: 50 }}>
                  {MODELS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => { setSelectedModel(m); setModelOpen(false); }}
                      style={{
                        display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%",
                        padding: "10px 14px", fontSize: 12, cursor: "pointer", border: "none", textAlign: "left",
                        background: m.id === selectedModel.id ? "rgba(168,85,247,0.18)" : "transparent",
                        color: m.id === selectedModel.id ? "white" : "rgba(255,255,255,0.65)",
                        borderLeft: m.id === selectedModel.id ? "2px solid #a855f7" : "2px solid transparent",
                      }}
                      className="hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <span style={{ fontWeight: m.id === selectedModel.id ? 600 : 400 }}>{m.label}</span>
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>{m.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile: empty state model selector */}
        {!activeChat && (
          <div className="flex md:hidden mb-4">
            <div ref={mobileModelRef} style={{ position: "relative" }}>
              <button
                onClick={() => setModelOpen((o) => !o)}
                style={{ ...glass, borderRadius: 10, display: "flex", alignItems: "center", gap: 6, padding: "7px 13px", fontSize: 13, color: "rgba(255,255,255,0.75)", cursor: "pointer", border: modelOpen ? "1px solid rgba(168,85,247,0.5)" : glass.border }}
              >
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 6px #a855f7", flexShrink: 0 }} />
                {selectedModel.label}
                <svg width="9" height="5" viewBox="0 0 10 6" fill="none" style={{ transform: modelOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                  <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
              {modelOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, minWidth: 220, ...glass, borderRadius: 12, overflow: "hidden", zIndex: 50 }}>
                  {MODELS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => { setSelectedModel(m); setModelOpen(false); }}
                      style={{
                        display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%",
                        padding: "10px 14px", fontSize: 12, cursor: "pointer", border: "none", textAlign: "left",
                        background: m.id === selectedModel.id ? "rgba(168,85,247,0.18)" : "transparent",
                        color: m.id === selectedModel.id ? "white" : "rgba(255,255,255,0.65)",
                        borderLeft: m.id === selectedModel.id ? "2px solid #a855f7" : "2px solid transparent",
                      }}
                      className="hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <span style={{ fontWeight: m.id === selectedModel.id ? 600 : 400 }}>{m.label}</span>
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>{m.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Desktop model selector */}
        <div className="hidden md:flex items-center justify-between mb-4 px-1">
          <div ref={modelRef} style={{ position: "relative" }}>
            <button
              onClick={() => setModelOpen((o) => !o)}
              style={{ ...glass, borderRadius: 10, display: "flex", alignItems: "center", gap: 7, padding: "7px 13px", fontSize: 13, color: "rgba(255,255,255,0.75)", cursor: "pointer", border: modelOpen ? "1px solid rgba(168,85,247,0.5)" : glass.border }}
              className="hover:brightness-125 transition-all"
            >
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 6px #a855f7", flexShrink: 0 }} />
              {selectedModel.label}
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transform: modelOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            {modelOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, minWidth: 240, ...glass, borderRadius: 12, overflow: "hidden", zIndex: 50 }}>
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => { setSelectedModel(m); setModelOpen(false); }}
                    style={{
                      display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%",
                      padding: "10px 14px", fontSize: 13, cursor: "pointer", border: "none", textAlign: "left",
                      background: m.id === selectedModel.id ? "rgba(168,85,247,0.18)" : "transparent",
                      color: m.id === selectedModel.id ? "white" : "rgba(255,255,255,0.65)",
                      borderLeft: m.id === selectedModel.id ? "2px solid #a855f7" : "2px solid transparent",
                    }}
                    className="hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <span style={{ fontWeight: m.id === selectedModel.id ? 600 : 400 }}>{m.label}</span>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>{m.desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {!activeChat ? (
          <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto pb-4" style={{ minHeight: 0 }}>
            <EmptyState />
            <ChatInput
              variant="empty"
              value={input}
              streaming={streaming}
              onSend={sendMessage}
              onChange={setInput}
            />
            <div className="hidden sm:block w-full" style={{ maxWidth: 660 }}>
              <SuggestedCards onSend={sendMessage} />
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-2 md:px-4 pb-6">
              <div style={{ maxWidth: 700, margin: "0 auto" }}>
                {activeChat.messages.map((msg) => (
                  <div key={msg.id} style={{ marginBottom: 24 }}>
                    <MessageBubble message={msg} copied={copied} onCopy={copyText} />
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
            </div>
            <ChatInput
              variant="chat"
              value={input}
              streaming={streaming}
              onSend={sendMessage}
              onChange={setInput}
            />
          </>
        )}
      </main>
    </div>
  );
}
