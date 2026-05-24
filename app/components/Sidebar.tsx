"use client";

import { Chat } from "./types";

interface Props {
  chats: Chat[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
}

const glass = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(180,120,255,0.25)",
  backdropFilter: "blur(16px)",
} as const;

export default function Sidebar({ chats, activeChatId, onNewChat, onSelectChat }: Props) {
  return (
    <div className="hidden md:block p-3 flex-shrink-0" style={{ width: 248 }}>
      <aside style={{ ...glass, borderRadius: 18, height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 pt-4 pb-3">
          <svg fill="none" height="28" viewBox="0 0 38 48" width="28" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <path d="m14.25 5c0 7.8701-6.37994 14.25-14.25 14.25v9.5h14.25v14.25h9.5c0-7.8701 6.3799-14.25 14.25-14.25v-9.5h-14.25v-14.25z" fill="#fff"/>
          </svg>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Symptom AI</span>
        </div>

        {/* New Chat */}
        <div className="px-3 mb-3">
          <button
            onClick={onNewChat}
            style={{ background: "rgba(168,85,247,0.13)", border: "1px solid rgba(168,85,247,0.28)", borderRadius: 12, width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "9px 14px", fontSize: 13, color: "white", cursor: "pointer" }}
            className="hover:brightness-125 transition-all"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5.5" stroke="rgba(168,85,247,0.8)" strokeWidth="1.3"/><path d="M6.5 3.5v6M3.5 6.5h6" stroke="rgba(168,85,247,1)" strokeWidth="1.3" strokeLinecap="round"/></svg>
            New Chat
          </button>
        </div>

        {/* Chat history */}
        <div className="flex-1 overflow-y-auto px-3">
          {chats.length === 0 ? (
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, padding: "4px 8px" }}>No recent chats</p>
          ) : (
            <>
              <p style={{ color: "rgba(255,255,255,0.28)", fontSize: 11, fontWeight: 500, padding: "2px 8px 6px" }}>Recents</p>
              {chats.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onSelectChat(c.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "7px 10px", borderRadius: 10,
                    fontSize: 12, cursor: "pointer", textAlign: "left",
                    border: `1px solid ${c.id === activeChatId ? "rgba(168,85,247,0.3)" : "transparent"}`,
                    background: c.id === activeChatId ? "rgba(168,85,247,0.15)" : "transparent",
                    color: c.id === activeChatId ? "white" : "rgba(255,255,255,0.45)",
                  }}
                  className="hover:text-white transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</span>
                </button>
              ))}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
