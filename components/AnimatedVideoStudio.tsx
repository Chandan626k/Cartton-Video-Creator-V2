"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { WebGLRenderer, Scene as ThreeScene } from "three";

type StoryScene = { title: string; visual: string; action: string; dialogue: string; caption: string };

function parseRuntimeSeconds(script: string): number {
  const plannedRuntime = script.match(/^PLANNED RUNTIME:\s*(\d+)\s*seconds?\b/im);
  if (plannedRuntime) {
    const seconds = Number(plannedRuntime[1]);
    if (Number.isFinite(seconds) && seconds > 0) return Math.min(300, seconds);
  }

  const timeRanges = script.match(/\b\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}\b/g) ?? [];
  const endTimes = timeRanges.map((range) => {
    const end = range.match(/[–—-]\s*(\d{1,2}):(\d{2})$/);
    return end ? Number(end[1]) * 60 + Number(end[2]) : 0;
  });
  const lastEnd = Math.max(0, ...endTimes);
  return lastEnd > 0 ? Math.min(300, Math.max(12, lastEnd)) : 12;
}
type CharacterId = "milo" | "robo" | "luna";
type Expression = "happy" | "brave" | "surprised";
type Backdrop = "meadow" | "city" | "castle";

const CHARACTER_INFO: Record<CharacterId, { name: string; description: string; body: string; accent: string; skin: string }> = {
  milo: { name: "Milo Explorer", description: "Curious story adventurer", body: "#3567b7", accent: "#f5c15b", skin: "#eeb58d" },
  robo: { name: "Pip Robot", description: "Friendly little helper", body: "#91a8bd", accent: "#54d7dc", skin: "#c9e6ed" },
  luna: { name: "Luna Star", description: "Brave and bright dreamer", body: "#8660c8", accent: "#f6d16b", skin: "#f2c3a8" }
};

const BACKDROP_INFO: Record<Backdrop, { name: string; sky: string; ground: string; hill: string }> = {
  meadow: { name: "Magic Meadow", sky: "#9ed9ef", ground: "#7abf86", hill: "#4e9e75" },
  city: { name: "Bright City", sky: "#a9b9e9", ground: "#77839d", hill: "#596a8c" },
  castle: { name: "Dream Castle", sky: "#b9a5e9", ground: "#8d79bd", hill: "#66559a" }
};

function parseScenes(script: string): StoryScene[] {
  const lines = script.replace(/\r\n?/g, "\n").split("\n");
  const headerPattern = /^(?:#{1,6}\s*)?SCENE\s+(\d+)(?:\s*(?:\[[^\]]*\]|\([^)]*\)))?\s*(?:[—–:-]\s*)?(.*)$/i;
  const starts = lines.flatMap((line, index) => {
    const match = line.trim().match(headerPattern);
    return match ? [{ index, match }] : [];
  });
  const parsed = starts.map(({ index, match }, sceneIndex) => {
    const end = starts[sceneIndex + 1]?.index ?? lines.length;
    const sceneLines = lines.slice(index + 1, end).map((line) =>
      line.trim().replace(/^[-*]\s+/, "").replace(/^\*\*(.+?)\*\*\s*:\s*/, "$1:").replace(/^\*\*(.+?):\*\*\s*/, "$1:")
    );
    const field = (...names: string[]) => {
      const pattern = new RegExp(`^(?:${names.join("|")})\\s*:\\s*(.*)$`, "i");
      return sceneLines.map((line) => line.match(pattern)).find(Boolean)?.[1]?.trim() ?? "";
    };
    const title = (match[2] ?? "").replace(/^\[?\d{1,2}:\d{2}\s*[–—-]\s*\d{1,2}:\d{2}\]?\s*[—–:-]?\s*/, "").trim() || `Scene ${match[1] || sceneIndex + 1}`;
    return {
      title,
      visual: field("VISUAL", "VISUAL DIRECTION", "VISUALS", "VISUAL / ACTION DIRECTION"),
      action: field("ACTION / VOICEOVER", "ACTION / VOICE-OVER", "ACTION", "NARRATION", "VOICEOVER", "VOICE-OVER"),
      dialogue: field("DIALOGUE", "SPOKEN DIALOGUE", "SPOKEN NARRATION/DIALOGUE"),
      caption: field("ON-SCREEN TEXT", "ON SCREEN TEXT", "SCREEN TEXT", "CAPTION", "TEXT") || title
    };
  });
  if (parsed.length) {
    // Preserve every parsed scene while keeping the studio's three-beat timeline.
    const groups = [0, 1, 2].map((groupIndex) => {
      const start = Math.floor((groupIndex * parsed.length) / 3);
      const end = Math.floor(((groupIndex + 1) * parsed.length) / 3);
      return parsed.slice(start, end);
    }).filter((group) => group.length);
    return groups.map((group) => ({
      title: group.map((item) => item.title).join(" • "),
      visual: group.map((item) => item.visual).filter(Boolean).join(" "),
      action: group.map((item) => item.action).filter(Boolean).join(" "),
      dialogue: group.map((item) => item.dialogue).filter(Boolean).join(" "),
      caption: group.map((item) => item.caption).filter(Boolean).join(" • ")
    }));
  }
  const title = script.match(/^TITLE:\s*(.+)$/im)?.[1]?.trim() || "A new adventure";
  return Array.from({ length: 6 }, (_, i) => ({ title: ["The big idea", "A new friend", "The challenge", "A surprising clue", "The brave choice", "A happy ending"][i], visual: title, action: title, dialogue: "", caption: title }));
}

function makeTextSprite(T: typeof import("three"), text: string, small = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024; canvas.height = small ? 180 : 220;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "rgba(29, 31, 54, .82)";
  ctx.beginPath(); ctx.roundRect(12, 12, 1000, canvas.height - 24, 36); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = small ? "bold 48px Arial" : "bold 56px Arial";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const words = text.split(/\s+/); let line = ""; const lines: string[] = [];
  for (const word of words) { const next = line ? line + " " + word : word; if (ctx.measureText(next).width > 920 && line) { lines.push(line); line = word; } else line = next; }
  if (line) lines.push(line);
  lines.slice(0, small ? 1 : 2).forEach((value, i, arr) => ctx.fillText(value, 512, canvas.height / 2 + (i - (arr.length - 1) / 2) * 64));
  const texture = new T.CanvasTexture(canvas);
  const sprite = new T.Sprite(new T.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
  sprite.scale.set(small ? 5.8 : 5.8, small ? 1.02 : 1.25, 1);
  return sprite;
}

function buildCharacter(T: typeof import("three"), id: CharacterId, expression: Expression) {
  const info = CHARACTER_INFO[id];
  const root = new T.Group();
  const bodyMat = new T.MeshStandardMaterial({ color: info.body, roughness: 0.58 });
  const accentMat = new T.MeshStandardMaterial({ color: info.accent, roughness: 0.45, metalness: id === "robo" ? 0.55 : 0.05 });
  const skinMat = new T.MeshStandardMaterial({ color: info.skin, roughness: 0.75 });
  const darkMat = new T.MeshStandardMaterial({ color: "#302b42", roughness: 0.6 });
  const whiteMat = new T.MeshStandardMaterial({ color: "#ffffff" });
  const sphere = (radius: number, material: InstanceType<typeof T.MeshStandardMaterial>, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
    const mesh = new T.Mesh(new T.SphereGeometry(radius, 24, 18), material);
    mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz); mesh.castShadow = true; root.add(mesh); return mesh;
  };
  const capsule = (radius: number, length: number, material: InstanceType<typeof T.MeshStandardMaterial>, x: number, y: number, z: number) => {
    const mesh = new T.Mesh(new T.CapsuleGeometry(radius, length, 6, 12), material);
    mesh.position.set(x, y, z); mesh.castShadow = true; root.add(mesh); return mesh;
  };
  const torso = capsule(0.48, 0.78, bodyMat, 0, 0.15, 0);
  torso.scale.set(1.08, 1, 0.72);
  const head = sphere(id === "robo" ? 0.63 : 0.68, skinMat, 0, 1.36, 0.04, 1.02, 1.05, 0.9);
  if (id === "robo") {
    sphere(0.16, accentMat, -0.65, 1.42, 0, 1, 1, 0.65);
    sphere(0.16, accentMat, 0.65, 1.42, 0, 1, 1, 0.65);
    sphere(0.22, accentMat, 0, 2.04, 0, 0.7, 0.7, 0.7);
  } else if (id === "luna") {
    sphere(0.22, accentMat, -0.54, 1.82, 0, 1, 1, 0.7);
    sphere(0.22, accentMat, 0.54, 1.82, 0, 1, 1, 0.7);
    sphere(0.16, accentMat, 0, 2.05, 0, 1, 0.6, 1);
  } else {
    sphere(0.72, darkMat, 0, 1.78, -0.08, 1.02, 0.56, 0.94);
    sphere(0.2, accentMat, 0, 2.12, 0.05, 1.1, 0.45, 0.7);
  }
  const eyeY = 1.43;
  for (const x of [-0.25, 0.25]) {
    sphere(0.105, whiteMat, x, eyeY, 0.64, 1, 1.08, 0.5);
    sphere(expression === "surprised" ? 0.065 : 0.052, darkMat, x, eyeY, 0.69, 1, 1, 0.6);
  }
  const smile = new T.Mesh(new T.TorusGeometry(0.16, 0.025, 8, 24, Math.PI), new T.MeshStandardMaterial({ color: "#9b4c58" }));
  smile.position.set(0, 1.12, 0.64); smile.rotation.z = Math.PI; root.add(smile);
  const leftArm = new T.Group(); leftArm.position.set(-0.53, 0.58, 0); root.add(leftArm);
  const rightArm = new T.Group(); rightArm.position.set(0.53, 0.58, 0); root.add(rightArm);
  for (const arm of [leftArm, rightArm]) {
    const limb = new T.Mesh(new T.CapsuleGeometry(0.14, 0.52, 5, 10), id === "robo" ? accentMat : skinMat);
    limb.position.y = -0.32; limb.castShadow = true; arm.add(limb);
    const hand = new T.Mesh(new T.SphereGeometry(0.17, 16, 12), skinMat); hand.position.y = -0.64; arm.add(hand);
  }
  const leftLeg = new T.Group(); leftLeg.position.set(-0.23, -0.5, 0); root.add(leftLeg);
  const rightLeg = new T.Group(); rightLeg.position.set(0.23, -0.5, 0); root.add(rightLeg);
  for (const leg of [leftLeg, rightLeg]) {
    const limb = new T.Mesh(new T.CapsuleGeometry(0.15, 0.44, 5, 10), darkMat); limb.position.y = -0.28; limb.castShadow = true; leg.add(limb);
    const foot = new T.Mesh(new T.SphereGeometry(0.2, 16, 12), accentMat); foot.scale.set(1.2, 0.65, 1.45); foot.position.set(0, -0.55, 0.12); leg.add(foot);
  }
  return { root, leftArm, rightArm, leftLeg, rightLeg, head };
}

export default function AnimatedVideoStudio({ script }: { script: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const sceneRef = useRef<ThreeScene | null>(null);
  const heroRef = useRef<ReturnType<typeof buildCharacter> | null>(null);
  const rafRef = useRef<number | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordStartedAtRef = useRef(0);
  const chunksRef = useRef<Blob[]>([]);
  const stateRef = useRef({ character: "milo" as CharacterId, expression: "happy" as Expression, backdrop: "meadow" as Backdrop, playing: false, recording: false, sceneIndex: 0 });
  const [character, setCharacter] = useState<CharacterId>("milo");
  const [expression, setExpression] = useState<Expression>("happy");
  const [backdrop, setBackdrop] = useState<Backdrop>("meadow");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [recording, setRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState("");
  const [error, setError] = useState("");
  const scenes = useMemo(() => parseScenes(script), [script]);
  const runtimeSeconds = useMemo(() => parseRuntimeSeconds(script), [script]);
  const usesIronManRescueEnvironments =
    /^GENRE ENGINE:\s*Superhero\s*$/im.test(script) &&
    /^(?:TITLE|TOPIC):.*(?:iron\s*man|tony\s*stark|आयरन\s*मैन)/im.test(script);

  useEffect(() => { stateRef.current = { ...stateRef.current, character, expression, backdrop, sceneIndex }; }, [character, expression, backdrop, sceneIndex]);

  useEffect(() => {
    let disposed = false;
    let T: typeof import("three");
    async function setup() {
      T = await import("three");
      if (disposed || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
      renderer.setPixelRatio(1); renderer.setSize(720, 1280, false);
      renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
      renderer.outputColorSpace = T.SRGBColorSpace;
      rendererRef.current = renderer;
      const scene = new T.Scene();
      scene.background = new T.Color(BACKDROP_INFO[stateRef.current.backdrop].sky);
      sceneRef.current = scene;
      const camera = new T.PerspectiveCamera(34, 720 / 1280, 0.1, 100);
      camera.position.set(0, 1.4, 8.7); camera.lookAt(0, 0.45, 0);
      scene.add(new T.HemisphereLight("#ffffff", "#73809a", 2.1));
      const sun = new T.DirectionalLight("#fff3d7", 3.1); sun.position.set(-3, 7, 6); sun.castShadow = true; scene.add(sun);
      const ground = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshStandardMaterial({ color: BACKDROP_INFO[stateRef.current.backdrop].ground, roughness: 1 }));
      ground.rotation.x = -Math.PI / 2; ground.position.y = -1.65; ground.receiveShadow = true; scene.add(ground);
      const hillMat = new T.MeshStandardMaterial({ color: BACKDROP_INFO[stateRef.current.backdrop].hill, roughness: 1 });
      for (let i = 0; i < 5; i++) { const hill = new T.Mesh(new T.SphereGeometry(1, 20, 14), hillMat); hill.scale.set(2.2, 0.8, 0.5); hill.position.set((i - 2) * 2.6, -1.4, -3 - (i % 2)); scene.add(hill); }
      for (let i = 0; i < 5; i++) { const trunk = new T.Mesh(new T.CylinderGeometry(0.08, 0.13, 0.75, 8), new T.MeshStandardMaterial({ color: "#76523c" })); trunk.position.set((i - 2) * 2.2, -0.85, -1.8); scene.add(trunk); const crown = new T.Mesh(new T.SphereGeometry(0.62, 16, 12), new T.MeshStandardMaterial({ color: i % 2 ? "#4d9a76" : "#65ad7d" })); crown.position.set((i - 2) * 2.2, -0.22, -1.8); crown.scale.y = 1.2; scene.add(crown); }
      const storyEnvironments: import("three").Group[] = [];
      const cityGroup = new T.Group();
      for (let i = 0; i < 7; i++) {
        const building = new T.Mesh(new T.BoxGeometry(0.9, 2.2 + (i % 3) * 0.8, 0.55), new T.MeshStandardMaterial({ color: i % 2 ? "#52678f" : "#3d4c70" }));
        building.position.set((i - 3) * 1.25, -0.45 + building.geometry.parameters.height / 2, -3.8);
        cityGroup.add(building);
      }
      scene.add(cityGroup); storyEnvironments.push(cityGroup);
      const tunnelGroup = new T.Group();
      const tunnelMat = new T.MeshStandardMaterial({ color: "#596477", roughness: 0.9 });
      for (let i = 0; i < 5; i++) {
        const arch = new T.Mesh(new T.TorusGeometry(1.5, 0.16, 8, 24, Math.PI), tunnelMat);
        arch.position.set((i - 2) * 1.45, -0.2, -2.8); arch.rotation.z = Math.PI; tunnelGroup.add(arch);
      }
      const track = new T.Mesh(new T.BoxGeometry(8, 0.12, 0.55), new T.MeshStandardMaterial({ color: "#303747" }));
      track.position.set(0, -1.3, -2.4); tunnelGroup.add(track);
      scene.add(tunnelGroup); storyEnvironments.push(tunnelGroup);
      const rescueGroup = new T.Group();
      const consoleMat = new T.MeshStandardMaterial({ color: "#1e718b", emissive: "#0a5368", emissiveIntensity: 0.7 });
      for (let i = 0; i < 3; i++) {
        const panel = new T.Mesh(new T.BoxGeometry(0.9, 1.3, 0.12), consoleMat);
        panel.position.set((i - 1) * 1.25, 0.15, -2.2); panel.rotation.y = (i - 1) * 0.12; rescueGroup.add(panel);
      }
      scene.add(rescueGroup); storyEnvironments.push(rescueGroup);
      const title = makeTextSprite(T, scenes[0]?.title || "Your cartoon story");
      title.position.set(0, 3.55, 0.2); scene.add(title);
      const subtitle = makeTextSprite(T, scenes[0]?.dialogue || scenes[0]?.caption || "A new adventure", true);
      subtitle.position.set(0, -0.9, 0.6); scene.add(subtitle);
      const hero = buildCharacter(T, stateRef.current.character, stateRef.current.expression);
      hero.root.position.y = -0.2; scene.add(hero.root); heroRef.current = hero;
      function animate(now: number) {
        if (disposed) return;
        const state = stateRef.current;
        const isActivePlayback = state.recording || state.playing;
        const elapsedSeconds = Math.max(0, (now - recordStartedAtRef.current) / 1000);
        const currentScene = isActivePlayback ? Math.min(scenes.length - 1, Math.floor(elapsedSeconds / (runtimeSeconds / scenes.length))) : state.sceneIndex;
        const environmentIndex = Math.min(storyEnvironments.length - 1, Math.floor((currentScene / scenes.length) * storyEnvironments.length));
        if (state.recording) {
          const p = Math.min(100, Math.floor(((now - recordStartedAtRef.current) / 1000 / runtimeSeconds) * 100));
          setProgress(p);
          if (p >= 100) { stateRef.current.recording = false; if (recorderRef.current?.state === "recording") recorderRef.current.stop(); setRecording(false); setPlaying(false); }
        }
        const heroNow = heroRef.current;
        if (heroNow) {
          const active = state.playing || state.recording;
          const sceneStart = currentScene * (runtimeSeconds / scenes.length);
          const sceneTime = Math.max(0, (now - recordStartedAtRef.current) / 1000 - sceneStart);
          const t = active ? sceneTime : 0;
          const actionText = [scenes[currentScene]?.title, scenes[currentScene]?.visual, scenes[currentScene]?.action, scenes[currentScene]?.dialogue, scenes[currentScene]?.caption].filter(Boolean).join(" ").toLowerCase();
          const isJump = /jump|leap|छलांग|कूद/.test(actionText);
          const isWave = /wave|greet|hello|हाथ हिल|अभिवादन/.test(actionText);
          const isRun = /run|sprint|दौड़|भाग/.test(actionText);
          const isFly = /fly|launch|take.?off|hover|soar|उड़|उड़ान/.test(actionText);
          const isLand = /\bland(?:s|ed|ing)?\b|उतर|लैंड/.test(actionText);
          const isInspect = /scan|inspect|zoom|map|look|देख|स्कैन/.test(actionText);
          const isHold = /hold|stabil|protect|रोक|संभाल|बचाव/.test(actionText);
          const isWalk = /walk|move|approach|चल|आगे बढ़/.test(actionText);
          const moving = isWalk || isRun || isFly;
          if (active && isInspect) { heroNow.head.rotation.y = Math.sin(t * 1.8) * 0.28; heroNow.rightArm.rotation.x = -0.75; }
          else { heroNow.head.rotation.y = 0; heroNow.rightArm.rotation.x = 0; }
          const cycle = Math.sin(t * (isRun ? 8 : 5));
          heroNow.root.position.x = active && moving ? Math.sin(t * (isRun ? 2.5 : 1.3)) * 0.62 : 0;
          heroNow.root.position.y = -0.2 + (active && isJump ? Math.max(0, Math.sin(t * 3.2)) * 1.05 : active && isFly ? 0.55 + Math.sin(t * 2.2) * 0.12 : active && isLand ? Math.max(0, 0.55 - t * 0.5) : active && moving ? Math.abs(cycle) * 0.09 : 0);
          heroNow.root.rotation.y = active && moving ? Math.sin(t * 1.4) * 0.18 : 0;
          heroNow.leftArm.rotation.z = active && isWave ? -1.45 + Math.sin(t * 7) * 0.28 : active && isHold ? -0.95 : active && moving ? cycle * 0.42 : -0.12;
          heroNow.rightArm.rotation.z = active && isWave ? 0.15 : active && isHold ? 0.95 : active && moving ? -cycle * 0.42 : 0.12;
          heroNow.leftLeg.rotation.x = active && moving ? cycle * 0.42 : 0;
          heroNow.rightLeg.rotation.x = active && moving ? -cycle * 0.42 : 0;
          if (state.expression === "surprised") heroNow.head.rotation.x = Math.sin(t * 2) * 0.08;
          const cameraTargetX = currentScene === 1 ? 0.7 : currentScene === 2 ? -0.45 : 0;
          camera.position.x += (cameraTargetX - camera.position.x) * 0.035;
          camera.position.z += ((currentScene === 2 ? 7.7 : 8.7) - camera.position.z) * 0.035;
          camera.lookAt(camera.position.x * 0.12, 0.45, 0);
        }
        const bg = BACKDROP_INFO[state.backdrop];
        const sceneSkies = ["#657fae", "#26364f", "#315d75"];
        scene.background = new T.Color(isActivePlayback && usesIronManRescueEnvironments ? sceneSkies[environmentIndex] : bg.sky);
        storyEnvironments.forEach((group, index) => { group.visible = isActivePlayback && usesIronManRescueEnvironments && index === environmentIndex; });
        const sceneTitle = scene.children.find((item) => item.userData.kind === "title") as import("three").Sprite | undefined;
        const sceneSubtitle = scene.children.find((item) => item.userData.kind === "subtitle") as import("three").Sprite | undefined;
        if (isActivePlayback && currentScene !== state.sceneIndex) {
          stateRef.current.sceneIndex = currentScene; setSceneIndex(currentScene);
          if (sceneTitle) { scene.remove(sceneTitle); scene.add(makeTextSprite(T, scenes[currentScene]?.title || "Scene")); const s = scene.children[scene.children.length - 1] as import("three").Sprite; s.userData.kind = "title"; s.position.set(0, 3.55, 0.2); }
          if (sceneSubtitle) { scene.remove(sceneSubtitle); scene.add(makeTextSprite(T, scenes[currentScene]?.dialogue || scenes[currentScene]?.caption || "", true)); const s = scene.children[scene.children.length - 1] as import("three").Sprite; s.userData.kind = "subtitle"; s.position.set(0, -0.9, 0.6); }
        }
        renderer.render(scene, camera);
        rafRef.current = requestAnimationFrame(animate);
      }
      const titleSprite = scene.children.find((item) => item instanceof T.Sprite) as import("three").Sprite | undefined;
      if (titleSprite) titleSprite.userData.kind = "title";
      const subtitleSprite = scene.children.filter((item) => item instanceof T.Sprite)[1] as import("three").Sprite | undefined;
      if (subtitleSprite) subtitleSprite.userData.kind = "subtitle";
      rafRef.current = requestAnimationFrame(animate);
    }
    setup().catch((e) => setError(e instanceof Error ? e.message : "3D scene could not be initialized."));
    return () => { disposed = true; if (rafRef.current) cancelAnimationFrame(rafRef.current); rendererRef.current?.dispose(); rendererRef.current = null; sceneRef.current = null; };
  }, [scenes, runtimeSeconds, usesIronManRescueEnvironments]);

  useEffect(() => {
    if (!sceneRef.current || !heroRef.current) return;
    import("three").then((T) => {
      const scene = sceneRef.current; if (!scene) return;
      scene.remove(heroRef.current!.root);
      heroRef.current = buildCharacter(T, character, expression);
      heroRef.current.root.position.y = -0.2; scene.add(heroRef.current.root);
    });
  }, [character, expression]);

  useEffect(() => {
    if (!sceneRef.current) return;
    import("three").then((T) => {
      const scene = sceneRef.current; if (!scene) return;
      scene.background = new T.Color(BACKDROP_INFO[backdrop].sky);
      const ground = scene.children.find((item) => item instanceof T.Mesh && item.position.y < -1.6) as import("three").Mesh | undefined;
      if (ground) (ground.material as import("three").MeshStandardMaterial).color.set(BACKDROP_INFO[backdrop].ground);
    });
  }, [backdrop]);

  useEffect(() => {
    if (!sceneRef.current) return;
    import("three").then((T) => {
      const scene = sceneRef.current; if (!scene) return;
      const oldTitle = scene.children.find((item) => item.userData.kind === "title");
      const oldSub = scene.children.find((item) => item.userData.kind === "subtitle");
      if (oldTitle) scene.remove(oldTitle); if (oldSub) scene.remove(oldSub);
      const title = makeTextSprite(T, scenes[sceneIndex]?.title || "Your cartoon story"); title.userData.kind = "title"; title.position.set(0, 3.55, 0.2); scene.add(title);
      const sub = makeTextSprite(T, scenes[sceneIndex]?.dialogue || scenes[sceneIndex]?.caption || "", true); sub.userData.kind = "subtitle"; sub.position.set(0, -0.9, 0.6); scene.add(sub);
    });
  }, [sceneIndex, scenes]);

  useEffect(() => () => { if (videoUrl) URL.revokeObjectURL(videoUrl); }, [videoUrl]);

  function togglePreview() {
    const nextPlaying = !stateRef.current.playing;
    if (nextPlaying) {
      const sceneDuration = runtimeSeconds / scenes.length;
      recordStartedAtRef.current = performance.now() - stateRef.current.sceneIndex * sceneDuration * 1000;
    }
    stateRef.current.playing = nextPlaying;
    setPlaying(nextPlaying);
  }

  function renderVideo() {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === "undefined" || !canvas.captureStream) { setError("Video recording is not supported in this browser. Try an updated Chrome browser."); return; }
    const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((type) => MediaRecorder.isTypeSupported(type));
    if (!mimeType) { setError("No supported WebM encoder was found in this browser."); return; }
    if (recorderRef.current?.state === "recording") return;
    setError(""); setVideoUrl(""); setProgress(0); setSceneIndex(0);
    stateRef.current.sceneIndex = 0; recordStartedAtRef.current = performance.now(); stateRef.current.recording = true; stateRef.current.playing = true;
    const stream = canvas.captureStream(24);
    const recorder = new MediaRecorder(stream, { mimeType });
    recorderRef.current = recorder; chunksRef.current = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
    recorder.onerror = () => { setError("Recording failed. Please try again."); stateRef.current.recording = false; stateRef.current.playing = false; setRecording(false); setPlaying(false); stream.getTracks().forEach((track) => track.stop()); };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: mimeType });
      if (blob.size) setVideoUrl(URL.createObjectURL(blob)); else setError("The exported video was empty.");
      stream.getTracks().forEach((track) => track.stop());
      stateRef.current.playing = false; setPlaying(false); setRecording(false);
    };
    recorder.start(1000); setRecording(true);
    const started = performance.now();
    const tick = () => { if (!stateRef.current.recording) return; if ((performance.now() - started) / 1000 >= runtimeSeconds) { stateRef.current.recording = false; if (recorder.state === "recording") recorder.stop(); return; } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  return (
    <section className="animation-studio" aria-label="3D animated video studio">
      <div className="animation-heading">
        <div><span className="step">03</span><div><h3>3D Character Studio</h3><p>Original characters • real-time 3D preview • local rendering</p></div></div>
        <span className="local-pill">FREE • LOCAL</span>
      </div>
      <div className="animation-layout">
        <div className="animation-preview"><canvas ref={canvasRef} width={720} height={1280} aria-label="3D cartoon animation preview" />{recording && <div className="render-overlay">Rendering your cartoon… {progress}%</div>}</div>
        <div className="animation-controls">
          <label htmlFor="cartton-character">Choose your original character</label>
          <select id="cartton-character" value={character} onChange={(e) => setCharacter(e.target.value as CharacterId)}>{Object.entries(CHARACTER_INFO).map(([id, info]) => <option key={id} value={id}>{info.name} — {info.description}</option>)}</select>
          <label htmlFor="cartton-expression">Character expression</label>
          <select id="cartton-expression" value={expression} onChange={(e) => setExpression(e.target.value as Expression)}><option value="happy">Happy</option><option value="brave">Brave</option><option value="surprised">Surprised</option></select>
          <label htmlFor="cartton-backdrop">Scene background</label>
          <select id="cartton-backdrop" value={backdrop} onChange={(e) => setBackdrop(e.target.value as Backdrop)}>{Object.entries(BACKDROP_INFO).map(([id, info]) => <option key={id} value={id}>{info.name}</option>)}</select>
          <label htmlFor="cartton-scene">Story scene</label>
          <select id="cartton-scene" value={sceneIndex} onChange={(e) => setSceneIndex(Number(e.target.value))}>{scenes.map((scene, i) => <option key={i} value={i}>Scene {i + 1}: {scene.title}</option>)}</select>
          <div className="render-stat"><strong>{runtimeSeconds}s</strong><span>3 story beats • 9:16 vertical • 24 fps</span></div>
          <p className="render-note">Choose an original 3D character, expression and backdrop. Character movement is animated in your browser. No paid video-generation service is used. Voice and music are planned for the next milestone.</p>
          <button className="button button-primary" onClick={togglePreview} disabled={recording}>{playing ? "Pause animation" : "▶ Play 3D animation"}</button>
          <button className="button button-dark" onClick={renderVideo} disabled={recording}>{recording ? `Rendering… ${progress}%` : "Create downloadable video"}</button>
          {recording && <div className="render-progress"><span style={{ width: `${progress}%` }} /></div>}
          {videoUrl && <a className="button button-download" href={videoUrl} download="cartton-3d-cartoon.webm">↓ Download 3D video (WebM)</a>}
          {error && <p className="render-error" role="alert">{error}</p>}
          <p className="format-note">This is a procedural 3D prototype using original geometric characters, not AI-generated cinematic footage. Export is WebM; MP4 requires separate encoder compatibility testing.</p>
        </div>
      </div>
    </section>
  );
}
