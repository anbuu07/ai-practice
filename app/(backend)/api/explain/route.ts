const RACE_MODELS = [
  "nvidia/nemotron-3-super-120b-a12b:free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
  "poolside/laguna-m.1:free",
];

const PROMPT = (symptom: string) =>
  `Explain the medical symptom "${symptom}" in plain English for a non-medical audience.
Cover: what it means, common causes, and when to see a doctor.
Keep it clear, concise, and reassuring. Do not diagnose — always recommend consulting a healthcare professional.
Use plain text only — no markdown, no asterisks, no bullet dashes, no headers.`;

const API_HEADERS = {
  Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
  "Content-Type": "application/json",
  "HTTP-Referer": "https://symptom-ai.vercel.app",
  "X-Title": "Symptom AI",
};

function buildBody(model: string, symptom: string) {
  return JSON.stringify({
    model,
    stream: true,
    max_tokens: 400,
    messages: [{ role: "user", content: PROMPT(symptom) }],
  });
}

export async function POST(request: Request) {
  const { symptom, model = "nvidia/nemotron-3-super-120b-a12b:free" } = await request.json();

  if (!symptom?.trim()) {
    return Response.json({ error: "Symptom is required" }, { status: 400 });
  }

  // Auto mode: race all free models, stream from whichever responds first
  if (model === "openrouter/free") {
    const controllers = RACE_MODELS.map(() => new AbortController());

    const promises = RACE_MODELS.map((modelId, i) =>
      fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: API_HEADERS,
        body: buildBody(modelId, symptom),
        signal: controllers[i].signal,
      }).then((res) => {
        if (!res.ok || !res.body) throw new Error(`${modelId} returned ${res.status}`);
        return { res, index: i };
      })
    );

    try {
      const { res, index } = await Promise.any(promises);
      controllers.forEach((ctrl, i) => { if (i !== index) ctrl.abort(); });
      promises.forEach((p, i) => { if (i !== index) p.catch(() => {}); });
      return new Response(res.body, { headers: { "Content-Type": "text/event-stream" } });
    } catch {
      return Response.json({ error: "All free models are unavailable. Please try again." }, { status: 503 });
    }
  }

  // Single model
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: API_HEADERS,
    body: buildBody(model, symptom),
  });

  if (!res.ok || !res.body) {
    const err = await res.json().catch(() => ({}));
    const message = (err as { error?: { message?: string } }).error?.message ?? `OpenRouter error ${res.status}`;
    return Response.json({ error: message }, { status: res.status });
  }

  return new Response(res.body, { headers: { "Content-Type": "text/event-stream" } });
}
