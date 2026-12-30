/* దశ 5: Asynchronous JavaScript */
TJS.lesson({
  id: "callbacks", min: 7, t: "Sync vs Async & Callbacks", te: "“అయ్యాక ఫోన్ చెయ్యండి” అని number ఇచ్చి రావడం",
  steps: [
    {
      k: "concept", t: "Tailor దగ్గర కూర్చుంటారా?",
      b: [
        "Tailor కి బట్ట ఇచ్చారు. **Sync**: కుట్టేదాకా shop లోనే కూర్చోవడం. **Async**: number ఇచ్చి మీ పని చూసుకోవడం; అయ్యాక ఆయనే ఫోన్ చేస్తాడు.",
        "మీరు ఇచ్చిన ఆ phone number నే **callback**: “పని అయ్యాక ఈ function ని పిలువు”."
      ],
      viz: {
        code: "console.log('Order పెట్టాం');\nsetTimeout(() => {\n  console.log('Order వచ్చింది');\n}, 50);\nconsole.log('TV చూస్తున్నాం');",
        panels: [["me", "JavaScript (ఒక్కడే)", "stack"], ["br", "బయట జరుగుతున్నది"], ["out", "Console", "out"]],
        f: [
          [1, { me: ["log"], out: ["Order పెట్టాం"] }, "మామూలు line. వెంటనే run."],
          [2, { me: ["setTimeout"], br: ["⏱ 50ms timer"] }, "Timer ని browser కి అప్పగించాం. **ఆగలేదు.**"],
          [5, { me: ["log"], out: ["Order పెట్టాం", "TV చూస్తున్నాం"] }, "తరువాతి line వెంటనే run అయింది."],
          [0, { me: [] }, "JavaScript ఖాళీ. ఈ సమయంలో clicks, scroll అన్నీ పనిచేస్తాయి."],
          [3, { me: ["callback"], br: [], out: ["Order పెట్టాం", "TV చూస్తున్నాం", "Order వచ్చింది"] }, "Timer అయ్యాక callback run."]
        ]
      }
    },
    {
      k: "trade", t: "Sync ఎక్కడ, async ఎక్కడ?",
      table: [["", "Sync", "Async"], ["ఆగుతుందా", "అవును, తరువాతి line ఆగుతుంది", "లేదు"], ["దేనికి", "లెక్కలు, array methods", "Network, timers, files, user clicks"], ["ప్రమాదం", "ఎక్కువసేపు అయితే page freeze", "వరుస ఊహించినట్టు ఉండదు"]],
      warn: "“Callback” అంటే ఎప్పుడూ async కాదు. `[1,2].map(fn)` లో `fn` కూడా callback ఏ, కానీ sync: వెంటనే run అవుతుంది."
    },
    {
      k: "pitfall", t: "Callback hell",
      b: ["Login → orders → మొదటి order వివరాలు → delivery స్థితి. ఒక్కోటి ముందుదాని మీద ఆధారపడితే code కుడివైపుకి జారిపోతుంది."],
      code: "const api = (what, cb) => setTimeout(() => cb(null, what + ' ✓'), 5);\n\napi('login', (err, a) => {\n  if (err) return console.log(err);\n  console.log(a);\n  api('orders', (err, b) => {\n    if (err) return console.log(err);\n    console.log(b);\n    api('tracking', (err, c) => {\n      if (err) return console.log(err);\n      console.log(c);\n    });\n  });\n});",
      out: "login ✓\norders ✓\ntracking ✓",
      pts: [["చదవడం కష్టం", "లోపలికి లోపలికి వెళ్ళే nesting"], ["Errors", "ప్రతి మెట్టులో విడిగా చూడాలి. ఒక్కటి మర్చిపోతే నిశ్శబ్దం"], ["నమ్మకం", "వేరేవాళ్ళ code మీ callback ని రెండుసార్లు పిలిస్తే? Payment రెండుసార్లు!"]],
      real: ["Node.js పాత పద్ధతి", "`fs.readFile(path, (err, data) => …)`: ముందు error, తరువాత data. దీన్ని “error-first callback” అంటారు. ఇప్పుడు `fs/promises` ఉంది."]
    }
  ],
  quiz: [
    ["`setTimeout(fn, 0)` తర్వాత ఉన్న `console.log` ముందా, `fn` ముందా?", ["`fn`", "`console.log`"], 1, "0 అయినా callback ప్రస్తుత code మొత్తం అయ్యాకే."],
    ["`[1,2].forEach(cb)` async ఆ?", ["అవును", "కాదు"], 1, "Array methods sync."]
  ],
  qa: [
    [56, "Synchronous vs asynchronous functions?", "Sync function పని పూర్తయ్యే వరకు తరువాతి code ని ఆపుతుంది. Async function పనిని మొదలుపెట్టి వెంటనే తిరిగి వస్తుంది; ఫలితం callback, Promise ద్వారా తరువాత వస్తుంది. Network, timers, I/O async; CPU లెక్కలు sync."],
    [57, "How do callbacks work in asynchronous code?", "Async API కి function ఇస్తాం; పని అయ్యాక event loop దాన్ని queue నుండి stack కి తెచ్చి run చేస్తుంది. సమస్యలు: nesting (callback hell), ప్రతి చోటా error handling, ఎన్నిసార్లు పిలుస్తారో హామీ లేకపోవడం. పరిష్కారం Promises, async/await."]
  ]
});

TJS.lesson({
  id: "event-loop", min: 12, t: "Event Loop", te: "ఒక్క వంటవాడు, వంద orders",
  steps: [
    {
      k: "concept", t: "ఒక్క వంటవాడు ఎలా నెట్టుకొస్తాడు?",
      b: [
        "JavaScript కి **ఒక్క చెయ్యి** మాత్రమే (single thread). అయినా timers, downloads, clicks అన్నీ ఒకేసారి జరుగుతున్నట్టు ఎలా కనిపిస్తాయి?",
        "హోటల్ లో ఒక వంటవాడు. బియ్యం cooker లో పెట్టి దాని ముందు నిలబడడు; వేరే పని చేస్తాడు. Whistle వస్తే చూస్తాడు. Cooker = browser, whistle = queue."
      ],
      viz: {
        nodes: [["stack", "Call Stack", "👨‍🍳 ఇప్పుడు చేస్తున్నది", 22, 22], ["web", "Web APIs", "⏱ timer, fetch", 78, 12], ["micro", "Microtask Queue", "⭐ promises", 78, 50], ["task", "Task Queue", "🎫 timers, clicks", 78, 88], ["loop", "Event Loop", "🔁 supervisor", 22, 72]],
        tall: true,
        f: [
          ["@stack", { stack: "మన code" }, "**Call stack**: ఇప్పుడు run అవుతున్న code. ఒకసారి ఒకటే."],
          ["stack>web:setTimeout, fetch", { stack: null, web: "పని జరుగుతోంది" }, "ఎక్కువ సమయం పట్టే పనిని browser కి అప్పగిస్తుంది."],
          ["web>micro:fetch అయింది", { web: null, micro: "1" }, "Promise పనులు **VIP వరుస** (microtask) లో చేరుతాయి."],
          ["web>task:timer అయింది", { task: "1" }, "Timers, clicks మామూలు వరుస (task) లో."],
          ["loop>stack:ఖాళీనా?", { loop: "చూస్తోంది" }, "Event loop ఎప్పుడూ అడిగేది ఒకటే: “stack ఖాళీనా?”"],
          ["micro>stack:VIP అందరూ ముందు", { micro: "0", stack: "microtask" }, "ఖాళీ అయితే microtasks **అన్నీ** అయిపోవాలి."],
          ["task>stack:ఒక్కటి మాత్రమే", { task: "0", stack: "task" }, "తరువాత task **ఒక్కటి**. మళ్ళీ మొదటి నుండి."]
        ]
      }
    },
    {
      k: "how", t: "ఏ వరుసలో print అవుతుంది?",
      b: ["Interview లో అత్యంత ప్రసిద్ధ ప్రశ్న. ముందు మీరే ఊహించండి, తరువాత play చేయండి."],
      viz: {
        code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
        panels: [["st", "Call Stack", "stack"], ["mi", "⭐ Microtasks", "queue"], ["ta", "🎫 Tasks", "queue"], ["out", "Console", "out"]], cols: 2,
        f: [
          [1, { st: ["log('A')"], out: ["A"] }, "Sync. వెంటనే."],
          [2, { st: ["setTimeout"], ta: ["log B"] }, "0ms అయినా callback **task queue** లోకి వెళ్తుంది, వెంటనే run కాదు."],
          [3, { st: [".then"], mi: ["log C"] }, "Promise ఇప్పటికే పూర్తయింది; `.then` callback **microtask queue** లోకి."],
          [4, { st: ["log('D')"], out: ["A", "D"] }, "ఇదీ sync. ముందు మన code మొత్తం అయిపోవాలి."],
          [0, { st: [] }, "Stack ఖాళీ. Event loop: “ముందు VIP లు!”"],
          [3, { st: ["log C"], mi: [], out: ["A", "D", "C"] }, "Microtask ముందు. Timer ముందే వరుసలో చేరినా సరే."],
          [2, { st: ["log B"], ta: [], out: ["A", "D", "C", "B"] }, "చివరికి timer. **A D C B.**"],
          [0, { st: [] }, "నియమం: **Sync → అన్ని microtasks → ఒక task → మళ్ళీ అన్ని microtasks …**"]
        ]
      }
    },
    {
      k: "example", t: "కొంచెం కఠినం: await తో",
      code: "async function pay() {\n  console.log(2);\n  await null;            // ఇక్కడ ఆగి, మిగతాది microtask అవుతుంది\n  console.log(5);\n}\nconsole.log(1);\nsetTimeout(() => {\n  console.log(7);\n  Promise.resolve().then(() => console.log(8));\n}, 0);\nsetTimeout(() => console.log(9), 0);\npay();\nPromise.resolve().then(() => console.log(6));\nconsole.log(3);\nqueueMicrotask(() => {});\nconsole.log(4);",
      out: "1\n2\n3\n4\n5\n6\n7\n8\n9",
      b: ["`pay()` లోపల `await` వరకు **sync** గా నడుస్తుంది (2). `await` తర్వాతి భాగం microtask (5). 7 తర్వాత 8 వచ్చింది చూడండి: ప్రతి task అయ్యాక microtasks అన్నీ అయిపోవాలి, అప్పుడే 9."]
    },
    {
      k: "pitfall", t: "Event loop ని ఆపేస్తే page చచ్చిపోతుంది",
      b: ["Stack ఖాళీ కాకపోతే event loop కి అవకాశం రాదు. Click, scroll, animation ఏవీ పనిచేయవు. “Page not responding” అంటే ఇదే."],
      code: "const start = Date.now();\nsetTimeout(() => {\n  const late = Date.now() - start;\n  console.log(late >= 100 ? 'timer ఆలస్యంగా వచ్చింది' : 'సమయానికి');\n}, 10);\n\nwhile (Date.now() - start < 100) {}   // 100ms stack ని పట్టుకున్నాం\nconsole.log('loop అయింది');",
      out: "loop అయింది\ntimer ఆలస్యంగా వచ్చింది",
      pts: [["`setTimeout(fn, 10)`", "“10ms కి” కాదు, “**కనీసం** 10ms తర్వాత”"], ["పెద్ద పని", "ముక్కలుగా చేయండి లేదా Web Worker కి ఇవ్వండి"], ["అనంత microtasks", "`.then` లోపల `.then` ఆగకుండా వేస్తే కూడా page freeze. Tasks కి వంతే రాదు"]],
      real: ["పెద్ద list filter", "50,000 products ని ప్రతి అక్షరం type చేసినప్పుడు filter చేస్తే typing ఆగి ఆగి వస్తుంది. కారణం network కాదు; stack ఖాళీ లేకపోవడం."]
    },
    {
      k: "trade", t: "Node.js లో రెండు అదనపు పాత్రలు",
      b: ["Node లో `process.nextTick`, `setImmediate` కూడా ఉన్నాయి. Browser లో ఇవి లేవు."],
      table: [
        ["", "ఎప్పుడు run అవుతుంది"],
        ["`process.nextTick(fn)`", "ప్రస్తుత పని అవగానే, Promise microtasks కంటే కూడా ముందు (CommonJS లో)"],
        ["`Promise.then` / `queueMicrotask`", "nextTick queue తర్వాత"],
        ["`setTimeout(fn, 0)`", "Timers దశలో, కనీసం ~1ms"],
        ["`setImmediate(fn)`", "I/O తర్వాతి “check” దశలో"]
      ],
      code: "const fs = require('fs');\nfs.readFile(__filename, () => {      // I/O callback లోపల\n  setTimeout(() => console.log('timeout'), 0);\n  setImmediate(() => console.log('immediate'));\n  Promise.resolve().then(() => console.log('promise'));\n  process.nextTick(() => console.log('nextTick'));\n});\n// nextTick → promise → immediate → timeout",
      nv: true,
      warn: "I/O callback బయట `setTimeout(0)`, `setImmediate` లో ఏది ముందో హామీ లేదు. I/O లోపల అయితే `setImmediate` ఎప్పుడూ ముందు."
    }
  ],
  quiz: [
    ["ఏది ముందు: `setTimeout(…, 0)` లేక `Promise.resolve().then(…)`?", ["setTimeout", "Promise"], 1, "Microtasks కి ప్రాధాన్యం."],
    ["ఒక task అయ్యాక, తరువాతి task కి ముందు?", ["ఏమీ జరగదు", "Microtasks అన్నీ అయిపోతాయి"], 1, "ప్రతి task తర్వాత microtask queue ఖాళీ చేస్తుంది."],
    ["`setTimeout(fn, 100)` అంటే?", ["సరిగ్గా 100ms కి", "కనీసం 100ms తర్వాత"], 1, "Stack ఖాళీ లేకపోతే ఇంకా ఆలస్యం."],
    ["Output?", ["1 2 3", "1 3 2"], 1, "`then` callback microtask; sync `3` ముందు.", "console.log(1);\nPromise.resolve().then(() => console.log(2));\nconsole.log(3);"]
  ],
  qa: [
    [55, "Explain the event loop.", "JavaScript single-threaded: ఒక call stack. Async పనులు browser/Node APIs చేస్తాయి; పూర్తయ్యాక callbacks queues లో చేరుతాయి. Event loop: stack ఖాళీ అయ్యాక అన్ని microtasks (promises) run చేసి, (browser లో అవసరమైతే render చేసి), ఒక task (timer, click) తీసుకుంటుంది. మళ్ళీ అదే చక్రం."],
    [65, "What is the microtask queue?", "Promise callbacks (`then/catch/finally`, `await` తర్వాతి భాగం), `queueMicrotask`, `MutationObserver` కి ప్రత్యేక queue. ప్రస్తుత code అవగానే, తరువాతి task మరియు render కి ముందు పూర్తిగా ఖాళీ అవుతుంది. ఆగకుండా microtasks వేస్తే page freeze అవుతుంది."],
    [66, "setTimeout vs setImmediate vs process.nextTick?", "`nextTick`: ప్రస్తుత operation అవగానే, promises కంటే ముందు. `setImmediate`: event loop check దశలో. `setTimeout(0)`: timers దశలో, కనీసం ~1ms. I/O callback లోపల immediate, timeout కంటే ముందు; బయట వరుసకి హామీ లేదు. మొదటి రెండూ Node మాత్రమే."]
  ]
});

TJS.lesson({
  id: "promises", min: 10, t: "Promises", te: "“ఇస్తాను” అని రాసిచ్చిన చీటీ",
  steps: [
    {
      k: "concept", t: "Food court token",
      b: [
        "Biryani order చేస్తే వెంటనే biryani రాదు; **token** వస్తుంది. దాని స్థితి మూడింటిలో ఒకటి: తయారవుతోంది, సిద్ధం, లేదా “sorry, అయిపోయింది”.",
        "**Promise** ఆ token. ఒకసారి ఫలితం తేలిందంటే మళ్ళీ మారదు."
      ],
      viz: {
        nodes: [["p", "pending", "⏳ తయారవుతోంది", 18, 50], ["f", "fulfilled", "✅ విలువ ఉంది", 62, 20], ["r", "rejected", "❌ కారణం ఉంది", 62, 80], ["t", ".then()", "తినండి", 90, 20], ["c", ".catch()", "వేరేది చూడండి", 90, 80]],
        f: [
          ["@p", { p: "Token #42" }, "`new Promise(…)`: మొదట ఎప్పుడూ **pending**."],
          ["p>f:resolve('Biryani')", { p: null, f: "+Biryani" }, "పని విజయవంతం: `resolve(విలువ)`."],
          ["f>t:విలువ ఇస్తుంది", { t: "+Biryani" }, "`.then` లోని function కి ఆ విలువ వెళ్తుంది."],
          ["p>r:reject(error)", { f: null, t: null, r: "!Stock లేదు" }, "లేదా విఫలం: `reject(కారణం)`."],
          ["r>c:కారణం ఇస్తుంది", { c: "!Stock లేదు" }, "`.catch` కి వెళ్తుంది. రెండూ ఎప్పుడూ జరగవు, ఒక్కటే."]
        ]
      }
    },
    {
      k: "how", t: "Chain: ఒకరి తర్వాత ఒకరికి baton",
      b: ["`.then` ఎప్పుడూ **కొత్త promise** ఇస్తుంది. లోపల `return` చేసినది తరువాతి `.then` కి చేరుతుంది. మధ్యలో ఎక్కడ error వచ్చినా నేరుగా `.catch` కి దూకుతుంది."],
      viz: {
        code: "Promise.resolve(100)\n  .then(x => x * 2)\n  .then(x => { throw new Error('Card fail'); })\n  .then(x => console.log('ఇది run కాదు'))\n  .catch(e => { console.log(e.message); return 'UPI'; })\n  .then(way => console.log(way + ' తో కట్టాం'))\n  .finally(() => console.log('Loader ఆపు'));",
        panels: [["v", "చేతికి వచ్చింది"], ["out", "Console", "out"]], cols: 1,
        f: [
          [1, { v: ["✅ 100"] }, "ఇప్పటికే పూర్తయిన promise."],
          [2, { v: ["✅ 200"] }, "`return` విలువ తరువాతి వారికి."],
          [3, { v: ["!❌ Error: Card fail"] }, "Error throw చేస్తే promise **rejected** అవుతుంది."],
          [4, { v: ["!❌ Error: Card fail … దాటేసింది"] }, "Rejected కాబట్టి ఈ `.then` ని దాటేస్తుంది."],
          [5, { v: ["✅ 'UPI'"], out: ["Card fail"] }, "`.catch` పట్టుకుంది. అది విలువ return చేస్తే chain **మళ్ళీ బాగుపడుతుంది**."],
          [6, { out: ["Card fail", "UPI తో కట్టాం"] }, "మామూలుగా కొనసాగింది."],
          [7, { out: ["Card fail", "UPI తో కట్టాం", "Loader ఆపు"] }, "`finally`: ఏమైనా సరే చివర run అవుతుంది."]
        ]
      },
      warn: "`.then` లోపల `return` మర్చిపోవడం అత్యంత సాధారణ తప్పు. తరువాతి `.then` కి `undefined` వస్తుంది, ఆగకుండా వెళ్ళిపోతుంది."
    },
    {
      k: "example", t: "పాత callback ని promise గా మార్చడం",
      code: "const wait = (ms, value) =>\n  new Promise(resolve => setTimeout(() => resolve(value), ms));\n\nwait(20, 'చాయ్ సిద్ధం').then(console.log);\nconsole.log('ఎదురుచూస్తున్నాం…');",
      out: "ఎదురుచూస్తున్నాం…\nచాయ్ సిద్ధం",
      real: ["UPI payment", "“Processing…” (pending) → “Success” (fulfilled) లేదా “Failed” (rejected). మీ screen లోని మూడు స్థితులు promise లోని మూడు స్థితులకి సరిగ్గా సరిపోతాయి: loader, ఫలితం, error message."],
      tip: "`fetch` లాంటివి ఇప్పటికే promise ఇస్తాయి. వాటిని మళ్ళీ `new Promise` లో చుట్టకండి."
    },
    {
      k: "trade", t: "Promise vs callback",
      table: [["", "Callback", "Promise"], ["వరుస పనులు", "లోపలికి nesting", "`.then().then()`"], ["Errors", "ప్రతి చోటా", "చివర ఒక్క `.catch`"], ["ఎన్నిసార్లు పిలుస్తారు", "హామీ లేదు", "ఒక్కసారే settle అవుతుంది"], ["కలిపి ఆగడం", "Counter చేత్తో", "`Promise.all`"], ["చాలాసార్లు జరిగే events", "సరైనది", "సరిపోదు"]]
    }
  ],
  quiz: [
    ["`resolve(1); reject('x'); resolve(2);` వరుసగా పిలిస్తే?", ["1", "'x' తో reject", "2"], 0, "మొదటిదే లెక్క. తరువాత మారదు."],
    ["`.catch` ఒక విలువ return చేస్తే తరువాతి `.then`?", ["Run అవుతుంది", "Run కాదు"], 0, "Chain బాగుపడుతుంది."],
    ["`new Promise(fn)` లోని `fn` ఎప్పుడు run అవుతుంది?", ["వెంటనే, sync గా", "Microtask లో"], 0, "Executor వెంటనే run. `.then` callback మాత్రమే microtask."]
  ],
  qa: [
    [58, "What are Promises?", "ఇంకా రాని async ఫలితానికి ప్రతినిధిగా ఉండే object. `then` విలువకి, `catch` error కి, `finally` రెండింటికీ. `then` కొత్త promise ఇస్తుంది కాబట్టి chain చేయవచ్చు. Callback nesting, చెల్లాచెదురు error handling సమస్యల్ని తీరుస్తుంది."],
    [59, "What are the states of a Promise?", "`pending` (మొదట), `fulfilled` (`resolve` తో, విలువ ఉంటుంది), `rejected` (`reject`/throw తో, కారణం ఉంటుంది). చివరి రెండింటిని “settled” అంటారు; ఒకసారి settle అయితే మారదు."],
    [60, "Pros and cons of Promises over callbacks?", "లాభాలు: chain, ఒకేచోట errors, ఒక్కసారే settle హామీ, `Promise.all` లాంటి కలయిక, async/await. పరిమితులు: నేరుగా cancel చేయలేం (`AbortController` కావాలి), ఒక్క విలువే ఇస్తుంది (పదేపదే events కి సరిపోదు), `catch` మర్చిపోతే unhandled rejection."]
  ]
});

TJS.lesson({
  id: "promise-combinators", min: 7, t: "Promise.all & Friends", te: "నలుగురు పనివాళ్ళకి ఒకేసారి పని అప్పగించడం",
  steps: [
    {
      k: "concept", t: "ఒకేసారి పంపితే ఎంత ఆదా?",
      b: ["పెళ్ళి పనులు: పూలు (2 గంటలు), వంట (3), mike set (1). ఒకరి తర్వాత ఒకటి అయితే 6 గంటలు. ముగ్గురికి ఒకేసారి చెబితే 3 గంటలు. కింద button నొక్కి నాలుగు పద్ధతుల తేడా చూడండి."],
      lab: "combinators"
    },
    {
      k: "example", t: "నాలుగు పద్ధతులు ఒకే data మీద",
      code: "const ok = (v, ms) => new Promise(r => setTimeout(r, ms, v));\nconst bad = (m, ms) => new Promise((_, j) => setTimeout(j, ms, new Error(m)));\nconst jobs = () => [ok('పూలు', 20), bad('వంట fail', 30), ok('mike', 10)];\n\n(async () => {\n  await Promise.all(jobs()).catch(e => console.log('all:', e.message));\n\n  const r = await Promise.allSettled(jobs());\n  console.log('allSettled:', r.map(x => x.status).join(', '));\n\n  console.log('race:', await Promise.race(jobs()));\n  console.log('any:', await Promise.any(jobs()));\n})();",
      out: "all: వంట fail\nallSettled: fulfilled, rejected, fulfilled\nrace: mike\nany: mike",
      table: [
        ["", "ఎప్పుడు పూర్తవుతుంది", "ఒకటి fail అయితే"],
        ["`all`", "అందరూ విజయం", "వెంటనే reject"],
        ["`allSettled`", "అందరూ ముగిసాక", "పట్టించుకోదు, ప్రతి స్థితి ఇస్తుంది"],
        ["`race`", "మొదట **ముగిసినది**", "అది మొదట fail అయితే reject"],
        ["`any`", "మొదట **గెలిచినది**", "అందరూ fail అయితేనే reject"]
      ]
    },
    {
      k: "real", t: "ఏ app లో ఏది?",
      pts: [
        ["Checkout page → `all`", "Address, cart, payment methods: మూడూ లేకపోతే page అర్థరహితం"],
        ["Home dashboard → `allSettled`", "Offers రాకపోయినా orders చూపించాలి"],
        ["Timeout → `race`", "API లేదా 5 సెకన్ల timer: ఏది ముందైతే అది"],
        ["Mirror servers → `any`", "ఏ server ముందు జవాబిస్తే అది చాలు"]
      ],
      code: "const slowApi = new Promise(r => setTimeout(r, 100, 'data'));\nconst timeout = ms => new Promise((_, rej) =>\n  setTimeout(() => rej(new Error('ఎక్కువ సమయం పట్టింది')), ms));\n\nPromise.race([slowApi, timeout(20)])\n  .then(console.log, e => console.log(e.message));",
      out: "ఎక్కువ సమయం పట్టింది",
      real: ["Bank app home", "Balance, offers, statement మూడు వేరు requests. Offers server పడిపోతే balance కూడా దాచేస్తే users భయపడతారు. `allSettled` వాడితే వచ్చినవి చూపించవచ్చు."],
      warn: "`Promise.all` reject అయినా **మిగతా requests ఆగవు**; ఫలితం మాత్రమే పారేస్తుంది. నిజంగా ఆపాలంటే `AbortController`. Fetch కి సులభమైన timeout: `AbortSignal.timeout(5000)`."
    }
  ],
  quiz: [
    ["5 widgets, ఏది fail అయినా మిగతావి చూపించాలి?", ["`all`", "`allSettled`", "`race`"], 1, "ప్రతి దాని స్థితి విడిగా వస్తుంది."],
    ["`Promise.all([])` ఏమిస్తుంది?", ["ఎప్పటికీ pending", "వెంటనే `[]`"], 1, "ఆగాల్సినవి లేవు కాబట్టి వెంటనే."],
    ["`all` ఫలితాల వరుస?", ["ముందు ముగిసిన వరుస", "ఇచ్చిన వరుస"], 1, "ఎవరు ముందు వచ్చినా array వరుస మారదు."]
  ],
  qa: [
    [61, "What is Promise.all() used for?", "ఒకదానిమీద ఒకటి ఆధారపడని async పనులను ఒకేసారి నడిపి, అన్నీ విజయవంతమయ్యాక ఇచ్చిన వరుసలోనే ఫలితాల array ఇస్తుంది. ఒక్కటి reject అయినా వెంటనే reject. Checkout కి కావలసిన అన్ని data ని ఒకేసారి తేవడం లాంటి వాటికి."],
    [62, "Promise.all() vs Promise.allSettled()?", "`all`: అన్నీ కావాలి; ఒకటి fail → మొత్తం reject. `allSettled`: ఎప్పుడూ reject కాదు; ప్రతి దానికి `{ status: 'fulfilled', value }` లేదా `{ status: 'rejected', reason }`. భాగాలుగా చూపించగల dashboard కి రెండోది."]
  ]
});

TJS.lesson({
  id: "async-await", min: 9, t: "async / await", te: "Async code ని కథలా పై నుండి కిందికి చదవడం",
  steps: [
    {
      k: "concept", t: "`await` = ఇక్కడ ఆగు, కానీ దారి ఆపకు",
      b: [
        "`async` function ఎప్పుడూ promise ఇస్తుంది. `await` ఆ function ని **మాత్రమే** ఆపుతుంది; page మొత్తాన్ని కాదు.",
        "Doctor దగ్గర token తీసుకుని పక్కన కూర్చున్నారు. మీరు ఆగారు; clinic ఆగలేదు."
      ],
      viz: {
        code: "const get = v => new Promise(r => setTimeout(r, 20, v));\n\nasync function load() {\n  console.log('loader చూపు');\n  const user = await get('రవి');\n  console.log(user);\n}\nload();\nconsole.log('page ఇంకా పనిచేస్తోంది');",
        panels: [["st", "Call Stack", "stack"], ["wait", "పక్కన ఆగి ఉన్నవి"], ["out", "Console", "out"]],
        f: [
          [8, { st: ["load()"] }, "`load` ని పిలిచాం."],
          [4, { out: ["loader చూపు"] }, "`await` వరకు మామూలుగా, sync గా నడుస్తుంది."],
          [5, { st: [], wait: ["⏸ load (line 5)"] }, "`await`: function **stack నుండి దిగి** పక్కన కూర్చుంది."],
          [9, { st: ["log"], out: ["loader చూపు", "page ఇంకా పనిచేస్తోంది"] }, "బయటి code కొనసాగింది. ఇదే అసలు రహస్యం."],
          [0, { st: [] }, "20ms గడిచాయి; promise fulfilled."],
          [5, { st: ["load() కొనసాగింపు"], wait: [] }, "ఆగిన చోటికే తిరిగి వచ్చింది. `user = 'రవి'`."],
          [6, { out: ["loader చూపు", "page ఇంకా పనిచేస్తోంది", "రవి"] }, "పూర్తయింది."]
        ]
      }
    },
    {
      k: "pitfall", t: "వరుసగా vs ఒకేసారి",
      b: ["ఆధారం లేని పనులని ఒకదాని తర్వాత ఒకటి `await` చేయడం వల్ల app అనవసరంగా నెమ్మదిస్తుంది."],
      code: "const get = (v, ms = 50) => new Promise(r => setTimeout(r, ms, v));\nconst time = async (name, fn) => {\n  const t = Date.now(); await fn();\n  console.log(name, Date.now() - t < 90 ? 'వేగం' : 'నెమ్మది');\n};\n(async () => {\n  await time('ఒకదాని తర్వాత ఒకటి:', async () => {\n    const a = await get('user');\n    const b = await get('offers');\n  });\n  await time('ఒకేసారి:', async () => {\n    const [a, b] = await Promise.all([get('user'), get('offers')]);\n  });\n})();",
      out: "ఒకదాని తర్వాత ఒకటి: నెమ్మది\nఒకేసారి: వేగం",
      warn: "`arr.forEach(async x => await save(x))` ఆగదు! `forEach` promise ని పట్టించుకోదు. వరుసగా కావాలంటే `for...of`, ఒకేసారి కావాలంటే `Promise.all(arr.map(save))`.",
      real: ["AI రాసిన code లో కూడా", "ఆధారం లేని API calls ని వరుసగా `await` చేయడం AI tools ఇచ్చే code లో తరచు కనిపిస్తుంది. పనిచేస్తుంది, కానీ page రెండు రెట్లు నెమ్మది. చూసే కన్ను మీకు ఉండాలి."]
    },
    {
      k: "how", t: "Errors: మళ్ళీ మామూలు try/catch",
      code: "const fakeFetch = async ok => ({\n  ok, status: ok ? 200 : 500, json: async () => ({ total: 450 })\n});\n\nasync function loadBill(ok) {\n  try {\n    const res = await fakeFetch(ok);\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    const bill = await res.json();\n    console.log('Bill:', bill.total);\n  } catch (e) {\n    console.log('మళ్ళీ ప్రయత్నించండి.', e.message);\n  } finally {\n    console.log('loader దాచు');\n  }\n}\n(async () => { await loadBill(true); await loadBill(false); })();",
      out: "Bill: 450\nloader దాచు\nమళ్ళీ ప్రయత్నించండి. HTTP 500\nloader దాచు",
      warn: "`await` మర్చిపోతే `try/catch` ఆ error ని పట్టుకోలేదు: `try { save(); }` లో `save` promise తర్వాత reject అయ్యేసరికి try ఎప్పుడో అయిపోయింది."
    }
  ],
  quiz: [
    ["`async function f() { return 5 }`. `f()` ఏమిస్తుంది?", ["5", "5 తో fulfilled Promise"], 1, "`async` ఎప్పుడూ promise లో చుడుతుంది."],
    ["`await` page మొత్తాన్ని ఆపుతుందా?", ["అవును", "కాదు, ఆ function ని మాత్రమే"], 1, "Stack ఖాళీ అవుతుంది; event loop కొనసాగుతుంది."],
    ["10 files ని ఒకేసారి save చేసి, అన్నీ అయ్యాక “Done” చూపాలి?", ["`forEach(async …)`", "`await Promise.all(files.map(save))`"], 1, "`forEach` ఆగదు."]
  ],
  qa: [
    [63, "What is async/await and how does it simplify async code?", "`async` function promise ఇస్తుంది; `await` promise settle అయ్యేవరకు ఆ function ని ఆపి విలువ ఇస్తుంది (reject అయితే throw). `.then` గొలుసు బదులు పై నుండి కిందికి చదివే code, మామూలు `try/catch`, loops. లోపల promises, microtasks ఏ."],
    [64, "How do you handle errors in asynchronous operations?", "async/await: `try/catch/finally`. Promise: `.catch()`. Callback: error-first. `fetch` HTTP 404/500 కి reject చేయదు; `res.ok` చూడాలి. చివరి రక్షణగా `unhandledrejection` event తో log చేయండి. తాత్కాలిక లోపాలకి retry + backoff."]
  ]
});

TJS.lesson({
  id: "errors", min: 8, t: "Error Handling", te: "తప్పు జరుగుతుంది; అప్పుడు మీ app ఏం చెబుతుంది?",
  steps: [
    {
      k: "concept", t: "Fuse పేలితే ఇల్లు కాలదు",
      b: ["ఒక గదిలో short circuit అయితే fuse ఆ line ని మాత్రమే ఆపుతుంది. **try/catch** మీ code కి fuse. లేకపోతే ఒక్క error మిగతా script మొత్తాన్ని ఆపేస్తుంది."],
      viz: {
        code: "function pay(amount) {\n  if (amount <= 0) throw new Error('తప్పు amount');\n  return 'OK';\n}\nfunction checkout(a) {\n  return pay(a);\n}\ntry {\n  checkout(-5);\n  console.log('ఇక్కడికి రాదు');\n} catch (e) {\n  console.log(e.message);\n} finally {\n  console.log('button మళ్ళీ on');\n}",
        panels: [["st", "Call Stack", "stack"], ["er", "గాలిలో ఉన్న error"], ["out", "Console", "out"]],
        f: [
          [9, { st: ["try block", "checkout(-5)"] }, "`try` లోపల పని మొదలు."],
          [6, { st: ["try block", "checkout(-5)", "pay(-5)"] }, "లోపలికి వెళ్ళాం."],
          [2, { er: ["!Error: తప్పు amount"] }, "**throw!** ఇక మామూలు దారి లేదు. పట్టుకునేవారి కోసం వెతుకుతుంది."],
          [6, { st: ["try block", "checkout(-5)"] }, "`pay` లో catch లేదు; బయటికి విసిరేసింది."],
          [9, { st: ["try block"] }, "`checkout` లో కూడా లేదు. ఇదే **error propagation**."],
          [12, { st: ["catch"], er: [], out: ["తప్పు amount"] }, "ఇక్కడ `catch` ఉంది. పట్టుకుంది. Line 10 దాటేసింది."],
          [14, { st: ["finally"], out: ["తప్పు amount", "button మళ్ళీ on"] }, "`finally`: విజయమైనా, విఫలమైనా run."]
        ]
      }
    },
    {
      k: "how", t: "Error రకాలు: పేరే సగం సమాధానం",
      table: [
        ["Error", "అర్థం", "ఉదాహరణ"],
        ["`ReferenceError`", "ఆ పేరు గల variable లేదు", "`totl` (spelling)"],
        ["`TypeError`", "విలువ ఉంది, కానీ అలా వాడలేం", "`undefined.name`, `x is not a function`"],
        ["`SyntaxError`", "Code రాసిన తీరే తప్పు", "Bracket మర్చిపోవడం, చెడ్డ JSON"],
        ["`RangeError`", "హద్దు దాటింది", "అనంత recursion, `new Array(-1)`"],
        ["`URIError`", "URL decode తప్పు", "`decodeURIComponent('%')`"],
        ["`AggregateError`", "చాలా errors కలిపి", "`Promise.any` అన్నీ fail"]
      ],
      code: "const tries = [() => totl, () => undefined.name, () => JSON.parse('{x}'), () => new Array(-1)];\nfor (const t of tries) {\n  try { t(); } catch (e) { console.log(e.name); }\n}",
      out: "ReferenceError\nTypeError\nSyntaxError\nRangeError"
    },
    {
      k: "example", t: "సొంత error: ఏం చేయాలో చెప్పే error",
      code: "class PaymentError extends Error {\n  constructor(message, { code, cause } = {}) {\n    super(message, { cause });\n    this.name = 'PaymentError';\n    this.code = code;\n  }\n}\nfunction charge() {\n  try { JSON.parse('bank నుండి చెత్త'); }\n  catch (e) { throw new PaymentError('Bank స్పందన తప్పు', { code: 'BANK_BAD', cause: e }); }\n}\ntry { charge(); }\ncatch (e) {\n  if (e instanceof PaymentError) console.log(e.code, '|', e.message, '|', e.cause.name);\n  else throw e;      // నాకు తెలియనిది; పైవాళ్ళకి వదిలేస్తా\n}",
      out: "BANK_BAD | Bank స్పందన తప్పు | SyntaxError",
      real: ["User కి ఏం చూపించాలి?", "`BALANCE_LOW` అయితే “వేరే account ఎంచుకోండి”. `NETWORK` అయితే “మళ్ళీ ప్రయత్నించు” button. ఒకే “Something went wrong” బదులు, సొంత error `code` ఉంటే సరైన దారి చూపించవచ్చు."]
    },
    {
      k: "pitfall", t: "Error ని మింగేయకండి",
      pts: [
        ["ఖాళీ `catch {}`", "తప్పు జరిగినా ఎవరికీ తెలియదు. కనీసం log చేయండి"],
        ["`throw 'text'`", "Stack trace ఉండదు. ఎప్పుడూ `throw new Error(…)`"],
        ["ప్రతి line కి try", "పనికొచ్చే నిర్ణయం తీసుకోగల చోటే పట్టుకోండి"],
        ["`finally` లో `return`", "అసలు error, విలువ రెండూ పోతాయి"]
      ],
      code: "function f() {\n  try { throw new Error('ముఖ్యమైన error'); }\n  finally { return 'అంతా బాగుంది'; }   // error మాయం!\n}\nconsole.log(f());",
      out: "అంతా బాగుంది"
    }
  ],
  quiz: [
    ["`const u = undefined; u.name` ఏ error?", ["ReferenceError", "TypeError"], 1, "Variable ఉంది; దాని విలువని అలా వాడలేం."],
    ["`try` లో `return` ఉన్నా `finally` run అవుతుందా?", ["అవును", "కాదు"], 0, "ఎప్పుడూ run అవుతుంది."],
    ["`try { setTimeout(() => { throw new Error() }, 0) } catch {}` పట్టుకుంటుందా?", ["అవును", "కాదు"], 1, "Callback run అయ్యేసరికి `try` ఎప్పుడో అయిపోయింది."]
  ],
  qa: [
    [131, "What types of errors exist in JavaScript?", "Syntax errors (parse దశ), runtime errors (`ReferenceError`, `TypeError`, `RangeError`, `URIError`, `EvalError`, `AggregateError`), logical errors (error రాదు, జవాబు తప్పు: వీటినే పట్టుకోవడం కష్టం)."],
    [132, "How do you use try...catch?", "Fail కావచ్చనుకున్న code `try` లో; `catch (e)` లో `e.name`, `e.message`, `e.stack`. Sync errors, `await` చేసిన rejections మాత్రమే పట్టుకుంటుంది; తరువాత run అయ్యే callbacks లోనివి కాదు."],
    [133, "What is the finally block for?", "విజయం, విఫలం, `return` ఏదైనా సరే run అవుతుంది. Cleanup కి: loader దాచడం, connection మూసేయడం, button మళ్ళీ enable చేయడం. అందులో `return` రాయకండి; అసలు error ని కప్పేస్తుంది."],
    [134, "How do you create custom errors?", "`class MyError extends Error { constructor(msg, opts) { super(msg, opts); this.name = 'MyError'; } }`. `code` లాంటి అదనపు data చేర్చండి, అసలు కారణాన్ని `cause` లో పెట్టండి, `instanceof` తో గుర్తించండి."],
    [135, "What is error propagation?", "Throw అయిన error ని ప్రస్తుత function పట్టుకోకపోతే, పిలిచిన function కి, అక్కడి నుండి పైకి వెళ్తూ `catch` దొరికే వరకు ప్రయాణిస్తుంది. ఎక్కడా లేకపోతే global error (`window.onerror`), Node లో process ఆగిపోతుంది. తెలియని errors ని `throw e` తో మళ్ళీ పైకి పంపండి."]
  ]
});
