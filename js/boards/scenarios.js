TJS.board({
  id: "global-load-time", group: "scenario", lv: "adv",
  q: "What strategies would you use to improve page load time for a global audience?",
  te: "ప్రపంచమంతా users ఉన్నప్పుడు page అందరికీ త్వరగా load అవ్వాలంటే ఏం చేస్తారు?",
  lessons: ["load-performance", "page-loading"],
  short: "ముందు నిజమైన users నుండి **దేశం వారీగా** LCP కొలుస్తాను. దూరంగా ఉన్నవాళ్ళకి అసలు ఖర్చు దూరం × round trips. కాబట్టి **CDN** తో files ని దగ్గరికి తెస్తాను, తర్వాత JS, images బరువు తగ్గిస్తాను, మళ్ళీ పెరగకుండా budget పెడతాను. ~~ First I measure LCP from real users, **country by country**. For people far away the real cost is distance × round trips. So I bring files close with a **CDN**, then cut the weight of JS and images, and set a budget so it doesn't creep back.",
  steps: [
    {
      say: "Guntur నుండి దేశమంతా పచ్చడి పంపితే, దూరం ఉన్నవాళ్ళకి ఆలస్యం. Page కూడా అంతే. ముందు నిజమైన users నుండి దేశం వారీగా LCP కొలవండి. ~~ Post pickle from Guntur to the whole country and the farthest homes wait longest. Pages are the same. First measure LCP from real users, country by country.",
      art: [
        ["icon", "server", 66, 74, 72, "Server"],
        ["icon", "phone", 185, 70, 64, "USA"], ["icon", "phone", 340, 70, 64, "Germany"], ["icon", "phone", 515, 70, 64, "India"],
        ["line", 130, 394, 572, 394],
        ["line", 126, 292, 470, 292, { c: "g", dash: 1 }], ["text", 22, 292, "LCP 2.5 s", { at: "left", c: "g" }],
        ["bar", 155, 328, 62, 64, "1.6 s", { c: "g" }],
        ["bar", 309, 284, 62, 108, "2.7 s", { c: "o" }],
        ["bar", 484, 196, 62, 196, "4.9 s", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "Server America లో ఉంది. India నుండి ఒక ప్రశ్న వెళ్ళి జవాబు రావడానికి సుమారు 200 ms. Internet speed పెంచినా దూరం తగ్గదు. ~~ The server is in America. One question from India and its answer take about 200 ms. A faster connection doesn't make the distance any shorter.",
      art: [
        ["icon", "phone", 50, 46, 52], ["icon", "server", 250, 46, 52],
        ["arrow", 50, 84, 250, 124], ["arrow", 250, 124, 50, 164],
        ["text", 100, 124, "TCP", { c: "m" }],
        ["text", 300, 108, "వెళ్ళి రావడం = 200 ms ~~ there and back = 200 ms", { at: "left", c: "r", id: "one" }],
        ["text", 300, 146, "ఒక్క round trip ~~ one round trip", { at: "left", c: "m", id: "one" }]
      ]
    },
    {
      say: "HTML లో మొదటి అక్షరం రావడానికే మూడుసార్లు వెళ్ళి రావాలి: connection, భద్రత, request. 600 ms పోయింది, screen ఇంకా తెల్లగానే. ~~ Even the first byte of HTML needs three trips: connect, secure, request. That's 600 ms gone, and the screen is still white.",
      art: [
        ["arrow", 50, 172, 250, 212], ["arrow", 250, 212, 50, 252], ["text", 100, 212, "TLS", { c: "m" }],
        ["arrow", 50, 260, 250, 300], ["arrow", 250, 300, 50, 340], ["text", 104, 300, "HTML", { c: "m" }],
        ["text", 150, 378, "3 × 200 = 600 ms", { c: "r", size: 32 }]
      ]
    },
    {
      rub: ["one"],
      say: "ప్రతి ఊరిలో ఒక shop పెడితే? అదే **CDN**. అవే మూడు trips, కానీ ఒక్కొక్కటి 20 ms. JS, CSS, photos కూడా అక్కడే దాచి ఉంటాయి. ~~ What if every town had its own shop? That's a **CDN**. The same three trips, but 20 ms each. JS, CSS and photos are kept there too.",
      art: [
        ["icon", "phone", 380, 46, 52], ["icon", "shop", 470, 46, 52], ["text", 506, 46, "CDN", { at: "left", c: "g" }],
        ["line", 380, 84, 470, 88, { c: "g" }], ["line", 470, 88, 380, 92, { c: "g" }], ["line", 380, 94, 470, 98, { c: "g" }],
        ["line", 470, 98, 380, 102, { c: "g" }], ["line", 380, 104, 470, 108, { c: "g" }], ["line", 470, 108, 380, 112, { c: "g" }],
        ["text", 440, 150, "3 × 20 = 60 ms", { c: "g", size: 32 }],
        ["icon", "code", 390, 254, 74, "JS, CSS"], ["icon", "image", 500, 254, 74, "photos"],
        ["text", 445, 354, "CDN లో ఒక ఏడాది cache ~~ kept at the CDN for a year", { c: "b", w: 262 }]
      ]
    },
    {
      clear: true,
      say: "ఇప్పుడు ప్రతి user పక్కనే ఒక copy ఉంది. అందరికీ ఒకటే అయిన HTML ని కూడా కొద్దిసేపు అక్కడే ఉంచండి. Cart లాంటివి మాత్రమే అసలు server కి. ~~ Now every user has a copy next door. HTML that is the same for everyone can also stay there briefly. Only things like the cart go to the origin server.",
      art: [
        ["icon", "server", 300, 48, 58], ["text", 338, 40, "Origin", { at: "left" }],
        ["arrow", 266, 62, 92, 136, { c: "m" }], ["arrow", 300, 82, 278, 136, { c: "m" }], ["arrow", 334, 66, 462, 136, { c: "m" }],
        ["icon", "shop", 70, 168, 56, { c: "g" }], ["icon", "phone", 134, 168, 52, "USA"],
        ["icon", "shop", 268, 168, 56, { c: "g" }], ["icon", "phone", 332, 168, 52, "Germany"],
        ["icon", "shop", 466, 168, 56, { c: "g" }], ["icon", "phone", 530, 168, 52, "India"]
      ]
    },
    {
      say: "దగ్గరికి తెచ్చాక బరువు తగ్గించాలి. ఆ page కి కావలసిన JS మాత్రమే పంపండి. Photos ని AVIF లేదా WebP లో, phone సైజుకి తగ్గట్టు పంపండి. ~~ Once it's close, make it lighter. Send only the JS this page needs. Send photos as AVIF or WebP, sized for the phone that asks.",
      art: [
        ["text", 24, 270, "JS", { at: "left" }], ["box", 120, 250, 360, 40, { c: "m", dash: 1 }], ["bar", 120, 250, 80, 40, "200 KB", { c: "g" }],
        ["text", 470, 270, "900 KB", { at: "right", c: "m" }],
        ["text", 24, 322, "Images", { at: "left" }], ["box", 120, 302, 440, 40, { c: "m", dash: 1 }], ["bar", 120, 302, 100, 40, "250 KB", { c: "g" }],
        ["text", 550, 322, "1100 KB", { at: "right", c: "m" }]
      ]
    },
    {
      say: "చివరిగా కాపలా. JS 300 KB దాటితే CI లోనే ఆపండి. దేశం వారీ LCP ని రోజూ చూడండి. లేకపోతే ఆరు నెలల్లో మళ్ళీ మొదటికే వస్తాం. ~~ Last, stand guard. If JS goes past 300 KB, stop it in CI. Watch LCP per country every day. Otherwise in six months you're back where you started.",
      art: [
        ["line", 240, 236, 240, 366, { c: "r" }],
        ["text", 240, 384, "Budget 300 KB", { c: "r" }],
        ["icon", "shield", 372, 380, 40, { c: "b" }],
        ["text", 400, 384, "CI లో ఆపు ~~ blocked in CI", { at: "left", c: "b" }]
      ]
    }
  ],
  pts: [
    "Average కాదు, దేశం వారీగా **p75**. మీ laptop లో Lighthouse మీ ఊరి వేగాన్నే చూపిస్తుంది. ~~ Not the average but the **p75** per country. Lighthouse on your laptop only shows the speed in your town.",
    "Hash పేరున్న files కి ఒక ఏడాది cache; HTML కి చిన్న cache + `stale-while-revalidate`. పాత bundles ని deploy తర్వాత కూడా కొన్ని రోజులు ఉంచండి. ~~ Cache hashed files for a year; give HTML a short cache plus `stale-while-revalidate`. Keep old bundles around for a few days after a deploy.",
    "HTTP/3 connection, TLS ని ఒకే trip లో ముగిస్తుంది. User కి ప్రత్యేకమైన data ని కూడా CDN ద్వారా పంపితే connection దగ్గర్లోనే పూర్తవుతుంది. ~~ HTTP/3 finishes connection and TLS in a single trip. Even personal data gains from going through the CDN, because the connection is set up nearby.",
    "Trade-off: చాలా regions లో servers పెడితే database ఎక్కడ అన్న ప్రశ్న వస్తుంది. Server దగ్గరున్నా DB దూరంగా ఉంటే లాభం పోతుంది. ~~ The trade-off: with servers in many regions, where does the database live? A nearby server with a faraway DB loses the gain."
  ],
  code: "# app.8f3a.js: new content means a new name\nCache-Control: public, max-age=31536000, immutable\n\n# HTML that is the same for everyone\nCache-Control: public, max-age=0, s-maxage=60,\n  stale-while-revalidate=600\n\n# Cart, profile, orders\nCache-Control: private, no-store",
  trap: "“Lazy loading, minify, CDN” అని జాబితా చదవకండి. ఎవరికి నెమ్మదో, ఎందుకో చెప్పకుండా ఇచ్చే మందు అది. పైన ఉన్న పెద్ద photo కి lazy పెడితే LCP ఇంకా పెరుగుతుంది. ~~ Don't recite “lazy loading, minify, CDN”. That's medicine before anyone knows who is ill or why. Put lazy on the big photo at the top and LCP gets worse.",
  more: [
    ["LCP is fine in the US but poor in India, even with a CDN. What next?", "TTFB ని విడిగా చూస్తాను. ఎక్కువుంటే HTML cache అవ్వట్లేదు, లేదా ఆ దేశంలో CDN miss అవుతోంది. TTFB బాగుంటే సమస్య బరువు లేదా నెమ్మది phones: JS తగ్గించాలి. ~~ I'd look at TTFB on its own. If it's high, the HTML isn't cached or the CDN is missing in that country. If TTFB is fine, the trouble is weight or slow phones: cut the JS."],
    ["When would you use `preconnect` or `preload`?", "`preconnect`: తప్పకుండా వాడే వేరే domain కి, ఒకటి రెండింటికే. `preload`: browser కి ఆలస్యంగా తెలిసే ముఖ్యమైన font, CSS లోని hero image కి. అన్నిటికీ పెడితే ముఖ్యమైనవే వెనకబడతాయి. ~~ `preconnect` is for one or two other domains you're sure to use. `preload` is for things the browser finds late, like a key font or a hero image inside CSS. Put it on everything and the important files get pushed back."]
  ]
});

TJS.board({
  id: "memory-leak", group: "scenario", lv: "adv",
  q: "You notice a memory leak in a production SPA: how do you identify and fix it?",
  te: "Production లో ఉన్న SPA లో memory leak కనిపించింది. ఎలా కనుక్కుంటారు, ఎలా సరిచేస్తారు?",
  lessons: ["memory", "clean-debug"],
  short: "ముందు graph తో నిర్ధారించి, ఏ release నుండి మొదలైందో చూసి అవసరమైతే **rollback** చేస్తాను. తర్వాత అదే పనిని పదేపదే చేసి **heap snapshots** పోలుస్తాను, పెరిగినదాన్ని ఎవరు పట్టుకున్నారో **Retainers** లో చూసి ఆ దారం తెంపుతాను. ~~ First I confirm it on a graph, find the release where it began and **roll back** if needed. Then I repeat one action, compare **heap snapshots**, use **Retainers** to see who is holding what grew, and cut that link.",
  steps: [
    {
      say: "Lodge లో guests వెళ్ళిపోయారు, కానీ register లో పేరు కొట్టేయలేదు. గది ఖాళీ అయినా కొత్తవాళ్ళకి ఇవ్వలేరు. Memory leak అంటే ఇదే. ~~ The guests have left the lodge, but nobody struck their names off the register. The rooms are empty and still can't be given out. That is a memory leak.",
      art: [
        ["box", 30, 36, 164, 130], ["icon", "person", 112, 102, 84, { c: "g" }],
        ["box", 218, 36, 164, 130], ["icon", "lock", 300, 102, 78, { c: "r" }],
        ["box", 406, 36, 164, 130], ["icon", "lock", 488, 102, 78, { c: "r" }],
        ["icon", "memo", 300, 304, 96, "Register"],
        ["arrow", 300, 250, 300, 174, { c: "r" }], ["arrow", 352, 270, 470, 174, { c: "r" }],
        ["text", 140, 300, "గది ఖాళీ,\nపేరు ఉంది ~~ room empty,\nname still there", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "ముందు కొలత. ఆరోగ్యంగా ఉన్న app memory పెరిగి, GC తర్వాత మళ్ళీ కిందికి వస్తుంది. Leak ఉంటే ప్రతి GC తర్వాత అడుగు మట్టమే పైకి జరుగుతుంది. ~~ Measure first. In a healthy app, memory rises and drops back after GC. With a leak, the floor itself is higher after every GC.",
      art: [
        ["line", 50, 40, 50, 366], ["line", 50, 366, 574, 366],
        ["text", 60, 34, "Memory", { at: "left" }], ["text", 574, 388, "గంటలు ~~ hours", { at: "right" }],
        ["wave", 56, 320, 560, { c: "g" }], ["text", 500, 344, "ఆరోగ్యం ~~ healthy", { c: "g" }],
        ["line", 250, 310, 350, 200, { c: "r" }], ["line", 350, 200, 354, 236, { c: "r" }], ["line", 354, 236, 450, 126, { c: "r" }],
        ["line", 450, 126, 454, 162, { c: "r" }], ["line", 454, 162, 552, 50, { c: "r" }],
        ["text", 494, 206, "Leak", { c: "r" }]
      ]
    },
    {
      say: "Graph ఏ release దగ్గర వంగిందో చూడండి. Users tabs crash అవుతుంటే ముందు **rollback**. రక్తం ఆగాకే కారణం వెతకడం, తొందర లేకుండా. ~~ See at which release the graph bends. If users' tabs are crashing, **roll back** first. Stop the bleeding, then look for the cause without panic.",
      art: [
        ["line", 250, 60, 250, 366, { c: "o", dash: 1 }], ["text", 250, 40, "v42", { c: "o" }],
        ["arrow", 240, 130, 110, 130, "1 · rollback", { c: "b" }],
        ["icon", "clock", 150, 210, 60, "v41 బాగుంది ~~ v41 was fine", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "ఇప్పుడు కారణం. ఒకే పని, ఉదాహరణకి chart తెరిచి మూయడం, పదేసి సార్లు చేసి snapshot తీయండి. ప్రతిసారీ పదేసి పెరిగితే, అదే దొంగ. ~~ Now the cause. Repeat one action, say opening and closing a chart, ten times, then take a snapshot. If something grows by ten every time, that's your thief.",
      art: [
        ["line", 24, 188, 262, 188],
        ["bar", 40, 148, 56, 40, "2", { c: "r" }], ["bar", 115, 98, 56, 90, "12", { c: "r" }], ["bar", 190, 48, 56, 140, "22", { c: "r" }],
        ["text", 143, 208, "Snapshot 1 · 2 · 3"],
        ["icon", "sync", 440, 150, 130, "Chart తెరువు, మూయి × 10 ~~ open, close chart × 10", { c: "b", id: "rep", w: 260 }]
      ]
    },
    {
      rub: ["rep"],
      say: "ఆ object మీద నొక్కి **Retainers** చూడండి. గాలిపటం దారం పట్టుకుని పైకి వెళ్ళినట్టు: తీసేసిన chart ని ఎవరు పట్టుకున్నారు? resize listener. ~~ Click that object and read its **Retainers**. It's like following a kite string back to the hand. Who is holding the removed chart? A resize listener.",
      art: [
        ["box", 350, 24, 200, 46, "window", { c: "b", fill: 1 }], ["arrow", 450, 74, 450, 108],
        ["box", 350, 112, 200, 46, "resize listener", { c: "r", fill: 1 }], ["arrow", 450, 162, 450, 192],
        ["box", 350, 196, 200, 46, "draw()"], ["arrow", 450, 246, 450, 276],
        ["box", 350, 280, 200, 114, { c: "r", dash: 1 }], ["icon", "chart", 450, 322, 60, "తీసేసిన chart ~~ removed chart", { c: "r", w: 185 }]
      ]
    },
    {
      say: "దారం తెంపడమే fix. Chart మూసేటప్పుడు `abort()` ఒక్కటి చాలు: దాని listeners అన్నీ పోతాయి. మిగతాది garbage collector చూసుకుంటుంది. ~~ The fix is to cut the string. One `abort()` when the chart closes removes all its listeners. The garbage collector takes care of the rest.",
      art: [
        ["cross", 450, 90, 32],
        ["text", 424, 91, "abort()", { at: "right", c: "g" }]
      ]
    },
    {
      say: "అదే పరీక్ష మళ్ళీ చేయండి. మూడు snapshots ఒకే ఎత్తులో ఉంటేనే fix అయినట్టు. ఆ పరీక్షని CI లో పెట్టండి, leak మళ్ళీ రాకుండా. ~~ Run the same test again. It's fixed only when all three snapshots are level. Then put that test in CI so the leak can't return.",
      art: [
        ["line", 24, 372, 262, 372],
        ["box", 115, 282, 56, 90, { c: "m", dash: 1 }], ["box", 190, 232, 56, 140, { c: "m", dash: 1 }],
        ["bar", 40, 332, 56, 40, "2", { c: "g" }], ["bar", 115, 332, 56, 40, "2", { c: "g" }], ["bar", 190, 332, 56, 40, "2", { c: "g" }],
        ["text", 143, 392, "Fix తర్వాత ~~ after the fix", { c: "g" }], ["tick", 76, 284, 46]
      ]
    }
  ],
  pts: [
    "పెరగడం ఒక్కటే leak కాదు; **GC తర్వాత కూడా** కిందికి రాకపోవడం leak. Snapshot తీసే ముందు browser తానే GC చేస్తుంది. ~~ Growth alone isn't a leak; not coming down **even after GC** is. The browser runs GC itself before it takes a snapshot.",
    "సాధారణ అనుమానితులు: తీసేయని listeners, `setInterval`, subscriptions, హద్దులేని cache, detached DOM. ~~ The usual suspects: listeners never removed, `setInterval`, subscriptions, caches with no limit, detached DOM.",
    "Production కొలత: `performance.measureUserAgentSpecificMemory()`. Chromium లోనే, cross-origin isolated pages లోనే పనిచేస్తుంది. కాబట్టి ఎక్కువసేపు తెరిచి ఉన్న tabs లో INP, crash reports కూడా చూడండి. ~~ To measure in production: `performance.measureUserAgentSpecificMemory()`. It works only in Chromium and on cross-origin isolated pages, so also watch INP and crash reports for long-lived tabs."
  ],
  code: "function openChart(el) {\n  const ac = new AbortController();\n  const { signal } = ac;\n  const draw = () => paint(el);\n  window.addEventListener('resize', draw, { signal });\n  const id = setInterval(draw, 5000);\n\n  return function close() {\n    ac.abort();          // every listener with this signal\n    clearInterval(id);   // timers need their own cleanup\n    el.remove();\n  };\n}",
  trap: "“Page ని గంటకోసారి reload చేయిస్తాను” లేదా “variables అన్నీ `null` చేస్తాను” అనకండి. మొదటిది సమస్యని దాస్తుంది; రెండోదానిలో అసలు దారం listener చేతిలోనే ఉంటుంది. ~~ Don't say “I'd reload the page every hour” or “I'd set all variables to `null`”. The first hides the problem; with the second, the listener is still holding the string.",
  more: [
    ["When does a `WeakMap` help?", "ఒక object కి అదనపు data జత చేయాలి, కానీ దాన్ని బతికించకూడదు అన్నప్పుడు: DOM node కి సంబంధించిన cache లాంటివి. Key object మాత్రమే బలహీనం; string keys ఉన్న cache కి size హద్దు కావాలి. ~~ When you want to attach data to an object without keeping it alive, such as a cache tied to a DOM node. Only object keys are held weakly; a cache with string keys needs a size limit."],
    ["You can't reproduce the leak on your machine. What do you do?", "Session పొడవు, route, release వారీగా data విడదీస్తాను. ఏ screen వాడినవాళ్ళకే పెరుగుతోందో తెలిస్తే, Playwright తో ఆ screen ని వందసార్లు తెరిచి మూయిస్తాను. ~~ I'd split the data by session length, route and release. Once I know which screen's users see the growth, I'd have Playwright open and close that screen a hundred times."]
  ]
});

TJS.board({
  id: "sensitive-data", group: "scenario", lv: "mid",
  q: "How do you ensure secure handling of sensitive user data on the client side?",
  te: "User యొక్క సున్నితమైన data ని browser లో ఎలా భద్రంగా ఉంచుతారు?",
  lessons: ["xss", "auth-csrf", "storage"],
  short: "Browser లో ఉన్నదేదీ పూర్తి రహస్యం కాదు. కాబట్టి ముందు data ఎక్కడెక్కడికి వెళ్తోందో చూసి, **అవసరం లేనిదాన్ని browser కి పంపడమే ఆపుతాను**. Session ని `HttpOnly` cookie లో ఉంచి, XSS ని escaping, CSP తో అడ్డుకుంటాను. చివరి తనిఖీ ఎప్పుడూ server దే. ~~ Nothing in the browser is truly secret. So I first trace where the data goes and **stop sending what the browser doesn't need**. The session stays in an `HttpOnly` cookie, escaping and CSP hold back XSS, and the server always has the final check.",
  steps: [
    {
      say: "పెళ్ళి నగలన్నీ ఇంట్లో పెట్టుకోం. Bank locker లో ఉంచి, function కి కావలసినదే తెస్తాం. Browser ఇల్లు, server bank. ~~ Nobody keeps all the wedding gold at home. It stays in the bank locker and you bring only what tonight's function needs. The browser is home, the server is the bank.",
      art: [
        ["box", 24, 60, 210, 270, "ఇల్లు = browser ~~ Home = browser", { at: "top", c: "b" }],
        ["icon", "star", 129, 210, 64, { c: "o" }],
        ["box", 370, 60, 210, 270, "Bank = server", { at: "top" }],
        ["icon", "lock", 475, 154, 80], ["icon", "star", 420, 262, 48, { c: "o" }], ["icon", "star", 475, 262, 48, { c: "o" }], ["icon", "star", 530, 262, 48, { c: "o" }],
        ["arrow", 364, 200, 240, 200, { c: "g" }],
        ["text", 302, 164, "ఒక్కటే ~~ just one", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "ముందు లెక్క తీయండి: card number ఎక్కడెక్కడికి చేరుతోంది? URL, analytics, `localStorage`, error logs. ఎవరూ కావాలని పంపలేదు, అలా జారిపోయింది. ~~ Take stock first: where does the card number end up? The URL, analytics, `localStorage`, error logs. Nobody meant to send it there. It just slipped out.",
      art: [
        ["text", 300, 40, "4111 1111 1111 1111", { c: "r", id: "num" }],
        ["icon", "phone", 300, 206, 136],
        ["box", 24, 76, 170, 60, "URL"], ["box", 406, 76, 170, 60, "Analytics"],
        ["box", 24, 284, 170, 60, "localStorage"], ["box", 406, 284, 170, 60, "Error logs"],
        ["arrow", 258, 176, 200, 124, { c: "r" }], ["arrow", 342, 176, 400, 124, { c: "r" }],
        ["arrow", 258, 238, 200, 296, { c: "r" }], ["arrow", 342, 238, 400, 296, { c: "r" }]
      ]
    },
    {
      rub: ["num"],
      say: "ఇప్పుడు ఆపండి. Card number ని payment company iframe లోనే type చేయనివ్వండి. మన code కి చివరి నాలుగు అంకెలు చాలు. లేనిదాన్ని ఎవరూ దొంగిలించలేరు. ~~ Now stop it. Let people type the card inside the payment company's iframe. Our code only needs the last four digits. What you don't have can't be stolen.",
      art: [
        ["text", 300, 40, "•••• 1111", { c: "g", size: 32 }],
        ["cross", 229, 150, 34], ["cross", 371, 150, 34], ["cross", 229, 267, 34], ["cross", 371, 267, 34],
        ["text", 300, 384, "Card number → payment iframe", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "తప్పనిసరిగా ఉండాల్సిన session ని `HttpOnly` cookie లో పెట్టండి; JavaScript దాన్ని చదవలేదు. `localStorage` లో పెడితే page లోని ఏ script అయినా చదువుతుంది. ~~ The session has to live somewhere, so use an `HttpOnly` cookie, which JavaScript can't read. In `localStorage`, any script on the page can read it.",
      art: [
        ["box", 214, 182, 176, 84, "session", { c: "g", fill: 1 }],
        ["box", 194, 124, 216, 180, "HttpOnly cookie", { at: "top", c: "g" }],
        ["icon", "key", 508, 196, 84, "localStorage", { id: "ls" }], ["cross", 508, 196, 76, { id: "ls" }]
      ]
    },
    {
      rub: ["ls"],
      say: "Cookie ని చదవలేకపోయినా, XSS script మీ page నుండే requests పంపగలదు. అందుకే గోడలు: user text ని escape చేయడం, పైన **CSP**. ~~ An XSS script can't read the cookie, but it can still send requests from your page. So build walls: escape user text, and put a **CSP** around it all.",
      art: [
        ["box", 166, 72, 272, 274, "Escape output", { at: "top", c: "b" }],
        ["box", 138, 22, 328, 368, "CSP", { at: "top", c: "b" }],
        ["icon", "bug", 52, 206, 66, "XSS", { c: "r" }], ["arrow", 90, 206, 134, 206, { c: "r" }]
      ]
    },
    {
      say: "Logout అయితే page లోని data, cache తుడిచేయండి. ఇక ఈ order ఇతనిదేనా అన్న ప్రశ్న ప్రతిసారీ server అడగాలి. Button దాచడం భద్రత కాదు. ~~ On logout, wipe the data and caches in the page. And the server must ask every time: does this order belong to this person? Hiding a button isn't security.",
      art: [
        ["icon", "trash", 526, 98, 66, "Logout"],
        ["icon", "server", 526, 254, 84, "తుది తనిఖీ ~~ final check", { c: "g", w: 116 }]
      ]
    }
  ],
  pts: [
    "Cookie కి `HttpOnly; Secure; SameSite=Lax`. Cookie తానే వెళ్తుంది కాబట్టి మార్పులు చేసే requests కి CSRF రక్షణ కూడా కావాలి. ~~ Set the cookie as `HttpOnly; Secure; SameSite=Lax`. It travels on its own, so requests that change data still need CSRF protection.",
    "Personal data ఉన్న జవాబులకి `Cache-Control: no-store`; session tokens, OTP లాంటివి URL లో వద్దు. URL history లో, logs లో మిగిలిపోతుంది. ~~ Send `Cache-Control: no-store` with personal data, and keep session tokens and OTPs out of URLs. URLs stay behind in history and logs.",
    "Logs కి **allowlist** వాడండి: అనుమతించిన fields మాత్రమే వెళ్ళాలి. “password తీసేయి” అనే blocklist కొత్త field ని మర్చిపోతుంది. ~~ Use an **allowlist** for logs: only approved fields leave. A “remove password” blocklist forgets the next new field.",
    "Trade-off: ప్రతిసారీ login అడిగితే భద్రం కానీ చికాకు. చూడటానికి session చాలు; డబ్బు పంపేటప్పుడు మాత్రం మళ్ళీ OTP అడగండి. ~~ The trade-off: asking for login every time is safe but annoying. Let the session cover viewing, and ask for an OTP again when money moves."
  ],
  code: "const ALLOWED = ['event', 'orderId', 'step'];\n\nfunction log(event, data) {\n  // the array keeps only these keys\n  const safe = JSON.stringify({ event, ...data }, ALLOWED);\n  navigator.sendBeacon('/log', safe);\n}\n\nlog('pay_failed', { orderId: 'A17', step: 'otp', card });\n// {\"event\":\"pay_failed\",\"orderId\":\"A17\",\"step\":\"otp\"}",
  trap: "“Encrypt చేసి `localStorage` లో పెడతాను” అనకండి. విప్పే key కూడా అదే JavaScript లో ఉంటుంది. తాళం, తాళంచెవి ఒకే చోట పెట్టినట్టు. ~~ Don't say “I'd encrypt it and keep it in `localStorage`”. The key that opens it sits in the same JavaScript. That's leaving the key in the lock.",
  more: [
    ["Is keeping the token in a JavaScript variable safe?", "`localStorage` కంటే మెరుగు: tab మూస్తే పోతుంది, disk మీద మిగలదు. కానీ XSS దాన్ని కూడా పట్టుకోగలదు. వీలైతే token ని browser కి ఇవ్వకుండా server లోనే ఉంచి, cookie session వాడతాను. ~~ Better than `localStorage`: it's gone when the tab closes and never rests on disk. XSS can still grab it, though. Where possible I keep the token on the server and give the browser only a cookie session."],
    ["A marketing team wants to add a third-party script on the payment page. What do you say?", "ఆ page లో వద్దంటాను: ఆ script కి మన page లో ఉన్న అన్ని హక్కులూ వస్తాయి. తప్పదంటే CSP తో పరిమితం చేసి, data ని మన server నుండి ఎంచి పంపుతాను. ~~ Not on that page: the script gets every right our own code has there. If the data is truly needed, I'd limit scripts with CSP and send chosen fields from our server instead."]
  ]
});

TJS.board({
  id: "browser-glitches", group: "scenario", lv: "mid",
  q: "Users report intermittent UI glitches in different browsers: how would you troubleshoot?",
  te: "వేరువేరు browsers లో అప్పుడప్పుడు UI పాడవుతోందని users చెప్తున్నారు. ఎలా పట్టుకుంటారు?",
  lessons: ["clean-debug", "platform-apis", "testing"],
  short: "ముందు reports ని browser, device, version వారీగా పేర్చి **pattern** వెతుకుతాను. అదే device లో పునరావృతం చేసి, page ని సగం సగం తీసేస్తూ కారణం దగ్గరికి వెళ్తాను. Browser పేరు చూసి కాకుండా **feature** చూసి సరిచేసి, ఆ browser లోనే test పెడతాను. ~~ I first arrange the reports by browser, device and version and look for a **pattern**. I reproduce it on that same device and remove half the page at a time to close in. The fix checks for the **feature**, never the browser's name, and gets a test in that browser.",
  steps: [
    {
      say: "ఒకే cricket match, మూడు TVలు. ఒకదాంట్లో గీతలు. తప్పు channel దా, cable దా, TV దా? పోల్చి చూడకుండా చెప్పలేం. ~~ One cricket match on three TVs, and one has lines across it. Is it the channel, the cable or the TV? You can't tell without comparing.",
      art: [
        ["icon", "globe", 84, 200, 110, "Channel"],
        ["line", 150, 180, 366, 76], ["line", 150, 200, 366, 200], ["line", 150, 220, 366, 326],
        ["text", 230, 176, "Cable", { c: "m" }],
        ["box", 370, 26, 150, 100], ["tick", 445, 76, 52],
        ["box", 370, 150, 150, 100], ["tick", 445, 200, 52],
        ["box", 370, 274, 150, 100, { c: "r" }], ["squiggle", 392, 304, 106, 3, { c: "r" }],
        ["text", 532, 76, "TV", { at: "left" }]
      ]
    },
    {
      clear: true,
      say: "“వేరువేరు browsers” అన్న మాటని నమ్మకండి, పట్టిక వేయండి. Logs నుండి device, browser తీసి పెడితే, దాదాపు అన్నీ iPhone వరుసలోనే ఉన్నాయి. ~~ Don't take “different browsers” at face value. Draw the table. Pull device and browser from the logs, and look: nearly all are in the iPhone row.",
      art: [
        ["text", 250, 44, "Chrome"], ["text", 380, 44, "Safari"], ["text", 510, 44, "Firefox"],
        ["text", 24, 110, "Android", { at: "left" }], ["text", 24, 204, "iPhone", { at: "left" }], ["text", 24, 298, "Laptop", { at: "left" }],
        ["box", 190, 70, 120, 80, "0"], ["box", 320, 70, 120, 80, "-", { c: "m" }], ["box", 450, 70, 120, 80, "1"],
        ["box", 190, 164, 120, 80, "41", { c: "r", fill: 1 }], ["box", 320, 164, 120, 80, "57", { c: "r", fill: 1 }], ["box", 450, 164, 120, 80, "8", { c: "r", fill: 1 }],
        ["box", 190, 258, 120, 80, "1"], ["box", 320, 258, 120, 80, "0"], ["box", 450, 258, 120, 80, "0"]
      ]
    },
    {
      say: "Chrome, Firefox అని పేర్లు వేరైనా, iPhone లో దాదాపు అన్ని browsers లోపల ఒకే engine: **WebKit**. మూడు bugs కాదు, ఒక్కటే. ~~ The names say Chrome and Firefox, but on an iPhone nearly every browser has the same engine inside: **WebKit**. So it's one bug, not three.",
      art: [
        ["box", 182, 156, 396, 96, { c: "b", dash: 1 }],
        ["text", 300, 378, "పేర్లు మూడు, engine ఒకటే: WebKit ~~ three names, one engine: WebKit", { c: "b" }]
      ]
    },
    {
      clear: true,
      say: "అదే iPhone లో తెచ్చుకుని, page లో సగం తీసేయండి. Glitch ఇంకా ఉందా? మిగిలిన దాంట్లో మళ్ళీ సగం. కొద్దిసేపట్లో Form దగ్గరికి చేరతాం. ~~ Reproduce it on that iPhone, then remove half the page. Still there? Halve what's left. In a few rounds you're standing at the form.",
      art: [
        ["box", 24, 24, 190, 364],
        ["box", 40, 40, 158, 72, "Header", { c: "m", dash: 1 }], ["box", 40, 128, 158, 72, "Banner", { c: "m", dash: 1 }],
        ["box", 40, 216, 158, 72, "Form", { c: "r", fill: 1 }], ["box", 40, 304, 158, 68, "Footer", { c: "m", dash: 1 }],
        ["text", 244, 120, "1 · ఈ సగం తీసేసినా ఉంది ~~ 1 · gone, still broken", { at: "left", id: "bi" }],
        ["text", 244, 338, "2 · ఇదీ తీసేసినా ఉంది ~~ 2 · gone, still broken", { at: "left", id: "bi" }],
        ["text", 244, 252, "3 · ఇక్కడే ఉంది ~~ 3 · so it's in here", { at: "left", c: "r", id: "bi" }]
      ]
    },
    {
      rub: ["bi"],
      say: "దొరికింది: 14 px field ని నొక్కగానే iPhone screen ని zoom చేస్తుంది, layout పక్కకి జరుగుతుంది. నొక్కినవాళ్ళకే కనిపిస్తుంది, అందుకే “అప్పుడప్పుడు”. ~~ Found it: tap a 14 px field and the iPhone zooms in, so the layout slides sideways. Only people who tap it see this, which is why it felt “intermittent”.",
      art: [
        ["arrow", 204, 236, 246, 190, { c: "r" }],
        ["box", 252, 26, 124, 194], ["box", 266, 106, 96, 34, "14 px"],
        ["arrow", 384, 124, 444, 124, "tap"],
        ["box", 452, 26, 124, 194, { c: "r" }], ["box", 460, 84, 108, 78, "14 px", { c: "r", size: 36 }],
        ["text", 414, 246, "iPhone తానే zoom చేసింది ~~ the iPhone zoomed in", { c: "r" }]
      ]
    },
    {
      say: "Font ని 16 px చేస్తే zoom ఆగుతుంది. మళ్ళీ రాకుండా మూడు engines లో test, ముఖ్యమైన దారులకి ఒక నిజమైన iPhone కూడా. ~~ At 16 px the zoom stops. To keep it away, test in all three engines, plus a real iPhone for the important journeys.",
      art: [
        ["bar", 252, 276, 124, 44, "16 px", { c: "g" }], ["tick", 406, 298, 40],
        ["text", 252, 348, "Chromium · WebKit · Firefox", { at: "left", c: "g" }],
        ["text", 252, 380, "+ నిజమైన iPhone ~~ + a real iPhone", { at: "left", c: "g" }]
      ]
    }
  ],
  pts: [
    "“అప్పుడప్పుడు” అంటే తరచుగా timing. Slow network, ఆలస్యంగా వచ్చే font, extension, zoom, dark mode: ఒక్కొక్కటి మార్చి చూడండి. ~~ “Intermittent” often means timing. Change one thing at a time: slow network, a late font, an extension, zoom, dark mode.",
    "`navigator.userAgent` చూసి కాదు, `@supports` లేదా `'x' in window` తో feature చూడండి. కొత్త feature వాడే ముందు Baseline చూడండి. ~~ Check the feature with `@supports` or `'x' in window`, not `navigator.userAgent`. Look up Baseline before using something new.",
    "Playwright లోని WebKit నిజమైన iPhone Safari కాదు. చాలా bugs పట్టుకుంటుంది, కానీ keyboard, zoom లాంటివి అసలు phone లోనే తెలుస్తాయి. ~~ Playwright's WebKit isn't Safari on an iPhone. It catches a lot, but things like the keyboard and zoom show up only on the real phone.",
    "Trade-off: అన్ని browsers కి ఒకేలా కనిపించాల్సిన పని లేదు. మీ users ఎవరో చూసి జాబితా రాసుకోండి; పాతవాటిలో పని జరిగితే చాలు. ~~ The trade-off: it needn't look identical everywhere. Write a support list from your real users; in older browsers it's enough that the job gets done."
  ],
  code: "/* iPhone zooms in on fields smaller than 16px */\ninput, select, textarea {\n  font-size: max(16px, 1rem);\n}\n\n/* Ask about the feature, not the browser name */\n.sheet { height: 100vh; }\n@supports (height: 100dvh) {\n  .sheet { height: 100dvh; }\n}",
  trap: "“Cache clear చేయమంటాను” లేదా “`if (isSafari)` పెడతాను” అనకండి. మొదటిది సాక్ష్యాన్ని తుడిచేస్తుంది; రెండోది తర్వాతి version లో విరిగిపోతుంది. ~~ Don't say “I'd ask them to clear the cache” or “I'd add `if (isSafari)`”. The first wipes the evidence; the second breaks in the next version.",
  more: [
    ["You don't own an iPhone. How do you debug?", "Cloud లో నిజమైన phones అద్దెకి ఇచ్చే services ఉన్నాయి. లేదా ఎవరిదైనా iPhone ని Mac కి కలిపి Safari Web Inspector వాడతాను. Session replay ఉంటే user ఏం నొక్కాడో కూడా తెలుస్తుంది. ~~ Services rent out real phones over the cloud. Or I'd connect a borrowed iPhone to a Mac and use Safari's Web Inspector. With session replay I can also see what the user tapped."],
    ["The glitch happens to only one user. What now?", "Private window లో, extensions లేకుండా ప్రయత్నించమంటాను. అక్కడ బాగుంటే extension లేదా పాత cache. Version, screen సైజు, zoom అడిగి, అదే పరిస్థితిని నా దగ్గర తయారు చేస్తాను. ~~ I'd ask them to try a private window with no extensions. If it's fine there, it's an extension or a stale cache. Then I'd get their version, screen size and zoom and recreate that setup."]
  ]
});

TJS.board({
  id: "peak-traffic", group: "scenario", lv: "adv",
  q: "A critical UI feature is failing during peak traffic: how do you mitigate the issue?",
  te: "Traffic ఎక్కువగా ఉన్న సమయంలోనే ముఖ్యమైన feature పనిచేయడం లేదు. ముందు ఏం చేస్తారు?",
  lessons: ["load-performance", "promise-combinators", "errors"],
  short: "ముందు **నష్టాన్ని ఆపడం**, కారణం తర్వాత. ఎవరికి, ఎప్పటి నుండి అని చూసి, అవసరం లేని భాగాన్ని flag తో ఆపి, cache లోని data చూపిస్తాను; కొనడం మాత్రం నడవాలి. తర్వాత retries ని timeout, backoff, jitter తో సరిచేసి, load test తో మళ్ళీ రాకుండా చూస్తాను. ~~ **Stop the damage** first, find the cause second. I check who is hit and since when, switch off the extras with a flag and show cached data, while buying keeps working. Then I fix the retries with a timeout, backoff and jitter, and use a load test to keep it from returning.",
  steps: [
    {
      say: "మధ్యాహ్నం hotel లో జనం. వంటగది తట్టుకోలేకపోతే special dosa ఆపేస్తారు, meals మాత్రం వస్తూనే ఉంటాయి. Hotel మూసేయరు. ~~ The hotel is packed at lunch. When the kitchen can't cope, they stop the special dosa and the meals keep coming. Nobody shuts the hotel.",
      art: [
        ["box", 170, 26, 260, 220, "Menu", { at: "top" }],
        ["text", 200, 96, "Meals", { at: "left", c: "g" }], ["tick", 390, 94, 36],
        ["text", 200, 146, "Tea", { at: "left", c: "g" }], ["tick", 390, 144, 36],
        ["text", 200, 200, "Special dosa", { at: "left", c: "m" }], ["cross", 390, 200, 34],
        ["icon", "person", 80, 334, 84], ["icon", "person", 190, 334, 84], ["icon", "person", 300, 334, 84], ["icon", "person", 410, 334, 84], ["icon", "person", 520, 334, 84]
      ]
    },
    {
      clear: true,
      say: "మొదటి ఐదు నిమిషాలు: ఎప్పుడు మొదలైంది, ఎంతమందికి, కొత్త release వచ్చిందా? Release వల్ల అయితే **rollback**. ఇక్కడ sale మొదలవగానే errors పెరిగాయి. ~~ The first five minutes: when did it start, how many people, was there a new release? If a release did it, **roll back**. Here, errors climbed the moment the sale opened.",
      art: [
        ["line", 34, 40, 34, 364], ["line", 34, 364, 250, 364],
        ["line", 40, 310, 130, 296, { c: "b" }], ["line", 130, 296, 236, 84, { c: "b" }],         ["text", 206, 60, "Users", { c: "b" }],
                ["line", 40, 350, 150, 346, { c: "r" }], ["line", 150, 346, 240, 210, { c: "r" }], ["text", 214, 334, "Errors", { c: "r" }],
                ["line", 130, 84, 130, 364, { c: "o", dash: 1 }], ["text", 102, 60, "Sale 8 PM", { c: "o" }]
      ]
    },
    {
      say: "ఇప్పుడు special dosa ఆపండి. Suggestions ని **feature flag** తో OFF చేసి, cache లోని Top 10 చూపించండి. Buy button మీద ఎవరి చెయ్యీ పడదు. ~~ Now drop the special dosa. Switch suggestions OFF with a **feature flag** and show a cached Top 10. Nothing is allowed to touch the Buy button.",
      art: [
        ["box", 360, 24, 214, 366],
        ["box", 378, 44, 178, 74, "Product"],
        ["box", 378, 134, 178, 48, "Suggestions", { c: "m", dash: 1 }],
        ["box", 378, 198, 178, 74, "Top 10 · cache", { c: "o", fill: 1 }],
        ["bar", 378, 300, 178, 70, "Buy", { c: "g" }],
        ["arrow", 250, 158, 354, 158, "flag OFF", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "Site నిలబడింది, ఇప్పుడు కారణం. Server తడబడగానే అందరి browsers ఒకే క్షణంలో retry చేశాయి. కోలుకుంటున్న server ని మన code యే మళ్ళీ మళ్ళీ పడగొట్టింది. ~~ The site is standing, so now the cause. When the server stumbled, every browser retried at the same instant. Our own code kept knocking it down as it tried to get up.",
      art: [
        ["line", 24, 190, 574, 190], ["line", 24, 120, 574, 120, { dash: 1 }], ["text", 52, 100, "Limit"],
        ["bar", 100, 50, 46, 140, "", { c: "r" }], ["bar", 236, 50, 46, 140, "", { c: "r" }], ["bar", 372, 50, 46, 140, "", { c: "r" }],
        ["text", 300, 214, "అందరూ ఒకేసారి: 1 s, 2 s, 3 s ~~ everyone at once: 1 s, 2 s, 3 s", { c: "r" }]
      ]
    },
    {
      say: "Fix: 3 seconds **timeout**, మూడే ప్రయత్నాలు, ప్రతిసారీ ఎక్కువ విరామం, అందులో కొంచెం random. అదే **jitter**. అవే requests, కానీ గుంపుగా కాకుండా వరుసగా. ~~ The fix: a 3-second **timeout**, only three tries, a longer gap each time, and some randomness in it. That's **jitter**. The same requests arrive in a line instead of a mob.",
      art: [
        ["text", 300, 270, "backoff + jitter: చెదిరిపోయాయి ~~ backoff + jitter: spread out", { c: "g" }],
        ["line", 24, 384, 574, 384], ["line", 24, 314, 574, 314, { dash: 1 }],
        ["bar", 44, 330, 42, 54, "", { c: "g" }], ["bar", 110, 336, 42, 48, "", { c: "g" }], ["bar", 176, 328, 42, 56, "", { c: "g" }], ["bar", 242, 334, 42, 50, "", { c: "g" }],
        ["bar", 308, 330, 42, 54, "", { c: "g" }], ["bar", 374, 337, 42, 47, "", { c: "g" }], ["bar", 440, 331, 42, 53, "", { c: "g" }], ["bar", 506, 335, 42, 49, "", { c: "g" }]
      ]
    },
    {
      say: "తర్వాత, ఎవరినీ నిందించకుండా ఏం జరిగిందో రాసుకోండి. తదుపరి sale కి ముందు load test, errors పెరిగితే alert, flag నొక్కడం ఒకసారి practice. ~~ Afterwards, write down what happened without blaming anyone. Before the next sale: a load test, an alert on the error rate, and one practice run of that flag.",
      art: [
        ["icon", "bell", 454, 50, 46, "Alert", { c: "b" }], ["icon", "shield", 532, 50, 46, "Load test", { c: "b", w: 100 }]
      ]
    }
  ],
  pts: [
    "క్రమం ముఖ్యం: నష్టం ఆపడం → support team కి చెప్పడం → కారణం → fix → postmortem. ~~ The order matters: stop the damage → tell the support team → cause → fix → postmortem.",
    "Payment ని గుడ్డిగా retry చేయకండి. Server కి **idempotency key** పంపితేనే రెండుసార్లు డబ్బు కట్ అవ్వదు. ~~ Never retry a payment blindly. Send the server an **idempotency key**, so the money isn't taken twice.",
    "Server `429` లేదా `503` తో `Retry-After` పంపితే దాన్ని పాటించండి. వేరే 4xx errors ని retry చేసి లాభం లేదు. ~~ If the server sends `Retry-After` with a `429` or `503`, obey it. Retrying other 4xx errors gets you nowhere.",
    "Trade-off: cache లోని data పాతది కావచ్చు. Suggestions కి పర్వాలేదు; ధర, stock మాత్రం కొనే ముందు server లో తనిఖీ చేయాలి. ~~ The trade-off: cached data may be stale. That's fine for suggestions, but price and stock must be checked on the server before buying."
  ],
  code: "const sleep = ms => new Promise(r => setTimeout(r, ms));\n\nasync function getSuggestions() {\n  for (let i = 0; i < 3; i++) {\n    if (i) await sleep(Math.random() * 1000 * 2 ** i);\n    try {\n      const signal = AbortSignal.timeout(3000);\n      const res = await fetch('/api/suggest', { signal });\n      if (res.ok) return await res.json();\n      if (res.status < 500 && res.status !== 429) break;\n    } catch { /* timeout or network: try again */ }\n  }\n  return null;   // the page shows the cached Top 10\n}",
  trap: "వెంటనే “code debug చేస్తాను” లేదా “servers పెంచమంటాను” అనకండి. ఆ అరగంటా users కొనలేకపోతున్నారు. ముందు ఆపగలిగేది ఏమిటో చెప్పండి. ~~ Don't open with “I'd debug the code” or “I'd ask for more servers”. For that half hour people can't buy. Say first what you can switch off.",
  more: [
    ["What if there is no feature flag?", "ఇటీవలి release వల్ల అయితే rollback. కాకపోతే CDN లో ఆ API జవాబుని కొద్దిసేపు cache చేయమంటాను, లేదా ఆ భాగాన్ని దాచే చిన్న hotfix. తర్వాత flags పెట్టడం మొదటి పని. ~~ If a recent release caused it, roll back. If not, I'd have the CDN cache that API response briefly, or ship a tiny hotfix that hides the part. Adding flags is then the first follow-up."],
    ["How do you keep one failing widget from breaking the whole page?", "ప్రతి భాగాన్ని విడిగా load చేస్తాను: `Promise.allSettled`, ఒక్కోదానికి timeout, fallback. React అయితే ఒక్కో widget చుట్టూ error boundary. Suggestions పడిపోతే ఆ చోటు మాత్రమే మారాలి. ~~ I'd load each part separately: `Promise.allSettled`, with its own timeout and fallback. In React, an error boundary around each widget. If suggestions fail, only that spot should change."]
  ]
});

TJS.board({
  id: "monitoring", group: "scenario", lv: "adv",
  q: "How would you implement a robust frontend monitoring and logging system?",
  te: "Frontend కి నమ్మకమైన monitoring, logging system ని ఎలా తయారు చేస్తారు?",
  lessons: ["errors", "clean-debug", "load-performance"],
  short: "మూడు ప్రశ్నలకి జవాబు రావాలి: **విరిగిందా, నెమ్మదిగా ఉందా, user పని పూర్తయ్యిందా**. ప్రతి event కి release, route జతచేసి, private data తీసేసి, batch గా పంపిస్తాను. Source maps తో ఒకేలాంటి errors ని కలిపి, **rate** పెరిగితే alert ఇస్తాను. ~~ It has to answer three questions: **is it broken, is it slow, did the user finish the job**. I tag each event with release and route, strip private data and send in batches. Source maps help group similar errors, and an alert fires when the **rate** climbs.",
  steps: [
    {
      say: "Hotel లో కూర బాగోకపోతే ఒక్కరే చెప్తారు. మిగతావాళ్ళు మాట్లాడకుండా వెళ్ళిపోతారు, మళ్ళీ రారు. Users కూడా అంతే. అందుకే monitoring. ~~ When the curry is bad, one customer tells you. The rest leave quietly and don't come back. Users are the same, and that's why you monitor.",
      art: [
        ["icon", "shop", 84, 210, 124, "Hotel"],
        ["icon", "person", 220, 220, 104, { c: "r" }], ["icon", "chat", 276, 110, 84, { c: "r" }],
        ["icon", "person", 350, 220, 88, { c: "m" }], ["icon", "person", 424, 220, 88, { c: "m" }], ["icon", "person", 498, 220, 88, { c: "m" }],
        ["arrow", 330, 300, 560, 300, { c: "m" }],
        ["text", 440, 332, "మాట్లాడకుండా ~~ without a word", { c: "m" }]
      ]
    },
    {
      clear: true,
      say: "ముందు ఏం కొలవాలో నిర్ణయించండి. మూడు చాలు: errors, speed, ఇంకా payment పూర్తయ్యిందా. మూడోది లేకపోతే error రాని bug ఎప్పటికీ కనిపించదు. ~~ First decide what to measure. Three things are enough: errors, speed, and did the payment finish. Without the third, a bug that throws no error stays invisible.",
      art: [
        ["icon", "phone", 88, 206, 210],
        ["line", 144, 150, 238, 84, { c: "b" }], ["line", 146, 206, 238, 206, { c: "b" }], ["line", 144, 262, 238, 324, { c: "b" }],
        ["icon", "bug", 282, 76, 68, "Errors", { c: "r" }],
        ["icon", "timer", 282, 200, 68, "LCP, INP, CLS", { c: "o" }],
        ["icon", "cart", 282, 324, 68, "పూర్తయ్యిందా? ~~ paid?", { c: "g" }]
      ]
    },
    {
      say: "“Error వచ్చింది” అంటే సరిపోదు. ఏ release, ఏ page, ఏ device, అంతకుముందు ఏం నొక్కారు అన్నది జతచేయండి. Doctor కి history ఇచ్చినట్టు. ~~ “An error happened” isn't enough. Attach the release, the page, the device and the last few taps. It's the history you'd hand a doctor.",
      art: [
        ["arrow", 326, 76, 398, 76, { c: "b" }],
        ["box", 406, 26, 170, 214, { c: "b" }],
        ["text", 424, 58, "release v42", { at: "left" }], ["text", 424, 96, "/cart", { at: "left" }], ["text", 424, 134, "iPhone", { at: "left" }], ["text", 424, 172, "tap: Pay", { at: "left" }]
      ]
    },
    {
      say: "పంపే ముందు OTP, card లాంటివి తీసేయండి. తర్వాత ఒక్కొక్కటిగా కాకుండా కట్టగా పంపండి. User tab వదిలినా `sendBeacon` వాటిని చేరుస్తుంది. ~~ Before sending, drop things like the OTP and card. Then send in bundles, not one at a time. Even as the user leaves the tab, `sendBeacon` still gets them out.",
      art: [
        ["text", 424, 212, "OTP 4821", { at: "left", c: "r" }], ["cross", 556, 212, 28],
        ["arrow", 490, 246, 490, 288, { c: "b" }], ["text", 440, 268, "batch", { c: "b" }],
        ["icon", "server", 490, 334, 82, "/log"]
      ]
    },
    {
      clear: true,
      say: "వెయ్యి errors అంటే వెయ్యి bugs కాదు. Source map తో అసలు line కనుక్కుని, ఒకేలాంటివి కలపండి. ఎక్కువమందిని బాధించేది ముందు సరిచేయండి. ~~ A thousand errors aren't a thousand bugs. Use the source map to find the real line and group the matches. Fix the one that hurts the most people first.",
      art: [
        ["icon", "bug", 46, 50, 40, { c: "r" }], ["icon", "bug", 104, 38, 40, { c: "r" }], ["icon", "bug", 162, 56, 40, { c: "r" }], ["icon", "bug", 62, 106, 40, { c: "o" }],
        ["icon", "bug", 126, 106, 40, { c: "r" }], ["icon", "bug", 50, 164, 40, { c: "r" }], ["icon", "bug", 112, 168, 40, { c: "r" }], ["icon", "bug", 172, 150, 40, { c: "o" }],
        ["arrow", 204, 100, 332, 100, "source map", { c: "b" }],
        ["bar", 342, 26, 232, 44, "cart.js:42", { c: "r" }], ["bar", 342, 80, 124, 44, "img.js:9", { c: "o" }], ["bar", 342, 134, 96, 44, "ads.js:3", { c: "m" }]
      ]
    },
    {
      say: "Alert ని ఒక్కో error కి కాదు, **rate** కి పెట్టండి. v42 వచ్చాక గీత దాటింది, bell మోగింది, rollback చేశారు. User phone చేసేలోపే అయిపోయింది. ~~ Put the alert on the **rate**, not on every error. v42 goes out, the line is crossed, the bell rings, you roll back. All before a user had to call.",
      art: [
        ["line", 24, 386, 574, 386], ["line", 24, 308, 574, 308, { dash: 1, c: "o" }], ["text", 28, 290, "Limit 1%", { at: "left", c: "o" }],
        ["line", 28, 370, 190, 366, { c: "r" }], ["line", 190, 366, 292, 256, { c: "r" }], ["line", 292, 256, 384, 364, { c: "r" }], ["line", 384, 364, 570, 368, { c: "r" }],
        ["line", 190, 250, 190, 386, { dash: 1, c: "b" }], ["text", 190, 232, "v42", { c: "b" }],
        ["icon", "bell", 292, 222, 44, { c: "r" }],
        ["text", 366, 272, "rollback", { at: "left", c: "g" }]
      ]
    }
  ],
  pts: [
    "Errors అన్నీ, మామూలు events లో కొంత శాతం మాత్రమే పంపండి (**sampling**). లేకపోతే ఖర్చు, network రెండూ పెరుగుతాయి. ~~ Send all errors but only a sample of ordinary events (**sampling**). Otherwise both the bill and the network use grow.",
    "Source maps ని monitoring tool కి upload చేయండి; users కి public గా పెట్టకండి. Release పేరు రెండు చోట్లా ఒకటే ఉండాలి. ~~ Upload source maps to the monitoring tool, and don't publish them to users. The release name must match in both places.",
    "Logging code పడిపోతే app పడిపోకూడదు. `/log` ఆగిపోయినా page మామూలుగా నడవాలి; దాని errors ని మళ్ళీ log చేయకండి, loop అవుతుంది. ~~ If logging fails, the app must not. The page should run even when `/log` is down, and don't log its own errors or you get a loop.",
    "Trade-off: Sentry లాంటి tool త్వరగా మొదలవుతుంది కానీ data బయటికి వెళ్తుంది, JS పెరుగుతుంది. సొంతది చిన్నది, కానీ grouping, alerts మీరే కట్టాలి. ~~ The trade-off: a tool like Sentry starts fast, but data leaves your hands and the JS grows. Your own is small, but you build the grouping and alerts."
  ],
  code: "import { onLCP, onINP } from 'web-vitals';\nconst queue = [];\nconst add = (type, info) =>\n  queue.push({ type, info, v: 42, page: location.pathname });\naddEventListener('error', e => add('error', e.error?.stack));\naddEventListener('unhandledrejection', e =>\n  add('promise', e.reason?.stack ?? String(e.reason)));\nonLCP(m => add('LCP', m.value));\nonINP(m => add('INP', m.value));\ndocument.addEventListener('visibilitychange', () => {\n  if (!document.hidden || !queue.length) return;\n  const body = JSON.stringify(queue.splice(0));\n  navigator.sendBeacon('/log', body);\n});",
  trap: "“Sentry పెడతాను” అని ఆగిపోకండి. Tool పేరు జవాబు కాదు: ఏం కొలుస్తారు, ఏం పంపరు, ఎవరికి ఎప్పుడు alert వెళ్తుందో చెప్పండి. ~~ Don't stop at “I'd install Sentry”. A tool's name isn't the answer: say what you measure, what you never send, and who gets an alert when.",
  more: [
    ["Why `visibilitychange` and not `unload`?", "Phone లో user వేరే app కి వెళ్ళి browser ని మూసేస్తే `unload` చాలాసార్లు రాదు. పైగా అది back/forward cache ని ఆపగలదు. Page కనిపించకుండా పోయే క్షణమే చివరి నమ్మకమైన అవకాశం. ~~ On a phone, people switch apps and close the browser from there, so `unload` often never fires. It can also block the back/forward cache. The moment the page is hidden is the last chance you can rely on."],
    ["Errors show up only as “Script error.” Why?", "వేరే domain నుండి వచ్చిన script లో error అయితే browser వివరాలు దాస్తుంది. `<script crossorigin>` పెట్టి, ఆ server `Access-Control-Allow-Origin` పంపితే పూర్తి stack కనిపిస్తుంది. ~~ The browser hides details when the failing script comes from another domain. Add `crossorigin` to the `<script>` tag and have that server send `Access-Control-Allow-Origin`, and you get the full stack."]
  ]
});

TJS.board({
  id: "ab-testing", group: "scenario", lv: "adv",
  q: "How would you implement A/B testing without affecting current users?",
  te: "ఇప్పుడున్న users కి ఇబ్బంది లేకుండా A/B testing ఎలా చేస్తారు?",
  lessons: ["load-performance", "testing", "storage"],
  short: "ముందు లక్ష్యం, దాటకూడని హద్దులు రాసుకుంటాను. తర్వాత user id నుండి **స్థిరమైన bucket** తీసి, 5% మందికి మాత్రమే కొత్తది చూపిస్తాను; నిర్ణయం HTML పంపే ముందే జరుగుతుంది, కాబట్టి flash ఉండదు. హద్దు దాటితే flag ని 0% చేస్తాను. ~~ First I write down the goal and the limits we mustn't cross. Then I turn the user id into a **stable bucket** and show the new version to just 5%. The choice is made before the HTML goes out, so nothing flashes. If a limit is crossed, the flag goes to 0%.",
  steps: [
    {
      say: "Hotel లో కొత్త biryani masala ని మొదటిరోజే అందరికీ పెట్టరు. ఒక table కి పెట్టి చూస్తారు. ఆ table కి మధ్యలో plate మార్చరు కూడా. ~~ A hotel doesn't serve a new biryani masala to everybody on day one. They try it on one table. And they don't swap that table's plates halfway through.",
      art: [
        ["oval", 76, 80, 44, 36], ["oval", 188, 80, 44, 36], ["oval", 300, 80, 44, 36], ["oval", 412, 80, 44, 36, "new", { c: "o", fill: 1 }], ["oval", 524, 80, 44, 36],
        ["oval", 76, 184, 44, 36], ["oval", 188, 184, 44, 36], ["oval", 300, 184, 44, 36], ["oval", 412, 184, 44, 36], ["oval", 524, 184, 44, 36],
        ["text", 300, 254, "కొత్త masala ఒక్క table కే ~~ new masala at one table only", { c: "o" }]
      ]
    },
    {
      say: "మొదలుపెట్టే ముందే రాసుకోండి: ఏది పెరిగితే గెలుపు, ఏది చెడితే ఆపాలి, ఎన్ని రోజులు. తర్వాత రాస్తే నచ్చిన జవాబే కనిపిస్తుంది. ~~ Write it down before you start: what counts as a win, what makes you stop, and how many days. Write it later and you'll find the answer you wanted.",
      art: [
        ["icon", "cart", 128, 324, 66, "Goal: orders", { c: "g" }],
        ["icon", "bug", 300, 324, 66, "Limit: errors", { c: "r" }],
        ["icon", "timer", 472, 324, 66, "Limit: LCP", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "User id ని hash చేస్తే 0 నుండి 99 లో ఒక number వస్తుంది. రవికి ఎప్పుడూ 3, సీతకి ఎప్పుడూ 67. 5 కంటే తక్కువైతే కొత్తది. Database అవసరం లేదు. ~~ Hash the user id and you get a number from 0 to 99. Ravi always gets 3, Sita always gets 67. Below 5 sees the new one. No database needed.",
      art: [
        ["box", 30, 90, 540, 44], ["bar", 30, 90, 27, 44, "", { c: "o" }],
        ["text", 30, 66, "0", { at: "left" }], ["text", 570, 66, "99", { at: "right" }],
        ["icon", "person", 46, 194, 54, { c: "o" }], ["arrow", 46, 162, 46, 140, { c: "o" }], ["text", 80, 196, "Ravi: 3", { at: "left", c: "o" }],
        ["icon", "person", 395, 194, 54], ["arrow", 395, 162, 395, 140], ["text", 430, 196, "Sita: 67", { at: "left" }],
        ["icon", "phone", 76, 304, 116, "new", { c: "o" }], ["icon", "phone", 524, 304, 116, "old"]
      ]
    },
    {
      say: "Page వచ్చాక JavaScript తో మార్చితే పాతది కనిపించి, ఒక్కసారిగా కొత్తది అవుతుంది. అది users ని ఇబ్బంది పెట్టడమే. HTML పంపే ముందే server నిర్ణయించాలి. ~~ If JavaScript swaps it after the page arrives, people see the old one jump into the new one. That is affecting users. Let the server decide before it sends the HTML.",
      art: [
        ["icon", "phone", 210, 292, 84, { id: "fl" }], ["icon", "phone", 390, 292, 84, { c: "o", id: "fl" }],
        ["arrow", 244, 292, 356, 292, { c: "r", id: "fl" }], ["cross", 300, 292, 46, { id: "fl" }],
        ["text", 300, 366, "పాతది → కొత్తది, కళ్ళ ముందే ~~ old → new, before your eyes", { c: "r", w: 340, id: "fl" }]
      ]
    },
    {
      rub: ["fl"],
      say: "అంతా బాగుంటే హద్దుని జరపండి: 5, 25, 50%. రవి number 3 కాబట్టి కొత్తదానిలోనే ఉంటాడు. Errors పెరిగితే flag ని 0% చేయండి, deploy అక్కర్లేదు. ~~ If all is well, slide the edge: 5, 25, 50%. Ravi's number is 3, so he stays on the new one. If errors rise, set the flag to 0%. No deploy needed.",
      art: [
        ["box", 57, 90, 108, 44, "25%", { c: "o", fill: 1 }], ["box", 165, 90, 135, 44, "50%", { c: "o", fill: 1 }],
        ["arrow", 60, 66, 300, 66, { c: "o" }],
        ["text", 250, 244, "Errors పెరిగితే → 0% ~~ errors rise? → 0%", { c: "r" }]
      ]
    },
    {
      say: "అనుకున్న రోజు వరకు ఆగి చూడండి. ఒక్క number కాదు, అది ఎంత అటూఇటూ అవ్వొచ్చో కూడా. గెలిచినదాన్ని ఉంచి, ఓడిన code ని తీసేయండి. ~~ Wait until the planned day, then look. Read the possible range too, never just the single number. Keep the winner and delete the losing code.",
      art: [
        ["line", 300, 316, 420, 316, { c: "o" }], ["oval", 360, 316, 6, 6, { c: "o", fill: 1 }], ["text", 360, 292, "new 11.2%", { c: "o" }],
        ["line", 166, 352, 286, 352], ["oval", 226, 352, 6, 6, { fill: 1 }], ["text", 226, 328, "old 10.0%"],
        ["text", 300, 386, "అనుకున్న రోజునే నిర్ణయం ~~ decide on the planned day", { c: "b" }]
      ]
    }
  ],
  pts: [
    "Login లేని users కి cookie లో random id పెట్టండి. Cookie తీసేస్తే వేరే గుంపులోకి వెళ్ళొచ్చు, కాబట్టి ఫలితాల్లో కొంత తేడా ఉంటుంది. ~~ For people who aren't logged in, keep a random id in a cookie. If they clear it they may switch groups, so expect a little noise in the results.",
    "రోజూ ఫలితం చూసి బాగున్న రోజున ఆపేయడం తప్పు (**peeking**). Sample సైజు ముందే లెక్కించి, కనీసం పూర్తి వారాలు నడపండి. ~~ Checking daily and stopping on a good day is a mistake (**peeking**). Work out the sample size up front and run for whole weeks.",
    "50/50 అనుకుంటే 53/47 వచ్చిందా? ముందు ఆ తేడా కారణం వెతకండి (**sample ratio mismatch**). ఒక version crash అయ్యి లెక్కలోకి రాకపోవచ్చు. ~~ Planned 50/50 but got 53/47 with plenty of users? Find out why first (**sample ratio mismatch**). One version may be crashing before it gets counted.",
    "Trade-off: CDN లో HTML cache చేస్తుంటే రెండు versions కి వేరు cache key కావాలి, లేకపోతే రవి page సీతకి వెళ్తుంది. ~~ The trade-off: if the CDN caches HTML, each version needs its own cache key, or Ravi's page goes to Sita."
  ],
  code: "// FNV-1a: the same person always gets the same number\nfunction bucket(userId, test) {\n  let h = 2166136261;\n  for (const c of `${test}:${userId}`) {\n    h = Math.imul(h ^ c.charCodeAt(0), 16777619);\n  }\n  return (h >>> 0) % 100;\n}\n\nconst percent = flags['checkout-v2'];   // 5, then 25, 50\nconst isNew = bucket(user.id, 'checkout-v2') < percent;",
  trap: "“`Math.random() < 0.5` తో చూపిస్తాను” అనకండి. Refresh చేసిన ప్రతిసారీ page మారిపోతుంది, ఎవరు ఏది చూశారో లెక్క కూడా ఉండదు. ~~ Don't say “I'd use `Math.random() < 0.5`”. The page changes on every refresh, and nobody can tell who saw what.",
  more: [
    ["Why put the test name inside the hash?", "User id ఒక్కటే hash చేస్తే అదే 5% మంది ప్రతి test లో కొత్తదానికి బలి అవుతారు, tests ఒకదాన్నొకటి ప్రభావితం చేస్తాయి. Test పేరు కలిపితే ప్రతిసారీ గుంపులు కొత్తగా కలుస్తాయి. ~~ Hash only the user id and the same 5% get every experiment, so the tests bleed into each other. Adding the test name shuffles the groups afresh each time."],
    ["What is the difference between a feature flag and an A/B test?", "Flag ఒక switch: పెట్టడం, తీయడం, కొద్దిమందికే ఇవ్వడం. A/B test ఒక ప్రశ్న: ఏది మెరుగు? దానికి flag తో పాటు యాదృచ్ఛిక గుంపులు, కొలత, ముందే నిర్ణయించిన కాలం కావాలి. ~~ A flag is a switch: on, off, or on for a few. An A/B test is a question: which is better? It needs a flag plus random groups, measurement and a length decided in advance."]
  ]
});

TJS.board({
  id: "janky-animation", group: "scenario", lv: "mid",
  q: "A CSS animation is janky on mobile devices: how do you identify and fix the issue?",
  te: "Mobile లో CSS animation కుదుపులతో కదులుతోంది. కారణం ఎలా కనుక్కుంటారు, ఎలా సరిచేస్తారు?",
  lessons: ["rendering", "load-performance"],
  short: "నిజమైన phone ని కలిపి **Performance** లో record చేసి, ఏ frame 16.7 ms దాటిందో, దాంట్లో ఏ పని ఎక్కువ తీసుకుందో చూస్తాను. `left`, `height` లాంటివి కదిలిస్తుంటే వాటిని **`transform`, `opacity`** కి మారుస్తాను, మళ్ళీ అదే phone లో కొలుస్తాను. ~~ I connect a real phone, record in **Performance**, and find which frame went over 16.7 ms and what filled it. If the animation moves `left` or `height`, I switch it to **`transform` and `opacity`**, then measure again on the same phone.",
  steps: [
    {
      say: "చిన్నప్పుడు notebook అంచుల్లో బొమ్మలు గీసి, pages తిప్పితే కదిలేవి గుర్తుందా? మధ్యలో కొన్ని pages చిరిగితే బొమ్మ ఎగిరినట్టు ఉంటుంది. అదే **jank**. ~~ Remember drawing in the corners of a notebook and flipping the pages to make it move? Tear out a few pages and the picture jumps. That's **jank**.",
      art: [
        ["oval", 60, 60, 17, 17, { c: "g", fill: 1 }], ["oval", 128, 60, 17, 17, { c: "g", fill: 1 }], ["oval", 196, 60, 17, 17, { c: "g", fill: 1 }], ["oval", 264, 60, 17, 17, { c: "g", fill: 1 }],
        ["oval", 332, 60, 17, 17, { c: "g", fill: 1 }], ["oval", 400, 60, 17, 17, { c: "g", fill: 1 }], ["oval", 468, 60, 17, 17, { c: "g", fill: 1 }], ["oval", 536, 60, 17, 17, { c: "g", fill: 1 }],
        ["text", 300, 106, "అన్ని pages ఉన్నాయి ~~ every page is there", { c: "g" }],
        ["oval", 60, 170, 17, 17, { c: "r", fill: 1 }], ["oval", 128, 170, 17, 17, { c: "r", fill: 1 }], ["oval", 332, 170, 17, 17, { c: "r", fill: 1 }], ["oval", 536, 170, 17, 17, { c: "r", fill: 1 }],
        ["text", 300, 216, "కొన్ని చిరిగిపోయాయి ~~ some are torn out", { c: "r" }]
      ]
    },
    {
      say: "ముందు కొలవండి. Phone ని USB తో కలిపి Performance లో record చేయండి. 60 Hz screen లో ఒక్కో frame కి 16.7 ms. అది దాటితే తర్వాతి page చిరిగినట్టే. ~~ Measure first. Connect the phone by USB and record in Performance. On a 60 Hz screen each frame gets 16.7 ms. Go over, and the next page is torn.",
      art: [
        ["text", 40, 276, "1 frame = 16.7 ms", { at: "left" }],
        ["box", 40, 300, 104, 58], ["box", 144, 300, 104, 58], ["box", 248, 300, 104, 58], ["box", 352, 300, 104, 58], ["box", 456, 300, 104, 58],
        ["bar", 44, 310, 48, 38, "", { c: "g" }], ["bar", 148, 310, 42, 38, "", { c: "g" }], ["bar", 252, 310, 52, 38, "", { c: "g" }],
        ["bar", 356, 310, 160, 38, "", { c: "r" }], ["text", 436, 276, "21 ms", { c: "r" }],
        ["text", 456, 384, "Frame పోయింది ~~ frame lost", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "ఆ 21 ms లో ఏముంది? Menu ని `left` తో కదిలిస్తున్నాం. ప్రతి frame లో కొలతలు, రంగులు, అతికించడం అన్నీ మళ్ళీ. గోడ జరపడానికి మళ్ళీ painting వేసినట్టు. ~~ What's in those 21 ms? The menu is moved with `left`. Every frame it measures, paints and assembles all over again. It's repainting a wall just to shift it.",
      art: [
        ["box", 30, 126, 130, 56, "Layout", { c: "r", fill: 1 }], ["arrow", 166, 154, 218, 154, { c: "r" }],
        ["box", 224, 126, 130, 56, "Paint", { c: "r", fill: 1 }], ["arrow", 360, 154, 412, 154, { c: "r" }],
        ["box", 418, 126, 152, 56, "Composite"],
        ["text", 24, 288, "left", { at: "left", c: "r" }],
        ["bar", 146, 268, 162, 42, "9", { c: "r" }], ["bar", 308, 268, 180, 42, "10", { c: "r" }], ["bar", 488, 268, 36, 42, "2"],
        ["line", 446, 246, 446, 386, { c: "o", dash: 1 }], ["text", 446, 228, "16.7 ms", { c: "o" }]
      ]
    },
    {
      say: "`transform`, `opacity` కి flyover ఉంది. ఒకసారి గీసిన layer ని GPU జరుపుతుంది: 2 ms. JavaScript main thread busy గా ఉన్నా అది ఆగదు. ~~ `transform` and `opacity` get a flyover. The GPU just slides a layer that's already painted: 2 ms. It keeps going even when JavaScript has the main thread busy.",
      art: [
        ["arrow", 96, 118, 494, 118, { c: "g", bend: -80 }], ["text", 295, 44, "transform, opacity", { c: "g" }],
        ["text", 24, 352, "transform", { at: "left", c: "g" }], ["bar", 146, 332, 36, 42, "2", { c: "g" }]
      ]
    },
    {
      say: "ప్రతిదానికీ `will-change` పెట్టేయకండి. ఒక్కో layer phone GPU memory తింటుంది; ఎక్కువైతే మళ్ళీ కుదుపే. కదిలే ఒక్కదానికే, అవసరమైతేనే. ~~ Don't sprinkle `will-change` everywhere. Each layer eats the phone's GPU memory, and too many bring the jank back. Use it on the one moving thing, and only if it helps.",
      art: [
        ["box", 478, 328, 72, 40, { c: "o" }], ["box", 490, 340, 72, 40, { c: "o" }], ["box", 502, 352, 72, 40, { c: "o" }],
        ["text", 434, 354, "GPU memory", { at: "right", c: "o" }]
      ]
    },
    {
      say: "అదే phone లో మళ్ళీ record చేసి, ఎర్ర frames పోయాయా చూడండి. కదలిక వల్ల తల తిరిగేవాళ్ళ కోసం `prefers-reduced-motion` లో దాన్ని ఆపేయండి. ~~ Record again on that same phone and check the red frames are gone. Some people feel dizzy from motion, so switch it off under `prefers-reduced-motion`.",
      art: [
        ["tick", 212, 352, 42],
        ["icon", "phone", 50, 58, 72, { c: "g" }],
        ["text", 574, 44, "reduced motion", { at: "right", c: "b" }]
      ]
    }
  ],
  pts: [
    "Laptop లో “CPU 4× slowdown” మొదటి అంచనాకి చాలు, కానీ phone GPU ని అది చూపించదు. చివరి మాట నిజమైన సాధారణ phone దే. ~~ “CPU 4× slowdown” on a laptop is fine for a first guess, but it doesn't imitate a phone's GPU. A real, ordinary phone has the last word.",
    "120 Hz screen లో ఒక్కో frame కి 8.3 ms మాత్రమే. ~~ On a 120 Hz screen each frame gets only 8.3 ms.",
    "పెద్ద `blur()`, `box-shadow` ని animate చేస్తే paint ఖరీదు. Shadow ని ముందే వేరే layer లో గీసి, దాని `opacity` మాత్రమే మార్చండి. ~~ Animating a large `blur()` or `box-shadow` makes paint costly. Draw the shadow once on its own layer and change only its `opacity`.",
    "Trade-off: `transform: scale()` లోపలి text ని కూడా సాగదీస్తుంది. Height నిజంగా మారాలంటే **FLIP** పద్ధతి వాడండి, లేదా చిన్న భాగానికి layout ఖర్చు ఒప్పుకోండి. ~~ The trade-off: `transform: scale()` stretches the text inside too. When height really must change, use the **FLIP** technique, or accept the layout cost on a small area."
  ],
  code: "/* Before: layout and paint on every frame */\n.menu { left: -280px; transition: left .25s; }\n.menu.open { left: 0; }\n\n/* After: the GPU slides a finished layer */\n.menu { left: 0; transform: translateX(-100%);\n        transition: transform .25s; }\n.menu.open { transform: none; }\n\n@media (prefers-reduced-motion: reduce) {\n  .menu { transition: none; }\n}",
  trap: "“`will-change` పెడతాను” లేదా “`translateZ(0)` పెడితే సరిపోతుంది” అని మొదలుపెట్టకండి. `left` నే కదిలిస్తుంటే layout ఇంకా ప్రతి frame లో జరుగుతుంది. ~~ Don't open with “I'd add `will-change`” or “`translateZ(0)` fixes it”. If you're still moving `left`, layout still runs on every frame.",
  more: [
    ["You already use `transform` and it is still janky. What next?", "Recording లో చూస్తాను: చాలా పెద్ద layers, `backdrop-filter`, లేదా ప్రతి frame లో JavaScript `style` మారుస్తోందా. JS తో నడిచే animation అయితే పొడవైన task దాన్ని ఆపుతుంది; CSS లేదా Web Animations API కి మారుస్తాను. ~~ I'd look in the recording for huge layers, `backdrop-filter`, or JavaScript changing `style` each frame. If JS drives the animation, a long task will stall it, so I'd move it to CSS or the Web Animations API."],
    ["How can reading `offsetHeight` cause jank?", "Style మార్చిన వెంటనే `offsetHeight` అడిగితే browser అప్పటికప్పుడే layout చేయాలి. Loop లో అలా చేస్తే ప్రతిసారీ layout. ముందు అన్నీ చదివి, తర్వాత అన్నీ రాయాలి. ~~ Ask for `offsetHeight` right after changing a style and the browser must do layout on the spot. In a loop, that's a layout every time round. Do all the reads first, then all the writes."]
  ]
});
