"use client";

import { useState } from "react";
import { buildLocalScript } from "../lib/local-engine";
import AnimatedVideoStudio from "../components/AnimatedVideoStudio";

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
  const previewScript = script || buildLocalScript({ topic: "Milo adventure", style: "Cartoon story", language: "English", duration: "30–60 seconds" });

  async function generate() {
    setError("");
    setScript("");
    setBusy(true);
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
    } finally {
      setBusy(false);
    }
  }

  async function copyScript() {
    await navigator.clipboard.writeText(script);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">C</span><span>cartton<span className="brand-light">.</span></span></a>
        <nav><a href="#studio">Studio</a><a href="#workflow">How it works</a><span className="beta">BETA</span></nav>
        <a className="top-cta" href="#studio">Open Studio <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> YOUR STORY. YOUR STYLE. YOUR VIDEO.</div>
          <h1>Ideas into videos.<br /><em>Made simple.</em></h1>
          <p className="hero-text">Create original 3D cartoon characters, build scenes, animate your story and export a video — all in one beginner-friendly studio.</p>
          <div className="hero-actions"><a className="button button-primary" href="#studio">Start creating <span>→</span></a><a className="text-link" href="#workflow">Explore the workflow ↓</a></div>
          <div className="hero-proof"><span className="proof-icon">✳</span><span>Built for creators, educators and growing brands</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract creative video storyboard illustration">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card card-back"><div className="fake-lines"><i/><i/><i/></div><div className="fake-scene">✦</div></div>
          <div className="art-card card-front"><div className="scene-top"><span>SCENE 01</span><span>00:08</span></div><div className="scene-visual"><div className="sun"/><div className="hill hill-a"/><div className="hill hill-b"/><div className="character">✦</div></div><div className="scene-caption">A new idea begins here.</div></div>
          <div className="floating-tag tag-a">✎ &nbsp; Script ready</div><div className="floating-tag tag-b">▶ &nbsp; Your next story</div>
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="section-heading"><div><div className="eyebrow">THE CREATOR STUDIO</div><h2>Create your cartoon video.</h2></div><p>Start with a sample 3D character now, or generate your own story and customize every scene.</p></div>
        <div className="studio-grid">
          <div className="form-panel">
            <div className="panel-title"><span className="step">01</span><div><h3>Your video brief</h3><p>A few details to set the creative direction.</p></div></div>
            <label htmlFor="engine">Creation engine</label>
            <select id="engine" value={engine} onChange={e => setEngine(e.target.value as "local" | "gemini")}>
              <option value="local">Local Engine — no API, no usage cost</option>
              <option value="gemini">Gemini AI — uses Free Tier API</option>
            </select>
            <p className="privacy-note">{engine === "local" ? "Runs using Cartton's built-in templates and logic. No data is sent to an AI provider." : "Your brief is sent to Gemini only when you generate."}</p>
            <label htmlFor="topic">What is your video about?</label>
            <textarea id="topic" value={topic} onChange={e => setTopic(e.target.value)} maxLength={1200} placeholder="Example: Explain why saving money early makes a difference..." />
            <div className="field-meta"><span>Be clear and specific for a stronger script.</span><span>{topic.length}/1200</span></div>
            <div className="field-row">
              <div><label htmlFor="style">Video style</label><select id="style" value={style} onChange={e => setStyle(e.target.value)}>{styles.map(x => <option key={x}>{x}</option>)}</select></div>
              <div><label htmlFor="language">Language</label><select id="language" value={language} onChange={e => setLanguage(e.target.value)}>{languages.map(x => <option key={x}>{x}</option>)}</select></div>
            </div>
            <label htmlFor="duration">Video duration</label><select id="duration" value={duration} onChange={e => setDuration(e.target.value)}>{durations.map(x => <option key={x}>{x}</option>)}</select>
            <button className="button button-primary generate" onClick={generate} disabled={busy || topic.trim().length < 5}>{busy ? <><span className="spinner"/> Creating your script…</> : <>Generate script <span>✦</span></>}</button>
            {error && <div className="error-box" role="alert">{error}</div>}
          </div>
          <div className="output-panel">
            <div className="output-head"><div><span className="step">02</span><h3>Your script</h3></div><span className="draft-pill">CREATIVE DRAFT</span></div>
            {script ? <><textarea className="script-output" aria-label="Generated video script" value={script} onChange={e => setScript(e.target.value)} /><button className="button button-dark copy-button" onClick={copyScript}>{copied ? "Copied ✓" : "Copy script ↗"}</button></> : <div className="empty-state"><div className="empty-icon">✎</div><h4>Your story will appear here.</h4><p>Fill in your brief and generate a scene-by-scene script to get started.</p><div className="empty-lines"><i/><i/><i/><i/></div></div>}
          </div>
        </div>
        <AnimatedVideoStudio script={previewScript} />
      </section>

      <section className="workflow" id="workflow"><div className="eyebrow">A SIMPLE CREATIVE FLOW</div><h2>From idea to animated story.</h2><div className="workflow-grid"><article><span>01</span><h3>Choose a character</h3><p>Start with an original 3D character and select its expression.</p></article><article><span>02</span><h3>Build your scenes</h3><p>Choose a setting, story scene and character movement.</p></article><article><span>03</span><h3>Export your video</h3><p>Preview your animated story and download the video locally.</p></article></div></section>
      <footer><a className="brand" href="#"><span className="brand-mark">C</span><span>cartton<span className="brand-light">.</span></span></a><span>Make something worth watching.</span><span>© {new Date().getFullYear()} Cartton</span></footer>
    </main>
  );
}
