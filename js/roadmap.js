TJS.levels = {
  basic: { te: "Basic", c: "leaf" },
  mid: { te: "Intermediate", c: "gold" },
  adv: { te: "Advanced", c: "kumkum" }
};

TJS.phases = [
  {
    id: "basics", level: "basic", t: "పునాది", en: "Foundations",
    d: "JavaScript అసలు ఎలా run అవుతుంది, data ని ఎలా గుర్తుపెట్టుకుంటుంది.",
    can: "చిన్న program చదివి, output ఏంటో run చేయకుండానే చెప్పగలరు.",
    project: "Kirana bill calculator: వస్తువులు, ధరలు, discount తీసుకుని మొత్తం bill చూపించండి.",
    lessons: ["how-js-runs", "variables", "data-types", "type-conversion", "strings", "control-flow"]
  },
  {
    id: "functions", level: "basic", t: "Functions & Scope", en: "Functions and scope",
    d: "Hoisting, closures, `this`: interviews లో ఎక్కువగా అడిగేవి, ఎక్కువ మంది తికమకపడేవి.",
    can: "Closure, `this` bugs ని చూసిన వెంటనే గుర్తుపట్టగలరు.",
    project: "Cricket scoreboard: `createMatch()` అనే function లో score ని private గా దాచి, `addRuns`, `wicket` మాత్రమే బయటకు ఇవ్వండి.",
    lessons: ["functions", "hoisting", "scope", "closures", "higher-order", "recursion", "this", "currying"]
  },
  {
    id: "objects", level: "mid", t: "Objects & Arrays", en: "Objects, arrays and collections",
    d: "నిజమైన apps లో data అంతా ఇక్కడే ఉంటుంది: cart, orders, users.",
    can: "ఏ API response ఇచ్చినా, కావలసిన shape లోకి మార్చగలరు; copy bugs రానివ్వరు.",
    project: "Shopping cart: add, remove, quantity, total. అసలు array ని మార్చకుండా (immutable) చేయండి.",
    lessons: ["objects", "arrays", "spread-rest", "copying", "object-control", "collections", "iterators"]
  },
  {
    id: "oop", level: "mid", t: "Prototypes & Classes", en: "Prototypes and classes",
    d: "`class` వెనుక నిజంగా ఏం జరుగుతుంది.",
    can: "`new` వెనుక జరిగే 4 పనులు, prototype chain ని గీసి చూపించగలరు.",
    project: "Bank account: `Account`, దాని నుండి `SavingsAccount`. Balance ని `#private` field లో దాచండి.",
    lessons: ["prototypes", "constructors", "classes"]
  },
  {
    id: "async", level: "mid", t: "Async JavaScript", en: "Asynchronous JavaScript",
    d: "ఆగకుండా పనిచేసే apps రహస్యం: event loop, Promises, async/await.",
    can: "ఏ async code output అయినా వరుస తప్పకుండా చెప్పగలరు; loading, error రెండూ handle చేయగలరు.",
    project: "UPI payment simulation: pending → success / failed, timeout, retry తో.",
    lessons: ["callbacks", "event-loop", "promises", "promise-combinators", "async-await", "errors"]
  },
  {
    id: "browser", level: "mid", t: "Browser & Web APIs", en: "The browser and web APIs",
    d: "DOM, events, storage, network: page కి ప్రాణం పోసేవి.",
    can: "Framework లేకుండానే పూర్తి interactive page కట్టగలరు.",
    project: "Offline to-do app: event delegation, localStorage, form validation వాడండి.",
    lessons: ["dom", "events", "page-loading", "storage", "fetch", "realtime", "workers-pwa", "platform-apis"]
  },
  {
    id: "engineering", level: "mid", t: "Professional Code", en: "Modules, patterns and testing",
    d: "ఒక్కరు రాసే script నుండి, team రాసే software కి.",
    can: "Code ని modules గా విడదీసి, tests రాసి, సరైన pattern ఎంచుకోగలరు.",
    project: "మీ cart project ని modules గా విడదీసి, total calculation కి 5 unit tests రాయండి.",
    lessons: ["modules", "patterns-create", "patterns-behave", "testing", "clean-debug"]
  },
  {
    id: "advanced", level: "adv", t: "Performance & Security", en: "Performance and security",
    d: "లక్ష మంది users వచ్చినా పడిపోని, hack కాని apps.",
    can: "Slow page కి కారణం కొలిచి చెప్పగలరు; XSS, CSRF ని ఆపగలరు.",
    project: "ఏదైనా మీ page కి Lighthouse run చేసి, 3 సమస్యలు సరిచేసి, before/after రాయండి.",
    lessons: ["rendering", "debounce-throttle", "load-performance", "memory", "spa-seo", "xss", "auth-csrf", "server-security"]
  },
  {
    id: "ai", level: "adv", t: "AI యుగంలో మీరు", en: "Working in the AI era",
    d: "AI code రాస్తుంది. అది సరైనదో కాదో చెప్పేది మీరు.",
    can: "AI ఇచ్చిన code ని review చేసి, bugs పట్టుకుని, ఎందుకు తప్పో వివరించగలరు.",
    project: "AI తో ఒక feature రాయించి, ఈ course లో నేర్చుకున్న checklist తో review చేసి, దొరికిన bugs list చేయండి.",
    lessons: ["ai-review", "capstone"]
  }
];
