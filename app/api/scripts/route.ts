import { NextResponse } from "next/server";

const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";

const styles = ["Explainer", "Cartoon story", "Educational", "Motivational", "Product promo", "Faceless facts"];
const languages = ["Hindi", "Hinglish", "English", "Gujarati", "Marathi"];
const durations = ["30–60 seconds", "1–3 minutes", "3–5 minutes"];

function getText(data: unknown): string {
  if (!data || typeof data !== "object") return "";
  const result = data as {
    output_text?: unknown;
    steps?: Array<{ content?: Array<{ type?: string; text?: string }> }>;
  };

  if (typeof result.output_text === "string" && result.output_text.trim()) {
    return result.output_text.trim();
  }

  const textParts = (result.steps ?? [])
    .flatMap((step) => step.content ?? [])
    .filter((part) => part.type === "text" && typeof part.text === "string")
    .map((part) => part.text);
  return textParts.join("\n").trim();
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini is not configured yet. Add GEMINI_API_KEY in Vercel → Project Settings → Environment Variables, then redeploy." },
      { status: 503 }
    );
  }

  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const input = body as Record<string, unknown>;
    const topic = typeof input.topic === "string" ? input.topic.trim().slice(0, 1200) : "";
    const style = typeof input.style === "string" && styles.includes(input.style) ? input.style : "Explainer";
    const language = typeof input.language === "string" && languages.includes(input.language) ? input.language : "Hindi";
    const duration = typeof input.duration === "string" && durations.includes(input.duration) ? input.duration : "30–60 seconds";

    if (topic.length < 5) {
      return NextResponse.json({ error: "Please enter a topic with at least 5 characters." }, { status: 400 });
    }

    const prompt = [
      "You are Cartton Video Creator, a professional short-form cartoon video scriptwriter.",
      "Create an original, engaging, production-ready script. Do not claim to generate an actual video.",
      `Output language: ${language}. Use natural, fluent language suitable for voice-over.`,
      `Video style: ${style}.`,
      `Target duration: ${duration}.`,
      "Structure the response with: (1) catchy title, (2) one-sentence concept, (3) character descriptions when relevant, (4) scenes in order with timestamps, (5) for every scene include visual/action direction, spoken narration/dialogue, and short on-screen text, (6) sound/music suggestion, and (7) a suitable closing or call to action.",
      "For cartoon stories, keep characters and visual details consistent across scenes. Make the opening hook strong and the ending satisfying.",
      "Keep the total length appropriate for the selected duration. Do not invent facts, statistics, quotes, or real-person endorsements. If the topic is fictional, make that clear when needed.",
      "",
      `User's video idea: ${topic}`
    ].join("\n");

    const response = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        input: prompt,
        store: false
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(45000)
    });

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      if (response.status === 429) {
        return NextResponse.json(
          { error: "Gemini Free Tier limit reached. Please wait and try again later. No paid fallback is enabled." },
          { status: 429 }
        );
      }
      if (response.status === 401 || response.status === 403) {
        return NextResponse.json(
          { error: "Gemini rejected the API key or this model is not available to the key's project. Check the key in Google AI Studio and confirm the project has Free Tier access." },
          { status: 502 }
        );
      }
      return NextResponse.json(
        { error: "Gemini could not complete the request. Check the API key, model availability and Google AI Studio status." },
        { status: 502 }
      );
    }

    const script = getText(data);
    if (!script) {
      return NextResponse.json({ error: "Gemini returned an empty response. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ script, model: GEMINI_MODEL });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return NextResponse.json(
      { error: timedOut ? "Script generation timed out. Please try again." : "Unable to process this request. Please try again." },
      { status: timedOut ? 504 : 500 }
    );
  }
}
