interface Card {
  badge: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  message: string;
}

interface Props {
  onSend: (message: string) => void;
}

const glass = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(180,120,255,0.25)",
  backdropFilter: "blur(16px)",
} as const;

const CARDS: Card[] = [
  {
    badge: "Explain Symptom",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#a855f7" strokeWidth="1.5"/>
        <path d="M12 8v4l3 3" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Symptom Explainer",
    desc: "Get plain-English explanations for any symptom.",
    message: "Explain what chest tightness means in simple terms.",
  },
  {
    badge: "Find Causes",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="7" stroke="#a855f7" strokeWidth="1.5"/>
        <path d="M20 20l-3-3" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 8v3l2 2" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Cause Finder",
    desc: "Discover common causes behind what you're feeling.",
    message: "What are common causes of a persistent headache?",
  },
  {
    badge: "When to Act",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" stroke="#a855f7" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Urgency Guide",
    desc: "Know when to rest at home or see a doctor.",
    message: "When should I see a doctor about shortness of breath?",
  },
];

export default function SuggestedCards({ onSend }: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, width: "100%", maxWidth: 660 }}>
      {CARDS.map((card) => (
        <button
          key={card.title}
          onClick={() => onSend(card.message)}
          style={{ ...glass, borderRadius: 16, padding: 16, position: "relative", cursor: "pointer", textAlign: "left" }}
          className="hover:border-purple-400 hover:brightness-110 transition-all"
        >
          <span style={{ position: "absolute", top: 10, right: 10, background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.3)", borderRadius: 6, fontSize: 10, color: "rgba(255,255,255,0.6)", padding: "2px 7px" }}>
            {card.badge}
          </span>
          <div style={{ marginBottom: 10 }}>{card.icon}</div>
          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 5, color: "white" }}>{card.title}</p>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.38)", lineHeight: 1.55 }}>{card.desc}</p>
        </button>
      ))}
    </div>
  );
}
