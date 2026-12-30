TJS.board({
  id: "tree-shaking", group: "concept", lv: "mid",
  q: "What is tree shaking?",
  te: "Tree shaking అంటే ఏమిటి?",
  lessons: ["modules", "load-performance"],
  short: "ఎవరూ import చేయని exports ని build సమయంలో bundle నుండి తీసేయడమే tree shaking. `import`/`export` ని code నడపకుండానే చదవగలం కాబట్టి ఇది సాధ్యం. Side effects ఉన్న files ని bundler ధైర్యంగా తీయలేదు; వాటి గురించి `sideEffects` లో చెప్పాలి. ~~ Tree shaking removes exports nobody imports from the bundle, at build time. It works because `import`/`export` can be read without running the code. The bundler can't safely drop files with side effects, so you describe those in `sideEffects`.",
  steps: [
    {
      say: "ఒక kilo పప్పు కావాలని kirana shop కి చెప్తే, shop మొత్తం ఇంటికి పంపాడనుకోండి. ఒక్క function కోసం పెద్ద library తెస్తే user phone కి జరిగేది అదే. ~~ You ask the kirana shop for one kilo of dal and it sends you the whole shop. That's what a user's phone gets when you pull in a big library for one function.",
      art: [
        ["icon", "person", 105, 108, 110, "1 kg పప్పు చాలు ~~ just 1 kg of dal"],
        ["box", 280, 50, 92, 62, "బియ్యం ~~ rice", { c: "m" }], ["box", 380, 50, 92, 62, "పప్పు ~~ dal", { c: "g", fill: 1 }], ["box", 480, 50, 92, 62, "నూనె ~~ oil", { c: "m" }],
        ["box", 280, 120, 92, 62, "సబ్బు ~~ soap", { c: "m" }], ["box", 380, 120, 92, 62, "చక్కెర ~~ sugar", { c: "m" }], ["box", 480, 120, 92, 62, "టీ ~~ tea", { c: "m" }],
        ["arrow", 270, 116, 178, 116, { c: "r" }],
        ["bar", 40, 256, 532, 54, "ఇంటికి వచ్చింది ~~ what arrived", { c: "r", size: 25 }],
        ["bar", 40, 330, 96, 54, "అవసరం ~~ needed", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "ఏది అవసరమో bundler కి ఎలా తెలుస్తుంది? `import { add }` అంటే parcel మీద రాసిన పేరు, తెరవకుండానే చదవవచ్చు. `require(name)` లో ఏముందో code నడిస్తేనే తెలుస్తుంది. ~~ How does the bundler know what's needed? `import { add }` is a label on the parcel: you can read it without opening it. With `require(name)` you only find out by running the code.",
      art: [
        ["box", 36, 40, 240, 246, { c: "g" }], ["line", 36, 98, 276, 98, { c: "g" }],
        ["text", 156, 70, "import { add }", { c: "g", size: 28 }],
        ["text", 90, 154, "add", { at: "left", size: 28 }], ["tick", 210, 152, 30],
        ["text", 90, 228, "huge", { at: "left", size: 28 }], ["cross", 210, 228, 26],
        ["box", 324, 40, 240, 246, { c: "r" }], ["line", 324, 98, 564, 98, { c: "r" }],
        ["text", 444, 70, "require( name )", { c: "r", size: 28 }],
        ["text", 444, 196, "?", { c: "r", size: 110 }],
        ["text", 156, 332, "తెరవకుండానే\nతెలుస్తుంది ~~ you know without\nopening it", { c: "g" }],
        ["text", 444, 332, "నడిస్తేనే\nతెలుస్తుంది ~~ you know only\nby running it", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "ఇప్పుడు app ని ఒక చెట్టు అనుకోండి. మొదలు `app.js`, కొమ్మలు files, ఆకులు exports. Bundler మొదలు నుండి పైకి ఎక్కుతూ ప్రతి import ని చూస్తుంది. ~~ Now think of the app as a tree. The trunk is `app.js`, the branches are files and the leaves are exports. The bundler climbs up from the trunk and checks every import.",
      art: [
        ["box", 236, 344, 128, 52, "app.js", { c: "b", fill: 1 }],
        ["line", 270, 342, 176, 264], ["line", 330, 342, 430, 264],
        ["box", 106, 216, 124, 46, "cart.js"], ["box", 372, 216, 124, 46, "utils.js"],
        ["line", 190, 214, 206, 128], ["oval", 210, 98, 52, 28, "total", { id: "t0" }],
        ["line", 408, 214, 344, 130], ["oval", 328, 102, 46, 28, "add", { id: "a0" }],
        ["line", 436, 214, 438, 92, { id: "hl" }], ["oval", 438, 62, 48, 28, "huge", { id: "h0" }],
        ["line", 462, 214, 520, 132, { id: "ol" }], ["oval", 534, 104, 42, 28, "old", { id: "o0" }]
      ]
    },
    {
      rub: ["t0", "a0", "h0", "o0"],
      say: "ఎవరో ఒకరు import చేసిన ఆకులు పచ్చగా ఉన్నాయి. `huge`, `old` ని ఎవరూ అడగలేదు. Export అయి ఉన్నా అవి ఎండిపోయిన ఆకులే. ~~ Leaves that somebody imports are green. Nobody asked for `huge` or `old`. They're exported, but they are dry leaves.",
      art: [
        ["oval", 210, 98, 52, 28, "total", { c: "g", fill: 1 }], ["oval", 328, 102, 46, 28, "add", { c: "g", fill: 1 }],
        ["oval", 438, 62, 48, 28, "huge", { c: "r", dash: 1, id: "h1" }], ["oval", 534, 104, 42, 28, "old", { c: "r", dash: 1, id: "o1" }]
      ]
    },
    {
      rub: ["h1", "o1", "hl", "ol"],
      say: "చెట్టుని ఊపితే ఎండిన ఆకులు రాలిపోతాయి. Bundler వాటికి గుర్తు పెడుతుంది, minifier తీసేస్తుంది. User download చేసేది పచ్చ ఆకులనే. ~~ Shake the tree and the dry leaves fall. The bundler marks them and the minifier removes them. The user downloads only the green ones.",
      art: [
        ["send", 438, 62, 440, 366, "huge", { c: "r" }], ["send", 534, 104, 530, 366, "old", { c: "r" }],
        ["oval", 440, 368, 46, 24, "huge", { c: "m", dash: 1 }], ["oval", 534, 368, 40, 24, "old", { c: "m", dash: 1 }],
        ["text", 490, 318, "రాలిపోయాయి ~~ fell off", { c: "r" }]
      ]
    },
    {
      say: "CSS, polyfill లాంటి files నుండి ఎవరూ పేరు తీసుకోరు, కానీ import అవగానే పని చేస్తాయి. అవి రాలిపోకుండా package.json లోని `sideEffects` లో ముందే చెప్పండి. ~~ Nobody takes a name from a CSS file or a polyfill, yet it does its work as soon as it's imported. List such files under `sideEffects` in package.json so they don't fall off.",
      art: [
        ["line", 140, 214, 92, 132, { c: "o" }], ["box", 26, 82, 116, 46, "style.css", { c: "o", fill: 1 }],
        ["text", 84, 54, "ఉంచాలి ~~ keep it", { c: "o" }],
        ["text", 26, 340, "sideEffects:", { at: "left", c: "o" }], ["text", 26, 372, "[ \"*.css\" ]", { at: "left", c: "o" }]
      ]
    }
  ],
  pts: [
    "ES modules కావాలి. TypeScript లేదా Babel ముందే CommonJS గా మార్చేస్తే bundler కి పేర్లు కనిపించవు. ~~ You need ES modules. If TypeScript or Babel turns them into CommonJS first, the bundler can't see the names.",
    "Library కూడా ESM లో ఉండాలి: `lodash` బదులు `lodash-es`. ~~ The library has to ship ESM too: `lodash-es` instead of `lodash`.",
    "`\"sideEffects\": false` వల్ల మొత్తం files నే వదిలేయవచ్చు, కానీ తప్పుగా పెడితే CSS లేదా polyfill production లో మాయమవుతుంది. ~~ `\"sideEffects\": false` lets the bundler skip whole files, but if it isn't true, your CSS or a polyfill disappears in production.",
    "నమ్మకండి, చూడండి: bundle analyzer లో ఆ library ఎంత ఉందో కొలవండి. ~~ Check, don't assume: look at how big the library is in a bundle analyzer."
  ],
  code: "// utils.js\nexport const add = (a, b) => a + b;\nexport const huge = () => { /* 900 lines */ };\n\n// app.js: only add reaches the bundle\nimport { add } from './utils.js';\n\n// package.json\n// \"sideEffects\": [\"*.css\", \"./src/polyfills.js\"]",
  trap: "“Production build చేస్తే వాడని code అంతా పోతుంది” అనకండి. CommonJS library, import అవగానే పని చేసే file, methods అన్నీ ఉన్న ఒకే పెద్ద object లేదా class: వీటిలో వాడనివి తరచుగా bundle లోనే ఉంటాయి. ~~ Don't say “a production build removes all unused code”. A CommonJS library, a file that does work on import, or one big object or class with every method on it: their unused parts often stay in the bundle.",
  more: [
    ["How is tree shaking different from code splitting?", "Tree shaking **ఎవరికీ అక్కర్లేని** code ని పారేస్తుంది. Code splitting **తర్వాత కావలసిన** code ని వేరే file గా పెడుతుంది. రెండూ కలిపి వాడతాం. ~~ Tree shaking throws away code **nobody needs**. Code splitting moves code you **need later** into its own file. You use both together."],
    ["Do barrel files (`index.js` that re-exports everything) hurt?", "ESM అయి, side effects లేకపోతే production లో సరిగ్గానే shake అవుతుంది. కానీ లోపల ఒక్క file కి side effect ఉన్నా అది వెంట వస్తుంది; dev, tests లో అన్ని files చదవాల్సి వస్తుంది. పెద్ద app లో నేరుగా ఆ file నుండి import చేయడం మంచిది. ~~ If everything is ESM without side effects, production shakes fine. But any file inside with a side effect comes along, and dev and tests have to read every file. In a large app, import straight from the file you need."]
  ]
});

TJS.board({
  id: "caching", group: "concept", lv: "mid",
  q: "Caching: client side and server side?",
  te: "Caching client side లో ఎలా, server side లో ఎలా?",
  lessons: ["load-performance", "workers-pwa", "storage"],
  short: "Cache అంటే తరచుగా కావలసినదాని copy ని దగ్గరగా ఉంచడం. Client side: browser HTTP cache, service worker, memory. Server side: CDN, Redis. Copy పెట్టడం సులభం; **అది పాతబడినప్పుడు ఎప్పుడు పారేయాలో** నిర్ణయించడమే అసలు పని. ~~ A cache keeps a copy of something you need often, close to you. Client side: the browser's HTTP cache, a service worker, memory. Server side: a CDN and Redis. Making the copy is easy; the real work is deciding **when a stale copy must go**.",
  steps: [
    {
      say: "ఉప్పు కావాలంటే ప్రతిసారీ factory కి వెళ్తామా? వంటింట్లో ఒక డబ్బా, వీధి చివర kirana shop. **తరచుగా వాడేదాని copy దగ్గర ఉంచుకోవడమే** cache. ~~ Do you go to the factory every time you need salt? There's a jar in the kitchen and a kirana shop down the street. A cache is just that: **a copy of what you use often, kept close**.",
      art: [
        ["box", 40, 110, 110, 86, "డబ్బా ~~ jar", { c: "g", fill: 1 }], ["line", 28, 114, 95, 58], ["line", 95, 58, 162, 114],
        ["icon", "shop", 310, 142, 110, "Kirana shop"],
        ["icon", "truck", 520, 136, 116, "Factory"],
        ["arrow", 95, 266, 150, 266, { c: "g" }], ["text", 164, 266, "10 సెకన్లు ~~ 10 seconds", { at: "left", c: "g" }],
        ["arrow", 95, 318, 310, 318, { c: "b" }], ["text", 324, 318, "5 నిమిషాలు ~~ 5 minutes", { at: "left", c: "b" }],
        ["arrow", 95, 388, 520, 388, { c: "r" }], ["text", 350, 366, "2 రోజులు ~~ 2 days", { at: "left", c: "r" }]
      ]
    },
    {
      clear: true,
      say: "App లో కూడా దారి పొడవునా డబ్బాలు ఉన్నాయి. User phone లో **browser cache**: ఇది client side. CDN, server పక్కన Redis: ఇవి server side. చివర అసలు database. ~~ An app has jars all along the road too. The **browser cache** on the user's phone is client side. The CDN, and Redis next to the server, are server side. The database sits at the far end.",
      art: [
        ["icon", "phone", 76, 78, 84, "Browser"], ["line", 154, 26, 154, 268, { c: "m", dash: 1 }],
        ["icon", "globe", 236, 78, 76, "CDN"], ["icon", "server", 390, 78, 76, "Server"], ["icon", "db", 534, 78, 76, "Database"],
        ["box", 26, 172, 100, 54, { c: "m" }], ["box", 186, 172, 100, 54, { c: "m" }], ["box", 340, 172, 100, 54, { c: "m" }],
        ["text", 76, 248, "HTTP cache", { size: 21, c: "m" }], ["text", 236, 248, "edge", { size: 21, c: "m" }], ["text", 390, 248, "Redis", { size: 21, c: "m" }]
      ]
    },
    {
      say: "మొదటిసారి ధర అడిగితే ఏ డబ్బాలోనూ లేదు. Request database వరకు వెళ్తుంది. తిరిగి వస్తూ ప్రతి డబ్బాలో ఒక copy వదులుతుంది. ~~ The first time you ask for the price, no jar has it. The request goes all the way to the database. On the way back it leaves a copy in every jar.",
      art: [
        ["box", 484, 172, 100, 54, "₹40", { c: "b", fill: 1, id: "db40" }],
        ["arrow", 76, 306, 534, 306, { c: "r" }], ["text", 330, 286, "మొదటిసారి ~~ first visit", { c: "r" }],
        ["send", 534, 200, 76, 200, "₹40", { c: "g" }],
        ["box", 340, 172, 100, 54, "₹40", { c: "g", fill: 1, id: "c3" }], ["box", 186, 172, 100, 54, "₹40", { c: "g", fill: 1, id: "c2" }], ["box", 26, 172, 100, 54, "₹40", { c: "g", fill: 1, id: "c1" }]
      ]
    },
    {
      say: "అదే user మళ్ళీ అడిగితే copy తన phone లోనే ఉంది, network అక్కర్లేదు. కొత్త user కి దగ్గరలోని CDN ఇస్తుంది. Database కి పని తగ్గింది. ~~ When the same user asks again, the copy is on the phone and no network is needed. A new user gets it from a CDN nearby. The database has less to do.",
      art: [
        ["arrow", 76, 346, 236, 346, { c: "b" }], ["text", 252, 346, "కొత్త user: CDN నుండి ~~ new user: from the CDN", { at: "left", c: "b" }],
        ["arrow", 76, 386, 112, 386, { c: "g" }], ["text", 252, 386, "రెండోసారి: 0 ms ~~ second visit: 0 ms", { at: "left", c: "g" }]
      ]
    },
    {
      rub: ["db40", "c1", "c2", "c3"],
      say: "ఇప్పుడు ధర ₹45 అయింది. కానీ డబ్బాల్లో ఇంకా పాత ₹40. Caching లో కష్టమైన ప్రశ్న “ఎలా దాచాలి” కాదు, **“ఎప్పుడు పారేయాలి”**. ~~ Now the price becomes ₹45, but the jars still hold the old ₹40. The hard question in caching isn't “how do I store it”, it's **“when do I throw it away”**.",
      art: [
        ["box", 484, 172, 100, 54, "₹45", { c: "g", fill: 1 }],
        ["box", 340, 172, 100, 54, "₹40", { c: "r", fill: 1 }], ["box", 186, 172, 100, 54, "₹40", { c: "r", fill: 1 }], ["box", 26, 172, 100, 54, "₹40", { c: "r", fill: 1 }],
        ["text", 534, 248, "కొత్తది ~~ new", { c: "g", size: 23 }]
      ]
    },
    {
      clear: true,
      say: "కాబట్టి ప్రతిదానికీ గడువు పెట్టండి. Hash పేరున్న file కి సంవత్సరం. HTML ని ప్రతిసారీ “మారిందా?” అని అడగాలి. Menu కి 60 సెకన్లు. Cart ని CDN లో పెట్టకండి. ~~ So give everything a shelf life. A year for a file with a hash in its name. For HTML, ask “has it changed?” every time. 60 seconds for the menu. Never put a cart in the CDN.",
      art: [
        ["text", 24, 40, "Client side", { at: "left", c: "b", size: 29 }],
        ["text", 24, 90, "app.8f3a.js", { at: "left" }], ["bar", 200, 71, 372, 38, "1 సంవత్సరం ~~ 1 year", { c: "g" }],
        ["text", 24, 144, "index.html", { at: "left" }], ["bar", 200, 125, 22, 38, { c: "o" }], ["text", 236, 144, "ప్రతిసారీ “మారిందా?” ~~ “changed?” every time", { at: "left", c: "o" }],
        ["line", 24, 186, 576, 186, { c: "m", dash: 1 }],
        ["text", 24, 220, "Server side", { at: "left", c: "b", size: 29 }],
        ["text", 24, 270, "CDN: photo", { at: "left" }], ["bar", 200, 251, 270, 38, "మారేవరకు ~~ until it changes", { c: "g" }],
        ["text", 24, 324, "Redis: menu", { at: "left" }], ["bar", 200, 305, 84, 38, "60 s", { c: "g" }],
        ["text", 24, 378, "Cart, profile", { at: "left" }], ["icon", "lock", 220, 376, 44, { c: "r" }], ["text", 254, 378, "CDN లో వద్దు ~~ never in the CDN", { at: "left", c: "r" }]
      ]
    }
  ],
  pts: [
    "Hash పేరున్న files: `max-age=31536000, immutable`. Content మారితే పేరే మారుతుంది, కాబట్టి పాతది సమస్య కాదు. ~~ Files with a hash in the name: `max-age=31536000, immutable`. New content gets a new name, so stale copies aren't a problem.",
    "`no-cache` అంటే “దాచకు” కాదు; “వాడే ముందు server ని అడుగు”. మారకపోతే `304`, body రాదు. అసలు దాచవద్దంటే `no-store`. ~~ `no-cache` doesn't mean “don't store”; it means “check with the server before using it”. If nothing changed you get a `304` with no body. For “don't store” use `no-store`.",
    "Redis తో మామూలు పద్ధతి cache-aside: ముందు cache చూడు, లేకపోతే DB చదివి TTL తో పెట్టు, data మారితే ఆ key తీసేయి. ~~ The usual Redis pattern is cache-aside: look in the cache, on a miss read the DB and store it with a TTL, and delete the key when the data changes.",
    "Trade-off ఎప్పుడూ ఒకటే: వేగం ఎక్కువైతే పాత data వచ్చే అవకాశం ఎక్కువ. Menu 60 సెకన్లు పాతదైనా పర్వాలేదు, bank balance కాదు. ~~ The trade-off is always the same: more speed, more chance of old data. A menu can be 60 seconds old; a bank balance can't."
  ],
  code: "# app.8f3a.js\nCache-Control: public, max-age=31536000, immutable\n\n# index.html\nCache-Control: no-cache\n\n# /api/menu\nCache-Control: public, max-age=60, stale-while-revalidate=300\n\n# /api/me\nCache-Control: private, no-store",
  trap: "“Data ని localStorage లో పెడతాం” అని మాత్రమే చెప్పకండి. దానికి గడువు లేదు, చిన్నది, synchronous. ముందు HTTP cache headers గురించి చెప్పండి: code రాయకుండానే files కి పనిచేస్తాయి. ~~ Don't answer only “we store the data in localStorage”. It has no expiry, it's small and it's synchronous. Start with HTTP cache headers: they handle files without any code.",
  more: [
    ["A popular key expires and 10,000 requests hit the database together. What do you do?", "దీన్ని cache stampede అంటారు. ఒక్క request కి మాత్రమే DB కి వెళ్ళే అనుమతి (lock) ఇవ్వండి, మిగతావాళ్ళకి పాత copy చూపించండి. TTL కి కొంచెం random సమయం కలిపితే keys అన్నీ ఒకేసారి expire అవ్వవు. ~~ That's a cache stampede. Let one request rebuild it (a lock) and serve the old copy to the rest. Add a little random time to each TTL so keys don't all expire together."],
    ["What does `stale-while-revalidate` do?", "పాత copy ని వెంటనే ఇచ్చి, వెనక కొత్తది తెస్తుంది. User వేచి ఉండడు; తర్వాతిసారి కొత్తది కనిపిస్తుంది. TanStack Query కూడా ఇదే ఆలోచన. ~~ It serves the old copy at once and fetches a new one in the background. The user doesn't wait, and the next view is fresh. TanStack Query uses the same idea."]
  ]
});

TJS.board({
  id: "core-web-vitals", group: "concept", lv: "mid", star: true,
  q: "What are Core Web Vitals (LCP, INP, CLS)?",
  te: "Core Web Vitals అంటే ఏమిటి? LCP, INP, CLS ఏం కొలుస్తాయి?",
  lessons: ["load-performance", "rendering", "spa-seo"],
  short: "Page అనుభవాన్ని Google కొలిచే మూడు సంఖ్యలు. **LCP**: పెద్ద content ఎప్పుడు కనిపించింది (≤ 2.5 s). **INP**: నొక్కితే తెర ఎంత త్వరగా మారింది (≤ 200 ms). **CLS**: content ఎంత దూకింది (≤ 0.1). నిజమైన users లో 75% visits కి ఇవి బాగుండాలి. ~~ Three numbers Google uses to measure how a page feels. **LCP**: when the main content appeared (≤ 2.5 s). **INP**: how fast the screen reacts to a tap (≤ 200 ms). **CLS**: how much the content jumps (≤ 0.1). They should be good for 75% of real visits.",
  steps: [
    {
      say: "Tiffin centre లో మూడు విషయాలు గమనిస్తాం. దోశ ఎంతసేపట్లో వచ్చింది? పిలిస్తే waiter వెంటనే పలికాడా? తింటుండగా plate ని ఎవరైనా జరిపారా? ~~ At a tiffin centre you notice three things. How soon did the dosa come? Did the waiter answer when you called? Did somebody move your plate while you were eating?",
      art: [
        ["oval", 104, 180, 72, 34, "దోశ ~~ dosa", { fill: 1, c: "g" }], ["icon", "clock", 104, 88, 72],
        ["icon", "person", 290, 156, 116], ["icon", "chat", 356, 82, 54, { c: "b" }],
        ["oval", 462, 180, 50, 30, { c: "m", dash: 1 }], ["arrow", 462, 132, 530, 132, { c: "r" }], ["oval", 526, 180, 50, 30, { c: "r", fill: 1 }],
        ["line", 24, 224, 576, 224],
        ["text", 104, 262, "ఎప్పుడు వచ్చింది? ~~ when did it come?", { size: 22 }], ["text", 300, 262, "పలికాడా? ~~ did he answer?", { size: 22 }], ["text", 494, 262, "జరిగిందా? ~~ did it move?", { size: 22 }],
        ["text", 104, 330, "LCP", { size: 52, c: "g" }], ["text", 300, 330, "INP", { size: 52, c: "b" }], ["text", 494, 330, "CLS", { size: 52, c: "r" }]
      ]
    },
    {
      clear: true,
      say: "**LCP**: తెర మీద అతి పెద్ద వస్తువు, సాధారణంగా పెద్ద photo లేదా heading, ఎప్పుడు కనిపించింది? **2.5 సెకన్ల** లోపు రావాలి. అది వచ్చాకే page వచ్చినట్టు అనిపిస్తుంది. ~~ **LCP**: when did the biggest thing on the screen, usually a large photo or heading, show up? Aim for **2.5 seconds** or less. Until then the page doesn't feel loaded.",
      art: [
        ["box", 34, 22, 140, 192],
        ["box", 46, 38, 116, 92, { c: "g", fill: 1 }], ["icon", "image", 104, 84, 62, { c: "g" }],
        ["squiggle", 50, 152, 108, 4, { c: "m" }],
        ["bar", 34, 230, 70, 16, { c: "g" }], ["bar", 106, 230, 32, 16, { c: "o" }], ["bar", 140, 230, 34, 16, { c: "r" }],
        ["text", 104, 270, "LCP ≤ 2.5 s", { c: "g" }]
      ]
    },
    {
      say: "**INP**: నొక్కినప్పటి నుండి తెర మారేవరకు ఎంతసేపు? **200 ms** లోపు ఉండాలి. పెద్ద JavaScript పని main thread ని పట్టుకుంటే మీ tap వరుసలో నిలబడుతుంది. ~~ **INP**: how long from your tap until the screen changes? Keep it within **200 ms**. If a long JavaScript task is holding the main thread, your tap waits in the queue.",
      art: [
        ["box", 230, 22, 140, 192],
        ["box", 254, 40, 92, 42, "Add", { c: "b", fill: 1 }],
        ["arrow", 290, 88, 290, 148, { c: "b" }], ["icon", "hourglass", 326, 118, 38, { c: "o" }],
        ["box", 254, 154, 92, 42, "Added", { c: "g", fill: 1 }],
        ["bar", 230, 230, 70, 16, { c: "g" }], ["bar", 302, 230, 32, 16, { c: "o" }], ["bar", 336, 230, 34, 16, { c: "r" }],
        ["text", 300, 270, "INP ≤ 200 ms", { c: "b" }]
      ]
    },
    {
      say: "**CLS**: మీరు Cancel నొక్కబోతుంటే పైన ad వచ్చి అన్నీ కిందకి దూకాయి, వేలు Pay మీద పడింది. ఇలాంటి అనుకోని దూకుళ్ళ score **0.1** లోపు ఉండాలి. ~~ **CLS**: you're about to press Cancel, an ad loads above it, everything jumps down and your finger lands on Pay. The score for such surprise jumps should be **0.1** or less.",
      art: [
        ["box", 426, 22, 140, 192],
        ["bar", 438, 34, 116, 42, "Ad", { c: "r" }],
        ["arrow", 548, 84, 548, 150, { c: "r" }],
        ["box", 440, 94, 92, 42, "Pay"], ["box", 440, 156, 92, 42, "Cancel", { c: "b", fill: 1 }],
        ["bar", 426, 230, 70, 16, { c: "g" }], ["bar", 498, 230, 32, 16, { c: "o" }], ["bar", 532, 230, 34, 16, { c: "r" }],
        ["text", 496, 270, "CLS ≤ 0.1", { c: "r" }]
      ]
    },
    {
      say: "ప్రతిదానికీ మందు వేరు. LCP: పెద్ద photo ని అన్నిటికంటే ముందు తెప్పించండి. INP: పెద్ద పనిని ముక్కలు చేయండి. CLS: photo, ad కి చోటు ముందే వదలండి. ~~ Each one has its own cure. LCP: fetch the big photo before anything else. INP: break long tasks into pieces. CLS: leave space for photos and ads in advance.",
      art: [
        ["text", 104, 312, "photo ముందు ~~ photo first", { size: 23 }],
        ["text", 300, 312, "పని ముక్కలుగా ~~ split long tasks", { size: 23 }],
        ["text", 496, 312, "చోటు ముందే ~~ reserve space", { size: 23 }]
      ]
    },
    {
      say: "మీ laptop లో Lighthouse 100 వస్తే చాలదు. Google చూసేది నిజమైన users ని: **నూటికి 75 visits** ఈ హద్దుల్లో ఉండాలి. పాత phone, slow network వాళ్ళు కూడా లెక్కలోకి వస్తారు. ~~ A Lighthouse score of 100 on your laptop isn't enough. Google looks at real users: **75 of every 100 visits** must be within these limits. Old phones and slow networks count too.",
      art: [
        ["icon", "person", 60, 370, 58, { c: "g" }], ["icon", "person", 112, 370, 58, { c: "g" }], ["icon", "person", 164, 370, 58, { c: "g" }], ["icon", "person", 216, 370, 58, { c: "r" }],
        ["text", 262, 372, "నలుగురిలో ముగ్గురికి బాగుండాలి ~~ good for 3 visits out of 4", { at: "left" }]
      ]
    }
  ],
  pts: [
    "INP మూడు భాగాలు: tap వేచి ఉన్న సమయం, handler నడిచిన సమయం, కొత్త frame గీసిన సమయం. ఏది పెద్దదో చూసి దాన్నే తగ్గించండి. ~~ INP has three parts: the tap waiting, the handler running and the new frame being drawn. Find the biggest one and work on that.",
    "LCP కి: HTML లోనే ఆ image ఉండాలి, `fetchpriority=\"high\"`, `loading=\"lazy\"` వద్దు, server త్వరగా జవాబివ్వాలి. ~~ For LCP: put the image in the HTML, set `fetchpriority=\"high\"`, never `loading=\"lazy\"`, and make the server answer quickly.",
    "LCP 4 s, INP 500 ms, CLS 0.25 దాటితే “poor”. మధ్యలో ఉన్నది “needs improvement”. ~~ Above 4 s for LCP, 500 ms for INP or 0.25 for CLS is “poor”. In between is “needs improvement”.",
    "Google ranking లో ఇదొక చిన్న signal; content ముఖ్యం. కానీ users వెళ్ళిపోకుండా ఉండటానికి ఇది ఎలాగూ కావాలి. ~~ They're a small signal in Google ranking; content matters more. You want them anyway so that users don't leave."
  ],
  code: "import { onLCP, onINP, onCLS } from 'web-vitals';\n\nfunction send({ name, value, rating }) {\n  const body = JSON.stringify({ name, value, rating });\n  navigator.sendBeacon('/vitals', body);\n}\n\nonLCP(send);\nonINP(send);\nonCLS(send);",
  trap: "FID ని చెప్పకండి: 2024 మార్చి లో INP దాని స్థానంలోకి వచ్చింది. అలాగే Lighthouse load test INP ని కొలవదు, ఎందుకంటే అక్కడ ఎవరూ నొక్కరు; అది TBT ని చూపిస్తుంది. ~~ Don't mention FID as current: INP replaced it in March 2024. Also, a Lighthouse page-load test can't measure INP because nobody taps anything; it shows TBT instead.",
  more: [
    ["Your Lighthouse score is great but the field data is poor. Why?", "Lighthouse ఒక్క machine లో ఒక్క load. Field లో పాత phones, slow network, login అయిన pages, ads, page load అయ్యాక వచ్చే దూకుళ్ళు ఉంటాయి. RUM (web-vitals) data లో ఏ page, ఏ device అని చూసి అక్కడ మొదలుపెట్టండి. ~~ Lighthouse is one load on one machine. The field has old phones, slow networks, logged-in pages, ads and shifts that happen after loading. Use RUM data (web-vitals) to see which page and device, and start there."],
    ["How would you fix a click that takes 600 ms?", "Performance tab లో ఆ click ని record చేయండి. ముందు UI ని మార్చండి (button లో “Adding…”), మిగతా పనికి ముందు `await scheduler.yield()` తో browser కి గీసే అవకాశం ఇవ్వండి (Safari లో లేదు, `setTimeout` fallback). భారీ లెక్క Web Worker కి. ~~ Record the click in the Performance tab. Update the UI first (“Adding…”), then let the browser paint with `await scheduler.yield()` before the rest of the work (Safari doesn't have it, so fall back to `setTimeout`). Move heavy computation to a Web Worker."]
  ]
});

    TJS.board({
      id: "cross-browser", group: "concept", lv: "mid",
      q: "How do you handle cross-browser compatibility?",
      te: "అన్ని browsers లో app సరిగ్గా పనిచేసేలా ఎలా చూస్తారు?",
      lessons: ["platform-apis", "testing", "modules"],
      short: "ముందు మన users ఏ browsers వాడుతున్నారో చూసి ఒక జాబితా పెట్టుకుంటాను. అందరికీ పనిచేసే HTML మీద మొదలుపెట్టి, కొత్త features ని **ఉన్నాయో లేదో అడిగి** చేరుస్తాను. చివరగా Chromium, WebKit, Firefox మూడింటిలో test, నిజమైన phones మీద ఒకసారి. ~~ First I look at which browsers our users have and agree on a list. I start from HTML that works for everyone and add newer features **after checking they exist**. Then I test in Chromium, WebKit and Firefox, and on real phones.",
      steps: [
        {
          say: "ఒకే దోశ recipe. Gas stove, కట్టెల పొయ్యి, induction: పొయ్యి మారితే అదే దోశ మాడిపోవచ్చు. Browsers కూడా అంతే: code ఒకటే, కానీ నడిపే engine వేరు. ~~ One dosa recipe, three stoves: gas, wood fire, induction. Change the stove and the same dosa may burn. Browsers are like that: the code is the same, the engine that runs it isn't.",
          art: [
            ["icon", "memo", 300, 66, 84], ["text", 356, 66, "ఒకే recipe ~~ one recipe", { at: "left" }],
            ["arrow", 256, 90, 130, 158], ["arrow", 300, 116, 300, 158], ["arrow", 344, 90, 470, 158],
            ["oval", 110, 196, 66, 24, { c: "g", fill: 1 }], ["oval", 300, 196, 66, 24, { c: "r", fill: 1 }], ["oval", 490, 196, 66, 24, { c: "g", fill: 1 }],
            ["tick", 110, 192, 26], ["cross", 300, 196, 24], ["tick", 490, 192, 26],
            ["icon", "fire", 110, 268, 66, { c: "o" }], ["icon", "fire", 300, 262, 86, { c: "o" }], ["icon", "bolt", 490, 268, 66, { c: "o" }],
            ["box", 40, 322, 140, 56, "Gas"], ["box", 230, 322, 140, 56, "కట్టెలు ~~ Wood"], ["box", 420, 322, 140, 56, "Induction"]
          ]
        },
        {
          clear: true,
          say: "Browsers చాలా ఉన్నా ముఖ్యమైన engines మూడే: Blink, WebKit, Gecko. iPhone లో Chrome కూడా లోపల WebKit తోనే నడుస్తుంది. కాబట్టి Safari ని వదిలేస్తే iPhone users అందరినీ వదిలేసినట్టే. ~~ There are many browsers but only three main engines: Blink, WebKit and Gecko. Even Chrome on an iPhone runs on WebKit. So if you skip Safari, you're skipping every iPhone user.",
          art: [
            ["icon", "browser", 100, 78, 96, "Chrome, Edge"], ["icon", "browser", 300, 78, 96, "Safari"], ["icon", "browser", 500, 78, 96, "Firefox"],
            ["box", 30, 164, 140, 50, "Blink", { c: "b", fill: 1 }], ["box", 230, 164, 140, 50, "WebKit", { c: "o", fill: 1 }], ["box", 430, 164, 140, 50, "Gecko", { c: "g", fill: 1 }],
            ["icon", "phone", 72, 322, 96], ["text", 116, 340, "iPhone లో\nChrome ~~ Chrome on\nan iPhone", { at: "left" }],
            ["arrow", 104, 282, 244, 222, { c: "o" }]
          ]
        },
        {
          say: "పని చేయాల్సింది అన్ని browsers కి కాదు, **మీ users కి**. Analytics చూసి ఒక గీత గీయండి. ఆ జాబితాని `browserslist` లో రాస్తే Babel, Autoprefixer దాని ప్రకారం code ని మారుస్తాయి. ~~ It doesn't have to work in every browser, only in **the ones your users have**. Look at analytics and draw a line. Write that list in `browserslist` and Babel and Autoprefixer follow it.",
          art: [
            ["text", 450, 254, "మీ users ~~ your users", { c: "b" }],
            ["bar", 340, 276, 44, 120, { c: "b" }], ["bar", 396, 306, 44, 90, { c: "b" }], ["bar", 452, 336, 44, 60, { c: "b" }], ["bar", 508, 386, 44, 10, { c: "r" }],
            ["line", 322, 372, 578, 372, { c: "r", dash: 1 }], ["cross", 530, 352, 22]
          ]
        },
        {
          clear: true,
          say: "Code ని పొరలుగా కట్టండి. కింద HTML: links, forms అందరికీ పనిచేస్తాయి. దాని మీద CSS. పైన కొత్త హంగులు, ఉన్నవాళ్ళకే. దీన్నే **progressive enhancement** అంటారు. ~~ Build in layers. At the bottom is HTML: links and forms work for everyone. CSS goes on top of it. New extras come last, only for browsers that have them. This is **progressive enhancement**.",
          art: [
            ["box", 24, 320, 330, 76, "HTML: links, forms", { c: "g", fill: 1 }],
            ["box", 54, 238, 270, 74, "CSS layout", { c: "b", fill: 1 }],
            ["box", 84, 156, 210, 74, "Share button", { c: "o", dash: 1 }],
            ["icon", "browser", 490, 178, 76], ["text", 490, 124, "కొత్త browser ~~ new browser"],
            ["arrow", 446, 186, 302, 192, { c: "g" }],
            ["icon", "phone", 490, 358, 76, { c: "m" }], ["text", 556, 358, "పాతది ~~ old", { size: 23, c: "m" }],
            ["arrow", 454, 358, 362, 358, { c: "g" }]
          ]
        },
        {
          say: "పై పొర ఇవ్వాలా అని browser నే అడగండి: CSS లో `@supports`, JS లో `'share' in navigator`. “ఇది Safari నా?” అని పేరు చూడకండి. పేరు మారవచ్చు, అబద్ధం కావచ్చు. ~~ Ask the browser whether it can have the top layer: `@supports` in CSS, `'share' in navigator` in JS. Don't check its name (“is this Safari?”). Names change, and browsers pretend to be each other.",
          art: [
            ["box", 412, 246, 156, 46, "share ఉందా? ~~ has share?", { c: "o", fill: 1 }],
            ["arrow", 490, 244, 490, 214, { c: "g" }], ["tick", 520, 230, 22],
            ["arrow", 490, 294, 490, 322, { c: "r" }], ["cross", 520, 308, 18]
          ]
        },
        {
          say: "చివరగా చూసి నమ్మండి. Playwright మూడు engines లో tests నడుపుతుంది. అయినా చవకైన Android మీద, నిజమైన iPhone మీద చేత్తో ఒకసారి వాడి చూడండి. ~~ Finally, see it for yourself. Playwright runs your tests in all three engines. Still, use the app by hand once on a cheap Android phone and once on a real iPhone.",
          art: [
            ["icon", "robot", 58, 50, 64], ["arrow", 98, 52, 128, 52],
            ["text", 142, 40, "Chromium", { at: "left", size: 24 }], ["tick", 190, 72, 24], ["text", 262, 40, "WebKit", { at: "left", size: 24 }], ["tick", 298, 72, 24], ["text", 356, 40, "Firefox", { at: "left", size: 24 }], ["tick", 392, 72, 24],
            ["line", 24, 104, 576, 104, { c: "m", dash: 1 }],
            ["icon", "phone", 484, 56, 66, { c: "b" }], ["icon", "phone", 538, 56, 66, { c: "b" }]
          ]
        }
      ],
      pts: [
        "**Baseline** చూడండి: “Widely available” అంటే ముఖ్య browsers అన్నిటిలో వచ్చి 30 నెలలు దాటింది, సాధారణంగా ధైర్యంగా వాడవచ్చు. ~~ Check **Baseline**: “Widely available” means a feature has been in all the main browsers for 30 months, so you can usually use it freely.",
        "CSS లో తెలియని line ని browser వదిలేస్తుంది. ముందు పాత value, దాని కింద కొత్తది రాస్తే చాలాసార్లు అదే fallback. ~~ A browser ignores CSS it doesn't know. Write the old value first and the new one below it; often that's all the fallback you need.",
        "ప్రతిచోటా ఒకేలా కనిపించక్కర్లేదు. పని జరగాలి: button గుండ్రంగా లేకపోయినా order వెళ్ళాలి. ~~ It doesn't have to look identical everywhere. It has to work: the order must go through even if the button isn't rounded.",
        "Trade-off: ఒక్క పాత browser ని చేరిస్తే polyfills, testing రెండూ పెరుగుతాయి. ఆ ఖర్చు users సంఖ్యతో సరిపోల్చండి. ~~ The trade-off: every old browser you add means more polyfills and more testing. Weigh that cost against how many users it has."
      ],
      code: "/* CSS: works everywhere, better where supported */\n.menu { display: flex; flex-wrap: wrap; }\n@supports (grid-template-rows: subgrid) {\n  .menu { display: grid; }\n}\n\n// JS: ask for the feature, not for the browser name\nif ('share' in navigator) {\n  await navigator.share({ url });\n} else {\n  await navigator.clipboard.writeText(url);\n}",
      trap: "“`navigator.userAgent` చూసి if/else రాస్తాను” అనకండి. ఆ string నమ్మదగ్గది కాదు, కొత్త version లో bug సరిచేసినా మీ పాత if అలాగే ఉంటుంది. Feature ఉందా అని అడగండి. ~~ Don't say “I check `navigator.userAgent` and branch”. That string isn't reliable, and when a new version fixes the bug, your old branch is still there. Test for the feature.",
      more: [
        ["A bug shows up only in Safari. How do you go about it?", "ముందు చిన్న example గా తగ్గించండి. Mac + Safari Web Inspector తో నిజమైన iPhone కి కలిపి చూడండి. WebKit bug tracker, MDN, caniuse లో వెతకండి. సరిచేసి, అది తిరిగి రాకుండా Playwright WebKit test రాయండి. ~~ Reduce it to a small example first. Connect a real iPhone to Safari's Web Inspector on a Mac. Search the WebKit bug tracker, MDN and caniuse. Fix it, then add a Playwright WebKit test so it doesn't return."],
        ["Do you still need a CSS reset and vendor prefixes?", "చిన్న reset (`box-sizing`, margins) ఇంకా ఉపయోగమే. Prefixes చేత్తో రాయకండి: Autoprefixer లేదా Lightning CSS మీ browsers జాబితా చూసి అవసరమైనవే చేరుస్తుంది. ~~ A small reset (`box-sizing`, margins) is still useful. Don't write prefixes by hand: Autoprefixer or Lightning CSS adds only the ones your browser list needs."]
      ]
    });

    TJS.board({
      id: "image-optimization", group: "concept", lv: "mid",
      q: "How do you optimize images (WebP, AVIF)?",
      te: "Images ని ఎలా తేలిక చేస్తారు? WebP, AVIF ఎప్పుడు వాడాలి?",
      lessons: ["load-performance"],
      short: "వరుస ముఖ్యం. ముందు **సరైన size** (`srcset`), తర్వాత **తేలికైన format** (AVIF, WebP, చివర JPEG fallback), తర్వాత **సరైన సమయం**: పైన ఉన్న photo ముందు, కింద ఉన్నవి lazy. `width`, `height` ఎప్పుడూ రాయండి, page దూకదు. ~~ The order matters. First the **right size** (`srcset`), then a **lighter format** (AVIF, WebP, JPEG as the fallback), then the **right time**: the top photo first, the rest lazy. Always write `width` and `height` so the page doesn't jump.",
      steps: [
        {
          say: "Application form లో passport photo అంటించమంటే సినిమా banner ని courier చేస్తే ఎలా ఉంటుంది? 4000 px photo ని 400 px చోటులో చూపించడం సరిగ్గా అదే. ~~ A form asks for a passport photo and you courier a cinema banner. That's exactly what happens when a 4000 px photo is shown in a 400 px space.",
          art: [
            ["box", 28, 40, 300, 216, { c: "r", fill: 1 }], ["icon", "image", 178, 148, 180, { c: "r" }],
            ["icon", "truck", 178, 328, 108, { c: "r" }],
            ["arrow", 244, 326, 412, 326, { c: "r" }],
            ["box", 424, 60, 148, 300], ["box", 500, 78, 56, 66, { c: "g", fill: 1 }], ["icon", "image", 528, 112, 38, { c: "g" }],
            ["text", 440, 100, "Form", { at: "left" }], ["squiggle", 442, 172, 112, 7, { c: "m" }]
          ]
        },
        {
          clear: true,
          say: "వెడల్పు 10 రెట్లు, ఎత్తు 10 రెట్లు: మొత్తం **100 రెట్లు** ఎక్కువ pixels. అందుకే మొదటి పని format కాదు, size. `srcset` లో కొన్ని sizes ఇస్తే phone చిన్నది, laptop పెద్దది తీసుకుంటాయి. ~~ Ten times wider and ten times taller is **100 times** the pixels. So the first job is size, not format. List a few sizes in `srcset` and a phone takes the small one, a laptop the big one.",
          art: [
            ["box", 28, 36, 440, 330, { c: "r", fill: 1 }], ["text", 248, 140, "4000 × 3000", { c: "r", size: 40 }],
            ["box", 32, 329, 44, 33, { c: "g", fill: 1 }], ["arrow", 176, 296, 84, 340, { c: "g" }], ["text", 186, 290, "కావాల్సింది: 400 × 300 ~~ needed: 400 × 300", { at: "left", c: "g" }],
            ["text", 526, 190, "100×", { c: "r", size: 50 }], ["text", 526, 236, "pixels", { c: "r" }]
          ]
        },
        {
          clear: true,
          say: "ఇప్పుడు format. కంటికి ఒకేలా కనిపించినా, WebP సాధారణంగా JPEG కంటే **25 నుండి 35%** చిన్నది. AVIF తరచుగా ఇంకా చిన్నది, కానీ దాన్ని తయారుచేయడానికి ఎక్కువ సమయం పడుతుంది. ~~ Now the format. At the same visible quality, WebP is usually **25 to 35%** smaller than JPEG. AVIF is often smaller still, but it takes longer to create.",
          art: [
            ["text", 30, 58, "JPEG", { at: "left" }], ["bar", 116, 36, 450, 44, { c: "r" }],
            ["text", 30, 114, "WebP", { at: "left" }], ["bar", 116, 92, 315, 44, { c: "o" }],
            ["text", 30, 170, "AVIF", { at: "left" }], ["bar", 116, 148, 225, 44, { c: "g" }],
            ["text", 356, 170, "అదే photo ~~ same photo", { at: "left", c: "m" }]
          ]
        },
        {
          say: "`<picture>` లో వరుసగా రాయండి: AVIF, WebP, చివర JPEG. Browser పై నుండి చదివి తనకి తెలిసిన మొదటిది తీసుకుంటుంది. పాత phone కి JPEG ఎప్పుడూ ఉంటుంది. ~~ List them in `<picture>`: AVIF, WebP, then JPEG. The browser reads from the top and takes the first one it understands. An old phone always has the JPEG.",
          art: [
            ["box", 30, 232, 150, 52, "1 · AVIF", { c: "g", fill: 1 }], ["arrow", 184, 258, 220, 258, { c: "m" }],
            ["box", 224, 232, 150, 52, "2 · WebP", { c: "o", fill: 1 }], ["arrow", 378, 258, 414, 258, { c: "m" }],
            ["box", 418, 232, 150, 52, "3 · JPEG", { c: "r", fill: 1 }],
            ["icon", "browser", 105, 360, 74], ["arrow", 105, 328, 105, 290, { c: "g" }], ["text", 156, 362, "కొత్తది ~~ new", { at: "left" }],
            ["icon", "phone", 493, 360, 74, { c: "m" }], ["arrow", 493, 328, 493, 290, { c: "r" }], ["text", 448, 362, "పాతది ~~ old", { at: "right", c: "m" }]
          ]
        },
        {
          clear: true,
          say: "ఏది ఎప్పుడు? పైన కనిపించే పెద్ద photo అన్నిటికంటే ముందు. కిందవి user దగ్గరికి వచ్చినప్పుడే. పై photo కి పొరపాటున `lazy` పెడితే LCP ఆలస్యం అవుతుంది. ~~ What loads when? The big photo at the top comes before everything. The ones below wait until the user gets near them. Put `lazy` on the top photo by mistake and your LCP gets worse.",
          art: [
            ["box", 48, 24, 210, 376, { c: "m", dash: 1 }],
            ["box", 66, 42, 174, 112, { c: "g", fill: 1 }], ["icon", "image", 153, 98, 76, { c: "g" }],
            ["box", 34, 30, 238, 180, { c: "b" }],
            ["box", 66, 226, 80, 70, { c: "m", dash: 1 }], ["box", 160, 226, 80, 70, { c: "m", dash: 1 }], ["box", 66, 312, 80, 70, { c: "m", dash: 1 }], ["box", 160, 312, 80, 70, { c: "m", dash: 1 }],
            ["text", 300, 66, "ముందు ~~ first", { at: "left", c: "g", size: 36 }], ["text", 300, 106, "fetchpriority=\"high\"", { at: "left", c: "g" }],
            ["text", 300, 276, "తర్వాత ~~ later", { at: "left", c: "m", size: 36 }], ["text", 300, 316, "loading=\"lazy\"", { at: "left", c: "m" }]
          ]
        },
        {
          say: "`width`, `height` రాస్తే photo రాకముందే browser చోటు వదులుతుంది, text దూకదు. ఈ పనులన్నీ చేత్తో చేయకండి: image CDN లేదా build tool కి అప్పగించండి. ~~ Write `width` and `height` and the browser keeps the space before the photo arrives, so the text doesn't jump. Don't do all this by hand: leave it to an image CDN or your build tool.",
          art: [
            ["arrow", 153, 176, 70, 176, { c: "o" }], ["arrow", 153, 176, 236, 176, { c: "o" }],
            ["text", 300, 178, "width, height: చోటు ముందే ~~ width, height: space kept", { at: "left", c: "o" }],
            ["icon", "gear", 540, 334, 74, "CDN", { c: "b" }]
          ]
        }
      ],
      pts: [
        "పెద్ద లాభం size లో, తర్వాత format లో. DevTools లో rendered size, intrinsic size పక్కపక్కన చూపించండి. ~~ The biggest win is size, then format. In DevTools, compare the rendered size with the intrinsic size.",
        "`srcset` తో `sizes` కూడా రాయండి: CSS రాకముందే browser ఎంపిక చేస్తుంది, కాబట్టి photo ఎంత వెడల్పులో కనిపిస్తుందో మీరే చెప్పాలి. ~~ Write `sizes` along with `srcset`: the browser chooses before the CSS arrives, so you have to tell it how wide the photo will be.",
        "Logo, icons కి SVG. Animated GIF బదులు చిన్న video. ~~ Use SVG for logos and icons. Replace an animated GIF with a short video.",
        "ప్రతి size × ప్రతి format అంటే చాలా files. అందుకే image CDN: URL లో `w=400` మార్చితే చాలు, కానీ దానికి నెలవారీ ఖర్చు ఉంటుంది. ~~ Every size times every format is a lot of files. An image CDN makes them from a URL parameter like `w=400`, but it has a monthly bill."
      ],
      code: "<picture>\n  <source type=\"image/avif\"\n    srcset=\"dosa-400.avif 400w, dosa-1200.avif 1200w\"\n    sizes=\"(max-width: 600px) 100vw, 400px\">\n  <source type=\"image/webp\"\n    srcset=\"dosa-400.webp 400w, dosa-1200.webp 1200w\"\n    sizes=\"(max-width: 600px) 100vw, 400px\">\n  <img src=\"dosa-400.jpg\" width=\"400\" height=\"300\"\n    alt=\"Masala dosa with chutney\" loading=\"lazy\">\n</picture>",
      trap: "“అన్నిటినీ WebP కి మారుస్తాను” అని ఆపేయకండి. 4000 px WebP కూడా phone కి భారమే. అలాగే “అన్ని images కి lazy” అంటే పైన ఉన్న photo ఆలస్యం అవుతుంది. ~~ Don't stop at “I convert everything to WebP”. A 4000 px WebP is still too heavy for a phone. And “lazy on every image” delays the photo at the top.",
      more: [
        ["The hero image is a CSS background and loads late. Why?", "Browser ముందు HTML, తర్వాత CSS చదివాకే ఆ URL తెలుస్తుంది. HTML లో `<img fetchpriority=\"high\">` గా పెట్టండి. CSS లోనే ఉండాలంటే `<link rel=\"preload\" as=\"image\">`. ~~ The browser learns that URL only after it has the HTML and then the CSS. Put it in the HTML as `<img fetchpriority=\"high\">`. If it must stay in CSS, add `<link rel=\"preload\" as=\"image\">`."],
        ["When would you not choose AVIF?", "Users upload చేసిన వెంటనే చూపించాలంటే: AVIF తయారీ నెమ్మది, కాబట్టి ముందు WebP ఇచ్చి AVIF ని వెనక తయారుచేయవచ్చు. Photo చిన్నదైతే తేడా కొన్ని KB లే. మీ photos మీద కొలిచి నిర్ణయించండి. ~~ When a user's upload must show at once: AVIF is slow to encode, so serve WebP first and create the AVIF in the background. For tiny images the difference is only a few KB. Measure on your own photos."]
      ]
    });

    TJS.board({
      id: "a11y", group: "concept", lv: "mid",
      q: "What is accessibility (a11y) and how do you build it in?",
      te: "Accessibility (a11y) అంటే ఏమిటి? App లో దాన్ని మొదటి నుండే ఎలా పెడతారు?",
      lessons: ["dom", "events", "testing"],
      short: "కళ్ళు, చేతులు, చెవులు ఎలా ఉన్నా app ని వాడగలగడమే accessibility. చాలా భాగం సరైన HTML తోనే వస్తుంది: `button`, `label`, headings. దాని మీద keyboard తో వాడటం, focus కనిపించడం, రంగుల contrast చూసి, screen reader తో test చేయాలి. ~~ Accessibility means people can use your app whatever their eyes, hands or ears can do. Most of it comes from correct HTML: `button`, `label`, headings. On top of that, check keyboard use, visible focus and colour contrast, and test with a screen reader.",
      steps: [
        {
          say: "Bus stand లో ramp ని wheelchair కోసం కట్టారు. కానీ suitcase లాగేవారు, stroller తోసే అమ్మ, కాలికి దెబ్బ తగిలినవారు కూడా అదే వాడతారు. App లో ఆ ramp పేరే accessibility. ~~ The ramp at a bus stand was built for wheelchairs. But people pulling suitcases, a mother with a stroller and someone with a hurt leg use it too. In an app, that ramp is called accessibility.",
          art: [
            ["line", 24, 306, 84, 306], ["line", 84, 306, 84, 264], ["line", 84, 264, 134, 264], ["line", 134, 264, 134, 222], ["line", 134, 222, 184, 222], ["line", 184, 222, 184, 180], ["line", 184, 180, 330, 180],
            ["icon", "train", 256, 122, 100],
            ["icon", "person", 52, 262, 78, { c: "r" }], ["cross", 106, 212, 36],
            ["line", 330, 180, 576, 306, { c: "g" }],
            ["icon", "cart", 412, 178, 66, { c: "g" }], ["icon", "person", 494, 216, 78, { c: "g" }],
            ["text", 104, 344, "మెట్లు ~~ stairs", { c: "r" }], ["text", 430, 344, "Ramp: అందరికీ ~~ ramp: for everyone", { c: "g", size: 30 }]
          ]
        },
        {
          clear: true,
          say: "చూడలేనివారికి screen reader చదివి వినిపిస్తుంది. `div` తో చేసిన cart icon దగ్గర అది ఏమీ చెప్పదు. పేరున్న నిజమైన `button` అయితే “Cart, button” అంటుంది. ~~ For someone who can't see the screen, a screen reader reads it aloud. On a cart icon made from a `div` it says nothing. On a real `button` with a name it says “Cart, button”.",
          art: [
            ["text", 130, 40, "<div>", { c: "r", size: 30 }], ["text", 470, 40, "<button>", { c: "g", size: 30 }],
            ["box", 76, 66, 108, 92, { fill: 1 }], ["icon", "cart", 130, 110, 66], ["box", 416, 66, 108, 92, { fill: 1 }], ["icon", "cart", 470, 110, 66],
            ["text", 300, 112, "చూస్తే ఒకటే ~~ looks the same", { c: "m" }],
            ["arrow", 130, 162, 130, 196, { c: "r" }], ["arrow", 470, 162, 470, 196, { c: "g" }],
            ["box", 50, 202, 160, 56, "“ … ”", { c: "r", fill: 1 }], ["box", 380, 202, 180, 56, "“Cart, button”", { c: "g", fill: 1 }],
            ["text", 296, 230, "వింటే ~~ heard as", { c: "m" }]
          ]
        },
        {
          say: "ఇప్పుడు mouse పక్కన పెట్టండి. `div` ని Tab దాటేస్తుంది, Enter పనిచేయదు. `button` కి ఇవన్నీ browser ఉచితంగా ఇస్తుంది. అందుకే మొదటి నియమం: **సరైన HTML tag వాడండి**. ~~ Now put the mouse away. Tab skips the `div` and Enter does nothing. A `button` gets all of this free from the browser. So the first rule is: **use the right HTML tag**.",
          art: [
            ["line", 40, 284, 560, 284, { c: "m", dash: 1 }],
            ["text", 300, 318, "Tab", { size: 30 }], ["cross", 130, 318, 30], ["tick", 470, 316, 34],
            ["text", 300, 374, "Enter", { size: 30 }], ["cross", 130, 374, 30], ["tick", 470, 372, 34]
          ]
        },
        {
          clear: true,
          say: "ఒక payment page చూద్దాం. `header`, `main` ఉంటే నేరుగా కావలసిన భాగానికి దూకవచ్చు. Input కి `label` కట్టండి. తప్పుని ఎర్ర రంగుతోనే కాదు, **మాటల్లో కూడా** చెప్పండి. ~~ Take a payment page. With `header` and `main`, people can jump straight to the part they want. Tie a `label` to the input. Show an error **in words too**, not only in red.",
          art: [
            ["box", 26, 22, 336, 380], ["box", 42, 38, 304, 48, "header", { c: "b", fill: 1 }], ["box", 42, 98, 304, 290, { c: "b" }],
            ["text", 330, 120, "main", { at: "right", c: "b" }],
            ["text", 60, 148, "label: Phone", { at: "left" }], ["box", 60, 168, 268, 48, { c: "r" }], ["text", 74, 192, "98480", { at: "left" }],
            ["icon", "warn", 76, 240, 30, { c: "r" }], ["text", 100, 241, "10 అంకెలు కావాలి ~~ needs 10 digits", { at: "left", c: "r" }],
            ["box", 74, 304, 130, 54, "Pay", { fill: 1 }]
          ]
        },
        {
          say: "Tab నొక్కుతూ వెళ్తే దారి పై నుండి కిందకి ఉండాలి, ఇప్పుడు ఎక్కడున్నామో కనిపించాలి. ఆ focus గీత అందంగా లేదని `outline: none` రాస్తే keyboard users దారి తప్పిపోతారు. ~~ As you press Tab, the path should go from top to bottom, and you should always see where you are. Write `outline: none` because the ring isn't pretty, and keyboard users are lost.",
          art: [
            ["oval", 394, 62, 20, 20, "1", { c: "o", fill: 1 }], ["arrow", 394, 86, 394, 166, { c: "o" }],
            ["oval", 394, 192, 20, 20, "2", { c: "o", fill: 1 }], ["arrow", 394, 216, 394, 304, { c: "o" }],
            ["oval", 394, 330, 20, 20, "3", { c: "o", fill: 1 }],
            ["box", 62, 292, 154, 78, { c: "o" }], ["text", 226, 332, "focus", { at: "left", c: "o" }]
          ]
        },
        {
          say: "Test మూడు పొరలు. axe లాంటి tool కొన్ని తప్పులే పట్టుకుంటుంది. తర్వాత Tab తో మీరే వాడండి. తర్వాత TalkBack లేదా NVDA తో వినండి. చివర్లో కాదు, మొదటి design నుండే. ~~ Test in three layers. A tool like axe finds only some of the mistakes. Then use the page with Tab yourself. Then listen with TalkBack or NVDA. Do it from the first design, not at the end.",
          art: [
            ["icon", "robot", 504, 66, 78, "axe"],
            ["box", 450, 164, 108, 54, "Tab", { c: "o", fill: 1, size: 28 }],
            ["icon", "chat", 504, 310, 80, "TalkBack, NVDA", { c: "g" }]
          ]
        }
      ],
      pts: [
        "Native HTML ముందు, ARIA తర్వాత. తప్పు ARIA వల్ల screen reader కి తప్పు సమాచారం వెళ్తుంది, లేకపోవడం కంటే నష్టం. ~~ Native HTML first, ARIA second. Wrong ARIA gives screen readers wrong information, which is worse than none.",
        "లక్ష్యం WCAG 2.2 AA: మామూలు text contrast 4.5:1, పెద్ద text 3:1, నొక్కే చోటు కనీసం 24 × 24 px. ~~ The usual target is WCAG 2.2 AA: contrast of 4.5:1 for normal text and 3:1 for large text, tap targets of at least 24 × 24 px.",
        "Modal తెరిస్తే focus లోపలికి, మూస్తే తెరిచిన button కి. `<dialog>` + `showModal()` చాలా వరకు చేసిపెడుతుంది. ~~ When a modal opens, focus moves inside; when it closes, focus returns to the button that opened it. `<dialog>` with `showModal()` does most of this.",
        "ఇది చట్టం కూడా: India లో RPwD Act 2016, Europe లో 2025 జూన్ నుండి European Accessibility Act. ~~ It's also the law: the RPwD Act 2016 in India, and the European Accessibility Act since June 2025."
      ],
      code: "<button type=\"button\" aria-label=\"Cart, 3 items\">\n  <svg aria-hidden=\"true\"><!-- icon --></svg>\n</button>\n\n<label for=\"phone\">Phone number</label>\n<input id=\"phone\" type=\"tel\" autocomplete=\"tel\"\n  aria-invalid=\"true\" aria-describedby=\"phone-err\">\n<p id=\"phone-err\">Enter 10 digits</p>",
      trap: "“`aria-label` లు పెడతాను, Lighthouse 100 వస్తుంది” అని చెప్పకండి. Tool కి label ఉందో లేదో తెలుస్తుంది, అది అర్థవంతంగా ఉందో తెలియదు. Keyboard తో order పెట్టగలమా అనేది మనిషే చూడాలి. ~~ Don't say “I add `aria-label`s and get 100 in Lighthouse”. A tool knows whether a label exists, not whether it makes sense. Only a person can check that an order can be placed with the keyboard.",
      more: [
        ["When do you use `aria-live`?", "Page మారకుండా ఏదైనా కొత్తది వచ్చినప్పుడు: “Cart లో చేరింది”, search ఫలితాల సంఖ్య. `aria-live=\"polite\"` ఉన్న element ముందే page లో ఉండాలి, తర్వాత దానిలో text మార్చండి. ~~ When something changes without a page load: “Added to cart”, the number of search results. The element with `aria-live=\"polite\"` should already be on the page; then you change its text."],
        ["The designer wants a custom dropdown. What do you do?", "ముందు మామూలు `<select>` చాలా అని అడగండి; phone లో కూడా బాగా పనిచేస్తుంది. తప్పదంటే బాగా test చేసిన headless library వాడండి: arrow keys, Esc, type చేసి వెతకడం, ARIA roles అన్నీ మీరే రాస్తే bugs ఎక్కువ. ~~ First ask whether a plain `<select>` will do; it works well on phones too. If not, use a well-tested headless library. Arrow keys, Esc, type-to-search and ARIA roles are easy to get wrong when you write them yourself."]
      ]
    });

    TJS.board({
      id: "webpack", group: "concept", lv: "mid",
      q: "What does Webpack do?",
      te: "Webpack అసలు ఏం చేస్తుంది?",
      lessons: ["modules", "load-performance"],
      short: "Webpack ఒక **bundler**. Entry file నుండి imports వెంట వెళ్ళి dependency graph గీస్తుంది, loaders తో TypeScript లాంటివాటిని JS గా మారుస్తుంది, browser కి సరిపడే కొన్ని files గా కడుతుంది. కొత్త projects ఎక్కువగా Vite తో మొదలవుతున్నాయి. పెద్ద webpack project ని వేగంగా చేయాలంటే Rspack మంచి దారి. ~~ Webpack is a **bundler**. It starts at an entry file, follows the imports to build a dependency graph, uses loaders to turn files like TypeScript into JS, and packs it all into a few files for the browser. New projects mostly start with Vite now. For a big webpack project that needs speed, Rspack is a good path.",
      steps: [
        {
          say: "పెళ్ళి వంటవాడికి కూరగాయలు, బియ్యం, మసాలాలు విడివిడిగా వస్తాయి. అతిథికి వెళ్ళేది మాత్రం కట్టిన parcel. మీ వందల source files కీ, user browser కీ మధ్య webpack చేసే పని ఇదే. ~~ A wedding caterer receives vegetables, rice and spices separately. What the guest gets is a packed parcel. Webpack does that job between your hundreds of source files and the user's browser.",
          art: [
            ["box", 28, 50, 140, 60, "కూరగాయలు ~~ Vegetables", { c: "g" }], ["box", 28, 162, 140, 60, "బియ్యం ~~ Rice", { c: "g" }], ["box", 28, 274, 140, 60, "మసాలా ~~ Spices", { c: "g" }],
            ["arrow", 174, 86, 238, 156], ["arrow", 174, 192, 234, 192], ["arrow", 174, 300, 238, 228],
            ["icon", "fire", 296, 188, 118, "వంట ~~ kitchen", { c: "o" }],
            ["arrow", 360, 192, 424, 192],
            ["icon", "pack", 498, 188, 124, "Parcel", { c: "b" }]
          ]
        },
        {
          clear: true,
          say: "మొదలు **entry**: `main.js`. దానిలోని ప్రతి import ని చదివి, ఆ file లోని imports ని కూడా చదువుతూ వెళ్తుంది. చివరికి మొత్తం app చిత్రం వస్తుంది. దాని పేరు **dependency graph**. ~~ It starts at the **entry**, `main.js`. It reads every import there, then the imports inside those files, and so on. In the end it has a map of the whole app, called the **dependency graph**.",
          art: [
            ["box", 20, 170, 100, 54, "main.js", { c: "b", fill: 1 }],
            ["arrow", 104, 166, 158, 92], ["arrow", 124, 197, 156, 197], ["arrow", 104, 228, 158, 300],
            ["box", 162, 56, 106, 54, "cart.ts", { id: "ts" }], ["box", 162, 170, 106, 54, "style.css"], ["box", 162, 284, 106, 54, "map.tsx", { id: "tsx" }]
          ]
        },
        {
          say: "JS, JSON webpack కి నేరుగా తెలుసు. కొత్త webpack 5 కి CSS, HTML కూడా తెలుసు. TypeScript, JSX కి మాత్రం **loader** కావాలి. అది ఒక file ని తీసుకుని మామూలు JS గా మార్చి ఇస్తుంది. ~~ Webpack knows JS and JSON on its own, and recent webpack 5 knows CSS and HTML too. For TypeScript or JSX it needs a **loader**, which takes one file and returns plain JS.",
          rub: ["ts", "tsx"],
          art: [
            ["box", 162, 56, 106, 54, "cart.ts", { c: "o", fill: 1 }], ["text", 215, 36, "loader", { c: "o" }],
            ["box", 162, 284, 106, 54, "map.tsx", { c: "o", fill: 1 }], ["text", 215, 360, "loader", { c: "o" }],
            ["arrow", 272, 88, 318, 158], ["arrow", 272, 197, 312, 197], ["arrow", 272, 306, 318, 238],
            ["icon", "gear", 362, 196, 88, "webpack", { c: "b" }]
          ]
        },
        {
          say: "చివర **output**. పేరులో hash ఉంటే cache కి మంచిది. `import()` ఉన్నచోట విడి **chunk** పుడుతుంది, అవసరమైతేనే దిగుతుంది. Minify లాంటి build మొత్తానికి చెందిన పనులు **plugins** వి. ~~ Then comes the **output**. A hash in the name helps caching. Each `import()` creates a separate **chunk**, downloaded only when needed. Whole-build jobs like minifying belong to **plugins**.",
          art: [
            ["arrow", 412, 170, 442, 106, { c: "g" }], ["arrow", 416, 197, 442, 197, { c: "g" }], ["arrow", 412, 224, 442, 286, { c: "g" }],
            ["box", 448, 66, 130, 54, "app.3f9.js", { c: "g", fill: 1 }], ["box", 448, 170, 130, 54, "app.7c1.css", { c: "g", fill: 1 }],
            ["box", 448, 276, 130, 54, "map.js", { c: "m", dash: 1 }], ["text", 513, 354, "అవసరమైతేనే ~~ only if needed", { c: "m", size: 22 }],
            ["text", 362, 48, "plugins", { c: "o" }], ["arrow", 362, 68, 362, 144, { c: "o" }]
          ]
        },
        {
          clear: true,
          say: "Dev server లో తేడా చూడండి. Webpack ముందు app ని కట్టి, తర్వాత page చూపిస్తుంది. Vite page ని వెంటనే తెరుస్తుంది. Browser ఏ file అడిగితే ఆ file ని అప్పుడే మార్చి ఇస్తుంది. ~~ See the difference in the dev server. Webpack bundles the app first and then shows the page. Vite opens the page straight away, and converts each file only when the browser asks for it.",
          art: [
            ["box", 24, 48, 122, 60, "webpack", { c: "o", fill: 1 }],
            ["icon", "file", 184, 78, 50], ["icon", "file", 218, 78, 50], ["arrow", 246, 78, 274, 78], ["icon", "gear", 308, 78, 60, { c: "o" }], ["arrow", 342, 78, 370, 78], ["icon", "browser", 408, 78, 64],
            ["box", 24, 310, 122, 60, "Vite", { c: "g", fill: 1 }],
            ["icon", "browser", 200, 340, 64, { c: "g" }], ["arrow", 240, 330, 366, 330, "అడుగు ~~ ask", { c: "g" }], ["arrow", 366, 354, 240, 354, { c: "g" }], ["icon", "file", 402, 340, 56, { c: "g" }]
          ]
        },
        {
          say: "ఈరోజు ఎవరు ఎక్కడ? పెద్ద పాత apps లో webpack ఇంకా ఉంది. దాదాపు అదే config తో వేగం కావాలంటే **Rspack** (Rust). కొత్త app అయితే సాధారణంగా **Vite**. Vite 8 bundler, Rolldown కూడా Rust లోనే. ~~ Where are they today? Webpack still runs many big, older apps. For nearly the same config but faster, there's **Rspack** (Rust). For a new app, **Vite** is the usual pick. Vite 8's bundler, Rolldown, is in Rust too.",
          art: [
            ["line", 24, 144, 576, 144, { c: "m", dash: 1 }], ["line", 24, 274, 576, 274, { c: "m", dash: 1 }],
            ["box", 24, 178, 122, 60, "Rspack", { c: "b", fill: 1 }],
            ["icon", "file", 184, 208, 50], ["icon", "file", 218, 208, 50], ["arrow", 246, 208, 274, 208], ["icon", "bolt", 308, 208, 60, { c: "b" }], ["arrow", 342, 208, 370, 208], ["icon", "browser", 408, 208, 64],
            ["text", 456, 78, "ఉన్న\nపెద్ద apps ~~ existing\nbig apps", { at: "left", c: "o" }],
            ["text", 456, 208, "అదే config,\nవేగంగా ~~ same config,\nfaster", { at: "left", c: "b" }],
            ["text", 456, 340, "కొత్త apps ~~ new apps", { at: "left", c: "g" }]
          ]
        }
      ],
      pts: [
        "గుర్తుంచుకోవాల్సిన ఐదు మాటలు: entry, output, loaders (ఒక్కో file కి), plugins (build మొత్తానికి), mode (`development` / `production`). ~~ Five words to remember: entry, output, loaders (per file), plugins (for the whole build) and mode (`development` / `production`).",
        "`mode: 'production'` పెడితే minify, tree shaking వస్తాయి. Dev build ని production కి పంపడం సాధారణంగా జరిగే తప్పు. ~~ `mode: 'production'` turns on minification and tree shaking. Shipping a development build is a common mistake.",
        "HTTP/2 ఉన్నా bundling కావాలి: imports ఒకదాని తర్వాత ఒకటి తెలిస్తే ప్రతి మెట్టుకీ ఒక network ప్రయాణం అవుతుంది. ~~ You still need bundling with HTTP/2: when imports are discovered one after another, each level costs another trip over the network.",
        "Trade-off: webpack కి ప్రతి అవసరానికీ plugin ఉంది, కానీ config పెద్దది. Vite కి config తక్కువ, కానీ webpack కి మాత్రమే రాసిన loaders దానిలో పనిచేయవు. ~~ The trade-off: webpack has a plugin for everything but needs a lot of config. Vite needs little config, but loaders written only for webpack won't work in it."
      ],
      code: "// webpack.config.mjs  (webpack 5.109+, CSS is built in)\nimport webpack from 'webpack';\nexport default {\n  mode: 'production',\n  entry: './src/main.js',\n  output: { filename: '[name].[contenthash].js' },\n  resolve: { extensions: ['.tsx', '.ts', '.js'] },\n  module: { rules: [\n    { test: /\\.tsx?$/, use: 'ts-loader' },\n  ] },\n  plugins: [new webpack.DefinePlugin({ API: '\"/api\"' })],\n};",
      trap: "“అన్ని JS files ని ఒక్క file గా కలుపుతుంది” అంటే సగమే. ఒక్క పెద్ద file అయితే user చూడని pages కూడా దిగుతాయి. Graph చూసి **సరైన ముక్కలుగా** కట్టడం అసలు పని. “Webpack చచ్చిపోయింది” అని కూడా అనకండి, అది ఇంకా maintain అవుతోంది. ~~ “It joins all JS files into one” is half the answer. With one big file, users also download pages they never open. The real job is using the graph to pack **the right pieces**. And don't say “webpack is dead”: it's still maintained.",
      more: [
        ["What's the difference between a loader and a plugin?", "Loader ఒక్కో file మీద పనిచేస్తుంది: `.ts` ఇస్తే JS వస్తుంది. Plugin build లోని ఏ దశలోనైనా కలగజేసుకోగలదు: bundle analysis, Module Federation. పాత projects లో `css-loader`, `html-webpack-plugin` కనిపిస్తాయి. Webpack 5.109 నుండి CSS, HTML లోపలే ఉన్నాయి, కాబట్టి కొత్త setup కి అవి అక్కర్లేదు. ~~ A loader works on one file at a time: `.ts` goes in, JS comes out. A plugin can hook into any stage of the build, for example bundle analysis or Module Federation. Older projects have `css-loader` and `html-webpack-plugin`. Since webpack 5.109, CSS and HTML support is built in, so a new setup doesn't need them."],
        ["Your webpack build takes 6 minutes. What would you do?", "ముందు కొలవండి: ఏ loader ఎక్కువ సమయం తింటోంది. `cache: { type: 'filesystem' }` పెట్టండి, type checking ని విడి process కి మార్చండి, Babel/ts-loader బదులు SWC వాడండి. ఇంకా నెమ్మదైతే Rspack కి మారి చూడండి, config చాలా వరకు అలాగే ఉంటుంది. ~~ Measure first: which loader takes the time? Turn on `cache: { type: 'filesystem' }`, move type checking to a separate process, and replace Babel or ts-loader with SWC. If it's still slow, try Rspack, since most of the config carries over."]
      ]
    });

    TJS.board({
      id: "micro-frontends", group: "concept", lv: "adv",
      q: "What is micro-frontend architecture?",
      te: "Micro-frontend architecture అంటే ఏమిటి?",
      lessons: ["modules", "patterns-create", "load-performance"],
      short: "ఒక పెద్ద web app ని ముక్కలుగా చేసి, ఒక్కో ముక్కని ఒక్కో team **స్వతంత్రంగా deploy** చేయగలగడమే micro-frontend. User కి మాత్రం ఒకటే app కనిపిస్తుంది. ఇది ఎక్కువగా teams సమస్యకి పరిష్కారం, speed కి కాదు. చిన్న team కి modular monolith చాలు. ~~ Micro-frontends split a large web app into pieces that different teams can **deploy independently**. The user still sees one app. It mainly solves a team problem, not a speed problem. For a small team, a modular monolith is enough.",
      steps: [
        {
          say: "Mall లో food court చూడండి. దోశ, biryani, juice: వంటగదులు వేరు, యజమానులు వేరు. కానీ బల్లలు, ద్వారం అందరివీ ఒకటే. Biryani counter మూసినా మిగతావాళ్ళు అమ్ముతూనే ఉంటారు. ~~ Look at a food court in a mall. Dosa, biryani and juice have separate kitchens and separate owners, but share the entrance and the tables. If the biryani counter closes, the others keep selling.",
          art: [
            ["icon", "shop", 110, 114, 124, "Dosa", { c: "g" }], ["icon", "shop", 300, 114, 124, "Biryani", { c: "r" }], ["icon", "shop", 490, 114, 124, "Juice", { c: "g" }],
            ["cross", 300, 112, 56],
            ["line", 32, 236, 568, 236, { c: "m", dash: 1 }],
            ["icon", "person", 78, 316, 84], ["box", 136, 284, 400, 72, "బల్లలు అందరివీ ~~ tables for everyone", { c: "b", fill: 1 }]
          ]
        },
        {
          clear: true,
          say: "ఒకే codebase లో నాలుగు teams ఉంటే release ద్వారం ఒక్కటే. Cart team పని అయిపోయినా search team bug సరిచేసేదాకా ఆగాలి. సమస్య code లో కాదు, ఈ **queue** లో ఉంది. ~~ With four teams in one codebase there's a single release door. The cart team is done, but must wait until the search team fixes its bug. The problem isn't the code, it's this **queue**.",
          art: [
            ["icon", "group", 70, 200, 88, "Home", { c: "m" }], ["icon", "group", 182, 200, 88, "Profile", { c: "m" }], ["icon", "group", 294, 200, 88, "Cart", { c: "g" }], ["icon", "group", 406, 200, 88, "Search", { c: "r" }],
            ["icon", "bug", 406, 112, 54, { c: "r" }], ["tick", 294, 112, 36],
            ["box", 478, 92, 96, 200, "Release", { c: "o", fill: 1 }],
            ["arrow", 30, 322, 462, 322, { c: "r" }], ["text", 246, 354, "అందరూ ఆగాలి ~~ everyone waits", { c: "r" }]
          ]
        },
        {
          clear: true,
          say: "కాబట్టి page ని పని ప్రకారం విడదీయండి. **Shell** అనే చిన్న app లో routing, login ఉంటాయి. మిగతా ఖాళీలు ఒక్కో team వి: header, products, cart. ~~ So divide the page by business area. A small app called the **shell** holds routing and login. The empty slots belong to teams: header, products, cart.",
          art: [
            ["box", 192, 24, 384, 376], ["text", 556, 380, "Shell", { at: "right" }],
            ["box", 212, 42, 344, 66, "Header", { c: "b", dash: 1, id: "h" }], ["box", 212, 124, 344, 124, "Products", { c: "g", dash: 1, id: "p" }], ["box", 212, 264, 344, 66, "Cart", { c: "o", dash: 1, id: "c" }],
            ["icon", "group", 60, 66, 62, "Team A", { c: "b" }], ["icon", "group", 60, 176, 62, "Team B", { c: "g" }], ["icon", "group", 60, 288, 62, "Team C", { c: "o" }]
          ]
        },
        {
          say: "ప్రతి team తన ముక్కని తనే deploy చేస్తుంది. Page తెరిచినప్పుడు shell వాటిని తెచ్చి కలుపుతుంది. దీనికి ఎక్కువగా **Module Federation** వాడతారు. Server లో కలపడం, iframe కూడా దారులే. ~~ Each team deploys its own piece. When the page opens, the shell fetches the pieces and joins them. **Module Federation** is the usual tool. Joining them on the server, or using iframes, also works.",
          rub: ["h", "p", "c"],
          art: [
            ["box", 212, 42, 344, 66, "Header", { c: "b", fill: 1 }], ["box", 212, 124, 344, 124, "Products", { c: "g", fill: 1 }], ["box", 212, 264, 344, 66, "Cart", { c: "o", fill: 1, id: "c2" }],
            ["arrow", 100, 74, 206, 74, "deploy", { c: "b" }], ["arrow", 100, 186, 206, 186, "deploy", { c: "g" }], ["arrow", 100, 296, 206, 296, "deploy", { c: "o" }]
          ]
        },
        {
          say: "ఇప్పుడు ఖర్చు. ప్రతి team తన React ని తెస్తే user మూడు copies దింపుకోవాలి. ఒకరి CSS ఇంకొకరి button ని పాడుచేయవచ్చు. మూడు చోట్లా buttons వేరేగా కనిపించవచ్చు. ~~ Now the cost. If every team brings its own React, the user downloads three copies. One team's CSS can break another team's button. And buttons can start to look different in each piece.",
          art: [
            ["icon", "react", 516, 75, 48, { c: "r", id: "r1" }], ["icon", "react", 516, 186, 48, { c: "r", id: "r2" }], ["icon", "react", 516, 297, 48, { c: "r", id: "r3" }],
            ["text", 214, 366, "3 × React", { at: "left", c: "r", size: 32, id: "x3" }]
          ]
        },
        {
          say: "కాబట్టి React ని `shared` చేయండి, design system ఒకటే వాడండి. ఒక ముక్క రాకపోతే అక్కడ చిన్న సందేశం చూపించండి, మిగతా page పనిచేయాలి. చాలా teams ఉంటేనే ఈ ఖర్చు పెట్టండి. ~~ So make React `shared` and use one design system. If a piece fails to load, show a small message in its place while the rest of the page works. Pay this cost only when you have many teams.",
          rub: ["r1", "r2", "r3", "x3", "c2"],
          art: [
            ["box", 212, 264, 344, 66, "Cart: మళ్ళీ ప్రయత్నించండి ~~ Cart: please try again", { c: "r", dash: 1 }],
            ["tick", 520, 75, 32], ["tick", 520, 186, 32],
            ["icon", "react", 236, 366, 44, { c: "b" }], ["text", 270, 367, "React ఒక్కటే ~~ one React", { at: "left", c: "b" }]
          ]
        }
      ],
      pts: [
        "విడదీయాల్సింది business పని ప్రకారం (cart, search), component ప్రకారం కాదు. “Button team” micro-frontend అయితే ప్రతి మార్పుకీ అందరూ కలవాలి. ~~ Split by business area (cart, search), not by component. If a “button team” is a micro-frontend, everyone has to meet for every change.",
        "ముక్కలు ఒకదానితో ఒకటి తక్కువ మాట్లాడాలి: URL, custom events, చిన్న props. ఒకే global store పెట్టితే స్వతంత్రం పోతుంది. ~~ The pieces should talk to each other very little: the URL, custom events, a few props. Share one global store and the independence is gone.",
        "`shared` లో version సరిపోకపోతే రెండో copy దిగుతుంది, లేదా `singleton` వల్ల తప్పు version నడుస్తుంది. Versions ని కలిసి పెంచే నియమం పెట్టుకోండి. ~~ When `shared` versions don't match, a second copy downloads, or `singleton` forces the wrong version to run. Agree on how you upgrade versions together.",
        "Trade-off: teams కి వేగం, కానీ local setup, testing, monitoring కష్టమవుతాయి. ~~ The trade-off: teams move faster, but local setup, testing and monitoring get harder."
      ],
      code: "// shell: webpack.config.js, Module Federation\nnew ModuleFederationPlugin({\n  name: 'shell',\n  remotes: { cart: 'cart@https://cart.shop.in/remote.js' },\n  shared: { react: { singleton: true },\n    'react-dom': { singleton: true } },\n});\n\n// shell: Page.jsx\nconst Cart = lazy(() => import('cart/Cart'));\n<ErrorBoundary fallback={<p>Cart is unavailable</p>}>\n  <Suspense fallback={<Spinner />}><Cart /></Suspense>\n</ErrorBoundary>",
      trap: "“App పెద్దది కాబట్టి micro-frontends” అనకండి. App పెద్దదైతే folders, lazy loading, monorepo చాలు. చాలా teams ఒకరి కోసం ఒకరు ఆగుతున్నప్పుడే ఇది సరైన జవాబు. “Page వేగంగా వస్తుంది” అనేది కూడా తప్పు: తరచుగా JS పెరుగుతుంది. ~~ Don't say “the app is big, so micro-frontends”. For a big app, folders, lazy loading and a monorepo are enough. This is the answer when many teams are blocked by each other. “The page gets faster” is wrong too: it often means more JS.",
      more: [
        ["How do micro-frontends share the logged-in user?", "Login పని shell దే. Session ని `HttpOnly` cookie లో ఉంచండి. User పేరు లాంటి చిన్న సమాచారాన్ని shell props గా లేదా చిన్న shared module గా ఇస్తుంది. ప్రతి ముక్క token ని localStorage లో దాచకూడదు. ~~ Login is the shell's job. Keep the session in an `HttpOnly` cookie. The shell passes small details like the user's name as props or through a tiny shared module. The pieces shouldn't each keep a token in localStorage."],
        ["Would you choose this for a team of eight?", "లేదు. ఒకే repo లో features ని folders గా విడదీసి, ఒకదాని లోపలి files ని ఇంకొకటి import చేయకుండా lint rule పెడతాను. Teams పెరిగి releases నిజంగా ఆగుతుంటే, ఆ గీతల దగ్గరే తర్వాత విడదీయడం సులువు. ~~ No. I'd split features into folders in one repo, with a lint rule that stops one feature from importing another's internal files. If teams grow and releases really get stuck, those same lines make it easy to split later."]
      ]
    });

    TJS.board({
      id: "polyfills-babel", group: "concept", lv: "mid",
      q: "Polyfills vs Babel: what does each one do?",
      te: "Polyfills, Babel: ఏది ఏ పని చేస్తుంది?",
      lessons: ["modules", "prototypes", "arrays"],
      short: "Babel కొత్త **syntax** ని (`??`, `?.`) పాత browser చదవగలిగే syntax గా **build సమయంలో** మారుస్తుంది. Polyfill అంటే browser లో లేని **function** ని (`Array.prototype.at`) మామూలు JS తో రాసి **run సమయంలో** చేర్చడం. ఒకటి భాష మారుస్తుంది, ఇంకొకటి లేని వస్తువు ఇస్తుంది. ~~ Babel rewrites new **syntax** (`??`, `?.`) into syntax an old browser can read, at **build time**. A polyfill is plain JS that adds a **function** the browser lacks (`Array.prototype.at`), at **run time**. One changes the language, the other supplies a missing thing.",
      steps: [
        {
          say: "తెలుగు మాత్రమే తెలిసిన అమ్మమ్మకి English లో ఉత్తరం వచ్చింది. ఎవరో ఒకరు దాన్ని తెలుగులోకి మార్చి ఇవ్వాలి. అర్థం అదే, భాష మారింది. ఈ అనువాదం చేసేది **Babel**. ~~ Grandmother reads only Telugu, and a letter arrives in English. Someone has to translate it for her. The meaning is the same, only the language changes. That translator is **Babel**.",
          art: [
            ["icon", "memo", 90, 94, 104, "English", { c: "r" }], ["arrow", 154, 94, 236, 94], ["icon", "sync", 290, 94, 84, "Babel", { c: "b" }], ["arrow", 344, 94, 396, 94],
            ["icon", "memo", 450, 94, 84, "తెలుగు ~~ Telugu", { c: "g" }], ["icon", "person", 542, 94, 92]
          ]
        },
        {
          say: "ఇప్పుడు ఉత్తరం అర్థమైంది: “photo ని phone లో పంపు”. కానీ ఇంట్లో phone లేదు! ఎంత బాగా అనువదించినా లాభం లేదు, phone కొనివ్వాలి. లేని వస్తువుని తెచ్చివ్వడమే **polyfill**. ~~ Now she understands the letter: “send me a photo by phone”. But there's no phone in the house! Translating it better won't help. Someone has to bring her one. Supplying the missing thing is a **polyfill**.",
          art: [
            ["line", 24, 206, 576, 206, { c: "m", dash: 1 }],
            ["icon", "chat", 90, 288, 92, "“phone”", { c: "g" }], ["arrow", 146, 288, 226, 288],
            ["box", 238, 232, 104, 116, { c: "r", dash: 1 }], ["text", 290, 372, "ఇంట్లో లేదు ~~ not at home", { c: "r" }],
            ["arrow", 432, 288, 350, 288, { c: "g" }], ["icon", "phone", 482, 288, 98, "Polyfill", { c: "g" }]
          ]
        },
        {
          clear: true,
          say: "Code లో చూద్దాం. పాత browser కి `??` అనే గుర్తే తెలియదు. SyntaxError వచ్చి ఆ **file మొత్తం** ఆగిపోతుంది. Babel దాన్ని అదే అర్థమున్న పాత syntax గా తిరిగి రాస్తుంది. ~~ Now in code. An old browser has never seen the `??` symbol. It throws a SyntaxError and the **whole file** stops. Babel rewrites it in older syntax that means the same.",
          art: [
            ["text", 154, 44, "Babel: syntax", { c: "b", size: 30 }],
            ["box", 54, 76, 200, 52, "a ?? b", { c: "r", fill: 1, size: 30 }], ["arrow", 154, 132, 154, 184, { c: "b" }],
            ["box", 34, 190, 240, 52, "a != null ? a : b", { c: "g", fill: 1 }]
          ]
        },
        {
          say: "`list.at(-1)` లో కొత్త గుర్తు ఏదీ లేదు, మామూలు function call. కాబట్టి Babel syntax మార్చడానికి ఏమీ లేదు. కానీ పాత browser అర లో `at` లేదు. ఆ ఖాళీని నింపడం polyfill పని. ~~ `list.at(-1)` has no new symbols, it's an ordinary function call. There's no syntax for Babel to rewrite. But `at` is missing from the old browser's shelf. Filling that gap is the polyfill's job.",
          art: [
            ["line", 300, 28, 300, 336, { c: "m", dash: 1 }],
            ["text", 446, 44, "Polyfill: function", { c: "g", size: 30 }],
            ["line", 322, 136, 574, 136], ["line", 322, 246, 574, 246],
            ["box", 334, 82, 100, 50, "map"], ["box", 460, 82, 100, 50, "filter"], ["box", 334, 192, 100, 50, "find"],
            ["box", 460, 188, 100, 54, "at ?", { c: "r", dash: 1, id: "gap" }]
          ]
        },
        {
          say: "సమయం కూడా వేరు. Babel పని మీ laptop లో, deploy కి ముందే అయిపోతుంది. Polyfill మాత్రం user phone కి దిగి, మీ code కంటే **ముందు** నడవాలి. కాబట్టి దాని బరువు user మోస్తాడు. ~~ The timing differs too. Babel finishes on your laptop before you deploy. A polyfill downloads to the user's phone and has to run **before** your code. So the user carries its weight.",
          rub: ["gap"],
          art: [
            ["icon", "laptop", 154, 286, 58, "build", { c: "b" }], ["icon", "phone", 446, 286, 58, "run", { c: "g" }],
            ["arrow", 510, 146, 510, 182, { c: "g" }], ["box", 460, 188, 100, 54, "at", { c: "g", fill: 1 }]
          ]
        },
        {
          say: "ఎంత మార్చాలో ఎవరు చెప్తారు? మీ browsers జాబితా, `targets`. దాన్ని చూసి Babel అవసరమైన syntax నే మారుస్తుంది, plugin అవసరమైన polyfills నే చేరుస్తుంది. పాతవి తీసేస్తే bundle తగ్గుతుంది. ~~ Who decides how much to change? Your list of browsers, `targets`. From it, Babel converts only the syntax it needs to, and a plugin adds only the polyfills you need. Drop old browsers and the bundle shrinks.",
          art: [
            ["box", 24, 352, 552, 48, "targets: Safari 13+, Chrome 79+", { c: "o", fill: 1 }],
            ["arrow", 48, 348, 48, 250, { c: "o" }], ["arrow", 552, 348, 552, 254, { c: "o" }]
          ]
        }
      ],
      pts: [
        "గుర్తుపట్టడం ఎలా: తెలియని syntax అయితే SyntaxError, file మొత్తం ఆగుతుంది. లేని function అయితే `TypeError: x.at is not a function`, ఆ line నడిచినప్పుడే. ~~ How to tell them apart: unknown syntax gives a SyntaxError and the whole file stops. A missing function gives `TypeError: x.at is not a function`, only when that line runs.",
        "అన్నీ polyfill చేయలేం. `Proxy` లాంటివి engine లోపలి పని, మామూలు JS తో పూర్తిగా రాయలేం. ~~ Not everything can be polyfilled. `Proxy`, for example, needs the engine itself and can't be fully written in plain JS.",
        "Babel 8 ఇక default గా ES5 కి మార్చదు. పాత browsers కావాలంటే `targets` మీరే రాయాలి. ~~ Babel 8 no longer compiles down to ES5 by default. If you need old browsers, set `targets` yourself.",
        "Trade-off: ఎక్కువ polyfills అంటే కొత్త phones ఉన్నవాళ్ళు కూడా ఆ బరువు దింపుకుంటారు. ~~ The trade-off: with more polyfills, people on new phones download that weight too."
      ],
      code: "// babel.config.js  (Babel 8)\nexport default {\n  targets: 'safari >= 13, chrome >= 79',\n  presets: ['@babel/preset-env'],           // syntax\n  plugins: [\n    ['babel-plugin-polyfill-corejs3',       // functions\n      { method: 'usage-global', version: '3.40' }],\n  ],\n};\n\n// what a polyfill looks like (simplified)\nif (!Array.prototype.at) {\n  Array.prototype.at = function (i) { /* ... */ };\n}",
      trap: "“Babel ఉంటే పాత browsers లో అన్నీ పనిచేస్తాయి” అనకండి. Babel ఒక్కటే ఉంటే `at` లాంటి functions అలాగే మిగిలి, పాత phone లో app పడిపోతుంది. అలాగే ఎవరిదో CDN నుండి polyfill script పెట్టకండి: polyfill.io 2024 లో అలాగే దాడికి గురైంది. ~~ Don't say “with Babel, everything works in old browsers”. With Babel alone, functions like `at` are left as they are and the app crashes on an old phone. And don't load polyfills from someone else's CDN: polyfill.io was compromised that way in 2024.",
      more: [
        ["Does TypeScript replace Babel here?", "Syntax వరకు అవును: `tsc` కూడా `target` చూసి పాత syntax గా మారుస్తుంది. కానీ అది polyfills చేర్చదు. `lib` option types ని మాత్రమే చెప్తుంది, browser కి function ఇవ్వదు. Vite, SWC లు కూడా syntax ని మార్చగలవు. ~~ For syntax, yes: `tsc` also converts to older syntax based on `target`. But it never adds polyfills. The `lib` option only describes types; it doesn't give the browser a function. Vite and SWC can convert syntax too."],
        ["Write a polyfill for `Array.prototype.at`.", "ముందు ఉందా అని చూడండి. తర్వాత index ని integer గా మార్చండి, negative అయితే length కలపండి, హద్దు దాటితే `undefined` ఇవ్వండి. `Object.defineProperty` తో చేర్చండి, లేకపోతే `for...in` లో `at` కూడా కనిపిస్తుంది. ~~ Check whether it exists first. Then turn the index into an integer, add the length if it's negative, and return `undefined` when it's out of range. Add it with `Object.defineProperty`, otherwise `at` shows up in `for...in` loops."]
      ]
    });
