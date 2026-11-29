type LocalBrief = { topic: string; style: string; language: string; duration: string };

type StoryPack = {
  genre: string; hero: string; want: string; flaw: string;
  obstacle: string; twist: string; choice: string; payoff: string;
};

const packs: StoryPack[] = [
  { genre: "Adventure", hero: "a curious young explorer", want: "find a lost map before the monsoon arrives", flaw: "acting before understanding the danger", obstacle: "a collapsing trail and a misleading clue", twist: "the map is hidden in the one place everyone ignored", choice: "save a trapped rival instead of grabbing the map", payoff: "the rival becomes an ally and the real treasure is discovered together" },
  { genre: "Mystery", hero: "a sharp-minded young detective", want: "discover who is sending strange messages", flaw: "trusting evidence too quickly", obstacle: "three suspects with convincing alibis", twist: "the messages are warnings from someone inside the investigation", choice: "reveal their own mistake to protect an innocent person", payoff: "the mystery is solved and trust is rebuilt" },
  { genre: "Comedy", hero: "an overconfident beginner inventor", want: "win the town's invention contest", flaw: "showing off before testing a plan", obstacle: "a machine that keeps doing the opposite of its job", twist: "the accidental chaos solves a real town problem", choice: "admit the failure and let the neighbours help", payoff: "the team wins a special community prize" },
  { genre: "Fantasy", hero: "a quiet apprentice with an unusual gift", want: "restore the fading light of their village", flaw: "believing their small gift is useless", obstacle: "a forest that changes whenever someone tells a lie", twist: "the ancient spell responds to honesty, not power", choice: "confess the truth they have been hiding", payoff: "the light returns and the apprentice finds confidence" },
  { genre: "Superhero", hero: "a young guardian with a powerful suit", want: "protect a crowded city during a blackout", flaw: "trying to solve every problem alone", obstacle: "a chain reaction across the city's rescue systems", twist: "the apparent villain is trying to prevent a larger accident", choice: "work with the rival and trust ordinary people to help", payoff: "the city is safe because everyone contributes" },
  { genre: "Moral", hero: "a child who finds a lost purse", want: "buy a long-awaited gift", flaw: "keeping something that is not theirs", obstacle: "friends encouraging an easy shortcut", twist: "the purse belongs to someone who urgently needs the money", choice: "return it even when nobody is watching", payoff: "the child earns genuine respect and self-respect" },
  { genre: "Educational", hero: "a playful young science club member", want: "understand why the neighbourhood pond is changing", flaw: "jumping to conclusions", obstacle: "conflicting guesses and incomplete observations", twist: "the cause is a small everyday habit nobody noticed", choice: "collect evidence and invite the community to act", payoff: "the pond begins recovering and the lesson spreads" },
  { genre: "Explainer", hero: "a curious learner", want: "find a clear answer to an important everyday question", flaw: "accepting the first explanation without checking it", obstacle: "conflicting claims and incomplete information", twist: "one overlooked fact connects the clues", choice: "check reliable evidence and explain the idea simply", payoff: "the answer becomes clear and helps others make a better decision" },
  { genre: "Product Promo", hero: "a customer comparing practical options", want: "understand whether a product fits an everyday need", flaw: "assuming every marketing claim is proven", obstacle: "unclear features, usage details and limitations", twist: "a clear demonstration shows what the product actually does", choice: "present only verified features and state limitations honestly", payoff: "viewers understand the product's use and can decide whether it suits their needs" }
];

const copy: Record<string, { hook: string; close: string; music: string; labels: string[] }> = {
  Hindi: { hook: "उस दिन सब कुछ सामान्य था… फिर शहर की सारी बत्तियाँ एक साथ बुझ गईं।", close: "असली हीरो वह है जो दूसरों के साथ मिलकर मुश्किल का हल निकालता है।", music: "भावनात्मक cinematic score, तनाव के समय तेज और अंत में hopeful", labels: ["शुरुआत", "लक्ष्य", "मुश्किल", "बड़ा मोड़", "फैसला", "अंजाम"] },
  Hinglish: { hook: "Sab normal tha… tabhi poore shehar ki lights ek saath band ho gayi.", close: "Real hero woh hai jo sabke saath milkar problem solve karta hai.", music: "Emotional cinematic score, tense build and hopeful ending", labels: ["HOOK", "GOAL", "PROBLEM", "TWIST", "BIG DECISION", "PAYOFF"] },
  English: { hook: "It was a normal evening… until every light in the city went dark.", close: "A real hero knows that saving a city takes more than one person.", music: "Emotional cinematic score with a tense build and hopeful ending", labels: ["HOOK", "THE GOAL", "THE OBSTACLE", "THE REVEAL", "THE CHOICE", "PAYOFF"] }
};

function choosePack(topic: string, style: string): StoryPack {
  const text = topic.toLowerCase();
  const topicIndex = /mystery|detective|रहस्य|जासूस/.test(text) ? 1
    : /comedy|funny|मजेदार|हास्य/.test(text) ? 2
    : /fantasy|magic|dragon|जादू|परी/.test(text) ? 3
    : /superhero|hero|robot|iron\s*man|super\s*man|आयरन मैन/.test(text) ? 4
    : /moral|lesson|ईमानदारी|सीख|पंचतंत्र/.test(text) ? 5
    : /science|space|planet|solar\s*system|physics|biology|chemistry|astronomy|photosynthesis|gravity|water\s*cycle|ecosystem|ecology|volcano|electricity|magnetism|climate|weather|environment|pollution|renewable\s*energy|solar\s*energy|kinetic\s*energy|potential\s*energy|energy\s*transfer|atom|molecule|cell\s*biology|cell\s*structure|human\s*body|digestive\s*system|moon\s*phase|lunar|eclipse|galaxy|constellation|stellar|विज्ञान|अंतरिक्ष|प्रकाश\s*संश्लेषण|गुरुत्वाकर्षण|जल\s*चक्र|पारिस्थितिकी|ज्वालामुखी|बिजली|चुंबकत्व|जलवायु|मौसम|पर्यावरण|प्रदूषण|परमाणु|अणु|कोशिका\s*विज्ञान|मानव\s*शरीर|पाचन\s*तंत्र|चंद्रमा\s*के\s*चरण|चंद्र\s*ग्रहण|आकाशगंगा|नक्षत्र|तारामंडल/.test(text) ? 7
    : /adventure|journey|treasure|खजाना|सफर/.test(text) ? 0
    : null;
  const styleText = style.toLowerCase();
  const styleIndex = /product promo|product promotion|advertisement/.test(styleText) ? 8
    : /explainer|educational|faceless facts/.test(styleText) ? 7
    : /motivational/.test(styleText) ? 5
    : /cartoon story/.test(styleText) ? 0
    : null;
  const fallbackIndex = Math.abs([...topic].reduce((n, c) => n + c.charCodeAt(0), 0)) % packs.length;
  const selectedIndex = styleIndex === 8 ? 8 : styleIndex === 7 || styleIndex === 5 ? styleIndex : topicIndex ?? styleIndex ?? fallbackIndex;
  return packs[selectedIndex];
}
function localize(language: string, en: string, hi: string, hinglish: string): string {
  if (language === "Hindi") return hi;
  if (language === "Hinglish") return hinglish;
  return en;
}

function localizeStoryPack(pack: StoryPack, language: string): StoryPack {
  if (language !== "Hindi" && language !== "Hinglish") return pack;

  const translations: Record<string, Record<string, Partial<StoryPack>>> = {
    Hindi: {
      Adventure: {
        hero: "एक जिज्ञासु युवा खोजकर्ता",
        want: "मानसून आने से पहले खोया हुआ नक्शा ढूँढ़ना",
        flaw: "खतरे को समझे बिना जल्दबाज़ी करना",
        obstacle: "ढहता रास्ता और भटकाने वाला सुराग",
        twist: "नक्शा उसी जगह छिपा है जिसे सबने नज़रअंदाज़ किया",
        choice: "नक्शा लेने के बजाय फँसे हुए प्रतिद्वंद्वी को बचाना",
        payoff: "प्रतिद्वंद्वी साथी बन जाता है और दोनों मिलकर असली खज़ाना ढूँढ़ लेते हैं"
      },
      Mystery: {
        hero: "तेज़ समझ वाला युवा जासूस",
        want: "पता लगाना कि अजीब संदेश कौन भेज रहा है",
        flaw: "सबूतों पर बहुत जल्दी भरोसा कर लेना",
        obstacle: "तीन संदिग्ध, जिनके पास भरोसेमंद लगने वाले बहाने हैं",
        twist: "संदेश जाँच में शामिल किसी अंदरूनी व्यक्ति की चेतावनी हैं",
        choice: "निर्दोष व्यक्ति को बचाने के लिए अपनी गलती स्वीकार करना",
        payoff: "रहस्य सुलझ जाता है और भरोसा फिर से बनता है"
      },
      Comedy: {
        hero: "ज़रूरत से ज़्यादा आत्मविश्वासी नया आविष्कारक",
        want: "शहर की आविष्कार प्रतियोगिता जीतना",
        flaw: "योजना जाँचे बिना दिखावा करना",
        obstacle: "ऐसी मशीन जो हर बार उल्टा काम करती है",
        twist: "मशीन से हुई गड़बड़ी एक असली समस्या हल कर देती है",
        choice: "अपनी गलती मानकर पड़ोसियों की मदद लेना",
        payoff: "टीम को खास सामुदायिक पुरस्कार मिलता है"
      },
      Fantasy: {
        hero: "अनोखी शक्ति वाला शांत स्वभाव का शिष्य",
        want: "अपने गाँव की बुझती रोशनी वापस लाना",
        flaw: "अपनी छोटी-सी शक्ति को बेकार समझना",
        obstacle: "ऐसा जंगल जो किसी के झूठ बोलते ही बदल जाता है",
        twist: "प्राचीन जादू ताकत नहीं, सच्चाई पर प्रतिक्रिया देता है",
        choice: "छिपाई हुई सच्चाई स्वीकार करना",
        payoff: "गाँव की रोशनी लौटती है और शिष्य का आत्मविश्वास बढ़ता है"
      },
      Superhero: {
        hero: "शक्तिशाली सूट वाला युवा रक्षक",
        want: "बिजली गुल होने पर भीड़भरे शहर की रक्षा करना",
        flaw: "हर समस्या अकेले हल करने की कोशिश करना",
        obstacle: "शहर की बचाव प्रणालियों में एक के बाद एक खराबी आना",
        twist: "जिसे खलनायक समझा गया, वह बड़े हादसे को रोकने की कोशिश कर रहा है",
        choice: "प्रतिद्वंद्वी के साथ काम करना और आम लोगों पर भरोसा करना",
        payoff: "सबके सहयोग से शहर सुरक्षित हो जाता है"
      },
      Moral: {
        hero: "एक बच्चा जिसे खोया हुआ बटुआ मिलता है",
        want: "लंबे समय से चाहा हुआ उपहार खरीदना",
        flaw: "किसी और की चीज़ अपने पास रख लेने का लालच",
        obstacle: "दोस्त आसान रास्ता अपनाने के लिए उकसाते हैं",
        twist: "बटुआ ऐसे व्यक्ति का है जिसे पैसों की तुरंत ज़रूरत है",
        choice: "कोई देख न रहा हो तब भी बटुआ लौटाना",
        payoff: "बच्चा सच्चा सम्मान और आत्मसम्मान कमाता है"
      },
      Educational: {
        hero: "विज्ञान क्लब का एक उत्साही विद्यार्थी",
        want: "समझना कि मोहल्ले का तालाब क्यों बदल रहा है",
        flaw: "बिना जाँच निष्कर्ष निकालना",
        obstacle: "अलग-अलग अनुमान और अधूरे निरीक्षण",
        twist: "कारण रोज़मर्रा की एक छोटी आदत है जिसे किसी ने ध्यान नहीं दिया",
        choice: "सबूत जुटाना और समुदाय को साथ लेकर कदम उठाना",
        payoff: "तालाब सुधरने लगता है और सीख सभी तक पहुँचती है"
      }
    },
    Hinglish: {
      Adventure: {
        hero: "ek curious young explorer",
        want: "monsoon aane se pehle lost map dhoondhna",
        flaw: "danger samjhe bina jaldi karna",
        obstacle: "girta hua raasta aur misleading clue",
        twist: "map wahi chhupi jagah par hai jise sabne ignore kiya",
        choice: "map lene ke bajay phase hue rival ko bachana",
        payoff: "rival ally ban jaata hai aur dono milkar asli treasure dhoondh lete hain"
      },
      Mystery: {
        hero: "ek sharp-minded young detective",
        want: "pata lagana ki strange messages kaun bhej raha hai",
        flaw: "evidence par bahut jaldi trust karna",
        obstacle: "teen suspects jinke alibis believable lagte hain",
        twist: "messages investigation ke andar se kisi ki warning hain",
        choice: "innocent person ko bachane ke liye apni mistake accept karna",
        payoff: "mystery solve hoti hai aur trust wapas banta hai"
      },
      Comedy: {
        hero: "ek overconfident beginner inventor",
        want: "town ka invention contest jeetna",
        flaw: "plan test karne se pehle show-off karna",
        obstacle: "aisi machine jo har baar ulta kaam karti hai",
        twist: "machine ki accidental gadbad ek real problem solve kar deti hai",
        choice: "apni galti maan kar neighbours ki help lena",
        payoff: "team ko special community prize milta hai"
      },
      Fantasy: {
        hero: "ek quiet apprentice jiske paas unusual gift hai",
        want: "apne village ki bujhti roshni wapas lana",
        flaw: "apne chhote gift ko useless samajhna",
        obstacle: "aisa forest jo kisi ke jhooth bolte hi badal jaata hai",
        twist: "ancient spell power nahi, honesty par react karta hai",
        choice: "chhupayi hui sachchai accept karna",
        payoff: "village ki roshni laut aati hai aur apprentice ka confidence badhta hai"
      },
      Superhero: {
        hero: "powerful suit wala ek young guardian",
        want: "blackout ke dauraan crowded city ko protect karna",
        flaw: "har problem akela solve karne ki koshish karna",
        obstacle: "city ke rescue systems mein ek ke baad ek failure",
        twist: "jise villain samjha gaya, woh bade accident ko rokne ki koshish kar raha hai",
        choice: "rival ke saath kaam karna aur aam logon par trust karna",
        payoff: "sabke teamwork se city safe ho jaati hai"
      },
      Moral: {
        hero: "ek child jise lost purse milta hai",
        want: "kaafi time se chaha hua gift khareedna",
        flaw: "kisi aur ki cheez apne paas rakhne ka lalach",
        obstacle: "friends use easy shortcut lene ke liye kehte hain",
        twist: "purse us person ka hai jise paise ki turant zaroorat hai",
        choice: "koi dekh na raha ho tab bhi purse return karna",
        payoff: "child ko genuine respect aur self-respect milta hai"
      },
      Educational: {
        hero: "science club ka ek curious learner",
        want: "samajhna ki neighbourhood pond kyun badal raha hai",
        flaw: "check kiye bina conclusion nikaalna",
        obstacle: "alag-alag guesses aur incomplete observations",
        twist: "reason ek chhoti everyday habit hai jise kisi ne notice nahi kiya",
        choice: "evidence collect karna aur community ko action ke liye saath lana",
        payoff: "pond recover hone lagta hai aur lesson sab tak pahunchta hai"
      }
    }
  };

  const localized = translations[language]?.[pack.genre];
  return localized ? { ...pack, ...localized } : pack;
}

function solarSystemPack(language: string): StoryPack {
  const line = (en: string, hi: string, hinglish: string) => localize(language, en, hi, hinglish);
  return {
    genre: "Educational",
    hero: line("a curious young learner", "एक जिज्ञासु विद्यार्थी", "ek curious learner"),
    want: line("understand how the eight planets orbit the Sun", "समझना कि आठों ग्रह सूर्य की परिक्रमा कैसे करते हैं", "samajhna ki aath planets Sun ke around kaise orbit karte hain"),
    flaw: line("assuming the planets are evenly spaced", "यह मान लेना कि सभी ग्रह एक-दूसरे से बराबर दूरी पर हैं", "yeh maanna ki sabhi planets ek-doosre se equal distance par hain"),
    obstacle: line("the difficulty of showing both planet sizes and distances to scale in one classroom model", "ग्रहों के आकार और उनकी दूरियों को एक ही पैमाने पर दिखाने की सीमा", "classroom model mein planets ke size aur distances ko ek hi scale par dikhane ki difficulty"),
    twist: line("the planets orbit the Sun at different distances and take different amounts of time to complete an orbit", "ग्रह सूर्य से अलग-अलग दूरियों पर परिक्रमा करते हैं और हर ग्रह को एक चक्कर पूरा करने में अलग समय लगता है", "planets Sun se alag-alag distances par orbit karte hain aur har planet ko ek orbit complete karne mein alag time lagta hai"),
    choice: line("label the model as simplified and explain its limits", "मॉडल को सरल रूप में दिखाकर उसकी सीमाएँ भी समझाना", "model ko simplified batakar uski limits bhi samjhana"),
    payoff: line("the class learns the order of the eight planets and why a classroom model is not drawn to scale", "कक्षा के विद्यार्थी आठों ग्रहों का क्रम समझ लेते हैं और जान जाते हैं कि कक्षा का मॉडल वास्तविक पैमाने पर नहीं है", "class ko aath planets ka order samajh aata hai aur pata chalta hai ki classroom model exact scale par nahi hai")
  };
}

function explainerPack(language: string): StoryPack {
  if (language === "Hindi") {
    return {
      genre: "Explainer",
      hero: "एक जिज्ञासु विद्यार्थी",
      want: "इस विषय को सरल उदाहरणों से समझना",
      flaw: "पहली सुनी हुई बात को बिना जाँचे मान लेना",
      obstacle: "अधूरी जानकारी और आपस में टकराते दावे",
      twist: "एक भरोसेमंद तथ्य बाकी सुरागों को जोड़ देता है",
      choice: "स्रोतों की जाँच करके प्रमाण के आधार पर बात समझाना",
      payoff: "विषय साफ़ हो जाता है और विद्यार्थी सही जानकारी दूसरों तक पहुँचा पाता है"
    };
  }
  if (language === "Hinglish") {
    return {
      genre: "Explainer",
      hero: "ek curious learner",
      want: "is topic ko simple examples se samajhna",
      flaw: "pehli suni hui baat ko bina check kiye maan lena",
      obstacle: "incomplete information aur conflicting claims",
      twist: "ek reliable fact baaki clues ko connect karta hai",
      choice: "sources check karke evidence ke basis par explain karna",
      payoff: "topic clear ho jaata hai aur learner sahi information share kar pata hai"
    };
  }
  return packs[7];
}

function ironManScenes(language: string) {
  const line = (en: string, hi: string, hn: string) => localize(language, en, hi, hn);
  return [
    { beat: line("THE BLACKOUT", "शहर में अंधेरा", "CITY BLACKOUT"), visual: line("Tony Stark looks up as every tower light across the city switches off. His workshop screens flash with emergency alerts.", "टोनी स्टार्क देखते हैं कि शहर की सारी इमारतों की रोशनी बुझ गई है। वर्कशॉप की स्क्रीन पर खतरे के अलर्ट चमकते हैं।", "Tony Stark dekhta hai ki city ki saari lights band ho gayi hain. Workshop screens par emergency alerts flash hote hain."), action: line("A citywide blackout traps a train inside a tunnel. Tony launches in the Iron Man suit to reach the rescue site.", "पूरे शहर की बिजली गुल होने से एक ट्रेन सुरंग में फँस जाती है। टोनी आयरन मैन सूट पहनकर बचाव के लिए निकलते हैं।", "Citywide blackout se ek train tunnel mein phans jaati hai. Tony Iron Man suit pehenkar rescue ke liye nikalta hai.") },
    { beat: line("THE SOLO PLAN", "अकेली योजना", "SOLO PLAN"), visual: line("Iron Man scans the tunnel entrance. His HUD maps the power grid and the trapped train.", "आयरन मैन सुरंग को स्कैन करते हैं। हेलमेट के डिस्प्ले पर बिजली का नेटवर्क और फँसी ट्रेन दिखाई देती है।", "Iron Man tunnel scan karta hai. HUD par power grid aur trapped train ka map dikhta hai."), action: line("Tony tries to restart the entire grid himself, but the overload makes the tunnel systems fail faster.", "टोनी अकेले पूरा बिजली नेटवर्क चालू करने की कोशिश करते हैं, लेकिन ओवरलोड से सुरंग की व्यवस्था और बिगड़ जाती है।", "Tony akela poora grid restart karne ki koshish karta hai, lekin overload se tunnel systems aur fail hone lagte hain.") },
    { beat: line("THE OBSTACLE", "बढ़ता खतरा", "DANGER RISES"), visual: line("Warning lights pulse. A maintenance drone blocks the tunnel while rescue workers wait outside.", "चेतावनी लाइटें चमकती हैं। एक मेंटेनेंस ड्रोन सुरंग का रास्ता रोक देता है और बचाव दल बाहर इंतज़ार करता है।", "Warning lights blink karti hain. Maintenance drone tunnel block kar deta hai; rescue team bahar wait karti hai."), action: line("The drone is not attacking people; it is keeping a damaged power conduit from exploding. Destroying it could trigger a disaster.", "ड्रोन लोगों पर हमला नहीं कर रहा। वह क्षतिग्रस्त बिजली की लाइन को फटने से रोक रहा है। उसे नष्ट करने से बड़ा हादसा हो सकता है।", "Drone logon par attack nahi kar raha; woh damaged power conduit ko blast hone se rok raha hai. Use destroy karna disaster la sakta hai.") },
    { beat: line("THE REVEAL", "सच्चाई का खुलासा", "THE REAL REASON"), visual: line("Tony zooms in and spots a cracked energy regulator beneath the tunnel. The drone is holding the system together.", "टोनी ज़ूम करके सुरंग के नीचे टूटा हुआ एनर्जी रेगुलेटर देखते हैं। ड्रोन पूरे सिस्टम को संभाले हुए है।", "Tony zoom karke tunnel ke neeche cracked energy regulator dekhta hai. Drone system ko sambhale hue hai."), action: line("Tony realizes the machine is preventing a larger accident. He contacts the rescue crew instead of attacking it.", "टोनी समझ जाते हैं कि मशीन बड़े हादसे को रोक रही है। वह उस पर हमला करने के बजाय बचाव दल से संपर्क करते हैं।", "Tony samajhta hai ki machine bigger accident rok rahi hai. Woh attack karne ke bajay rescue team ko contact karta hai.") },
    { beat: line("THE CHOICE", "सही फैसला", "THE RIGHT CHOICE"), visual: line("Iron Man coordinates with engineers above ground. Workers manually isolate the damaged line while Tony stabilizes the regulator.", "आयरन मैन ज़मीन पर मौजूद इंजीनियरों के साथ तालमेल बनाते हैं। कर्मचारी खराब लाइन अलग करते हैं और टोनी रेगुलेटर को स्थिर रखते हैं।", "Iron Man ground par engineers ke saath coordinate karta hai. Workers damaged line isolate karte hain aur Tony regulator stable rakhta hai."), action: line("Tony trusts the team, shares the suit's live readings and follows their plan. Together they shut down the fault safely.", "टोनी टीम पर भरोसा करते हैं, सूट से मिली जानकारी साझा करते हैं और उनकी योजना पर काम करते हैं। सब मिलकर खराबी को सुरक्षित रूप से नियंत्रित कर लेते हैं।", "Tony team par trust karta hai, suit readings share karta hai aur unke plan par kaam karta hai. Sab milkar fault safely shut down karte hain.") },
    { beat: line("THE PAYOFF", "शहर सुरक्षित", "CITY SAVED"), visual: line("The tunnel lights return. The train rolls out slowly as passengers cheer. Tony lands beside the rescue workers.", "सुरंग की लाइटें लौट आती हैं। ट्रेन धीरे-धीरे बाहर आती है और यात्री खुशी मनाते हैं। टोनी बचाव दल के पास उतरते हैं।", "Tunnel lights wapas aa jaati hain. Train dheere se bahar aati hai, passengers cheer karte hain. Tony rescue team ke paas land karta hai."), action: line("Tony smiles: the suit gave him power, but teamwork saved the city.", "टोनी मुस्कुराते हैं: सूट ने उन्हें ताकत दी, लेकिन टीमवर्क ने शहर को बचाया।", "Tony smile karta hai: suit ne power di, lekin teamwork ne city bachayi.") }
  ];
}

function productPromoScenes(language: string, topic: string) {
  const line = (en: string, hi: string, hinglish: string) => localize(language, en, hi, hinglish);
  return [
    { beat: line("THE NEED", "ज़रूरत", "THE NEED"), visual: line("Show a familiar everyday situation where someone is considering " + topic + ".", topic + " पर विचार करने वाली रोज़मर्रा की स्थिति दिखाएँ।", topic + " par vichaar karne wali everyday situation dikhayein."), action: line("Open with the need, not an unsupported product promise.", "शुरुआत ज़रूरत से करें, उत्पाद के किसी अप्रमाणित दावे से नहीं।", "Need se shuru karein, kisi unverified product claim se nahi.") },
    { beat: line("THE PRODUCT", "उत्पाद का परिचय", "THE PRODUCT"), visual: line("Introduce " + topic + " and show its intended use only as described in supplied product details.", topic + " का परिचय दें और उसका उपयोग केवल उपलब्ध उत्पाद जानकारी के अनुसार दिखाएँ।", topic + " introduce karein aur intended use sirf supplied product details ke hisaab se dikhayein."), action: line("Explain what the product is for using confirmed information.", "पुष्ट जानकारी के आधार पर बताएँ कि उत्पाद किस काम के लिए है।", "Confirmed information ke basis par batayein ki product kis kaam ke liye hai.") },
    { beat: line("THE DEMONSTRATION", "उपयोग का प्रदर्शन", "THE DEMO"), visual: line("Show a simple, clear demonstration without adding features that have not been supplied.", "ऐसा सरल और साफ़ प्रदर्शन दिखाएँ जिसमें कोई अपुष्ट सुविधा न जोड़ी जाए।", "Simple aur clear demo dikhayein; koi aisi feature na jodein jo details mein di hi nahi gayi."), action: line("Demonstrate the stated use step by step.", "बताए गए उपयोग को चरण-दर-चरण दिखाएँ।", "Stated use ko step by step demonstrate karein.") },
    { beat: line("THE DETAILS", "ज़रूरी जानकारी", "THE DETAILS"), visual: line("Use readable close-ups for verified specifications, ingredients or included items; omit unknown details.", "पुष्ट specifications, ingredients या शामिल वस्तुओं के साफ़ close-up दिखाएँ; अज्ञात जानकारी छोड़ दें।", "Verified specifications, ingredients ya included items ke readable close-ups dikhayein; unknown details omit karein."), action: line("Highlight only details that can be checked against the product information.", "सिर्फ वही जानकारी बताएँ जिसे उत्पाद के विवरण से जाँचा जा सके।", "Sirf wahi details highlight karein jo product information se verify ho sakein.") },
    { beat: line("THE RIGHT FIT", "किसके लिए उपयोगी", "THE RIGHT FIT"), visual: line("Show a realistic use context and make any important limitation easy to notice.", "उपयोग की वास्तविक स्थिति दिखाएँ और किसी भी ज़रूरी सीमा को साफ़ रखें।", "Realistic use context dikhayein aur important limitation ko clearly batayein."), action: line("Explain who may find it useful and avoid guarantees or exaggerated comparisons.", "बताएँ कि किन लोगों के लिए यह उपयोगी हो सकता है; गारंटी या बढ़ा-चढ़ाकर तुलना न करें।", "Batayein kin logon ke liye yeh useful ho sakta hai; guarantee ya exaggerated comparison na karein.") },
    { beat: line("THE DECISION", "सोच-समझकर फैसला", "THE DECISION"), visual: line("End with the product, its verified details and a clean, readable final frame.", "उत्पाद, उसकी पुष्ट जानकारी और साफ़ अंतिम दृश्य के साथ समाप्त करें।", "Product, uski verified details aur clean final frame ke saath end karein."), action: line("Invite viewers to review the details and decide whether it fits their needs.", "दर्शकों को विवरण देखकर अपनी ज़रूरत के अनुसार फैसला करने के लिए कहें।", "Viewers ko details check karke apni need ke hisaab se decision lene ke liye invite karein.") }
  ];
}


function explainerScenes(language: string, topic: string, pack: StoryPack, closingLine: string, isSolarSystem: boolean) {
  const line = (en: string, hi: string, hinglish: string) => localize(language, en, hi, hinglish);
  return [
    {
      beat: line("THE QUESTION", "मुख्य सवाल", "MAIN SAWAAL"),
      visual: line("Open on a clean title card and a clear visual of " + topic + ".", topic + " का नाम और उससे जुड़ा साफ़ दृश्य दिखाएँ।", topic + " ka title aur usse juda clear visual dikhayein."),
      action: line("Ask what viewers should understand first about " + topic + ".", topic + " के बारे में दर्शकों को सबसे पहले क्या समझना चाहिए, यह सवाल उठाएँ।", topic + " ke baare mein viewers ko sabse pehle kya samajhna chahiye, yeh sawaal uthayein.")
    },
    {
      beat: line("THE CORE IDEA", "मुख्य विचार", "MAIN IDEA"),
      visual: line("Use a clear labelled diagram to introduce the central idea.", "मुख्य विचार समझाने के लिए साफ़ labels वाला diagram दिखाएँ।", "Main idea samjhane ke liye clear labels wala diagram dikhayein."),
      action: isSolarSystem
        ? line("The central idea is to " + pack.want + ".", "मुख्य विचार है: " + pack.want + "।", "Main idea hai: " + pack.want + ".")
        : line("Define " + topic + " in one concise, accurate sentence using supplied or verified information.", topic + " को उपलब्ध या जाँची हुई जानकारी के आधार पर एक संक्षिप्त और सटीक वाक्य में समझाएँ।", topic + " ko supplied ya verified information ke basis par ek concise aur accurate sentence mein samjhayen.")
    },
    {
      beat: line("A COMMON MISCONCEPTION", "आम गलतफहमी", "COMMON MISUNDERSTANDING"),
      visual: line("Show an assumption or knowledge gap, then mark what still needs checking.", "आम धारणा या जानकारी की कमी दिखाएँ और बताएँ कि किस बात की जाँच ज़रूरी है।", "Common assumption ya knowledge gap dikhayein aur batayein kis baat ko check karna zaroori hai."),
      action: isSolarSystem
        ? line("A common mistake is " + pack.flaw + ". One challenge is " + pack.obstacle + ".", "एक आम गलती है: " + pack.flaw + "। एक चुनौती है: " + pack.obstacle + "।", "Ek common mistake hai: " + pack.flaw + ". Ek challenge hai: " + pack.obstacle + ".")
        : line("Check one common claim about " + topic + " against a reliable source; if it cannot be verified, present it as an open question rather than a fact.", topic + " से जुड़े किसी आम दावे को भरोसेमंद स्रोत से जाँचें; पुष्टि न हो तो उसे तथ्य की तरह नहीं, सवाल की तरह रखें।", topic + " se jude ek common claim ko reliable source se check karein; verify na ho to use fact nahi, open question ki tarah rakhein.")
    },
    {
      beat: line("HOW IT WORKS", "यह कैसे काम करता है", "KAAM KAISE KARTA HAI"),
      visual: line("Reveal the key connection with arrows and a step-by-step visual.", "मुख्य संबंध को arrows और चरण-दर-चरण दृश्य से समझाएँ।", "Main connection ko arrows aur step-by-step visual se samjhayein."),
      action: isSolarSystem
        ? line("The key explanation is: " + pack.twist + ".", "मुख्य बात यह है: " + pack.twist + "।", "Key explanation yeh hai: " + pack.twist + ".")
        : line("Break down the main process or relationship behind " + topic + " into clear steps, using only supplied or verified facts.", topic + " के पीछे की मुख्य प्रक्रिया या संबंध को साफ़ चरणों में समझाएँ और केवल उपलब्ध या सत्यापित तथ्यों का उपयोग करें।", topic + " ke main process ya relationship ko clear steps mein samjhayen aur sirf supplied ya verified facts use karein.")
    },
    {
      beat: line("A PRACTICAL EXAMPLE", "व्यावहारिक उदाहरण", "PRACTICAL EXAMPLE"),
      visual: line("Show a practical example and label the verified details.", "एक व्यावहारिक उदाहरण दिखाएँ और पुष्ट जानकारी को label करें।", "Ek practical example dikhayein aur verified details ko label karein."),
      action: isSolarSystem
        ? line("A responsible way to explain this is to " + pack.choice + ".", "इसे सही तरह समझाने का तरीका है: " + pack.choice + "।", "Ise sahi tarah explain karne ka tareeka hai: " + pack.choice + ".")
        : line("Show a concrete everyday or classroom example of " + topic + " and label any simplification.", topic + " का रोज़मर्रा या कक्षा से जुड़ा ठोस उदाहरण दिखाएँ और किसी भी सरलीकरण को स्पष्ट करें।", topic + " ka everyday ya classroom example dikhayein aur kisi bhi simplification ko clearly label karein.")
    },
    {
      beat: line("THE TAKEAWAY", "निष्कर्ष", "TAKEAWAY"),
      visual: line("Recap the main idea in a clean summary card, then hold on the final key point.", "मुख्य विचार को साफ़ summary card में दोहराएँ और आख़िरी बात पर ठहरें।", "Main idea ko clear summary card mein repeat karein aur final point par hold karein."),
      action: isSolarSystem
        ? line("Takeaway: " + pack.payoff + ". " + closingLine, "निष्कर्ष: " + pack.payoff + "। " + closingLine, "Takeaway: " + pack.payoff + ". " + closingLine)
        : line("Summarize the key points about " + topic + " and leave viewers with one useful question to explore next. " + closingLine, topic + " के मुख्य बिंदुओं का सार बताएँ और आगे जानने के लिए एक उपयोगी सवाल छोड़ें। " + closingLine, topic + " ke key points summarize karein aur aage explore karne ke liye ek useful sawaal chhodein. " + closingLine)
    }
  ];
}

export function buildLocalScript({ topic, style, language, duration }: LocalBrief): string {
  const t = topic.trim();
  const isProductPromo = /product promo|product promotion|advertisement/i.test(style);
  const isExplainerMode = /explainer|educational|faceless facts/i.test(style);
  const isMotivationalMode = /motivational/i.test(style);
  const isIronMan = !isProductPromo && !isExplainerMode && !isMotivationalMode && /iron\s*man|आयरन\s*मैन/i.test(t);
  const isSolarSystem = !isProductPromo && !isMotivationalMode && /solar\s*system|सौर\s*मंडल/i.test(t);
  const selectedPack = isSolarSystem ? solarSystemPack(language) : choosePack(t, style);
  const basePack = selectedPack.genre === "Explainer" ? explainerPack(language) : selectedPack;
  const pack = isSolarSystem ? basePack : localizeStoryPack(basePack, language);
  const c = copy[language] ?? copy.English;
  const isExplainerStyle = pack.genre === "Explainer" || isSolarSystem || /explainer|educational|faceless facts/i.test(style);
  const closingLine = isProductPromo
    ? localize(language, "Review the verified details and decide whether the product fits your needs.", "पुष्ट जानकारी देखकर तय करें कि यह उत्पाद आपकी ज़रूरत के अनुकूल है या नहीं।", "Verified details dekhkar decide karein ki product aapki needs ke liye sahi hai ya nahi.")
    : isSolarSystem
      ? localize(language, "The solar system becomes clearer when we connect the Sun, the eight planets and their orbits.", "सूर्य, आठ ग्रहों और उनकी कक्षाओं को जोड़कर देखने से सौर मंडल बेहतर समझ आता है।", "Sun, aath planets aur unki orbits ko jodkar dekhne se Solar System better samajh aata hai.")
      : isExplainerStyle
        ? localize(language, "Clear explanations begin with good questions and reliable evidence.", "सही समझ की शुरुआत अच्छे सवालों और भरोसेमंद जानकारी से होती है।", "Sahi understanding achhe sawaalon aur reliable information se shuru hoti hai.")
        : pack.genre === "Superhero"
          ? c.close
          : localize(
              language,
              "The final choice shows what the character has learned.",
              "अंतिम फैसला दिखाता है कि किरदार ने क्या सीखा।",
              "Final decision dikhata hai ki character ne kya seekha."
            );
  const styleGuide = isProductPromo
    ? localize(language, "Product-focused visuals, clear close-ups, readable labels and no unverified claims.", "उत्पाद पर केंद्रित दृश्य, साफ़ क्लोज़-अप, पढ़ने योग्य जानकारी और बिना जाँचे दावों से बचें।", "Product-focused visuals, clear close-ups, readable labels aur unverified claims se bachein.")
    : style === "Cartoon story"
      ? (language === "Hindi" ? "3D कार्टून फिल्म लुक, हर दृश्य में एक जैसे किरदार, expressive चेहरे, cinematic lighting और smooth camera movement।" : "3D animated film look, consistent character model, expressive faces, cinematic lighting and smooth camera movement.")
      : (language === "Hindi" ? "साफ illustrated visuals, मजबूत composition, expressive characters और readable action।" : "Clean illustrated visuals, strong composition, expressive characters and readable action.");
  const title = isIronMan
    ? localize(language, "Iron Man: The Blackout Rescue", "आयरन मैन: अंधेरे में बचाव", "Iron Man: Andhere Mein Rescue")
    : isSolarSystem
      ? localize(language, "The Solar System: A Journey Around the Sun", "सौर मंडल: सूर्य के चारों ओर एक यात्रा", "Solar System: Suraj ke ird-gird ek safar")
      : isProductPromo
        ? localize(language, t + ": A closer look", t + ": एक नज़र", t + ": ek nazar")
        : isExplainerStyle
          ? localize(language, "Understanding " + t, "समझें: " + t, t + ": samajhte hain")
          : localize(language, "The Secret Behind " + t, t + " के पीछे का रहस्य", t + " ke peeche ka raaz");
  const scenes = isIronMan ? ironManScenes(language) : isProductPromo ? productPromoScenes(language, t) : isExplainerStyle ? explainerScenes(language, t, pack, closingLine, isSolarSystem) : [
    {
      beat: c.labels[0],
      visual: isExplainerStyle
        ? localize(language, "Open with a clear visual of " + t + " and establish the main idea before adding detail.", t + " का एक साफ़ दृश्य दिखाएँ और विस्तार से पहले मुख्य विचार सामने रखें।", t + " ka ek clear visual dikhayein aur main idea pehle introduce karein.")
        : localize(language, "A close-up reveals a clue connected to " + t + ".", t + " से जुड़ा एक रहस्यमय सुराग दिखाई देता है।", t + " se juda ek mysterious clue saamne aata hai."),
      action: isExplainerStyle
        ? localize(language, "Start with one question: what should viewers understand first about " + t + "?", "सवाल से शुरुआत करें: दर्शकों को " + t + " के बारे में सबसे पहले क्या समझना चाहिए?", "Sawaal se shuru karein: viewers ko " + t + " ke baare mein sabse pehle kya samajhna chahiye?")
        : localize(language, "What if one simple question about " + t + " changed the way you see things?", t + " से जुड़ा एक आसान सवाल आपकी सोच बदल दे तो?", t + " se juda ek simple sawaal aapki soch badal de toh?")
    },
    { beat: c.labels[1], visual: localize(language, "Introduce " + pack.hero + " in a vivid location.", pack.hero + " का परिचय एक जीवंत जगह पर दें।", pack.hero + " ko ek lively location mein introduce karein."), action: localize(language, "The character wants to " + pack.want + ". Their weakness is " + pack.flaw + ".", "किरदार का लक्ष्य है: " + pack.want + "। उसकी कमजोरी है: " + pack.flaw + "।", "Character ka goal hai " + pack.want + ". Uski weakness hai " + pack.flaw + ".") },
    { beat: c.labels[2], visual: localize(language, "The obstacle becomes visible; use quick cuts and reaction shots.", "बाधा सामने आती है; तेज कट और reaction shots दिखाएं।", "Obstacle saamne aata hai; quick cuts aur reaction shots use karein."), action: localize(language, "The plan fails because of " + pack.obstacle + ". The character must rethink the approach.", "योजना " + pack.obstacle + " के कारण विफल हो जाती है। अब किरदार को नया रास्ता सोचना होगा।", "Plan fail hota hai: " + pack.obstacle + ". Ab character ko naya approach sochna hoga.") },
    { beat: c.labels[3], visual: localize(language, "A dramatic reveal reframes what the audience thought was happening.", "एक नाटकीय खुलासा दर्शकों की अब तक की सोच बदल देता है।", "Ek dramatic reveal audience ki soch badal deta hai."), action: localize(language, "The surprising truth: " + pack.twist + ".", "चौंकाने वाला सच: " + pack.twist + "।", "Unexpected truth: " + pack.twist + ".") },
    { beat: c.labels[4], visual: localize(language, "Hold on the hero's face, then move into the decisive action.", "किरदार के चेहरे पर ठहरें, फिर निर्णायक action दिखाएं।", "Hero ke expression par hold karein, phir decisive action dikhayein."), action: localize(language, "At the turning point, the character chooses to " + pack.choice + ".", "निर्णायक पल में किरदार फैसला करता है: " + pack.choice + "।", "Turning point par character choose karta hai: " + pack.choice + ".") },
    { beat: c.labels[5], visual: localize(language, "Show the consequence, a warm reaction and a memorable final frame.", "नतीजा, भावनात्मक प्रतिक्रिया और यादगार अंतिम दृश्य दिखाएं।", "Result, emotional reaction aur ek memorable final frame dikhayein."), action: localize(language, "The result: " + pack.payoff + ". " + closingLine, "नतीजा: " + pack.payoff + "। " + closingLine, "Result: " + pack.payoff + ". " + closingLine) }
  ];
  const durationSeconds = 45;
  const languageSupportNote = language === "Gujarati" || language === "Marathi"
    ? localize(language, "Local Writer Brain currently falls back to English for Gujarati and Marathi.", "Local Writer Brain में गुजराती और मराठी के लिए अभी English fallback है।", "Local Writer Brain mein Gujarati aur Marathi ke liye abhi English fallback hai.")
    : "";
  const stamp = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const sceneTimes = scenes.map((_, i) => {
    const start = Math.round((durationSeconds * i) / scenes.length);
    const end = Math.round((durationSeconds * (i + 1)) / scenes.length);
    return `${stamp(start)}–${stamp(end)}`;
  });
  const dialogueLines: string[] = isIronMan
    ? [
        localize(language, "Tony: Stay calm inside the train. I am getting you out.", "टोनी: ट्रेन में सभी लोग शांत रहें। मैं आपको सुरक्षित बाहर निकालूँगा।", "Tony: Train mein sab shaant raho. Main aapko safely bahar nikaalunga."),
        localize(language, "Tony: I need the tunnel route, not the whole grid.", "टोनी: मुझे पूरी ग्रिड नहीं, सिर्फ सुरंग का रास्ता चाहिए।", "Tony: Mujhe poori grid nahi, sirf tunnel ka route chahiye."),
        localize(language, "Tony: Wait. That drone is holding something back.", "टोनी: रुको! यह ड्रोन किसी बड़े खतरे को रोक रहा है।", "Tony: Ruko! Yeh drone kisi bade danger ko rok raha hai."),
        localize(language, "Tony: It is stabilizing the regulator. I was wrong.", "टोनी: यह रेगुलेटर को संभाल रहा है। मैं गलत समझा।", "Tony: Yeh regulator ko stable rakh raha hai. Main galat samjha."),
        localize(language, "Tony: Engineers, isolate the damaged line. I will hold the regulator steady.", "टोनी: इंजीनियरों, खराब लाइन अलग करो। मैं रेगुलेटर स्थिर रखूँगा।", "Tony: Engineers, damaged line isolate karo. Main regulator stable rakhoonga."),
        localize(language, "Tony: The suit gave me power. All of you saved this city.", "टोनी: सूट ने मुझे ताकत दी, लेकिन इस शहर को आप सबने बचाया।", "Tony: Suit ne mujhe power di, lekin city aap sabne bachayi.")
      ]
    : isProductPromo
      ? [
          localize(language, "What everyday need are you trying to solve? Let's take a closer look at " + t + ".", "आप किस रोज़मर्रा की ज़रूरत का हल खोज रहे हैं? आइए, " + t + " को करीब से देखते हैं।", "Aap kis everyday need ka solution dhoondh rahe hain? Aaiye, " + t + " ko closer look dete hain."),
          localize(language, "Here is the intended use, based on the supplied product details.", "उपलब्ध उत्पाद जानकारी के अनुसार इसका उपयोग यह है।", "Supplied product details ke hisaab se iska intended use yeh hai."),
          localize(language, "Watch a simple demonstration using confirmed information.", "पुष्ट जानकारी के आधार पर इसका सरल प्रदर्शन देखें।", "Confirmed information ke basis par iska simple demo dekhein."),
          localize(language, "Check the features and specifications; do not assume details that are not listed.", "सुविधाओं और specifications को जाँचें; जो जानकारी नहीं दी गई है, उसका अनुमान न लगाएँ।", "Features aur specifications check karein; jo details listed nahi hain unka assumption na karein."),
          localize(language, "Consider who it may suit and what its limitations are.", "देखें कि यह किन लोगों के लिए उपयोगी हो सकता है और इसकी सीमाएँ क्या हैं।", "Dekhein yeh kin logon ke liye useful ho sakta hai aur iski limitations kya hain."),
          localize(language, "Review the details and decide whether it fits your needs.", "जानकारी देखकर तय करें कि यह आपकी ज़रूरत के अनुकूल है या नहीं।", "Details review karke decide karein ki yeh aapki needs ke liye fit hai ya nahi.")
        ]
      : isExplainerStyle
      ? [
          localize(language, "Let's start with one clear question: " + t + ".", "एक साफ सवाल से शुरुआत करते हैं: " + t + "।", "Ek clear sawaal se shuru karte hain: " + t + "."),
          localize(language, "First, separate facts from assumptions.", "पहले तथ्यों और धारणाओं को अलग करते हैं।", "Pehle facts aur assumptions ko alag karte hain."),
          localize(language, "Next, compare reliable sources and look for the missing detail.", "अब भरोसेमंद स्रोतों की तुलना करें और छूटी हुई जानकारी खोजें।", "Ab reliable sources compare karein aur missing detail dhoondhein."),
          localize(language, "One small detail connects the evidence.", "एक छोटी-सी बात सभी सबूतों को जोड़ती है।", "Ek chhoti si detail saare evidence ko jodti hai."),
          localize(language, "Let's test the idea with a practical example.", "आइए, इस विचार को एक व्यावहारिक उदाहरण से समझते हैं।", "Aaiye, is idea ko ek practical example se samajhte hain."),
          localize(language, "Now we can explain " + t + " clearly and use what we learned.", "अब हम " + t + " को साफ़ तरीके से समझ सकते हैं और सीखी हुई बात का सही उपयोग कर सकते हैं।", "Ab hum " + t + " ko clearly samajh sakte hain aur jo seekha uska sahi use kar sakte hain.")
        ]
      : [
          localize(language, "What was that? I need to find out.", "यह आवाज़ कैसी थी? मुझे पता लगाना होगा।", "Yeh awaaz kaisi thi? Mujhe pata lagana hoga."),
          localize(language, "I know what I want. I will keep going.", "मुझे अपना लक्ष्य पता है। मैं कोशिश जारी रखूँगा।", "Mujhe apna goal pata hai. Main try karta rahunga."),
          localize(language, "This is harder than I expected!", "यह मेरी उम्मीद से कहीं ज़्यादा मुश्किल है!", "Yeh meri expectation se zyada difficult hai!"),
          localize(language, "Wait… the truth is different.", "रुको… सच्चाई कुछ और है।", "Ruko… sachchai kuch aur hai."),
          localize(language, "I cannot do this alone. Let's work together.", "मैं यह अकेले नहीं कर सकता। आओ, मिलकर करते हैं।", "Main yeh akela nahi kar sakta. Aao, milkar karte hain."),
          localize(language, "We did it together.", "हमने मिलकर यह कर दिखाया।", "Humne milkar kar dikhaya.")
        ];
  const durationNote = duration === "1–3 minutes"
    ? localize(language, "Long-form expansion is not implemented in Local Writer Brain yet. This draft remains a 45-second short-form version; choose 30–60 seconds for an accurate local output.", "Local Writer Brain में 1–3 मिनट की पूरी कहानी का विस्तार अभी उपलब्ध नहीं है। यह ड्राफ्ट 45 सेकंड का short-form version रहेगा; सही local output के लिए 30–60 seconds चुनें।", "Local Writer Brain mein 1–3 minute long-form expansion abhi available nahi. Yeh draft 45-second short-form version rahega; accurate local output ke liye 30–60 seconds choose karein.")
    : duration === "3–5 minutes"
      ? localize(language, "Long-form expansion is not implemented in Local Writer Brain yet. This draft remains a 45-second short-form version; choose 30–60 seconds for an accurate local output.", "Local Writer Brain में 3–5 मिनट की पूरी कहानी का विस्तार अभी उपलब्ध नहीं है। यह ड्राफ्ट 45 सेकंड का short-form version रहेगा; सही local output के लिए 30–60 seconds चुनें।", "Local Writer Brain mein 3–5 minute long-form expansion abhi available nahi. Yeh draft 45-second short-form version rahega; accurate local output ke liye 30–60 seconds choose karein.")
      : localize(language, "Keep each beat focused; remove any shot that does not move the plot forward.", "हर दृश्य को केंद्रित रखें; जो shot कहानी आगे न बढ़ाए उसे हटाएं।", "Har beat focused rakhein; jo shot plot aage na badhaye use hata dein.");
  const storyDna = isProductPromo
    ? localize(language, "Need → product → demonstration → verified details → right fit → decision", "ज़रूरत → उत्पाद → प्रदर्शन → पुष्ट जानकारी → उपयोगिता → फैसला", "Need → product → demo → verified details → right fit → decision")
    : isExplainerStyle
      ? localize(language, "Question → core idea → misconception check → explanation → example → takeaway", "सवाल → मुख्य विचार → गलतफहमी की जाँच → व्याख्या → उदाहरण → निष्कर्ष", "Sawaal → main idea → misconception check → explanation → example → takeaway")
      : "Goal → flaw → obstacle → reveal → meaningful choice → emotional payoff";
  const qualityCheck = isProductPromo
    ? localize(language, "Clear need ✓ supplied product details ✓ honest demonstration ✓ limitations ✓ informed decision ✓", "स्पष्ट ज़रूरत ✓ उपलब्ध उत्पाद जानकारी ✓ ईमानदार प्रदर्शन ✓ सीमाएँ ✓ सोच-समझकर फैसला ✓", "Clear need ✓ supplied product details ✓ honest demo ✓ limitations ✓ informed decision ✓")
    : isExplainerStyle
      ? localize(language, "Clear question ✓ central idea ✓ misconception checked ✓ evidence-aware explanation ✓ practical example ✓ takeaway ✓", "साफ़ सवाल ✓ मुख्य विचार ✓ गलतफहमी की जाँच ✓ प्रमाण-आधारित व्याख्या ✓ व्यावहारिक उदाहरण ✓ निष्कर्ष ✓", "Clear sawaal ✓ main idea ✓ misconception check ✓ evidence-aware explanation ✓ practical example ✓ takeaway ✓")
      : localize(language, "One clear goal ✓ escalating obstacle ✓ meaningful reveal ✓ active choice ✓ consequence and payoff ✓", "स्पष्ट लक्ष्य ✓ बढ़ती चुनौती ✓ सार्थक खुलासा ✓ सक्रिय फैसला ✓ परिणाम और सीख ✓", "Clear goal ✓ rising obstacle ✓ meaningful reveal ✓ active choice ✓ consequence and payoff ✓");
  const musicGuide = isExplainerStyle
    ? localize(language, "Light educational background music, calm and unobtrusive", "हल्का, शांत और ध्यान न भटकाने वाला शैक्षिक संगीत", "Light educational background music, calm aur unobtrusive")
    : isProductPromo
      ? localize(language, "Clean, modern product-bed music kept below the narration", "साफ़ और आधुनिक product music, narration से धीमा", "Clean modern product music, narration se low")
      : c.music;
  return [
    "TITLE: " + title,
    "TOPIC: " + t,
    "GENRE ENGINE: " + pack.genre,
    "CREATION MODE: Local Writer Brain — no AI API call",
    "LANGUAGE: " + language + " | REQUESTED DURATION: " + duration,
    "PLANNED RUNTIME: " + durationSeconds + " seconds",
    ...(languageSupportNote ? ["LANGUAGE SUPPORT NOTE: " + languageSupportNote] : []),
    "STYLE GUIDE: " + styleGuide,
    "STORY DNA: " + storyDna,
    "",
    ...scenes.flatMap((s, i) => [
      "SCENE " + (i + 1) + " [" + sceneTimes[i] + "] — " + s.beat,
      "VISUAL: " + s.visual + " " + styleGuide,
      "ACTION / VOICEOVER: " + s.action,
      "DIALOGUE: " + dialogueLines[i],
      "ON-SCREEN TEXT: " + (isIronMan ? ["BLACKOUT", "RESCUE", "DANGER", "THE TRUTH", "TEAMWORK", "CITY SAFE"][i] : (i === 0 ? t.toUpperCase() : s.beat.toUpperCase())),
      "CAMERA: " + (i === 0 ? "Extreme close-up → wide reveal." : i === 3 ? "Slow push-in, then a reveal cut." : i === 4 ? "Close-up → decisive tracking shot." : "Medium shot with expressive reaction and gentle movement."),
      "SFX: " + (isIronMan
        ? (i === 0 ? "City power-down, distant alarms and a soft whoosh." : i === 3 ? "Rising impact and short silence before reveal." : i === 4 ? "Radio chatter, mechanical hum and action hit." : "Light rescue-site ambience and scene-specific movement.")
        : isProductPromo
          ? (i === 0 ? "Soft product reveal and a gentle transition cue." : "Subtle tactile sounds and clean, low-volume ambience.")
          : isExplainerStyle
            ? (i === 0 ? "Soft opening tone and quiet room ambience." : i === 3 ? "Gentle transition chime." : "Quiet educational ambience; keep narration prominent.")
            : (i === 0 ? "Curious discovery cue and light ambience." : i === 3 ? "Brief reveal sting." : i === 4 ? "Warm decision cue." : "Light scene-specific ambience.")),
      ""
    ]),
    "MUSIC: " + musicGuide + ". Keep narration clear and music below dialogue.",
    "EDITING: Clear cause-and-effect between scenes, consistent character design, readable captions, purposeful transitions.",
    "DURATION PLAN: " + durationNote,
    "WRITER BRAIN QUALITY CHECK: " + qualityCheck,
    "ORIGINALITY NOTE: Original fan-style draft; commercial use of third-party characters may require permission. Prefer original characters for commercial publishing."
  ].join("\n");
}
