export async function POST(request: Request) {
  const { symptom, model = "openrouter/free" } = await request.json();

  if (!symptom?.trim()) {
    return Response.json({ error: "Symptom is required" }, { status: 400 });
  }

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://symptom-ai.vercel.app",
      "X-Title": "Symptom AI",
    },
    body: JSON.stringify({
      model,
      stream: true,
      max_tokens: 400,
      messages: [
        {
          role: "user",
          content: `Explain the medical symptom "${symptom}" in plain English for a non-medical audience.
Cover: what it means, common causes, and when to see a doctor.
Keep it clear, concise, and reassuring. Do not diagnose — always recommend consulting a healthcare professional.
Use plain text only — no markdown, no asterisks, no bullet dashes, no headers.`,
        },
      ],
    }),
  });

  if (!res.ok || !res.body) {
    const err = await res.json().catch(() => ({}));
    const message = (err as { error?: { message?: string } }).error?.message ?? `OpenRouter error ${res.status}`;
    return Response.json({ error: message }, { status: res.status });
  }

  // Pipe the SSE stream from OpenRouter straight to the client
  return new Response(res.body, {
    headers: { "Content-Type": "text/event-stream" },
  });
}
