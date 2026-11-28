type LocalBrief = { topic: string; style: string; language: string; duration: string };

type StoryPack = {
  genre: string;
  hero: string;
  want: string;
  flaw: string;
  obstacle: string;
  twist: string;
  choice: string;
  payoff: string;
};

const packs: StoryPack[] = [
  { genre: "Adventure", hero: "a curious young explorer", want: "find a lost map before the monsoon arrives", flaw: "acts before understanding the danger", obstacle: "a collapsing trail and a misleading clue", twist: "the map is hidden in the one place everyone ignored", choice: "save a trapped rival instead of grabbing the map", payoff: "the rival becomes an ally and the real treasure is discovered together" },
  { genre: "Mystery", hero: "a sharp-minded young detective", want: "discover who is sending strange messages", flaw: "trusts evidence too quickly", obstacle: "three suspects with convincing alibis", twist: "the messages are warnings from someone inside the investigation", choice: "reveal their own mistake to protect an innocent person", payoff: "the mystery is solved and trust is rebuilt" },
  { genre: "Comedy", hero: "an overconfident beginner inventor", want: "win the town's invention contest", flaw: "never tests a plan before showing off", obstacle: "a machine that keeps doing the opposite of its job", twist: "the accidental chaos solves a real town problem", choice: "admit the failure and let the neighbours help", payoff: "the team wins a special community prize" },
  { genre: "Fantasy", hero: "a quiet apprentice with an unusual gift", want: "restore the fading light of their village", flaw: "believes their small gift is useless", obstacle: "a forest that changes whenever someone tells a lie", twist: "the ancient spell responds to honesty, not power", choice: "confess the truth they have been hiding", payoff: "the light returns and the apprentice finds confidence" },
  { genre: "Superhero", hero: "a young guardian with a powerful suit", want: "protect a crowded city during a blackout", flaw: "tries to solve every problem alone", obstacle: "a chain reaction across the city's rescue systems", twist: "the apparent villain is trying to prevent a larger accident", choice: "work with the rival and trust ordinary people to help", payoff: "the city is safe because everyone contributes" },
  { genre: "Moral", hero: "a child who finds a lost purse", want: "buy a long-awaited gift", flaw: "is tempted to keep what is not theirs", obstacle: "friends encourage an easy shortcut", twist: "the purse belongs to someone who needs the money urgently", choice: "return it even when nobody is watching", payoff: "the child earns genuine respect and self-respect" },
  { genre: "Educational", hero: "a playful young science club member", want: "understand why the neighbourhood pond is changing", flaw: "jumps to conclusions", obstacle: "conflicting guesses and incomplete observations", twist: "the cause is a small everyday habit nobody noticed", choice: "collect evidence and invite the community to act", payoff: "the pond begins recovering and the lesson spreads" }
];

const copy: Record<string, { hook: string; close: string; music: string; labels: string[] }> = {
  Hindi: {
    hook: "उस दिन सब कुछ सामान्य लग रहा था… फिर अचानक एक ऐसी घटना हुई जिसने सब बदल दिया।",
    close: "कभी-कभी सबसे बड़ी जीत ताकत से नहीं, सही फैसले से मिलती है।",
    music: "भावनात्मक cinematic score, तनाव के समय तेज और अंत में hopeful",
    labels: ["शुरुआत", "लक्ष्य", "मुश्किल", "बड़ा मोड़", "फैसला", "अंजाम"]
  },
  Hinglish: {
    hook: "Sab kuch normal lag raha tha… tabhi ek aisi घटना hui jisne sab badal diya.",
    close: "Kabhi-kabhi sabse badi jeet power se nahi, sahi decision se milti hai.",
    music: "Emotional cinematic score, tense build and hopeful ending",
    labels: ["HOOK", "GOAL", "PROBLEM", "TWIST", "BIG DECISION", "PAYOFF"]
  },
  English: {
    hook: "It was an ordinary day… until one unexpected event changed everything.",
    close: "Sometimes the biggest victory comes from the right choice, not the greatest power.",
    music: "Emotional cinematic score with a tense build and hopeful ending",
    labels: ["HOOK", "THE GOAL", "THE OBSTACLE", "THE REVEAL", "THE CHOICE", "PAYOFF"]
  }
};

function choosePack(topic: string, style: string): StoryPack {
  const text = (topic + " " + style).toLowerCase();
  const index = /mystery|detective| रहस्य|जासूस/.test(text) ? 1
    : /comedy|funny|मजेदार|हास्य/.test(text) ? 2
    : /fantasy|magic|dragon|जादू|परी/.test(text) ? 3
    : /superhero|hero|robot|iron man|super man|आयरन मैन/.test(text) ? 4
    : /moral|lesson|ईमानदारी|सीख|पंचतंत्र/.test(text) ? 5
    : /science|space|planet|education|विज्ञान|अंतरिक्ष/.test(text) ? 6
    : /adventure|journey|treasure|खजाना|सफर/.test(text) ? 0
    : Math.abs([...topic].reduce((n, c) => n + c.charCodeAt(0), 0)) % packs.length;
  return packs[index];
}

function localize(language: string, en: string, hi: string, hinglish: string): string {
  if (language === "Hindi") return hi;
  if (language === "Hinglish") return hinglish;
  return en;
}

export function buildLocalScript({ topic, style, language, duration }: LocalBrief): string {
  const t = topic.trim();
  const pack = choosePack(t, style);
  const c = copy[language] ?? copy.English;
  const isHindi = language === "Hindi";
  const styleGuide = style === "Cartoon story"
    ? (isHindi ? "2D कार्टून फिल्म लुक, हर दृश्य में एक जैसे किरदार, expressive चेहरे, cinematic lighting और smooth camera movement।" : "2D animated film look, consistent character model, expressive faces, cinematic lighting and smooth camera movement.")
    : (isHindi ? "साफ illustrated visuals, मजबूत composition, expressive characters और readable action।" : "Clean illustrated visuals, strong composition, expressive characters and readable action.");
  const title = localize(language, "The Secret Behind " + t, t + " के पीछे का रहस्य", t + " ke peeche ka raaz");
  const scenes = [
    { beat: c.labels[0], visual: localize(language, "A close-up reveals a strange clue connected to " + t + ".", " " + t + " से जुड़ा एक रहस्यमय सुराग दिखाई देता है।", t + " se juda ek mysterious clue saamne aata hai."), action: c.hook },
    { beat: c.labels[1], visual: localize(language, "Introduce " + pack.hero + " in a vivid location.", pack.hero + " का परिचय एक जीवंत जगह पर दें।", pack.hero + " ko ek lively location mein introduce karein."), action: localize(language, "The character wants to " + pack.want + ". But their weakness is that they " + pack.flaw + ".", "किरदार का लक्ष्य है: " + pack.want + "। लेकिन उसकी कमजोरी है कि वह " + pack.flaw + "।", "Character ka goal hai " + pack.want + ". Lekin uski weakness hai ki woh " + pack.flaw + ".") },
    { beat: c.labels[2], visual: localize(language, "The obstacle becomes visible; use quick cuts and reaction shots.", "बाधा सामने आती है; तेज कट और reaction shots दिखाएं।", "Obstacle saamne aata hai; quick cuts aur reaction shots use karein."), action: localize(language, "The plan fails because of " + pack.obstacle + ". The character must rethink the approach.", "योजना " + pack.obstacle + " के कारण विफल हो जाती है। अब किरदार को नया रास्ता सोचना होगा।", "Plan fail hota hai: " + pack.obstacle + ". Ab character ko naya approach sochna hoga.") },
    { beat: c.labels[3], visual: localize(language, "A dramatic reveal reframes what the audience thought was happening.", "एक नाटकीय खुलासा दर्शकों की अब तक की सोच बदल देता है।", "Ek dramatic reveal audience ki soch badal deta hai."), action: localize(language, "The surprising truth: " + pack.twist + ".", "चौंकाने वाला सच: " + pack.twist + "।", "Unexpected truth: " + pack.twist + ".") },
    { beat: c.labels[4], visual: localize(language, "Hold on the hero's face, then move into the decisive action.", "किरदार के चेहरे पर ठहरें, फिर निर्णायक action दिखाएं।", "Hero ke expression par hold karein, phir decisive action dikhayein."), action: localize(language, "At the turning point, the character chooses to " + pack.choice + ".", "निर्णायक पल में किरदार फैसला करता है: " + pack.choice + "।", "Turning point par character choose karta hai: " + pack.choice + ".") },
    { beat: c.labels[5], visual: localize(language, "Show the consequence, a warm reaction and a memorable final frame.", "नतीजा, भावनात्मक प्रतिक्रिया और यादगार अंतिम दृश्य दिखाएं।", "Result, emotional reaction aur ek memorable final frame dikhayein."), action: localize(language, "The result: " + pack.payoff + ". " + c.close, "नतीजा: " + pack.payoff + "। " + c.close, "Result: " + pack.payoff + ". " + c.close) }
  ];
  const durationNote = duration === "1–3 minutes"
    ? localize(language, "Expand every beat into 2–3 shots with character reactions and short dialogue.", "हर beat को 2–3 shots, reactions और छोटे संवादों के साथ विस्तार दें।", "Har beat ko 2–3 shots, reactions aur short dialogues ke saath expand karein.")
    : duration === "3–5 minutes"
      ? localize(language, "Add sub-scenes, a character interaction and a second failed attempt before the reveal.", "खुलासे से पहले छोटे दृश्य, किरदारों की बातचीत और एक असफल दूसरा प्रयास जोड़ें।", "Reveal se pehle sub-scenes, character interaction aur ek second failed attempt add karein.")
      : localize(language, "Keep each beat focused; remove any shot that does not move the plot forward.", "हर दृश्य को केंद्रित रखें; जो shot कहानी आगे न बढ़ाए उसे हटाएं।", "Har beat focused rakhein; jo shot plot aage na badhaye use hata dein.");
  return [
    "TITLE: " + title,
    "TOPIC: " + t,
    "GENRE ENGINE: " + pack.genre,
    "CREATION MODE: Local Writer Brain — no AI API call",
    "LANGUAGE: " + language + " | TARGET DURATION: " + duration,
    "STYLE GUIDE: " + styleGuide,
    "STORY DNA: Goal → flaw → obstacle → reveal → meaningful choice → emotional payoff",
    "",
    ...scenes.flatMap((s, i) => [
      "SCENE " + (i + 1) + " — " + s.beat,
      "VISUAL: " + s.visual + " " + styleGuide,
      "ACTION / VOICEOVER: " + s.action,
      "DIALOGUE: " + (i === 4 ? localize(language, "“I know what I have to do.”", "“मुझे पता है कि अब क्या करना है।”", "“Ab mujhe pata hai kya karna hai.”") : localize(language, "Use one short, natural character line if the moment needs it.", "जरूरत हो तो एक छोटा और स्वाभाविक संवाद रखें।", "Zarurat ho to ek short, natural dialogue rakhein.")),
      "ON-SCREEN TEXT: " + (i === 0 ? t.toUpperCase() : s.beat.toUpperCase()),
      "CAMERA: " + (i === 0 ? "Extreme close-up → wide reveal." : i === 3 ? "Slow push-in, then a reveal cut." : i === 4 ? "Close-up → decisive tracking shot." : "Medium shot with expressive reaction and gentle movement."),
      "SFX: " + (i === 0 ? "Mystery sting and soft whoosh." : i === 3 ? "Rising impact and short silence before reveal." : i === 4 ? "Action hit synced to the choice." : "Light ambience and scene-specific movement."),
      ""
    ]),
    "MUSIC: " + c.music + ". Keep narration clear and music below dialogue.",
    "EDITING: Clear cause-and-effect between scenes, consistent character design, readable captions, purposeful transitions.",
    "DURATION PLAN: " + durationNote,
    "WRITER BRAIN QUALITY CHECK: One clear goal ✓ escalating obstacle ✓ meaningful reveal ✓ active hero choice ✓ consequence/payoff ✓",
    "ORIGINALITY NOTE: This is a locally assembled original draft pattern, not a copied online story. Use original characters and verify rights before commercial use."
  ].join("\n");
}
