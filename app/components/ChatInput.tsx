"use client";

import { useRef, useEffect } from "react";

interface Props {
  variant: "empty" | "chat";
  value: string;
  streaming: boolean;
  onSend: (text: string) => void;
  onChange: (value: string) => void;
}

const glass = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(180,120,255,0.25)",
  backdropFilter: "blur(16px)",
} as const;

const SendIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ChatInput({ variant, value, streaming, onSend, onChange }: Props) {
  const taRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (value === "" && taRef.current) {
      taRef.current.style.height = "auto";
    }
  }, [value]);

  function handleTextareaChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  }

  const sendButtonStyle = (active: boolean, size: number) => ({
    background: active ? "linear-gradient(135deg,#a855f7,#7c6aff)" : "rgba(168,85,247,0.15)",
    boxShadow: active ? "0 0 14px rgba(168,85,247,0.45)" : "none",
    borderRadius: "50%", width: size, height: size,
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, cursor: "pointer", border: "none",
  });

  if (variant === "empty") {
    const canSend = !!value.trim() && !streaming;
    return (
      <div style={{ ...glass, borderRadius: 20, width: "100%", maxWidth: 660, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "18px 20px 12px" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
            <path d="M12 2l2 6.5H21l-5.5 4 2 6.5L12 15l-5.5 4 2-6.5L3 8.5h7L12 2z" fill="rgba(168,85,247,0.85)"/>
          </svg>
          <textarea
            ref={taRef}
            value={value}
            onChange={handleTextareaChange}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(value); } }}
            placeholder="Ask Anything..."
            rows={2}
            style={{ background: "transparent", color: "white", outline: "none", resize: "none", flex: 1, fontSize: 14, lineHeight: 1.6 }}
            className="placeholder:text-[rgba(255,255,255,0.28)]"
          />
          <button
            onClick={() => onSend(value)}
            disabled={!canSend}
            style={{ ...sendButtonStyle(canSend, 32), marginTop: 2 }}
            className="transition-all disabled:cursor-not-allowed"
          >
            <SendIcon />
          </button>
        </div>
        <div style={{ borderTop: "1px solid rgba(180,120,255,0.1)", padding: "8px 20px" }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.22)", textAlign: "center" }}>Press Enter to send · Shift+Enter for new line</p>
        </div>
      </div>
    );
  }

  // variant === "chat"
  const canSend = !!value.trim() && !streaming;
  return (
    <div style={{ maxWidth: 700, margin: "0 auto", width: "100%", padding: "0 16px 4px" }}>
      <div style={{ ...glass, borderRadius: 16, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <path d="M12 2l2 6.5H21l-5.5 4 2 6.5L12 15l-5.5 4 2-6.5L3 8.5h7L12 2z" fill="rgba(168,85,247,0.75)"/>
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") onSend(value); }}
          placeholder="Describe your symptoms..."
          style={{ background: "transparent", color: "white", outline: "none", flex: 1, fontSize: 13 }}
          className="placeholder:text-[rgba(255,255,255,0.28)]"
        />
        <button
          onClick={() => onSend(value)}
          disabled={!canSend}
          style={sendButtonStyle(canSend, 30)}
          className="transition-all disabled:cursor-not-allowed"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      <p style={{ color: "rgba(255,255,255,0.16)", fontSize: 11, textAlign: "center", marginTop: 8 }}>
        For informational purposes only. Always consult a healthcare professional.
      </p>
    </div>
  );
}
