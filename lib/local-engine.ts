type LocalBrief = { topic: string; style: string; language: string; duration: string };

const languageCopy: Record<string, { hook: string; close: string; music: string }> = {
  Hindi: {
    hook: "शहर की रात अचानक खतरे के सायरन से गूंज उठी।",
    close: "क्या हमारा हीरो शहर को बचा पाएगा? अगली कहानी के लिए जुड़े रहिए।",
    music: "तेज cinematic superhero music, अंत में hopeful finish"
  },
  Hinglish: {
    hook: "Raat ke beech shehar mein danger alarm baj uthta hai.",
    close: "Kya hamara hero shehar ko bacha payega? Next story ke liye follow karein.",
    music: "Fast cinematic superhero score with a hopeful finish"
  },
  English: {
    hook: "A midnight emergency sends the entire city into panic.",
    close: "Will our hero save the city in time? Follow for the next chapter.",
    music: "Fast cinematic superhero score with a hopeful finish"
  },
  Gujarati: {
    hook: "રાત્રે અચાનક શહેરમાં જોખમના સાયરન વાગવા લાગે છે.",
    close: "શું આપણો હીરો શહેરને બચાવી શકશે? આગળની વાર્તા માટે જોડાયેલા રહો.",
    music: "રોમાંચક સિનેમેટિક સુપરહીરો સંગીત"
  },
  Marathi: {
    hook: "मध्यरात्री शहरात धोक्याचे सायरन वाजू लागतात.",
    close: "आपला हिरो शहराला वाचवू शकेल का? पुढील कथेसाठी जोडलेले राहा.",
    music: "वेगवान सिनेमॅटिक सुपरहिरो संगीत"
  }
};

function makeScenes(topic: string, language: string) {
  const hi = language === "Hindi";
  const en = language === "English";
  const hinglish = language === "Hinglish";
  const ironMan = /iron\s*man|आयरन\s*मैन/i.test(topic);

  if (ironMan) {
    if (en) return [
      ["HOOK", "00:00–00:06", "A wave of rogue security drones dives toward a crowded city bridge.", "Iron Man hears the emergency alert inside his workshop and launches into the night.", "CITY UNDER ATTACK"],
      ["THE HERO", "00:06–00:15", "Inside the suit, warning lights flash as the hero scans the bridge.", "He spots a damaged support beam and realizes the drones are only a distraction.", "A TRAP?"],
      ["THE PLAN", "00:15–00:27", "Iron Man projects a holographic map and redirects the drones away from the crowd.", "Instead of fighting blindly, he uses a clever signal to draw the machines toward an empty rooftop.", "THINK. THEN ACT."],
      ["CLIMAX", "00:27–00:42", "The lead drone locks onto the suit. Iron Man uses a controlled energy burst to disable its control core.", "The drones power down one by one. The bridge is safe, and the people cheer.", "THREAT DISABLED"],
      ["ENDING", "00:42–00:50", "Iron Man lands gently as sunrise touches the skyline.", "Being a hero is not only about powerful armor. It is about using intelligence and courage to protect others.", "COURAGE + INTELLIGENCE"]
    ];
    if (hinglish) return [
      ["HOOK", "00:00–00:06", "Raat ke waqt city bridge par rogue drones attack kar dete hain.", "Iron Man ko workshop mein emergency alert milta hai aur woh turant suit pehenkar launch karta hai.", "CITY IN DANGER"],
      ["THE HERO", "00:06–00:15", "Suit ke HUD par warning lights blink karti hain. Iron Man bridge scan karta hai.", "Use pata chalta hai ki drones ka attack sirf distraction hai; bridge ka support beam damage ho raha hai.", "YEH EK TRAP HAI?"],
      ["THE PLAN", "00:15–00:27", "Iron Man holographic map banakar drones ko crowd se door guide karta hai.", "Blind fight karne ke bajay woh smart signal se drones ko empty rooftop ki taraf kheenchta hai.", "SMART PLAN"],
      ["CLIMAX", "00:27–00:42", "Lead drone suit par lock karta hai. Iron Man precise energy burst se control core disable karta hai.", "Ek-ek karke drones band ho jaate hain aur bridge safe ho jata hai.", "THREAT DISABLED"],
      ["ENDING", "00:42–00:50", "Sunrise ke saath Iron Man city skyline par land karta hai.", "Hero banna sirf powerful suit pehenna nahi, intelligence aur courage se logon ki raksha karna hai.", "COURAGE + INTELLIGENCE"]
    ];
    if (hi) return [
      ["शहर पर हमला", "00:00–00:06", "रात के समय कई अनियंत्रित ड्रोन एक व्यस्त पुल पर हमला कर देते हैं।", "आयरन मैन को अपनी वर्कशॉप में आपातकालीन संदेश मिलता है। वह तुरंत अपना कवच पहनकर उड़ान भरता है।", "शहर खतरे में है!"],
      ["खतरे की असली वजह", "00:06–00:15", "आयरन मैन अपने हेलमेट के डिस्प्ले से पुल और ड्रोन को स्कैन करता है।", "उसे पता चलता है कि ड्रोन लोगों का ध्यान भटका रहे हैं, जबकि पुल का एक मजबूत सहारा टूटने वाला है।", "यह एक जाल है!"],
      ["समझदारी भरी योजना", "00:15–00:27", "आयरन मैन एक होलोग्राम मैप बनाकर ड्रोन की दिशा बदलता है।", "वह बिना अंधाधुंध लड़ाई किए एक खास सिग्नल से सभी ड्रोन को खाली इमारत की छत की ओर ले जाता है।", "ताकत से पहले दिमाग"],
      ["आखिरी मुकाबला", "00:27–00:42", "सबसे बड़ा ड्रोन आयरन मैन पर निशाना साधता है। वह सही समय पर नियंत्रित ऊर्जा किरण छोड़ता है।", "ड्रोन का कंट्रोल सिस्टम बंद हो जाता है। बाकी ड्रोन भी रुक जाते हैं और पुल पर फंसे लोग सुरक्षित बच जाते हैं।", "खतरा खत्म!"],
      ["हीरो की सीख", "00:42–00:50", "सूरज उगते समय आयरन मैन शहर की छत पर उतरता है।", "असली हीरो सिर्फ ताकतवर कवच से नहीं बनता। दूसरों की रक्षा के लिए बुद्धि और साहस का सही इस्तेमाल करना ही बहादुरी है।", "बुद्धि + साहस = हीरो"]
    ];
    return [
      ["HOOK", "00:00–00:06", languageCopy[language]?.hook ?? languageCopy.Hindi.hook, "Iron Man receives an emergency signal and flies toward the city.", "CITY IN DANGER"],
      ["DISCOVERY", "00:06–00:15", "Iron Man scans the danger and discovers a hidden threat.", "He understands that quick thinking matters more than a reckless fight.", "FIND THE REAL THREAT"],
      ["THE PLAN", "00:15–00:27", "A holographic plan appears around the hero.", "He uses a clever strategy to move danger away from innocent people.", "SMARTER, NOT STRONGER"],
      ["CLIMAX", "00:27–00:42", "The final machine targets the armor.", "Iron Man disables its control system and saves the city.", "CITY SAFE"],
      ["ENDING", "00:42–00:50", "The hero watches the sunrise over the city.", "Courage and intelligence make a true hero.", "A HERO'S LESSON"]
    ];
  }

  return [
    ["HOOK", "00:00–00:06", languageCopy[language]?.hook ?? languageCopy.Hindi.hook, "Show the main subject: " + topic + ".", topic.toUpperCase()],
    ["SETUP", "00:06–00:15", "Introduce the main character, place and goal connected to " + topic + ".", "Show what the character wants and what is stopping them.", "THE CHALLENGE"],
    ["RISING ACTION", "00:15–00:27", "The first attempt does not go as planned. A new obstacle appears.", "The character studies the problem and tries a different approach to " + topic + ".", "A NEW PLAN"],
    ["CLIMAX", "00:27–00:42", "The biggest challenge arrives. Use close-ups, movement and clear visual stakes.", "The character takes a brave, specific action and changes the outcome.", "THE TURNING POINT"],
    ["ENDING", "00:42–00:50", "Show the result and the character's reaction.", languageCopy[language]?.close ?? languageCopy.Hindi.close, "THE END"]
  ];
}

export function buildLocalScript({ topic, style, language, duration }: LocalBrief): string {
  const t = topic.trim();
  const scenes = makeScenes(t, language);
  const isHindi = language === "Hindi";
  const styleGuide = style === "Cartoon story"
    ? (isHindi ? "2D कार्टून फिल्म लुक, consistent character design, expressive poses, cinematic lighting और smooth camera movement।" : "2D animated cartoon film look, consistent character design, expressive poses, cinematic lighting and smooth camera movement.")
    : (isHindi ? "साफ 2D illustrated visuals, readable composition, expressive character और smooth camera movement।" : "Clean 2D illustrated visuals, readable composition, expressive characters and smooth camera movement.");
  const scale = duration === "1–3 minutes" ? "Expand each scene with 2–3 extra action beats and longer dialogue." : duration === "3–5 minutes" ? "Expand each scene into a detailed sequence with multiple shots, reactions and dialogue." : "Keep the story concise for a short video.";
  const title = /iron\s*man|आयरन\s*मैन/i.test(t) ? (isHindi ? "आयरन मैन: शहर पर ड्रोन हमला" : "Iron Man: Attack of the Rogue Drones") : t;
  return [
    "TITLE: " + title,
    "CONCEPT: " + (isHindi ? "एक मौलिक " : "An original ") + style + " story based on: " + t,
    "CREATION MODE: Local Engine — generated without an AI API call",
    "LANGUAGE: " + language + " | DURATION: " + duration,
    "STYLE GUIDE: " + styleGuide,
    "STORY ARC: Hook → Threat → Plan → Climax → Resolution",
    "",
    ...scenes.flatMap((s, i) => [
      "SCENE " + (i + 1) + " — " + s[0] + " [" + s[1] + "]",
      "VISUAL: " + s[2] + " " + styleGuide,
      "ACTION / VOICEOVER: " + s[3],
      "ON-SCREEN TEXT: " + s[4],
      "CAMERA: " + (i === 0 ? "Wide establishing shot, then fast push-in." : i === 3 ? "Dynamic tracking shot, close-up on the decisive action." : "Medium shot, expressive reaction, gentle camera movement."),
      "SFX: " + (i === 0 ? "Emergency alert and rising whoosh." : i === 3 ? "Energy pulse, mechanical shutdown, crowd cheer." : "Soft cinematic movement and ambient city sound."),
      ""
    ]),
    "MUSIC: " + (languageCopy[language]?.music ?? languageCopy.Hindi.music) + ". Keep narration clear and music low.",
    "EDITING: Match cuts to action, animate captions, use consistent character proportions and color palette.",
    "DURATION NOTE: " + scale,
    "PRODUCTION NOTE: Original fan-style story draft. Review character rights and platform policies before commercial publication."
  ].join("\n");
}
