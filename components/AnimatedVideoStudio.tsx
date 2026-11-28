"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Scene = {
  title: string;
  visual: string;
  action: string;
  dialogue: string;
  caption: string;
};

const PALETTES = [
  ["#9cc8f5", "#f8d6ba", "#83a7a0", "#526e70"],
  ["#8d9de8", "#f2c5bd", "#8b83c8", "#514d83"],
  ["#7db8c6", "#d7e8dc", "#6b9c91", "#416b65"],
  ["#e8ad83", "#f5d7aa", "#c58d77", "#875b64"],
  ["#7d91b7", "#d2d4e8", "#7783a8", "#434e78"],
  ["#91c8aa", "#f4d6a2", "#7fa98c", "#4e7864"]
];

function getScenes(script: string): Scene[] {
  const chunks = script.split(/(?=SCENE\s+\d+\s*\[)/i).filter((part) => /^SCENE\s+\d+/i.test(part.trim()));
  const parsed = chunks.map((chunk, index) => {
    const lines = chunk.split("\n").map((line) => line.trim());
    const header = lines[0]?.match(/^SCENE\s+\d+\s*\[[^\]]+\]\s*[—-]\s*(.*)$/i);
    const field = (name: string) => lines.find((line) => line.toLowerCase().startsWith(name.toLowerCase() + ":"))?.slice(name.length + 1).trim() ?? "";
    return {
      title: header?.[1] || `Scene ${index + 1}`,
      visual: field("VISUAL"),
      action: field("ACTION / VOICEOVER") || field("ACTION"),
      dialogue: field("DIALOGUE"),
      caption: field("ON-SCREEN TEXT") || header?.[1] || `Scene ${index + 1}`
    };
  });
  if (parsed.length) return parsed.slice(0, 6);
  const title = script.match(/^TITLE:\s*(.+)$/im)?.[1]?.trim() || "A new adventure";
  return Array.from({ length: 6 }, (_, index) => ({
    title: [ "The big idea", "A new friend", "The challenge", "A surprising clue", "The brave choice", "A happy ending" ][index],
    visual: title,
    action: title,
    dialogue: "",
    caption: title
  }));
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number, maxLines = 3) {
  const words = (text || "").split(/\s+/).filter(Boolean);
  let line = "";
  let lineCount = 0;
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = word;
      lineCount += 1;
      if (lineCount >= maxLines - 1) break;
    } else line = next;
  }
  if (line && lineCount < maxLines) ctx.fillText(line, x, y + lineCount * lineHeight);
}

function drawCartoon(ctx: CanvasRenderingContext2D, scene: Scene, index: number, elapsed: number, sceneCount: number) {
  const width = 720;
  const height = 1280;
  const palette = PALETTES[index % PALETTES.length];
  const local = (elapsed % (45 / sceneCount)) / (45 / sceneCount);
  const bob = Math.sin(elapsed * 5) * 12;
  const walk = Math.sin(elapsed * 7) * 20;

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, palette[0]);
  sky.addColorStop(0.68, palette[1]);
  sky.addColorStop(1, "#f7e8d9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255,245,207,.92)";
  ctx.beginPath();
  ctx.arc(565, 190, 76, 0, Math.PI * 2);
  ctx.fill();

  for (let cloud = 0; cloud < 3; cloud++) {
    const cx = ((cloud * 280 + elapsed * (8 + cloud * 3)) % 900) - 90;
    const cy = 230 + cloud * 115;
    ctx.fillStyle = "rgba(255,255,255,.48)";
    ctx.beginPath();
    ctx.ellipse(cx, cy, 75, 25, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 38, cy - 13, 42, 31, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - 35, cy - 8, 38, 28, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = palette[2];
  ctx.beginPath();
  ctx.moveTo(0, 780); ctx.quadraticCurveTo(160, 650, 330, 790); ctx.quadraticCurveTo(520, 630, 720, 770); ctx.lineTo(720, 1280); ctx.lineTo(0, 1280); ctx.closePath(); ctx.fill();
  ctx.fillStyle = palette[3];
  ctx.beginPath();
  ctx.moveTo(0, 900); ctx.quadraticCurveTo(190, 790, 360, 900); ctx.quadraticCurveTo(560, 800, 720, 890); ctx.lineTo(720, 1280); ctx.lineTo(0, 1280); ctx.closePath(); ctx.fill();

  // A few simple buildings give each scene a readable environment.
  ctx.fillStyle = "rgba(45,57,82,.22)";
  for (let b = 0; b < 5; b++) {
    const bx = b * 155 - 20;
    const bh = 100 + (b % 3) * 42;
    ctx.fillRect(bx, 790 - bh, 92, bh);
    ctx.fillStyle = "rgba(255,244,204,.5)";
    for (let w = 0; w < 2; w++) for (let h = 0; h < 3; h++) ctx.fillRect(bx + 17 + w * 34, 810 - bh + h * 31, 12, 15);
    ctx.fillStyle = "rgba(45,57,82,.22)";
  }

  // Main cartoon character: simple vector shapes, animated locally on the canvas.
  const heroX = 360 + Math.sin(elapsed * 1.2) * 48;
  const heroY = 860 + bob;
  ctx.save();
  ctx.translate(heroX, heroY);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#3b3450";
  ctx.lineWidth = 25;
  ctx.beginPath(); ctx.moveTo(-28, 105); ctx.lineTo(-42 + walk, 190); ctx.moveTo(28, 105); ctx.lineTo(43 - walk, 190); ctx.stroke();
  ctx.fillStyle = "#3c4e8b";
  ctx.beginPath(); ctx.roundRect(-64, 8, 128, 132, 42); ctx.fill();
  ctx.strokeStyle = "#f0b28e"; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(-55, 40); ctx.lineTo(-105, 100 + walk * .35); ctx.moveTo(55, 40); ctx.lineTo(105, 95 - walk * .35); ctx.stroke();
  ctx.fillStyle = "#f2bd98";
  ctx.beginPath(); ctx.arc(0, -55, 78, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#49394a";
  ctx.beginPath(); ctx.arc(0, -78, 80, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-62, -58, 24, 38, -.5, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#332d3b";
  ctx.beginPath(); ctx.arc(-27, -54, 7, 0, Math.PI * 2); ctx.arc(28, -54, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#9a4f58"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -25, 18, .15, Math.PI - .15); ctx.stroke();
  ctx.restore();

  // Scene card and readable captions.
  ctx.fillStyle = "rgba(34,30,48,.68)";
  ctx.beginPath(); ctx.roundRect(34, 48, 652, 94, 24); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 23px Arial";
  ctx.fillText(`CARTTON • SCENE ${String(index + 1).padStart(2, "0")}`, 62, 86);
  ctx.font = "600 28px Arial";
  wrapText(ctx, scene.title, 62, 122, 580, 32, 1);

  if (scene.dialogue) {
    ctx.fillStyle = "rgba(255,255,255,.94)";
    ctx.beginPath(); ctx.roundRect(46, 1010, 628, 126, 24); ctx.fill();
    ctx.fillStyle = "#29243b";
    ctx.font = "700 26px Arial";
    wrapText(ctx, scene.dialogue, 72, 1060, 575, 34, 2);
  } else {
    ctx.fillStyle = "rgba(255,255,255,.94)";
    ctx.beginPath(); ctx.roundRect(46, 1030, 628, 104, 24); ctx.fill();
    ctx.fillStyle = "#29243b";
    ctx.font = "700 28px Arial";
    wrapText(ctx, scene.caption || scene.action, 72, 1092, 575, 36, 2);
  }

  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.font = "600 18px Arial";
  ctx.fillText("45 SECOND CARTOON • MADE WITH CARTTON", 62, 1215);
  ctx.fillStyle = "rgba(255,255,255,.3)";
  ctx.fillRect(0, 1250, width, 10);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 1250, width * Math.min(1, (index + local) / sceneCount), 10);
}

export default function AnimatedVideoStudio({ script }: { script: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const recordingRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startRef = useRef(0);
  const scenes = useMemo(() => getScenes(script), [script]);
  const [previewing, setPreviewing] = useState(false);
  const [recording, setRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (ctx && canvas) drawCartoon(ctx, scenes[0], 0, 0, scenes.length);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scenes]);

  useEffect(() => () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
  }, [videoUrl]);

  function stopAnimation() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setPreviewing(false);
  }

  function runPreview(record: boolean) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const started = performance.now();
    startRef.current = started;
    const frame = (now: number) => {
      const elapsed = (now - started) / 1000;
      const sceneDuration = 45 / scenes.length;
      const sceneIndex = Math.min(scenes.length - 1, Math.floor(elapsed / sceneDuration));
      drawCartoon(ctx, scenes[sceneIndex], sceneIndex, elapsed, scenes.length);
      if (record) {
        const nextProgress = Math.min(100, Math.floor((elapsed / 45) * 100));
        setProgress((old) => nextProgress > old ? nextProgress : old);
        if (elapsed >= 45) {
          stopAnimation();
          recordingRef.current?.stop();
          return;
        }
      }
      rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
  }

  function playPreview() {
    setError("");
    if (previewing) {
      stopAnimation();
      return;
    }
    setPreviewing(true);
    runPreview(false);
  }

  function createVideo() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setError("");
    setVideoUrl("");
    setProgress(0);
    if (typeof MediaRecorder === "undefined" || !canvas.captureStream) {
      setError("इस browser में video recording support नहीं है। कृपया updated Chrome या Edge में खोलें।");
      return;
    }
    const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((type) => MediaRecorder.isTypeSupported(type));
    if (!mimeType) {
      setError("इस browser में supported WebM encoder नहीं मिला।");
      return;
    }
    const stream = canvas.captureStream(24);
    const recorder = new MediaRecorder(stream, { mimeType });
    chunksRef.current = [];
    recordingRef.current = recorder;
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunksRef.current.push(event.data);
    };
    recorder.onerror = () => {
      setError("Video recording में समस्या आई। कृपया फिर से कोशिश करें।");
      setRecording(false);
      stopAnimation();
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: mimeType });
      if (blob.size) setVideoUrl(URL.createObjectURL(blob));
      else setError("Video file खाली बनी। कृपया दोबारा render करें।");
      stream.getTracks().forEach((track) => track.stop());
      setRecording(false);
    };
    recorder.start(1000);
    setRecording(true);
    setPreviewing(false);
    runPreview(true);
  }

  return (
    <section className="animation-studio" aria-label="Animated video studio">
      <div className="animation-heading">
        <div><span className="step">03</span><div><h3>Your animated video</h3><p>45-second cartoon preview • rendered on your device</p></div></div>
        <span className="local-pill">LOCAL RENDER</span>
      </div>
      <div className="animation-layout">
        <div className="animation-preview">
          <canvas ref={canvasRef} width={720} height={1280} aria-label="Animated cartoon preview" />
          {recording && <div className="render-overlay">Rendering locally… {progress}%</div>}
        </div>
        <div className="animation-controls">
          <div className="render-stat"><strong>6</strong><span>story scenes</span></div>
          <div className="render-stat"><strong>45s</strong><span>target duration</span></div>
          <div className="render-stat"><strong>720 × 1280</strong><span>vertical format</span></div>
          <p className="render-note">This first version uses original vector cartoon artwork and simple character motion. It does not call a paid video-generation API. Voice and music will be added in a later milestone.</p>
          <button className="button button-primary" onClick={playPreview} disabled={recording}>{previewing ? "Pause preview" : "▶ Play animation preview"}</button>
          <button className="button button-dark" onClick={createVideo} disabled={recording}>{recording ? `Rendering… ${progress}%` : "Create downloadable video"}</button>
          {recording && <div className="render-progress"><span style={{ width: `${progress}%` }} /></div>}
          {videoUrl && <a className="button button-download" href={videoUrl} download="cartton-45-second-cartoon.webm">↓ Download video (WebM)</a>}
          {error && <p className="render-error" role="alert">{error}</p>}
          <p className="format-note">Export format: WebM. MP4 export will be enabled after browser encoder and device compatibility testing.</p>
        </div>
      </div>
    </section>
  );
}
