type LocalBrief = { topic: string; style: string; language: string; duration: string };

const copy: Record<string, { hook: string; setup: string; action: string; payoff: string; close: string; visual: string }> = {
  Hindi: {
    hook: "क्या आपने कभी सोचा है? आज की यह कहानी आपको चौंका देगी।",
    setup: "चलिए, इस विचार को आसान तरीके से समझते हैं।",
    action: "अब कहानी में एक नया मोड़ आता है और हमारा किरदार अगला कदम उठाता है।",
    payoff: "यहीं से पूरी बात साफ होती है और हमें असली सीख मिलती है।",
    close: "अगर यह कहानी पसंद आई हो, तो वीडियो को शेयर करें और ऐसी ही कहानियों के लिए जुड़े रहें।",
    visual: "रंगीन 2D cartoon दृश्य, साफ composition, expressive character और smooth camera movement।"
  },
  Hinglish: {
    hook: "Ek second! Kya aapne kabhi is angle se socha hai?",
    setup: "Chaliye, is idea ko simple story mein samajhte hain.",
    action: "Ab story mein ek interesting twist aata hai aur character next step leta hai.",
    payoff: "Yahin par main point clear hota hai aur humein useful lesson milta hai.",
    close: "Video pasand aaye to share karein aur aise content ke liye follow karein.",
    visual: "Bright 2D cartoon look, expressive character, clean composition and smooth camera movement."
  },
  English: {
    hook: "Wait a moment. Have you ever looked at this idea differently?",
    setup: "Let's break it down through a simple visual story.",
    action: "A new twist changes the situation, and our character takes the next step.",
    payoff: "Now the key idea becomes clear and the lesson makes sense.",
    close: "If this helped, share the video and follow for more.",
    visual: "Bright 2D cartoon style, expressive character, clean composition and smooth camera movement."
  },
  Gujarati: {
    hook: "એક ક્ષણ! શું તમે ક્યારેય આ રીતે વિચાર્યું છે?",
    setup: "ચાલો, આ વિચારને સરળ વાર્તા દ્વારા સમજીએ.",
    action: "હવે વાર્તામાં નવો વળાંક આવે છે અને પાત્ર આગળ વધે છે.",
    payoff: "અહીં મુખ્ય વાત સ્પષ્ટ થાય છે અને આપણને શીખ મળે છે.",
    close: "વિડિયો ગમ્યો હોય તો શેર કરો અને વધુ માટે જોડાયેલા રહો.",
    visual: "રંગીન 2D કાર્ટૂન દૃશ્ય, અભિવ્યક્તિપૂર્ણ પાત્ર અને સરળ કેમેરા મૂવમેન્ટ."
  },
  Marathi: {
    hook: "थांबा! तुम्ही कधी या गोष्टीचा असा विचार केला आहे का?",
    setup: "चला, ही कल्पना एका सोप्या कथेतून समजून घेऊया.",
    action: "आता कथेत एक नवे वळण येते आणि पात्र पुढचे पाऊल टाकते.",
    payoff: "इथे मुख्य मुद्दा स्पष्ट होतो आणि आपल्याला शिकायला मिळते.",
    close: "व्हिडिओ आवडला तर शेअर करा आणि अशाच माहितीसाठी जोडलेले राहा.",
    visual: "रंगीत 2D कार्टून दृश्य, भावपूर्ण पात्र आणि सहज कॅमेरा हालचाल."
  }
};

export function buildLocalScript({ topic, style, language, duration }: LocalBrief): string {
  const t = topic.trim();
  const c = copy[language] ?? copy.Hindi;
  const long = duration !== "30–60 seconds";
  const scenes = [
    { time: "00:00–00:06", name: "HOOK", voice: c.hook, screen: t.toUpperCase() },
    { time: "00:06–00:15", name: "INTRODUCTION", voice: c.setup + " विषय है: " + t + ".", screen: "आज का विषय" },
    { time: "00:15–00:27", name: "MAIN BEAT", voice: c.action + " " + t + " को एक उदाहरण और स्पष्ट कदमों से दिखाएँ।", screen: "कदम-दर-कदम" },
    ...(long ? [{ time: "00:27–00:42", name: "EXPLANATION", voice: "पहले स्थिति को ध्यान से देखें, फिर सही विकल्प चुनें। छोटे और स्पष्ट उदाहरण दर्शक को बात समझने में मदद करते हैं।", screen: "मुख्य बात समझें" }] : []),
    { time: long ? "00:42–00:53" : "00:27–00:42", name: "PAYOFF", voice: c.payoff, screen: "याद रखने वाली बात" },
    { time: long ? "00:53–01:00" : "00:42–00:50", name: "CALL TO ACTION", voice: c.close, screen: "LIKE • SHARE • FOLLOW" }
  ];
  const title = t.length > 54 ? t.slice(0, 51) + "..." : t;
  return [
    "TITLE: " + title,
    "CONCEPT: " + style + " video about " + t,
    "CREATION MODE: Local Engine — generated without an AI API call",
    "STYLE GUIDE: " + c.visual,
    "",
    ...scenes.flatMap((s, i) => [
      "SCENE " + (i + 1) + " — " + s.name + " [" + s.time + "]",
      "VISUAL: " + c.visual + " Show: " + t + ". Use a consistent main character and readable background.",
      "VOICEOVER: " + s.voice,
      "ON-SCREEN TEXT: " + s.screen,
      "EDIT: Gentle zoom, clean cut, captions synced to narration.",
      ""
    ]),
    "AUDIO: Use royalty-free upbeat background music at low volume; keep narration clear.",
    "PRODUCTION NOTE: This is an editable starter draft. Customize examples, character actions and exact timings before export."
  ].join("\n");
}
