"use client";

import { Message } from "./types";

interface Props {
  message: Message;
  copied: string | null;
  onCopy: (id: string, content: string) => void;
}

const glass = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(180,120,255,0.25)",
  backdropFilter: "blur(16px)",
} as const;

export default function MessageBubble({ message: msg, copied, onCopy }: Props) {
  if (msg.role === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ background: "linear-gradient(135deg,#a855f7,#7c6aff)", padding: "10px 16px", borderRadius: "18px 18px 4px 18px", maxWidth: "75%", fontSize: 14, lineHeight: 1.65 }}>
          {msg.content}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <svg width="26" height="26" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, marginTop: 2 }}>
          <g filter="url(#mb_f0)">
            <g clipPath="url(#mb_c0)">
              <rect width="48" height="48" rx="12" fill="#7c3aed"/>
              <rect width="48" height="48" fill="url(#mb_p0)"/>
              <g filter="url(#mb_f1)">
                <path d="M20.4375 9.75C20.4375 15.6525 15.6525 20.4375 9.75 20.4375V27.5625H20.4375V38.25H27.5625C27.5625 32.3475 32.3475 27.5625 38.25 27.5625V20.4375H27.5625V9.75H20.4375Z" fill="url(#mb_p1)"/>
              </g>
            </g>
            <rect x="1" y="1" width="46" height="46" rx="11" stroke="url(#mb_p2)" strokeWidth="2"/>
          </g>
          <defs>
            <filter id="mb_f0" x="0" y="-3" width="48" height="54" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="-3"/><feGaussianBlur stdDeviation="1.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
              <feBlend mode="normal" in2="shape" result="e1"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="3"/><feGaussianBlur stdDeviation="1.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.1 0"/>
              <feBlend mode="normal" in2="e1" result="e2"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feMorphology radius="1" operator="erode" in="SourceAlpha" result="e3"/>
              <feOffset/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"/>
              <feBlend mode="normal" in2="e2" result="e3"/>
            </filter>
            <filter id="mb_f1" x="6.75" y="5.25" width="34.5" height="42" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feMorphology radius="1.5" operator="erode" in="SourceAlpha" result="e1"/>
              <feOffset dy="2.25"/><feGaussianBlur stdDeviation="2.25"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0.141176 0 0 0 0 0.141176 0 0 0 0 0.141176 0 0 0 0.1 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="e1"/>
              <feBlend mode="normal" in="SourceGraphic" in2="e1" result="shape"/>
            </filter>
            <linearGradient id="mb_p0" x1="24" y1="0" x2="26" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity="0"/>
              <stop offset="1" stopColor="white" stopOpacity="0.12"/>
            </linearGradient>
            <linearGradient id="mb_p1" x1="24" y1="9.75" x2="24" y2="38.25" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity="0.8"/>
              <stop offset="1" stopColor="white" stopOpacity="0.5"/>
            </linearGradient>
            <linearGradient id="mb_p2" x1="24" y1="0" x2="24" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity="0.12"/>
              <stop offset="1" stopColor="white" stopOpacity="0"/>
            </linearGradient>
            <clipPath id="mb_c0"><rect width="48" height="48" rx="12" fill="white"/></clipPath>
          </defs>
        </svg>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: "rgba(255,255,255,0.88)", whiteSpace: "pre-wrap", margin: 0 }}>
            {msg.content}
            {msg.loading && !msg.content && <span style={{ color: "#a855f7" }} className="animate-pulse">▋</span>}
          </p>
          {msg.content && !msg.loading && (
            <button
              onClick={() => onCopy(msg.id, msg.content)}
              style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "rgba(255,255,255,0.35)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
              className="hover:text-white transition-colors"
            >
              {copied === msg.id ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Copied
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.5"/></svg>
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
