export default function EmptyState() {
  return (
    <>
      {/* 3D Orb */}
      <div style={{
        width: 80, height: 80, borderRadius: "50%", flexShrink: 0,
        background: "radial-gradient(circle at 33% 33%, #f0d0ff, #c084fc 30%, #7c3aed 60%, #2e0057 90%)",
        boxShadow: "0 0 0 1px rgba(168,85,247,0.2), 0 0 28px rgba(168,85,247,0.5), 0 0 80px rgba(124,58,237,0.25)",
        marginBottom: 22,
      }} />
      <h1 style={{ fontSize: 22, fontWeight: 650, marginBottom: 8, textAlign: "center" }}>
        What symptoms are you experiencing?
      </h1>
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginBottom: 26, textAlign: "center" }}>
        Describe what you&apos;re feeling and get a plain-English explanation.
      </p>
    </>
  );
}
