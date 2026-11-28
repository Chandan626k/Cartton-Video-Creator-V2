"use client";

import { useState } from "react";
import { buildLocalScript } from "../lib/local-engine";

type ScriptResult = { script?: string; error?: string; model?: string };

const styles = ["Explainer", "Cartoon story", "Educational", "Motivational", "Product promo", "Faceless facts"];
const languages = ["Hindi", "Hinglish", "English", "Gujarati", "Marathi"];
const durations = ["30–60 seconds", "1–3 minutes", "3–5 minutes"];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState(styles[0]);
  const [language, setLanguage] = useState(languages[0]);
  const [duration, setDuration] = useState(durations[0]);
  const [script, setScript] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [engine, setEngine] = useState<"local" | "gemini">("local");

  async function generate() {
    setError(""); setScript(""); setBusy(true);
    try {
      if (engine === "local") {
        setScript(buildLocalScript({ topic, style, language, duration }));
        return;
      }
      const response = await fetch("/api/scripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, style, language, duration })
      });
      const data: ScriptResult = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not generate the script.");
      setScript(data.script || "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setBusy(false); }
  }
}