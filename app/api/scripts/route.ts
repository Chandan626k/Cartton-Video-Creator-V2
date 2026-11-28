import { NextResponse } from "next/server";

const styles = ["Explainer", "Cartoon story", "Educational", "Motivational", "Product promo", "Faceless facts"];
const languages = ["Hindi", "Hinglish", "English", "Gujarati", "Marathi"];
const durations = ["30–60 seconds", "1–3 minutes", "3–5 minutes"];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 1200) : "";
    const style = styles.includes(body.style) ? body.style : "Explainer";
    const language = languages.includes(body.language) ? body.language : "Hindi";
    const duration = durations.includes(body.duration) ? body.duration : "30–60 seconds";

    if (topic.length < 5) {
      return NextResponse.json({ error: "Please enter a topic with at least 5 characters." }, { status: 400 });
    }

    const apiKey = process.env.AI_GATEWAY_API_KEY;
    const model = process.env.AI_GATEWAY_MODEL;
    if (!apiKey || !model) {
      return NextResponse.json({
        error: "AI generation is not configured yet. Add AI_GATEWAY_API_KEY and AI_GATEWAY_MODEL in Vercel Environment Variables after selecting an AI provider."
      }, { status: 503 });
    }

    const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        max_tokens: 1800,
        messages: [
          { role: "system", content: `You write ready-to-record short-form video scripts for Cartton. Write in ${language}, style ${style}, duration ${duration}. Return scenes with timestamps, spoken narration, and concise on-screen text. Start with a compelling hook, keep claims factual, avoid fabricated statistics, and end with a natural call to action. Use natural spoken language.` },
          { role: "user", content: `Create a video script about: ${topic}` }
        ]
      }),
      signal: AbortSignal.timeout(45000)
    });

    if (!response.ok) {
      return NextResponse.json({ error: response.status === 429 ? "AI usage limit reached. Please try later." : "The AI provider could not complete this request." }, { status: response.status === 429 ? 429 : 502 });
    }
    const data = await response.json();
    const script = data?.choices?.[0]?.message?.content;
    if (typeof script !== "string" || !script.trim()) {
      return NextResponse.json({ error: "The AI provider returned an empty script." }, { status: 502 });
    }
    return NextResponse.json({ script: script.trim(), model: data.model ?? model });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return NextResponse.json({ error: timedOut ? "Script generation timed out. Please try again." : "Unable to process this request." }, { status: timedOut ? 504 : 500 });
  }
}