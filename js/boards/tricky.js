TJS.board({
  id: "event-loop", group: "tricky", lv: "mid", star: true,
  q: "Explain Event Loop with microtasks vs macrotasks",
  te: "Event loop అంటే ఏమిటి? Microtasks, macrotasks లో ఏది ముందు నడుస్తుంది?",
  lessons: ["event-loop", "promises"],
  short: "JavaScript ఒకసారి ఒక్క పనే చేస్తుంది. చేతిలో పని (call stack) అయిపోగానే, event loop ముందు microtasks (promises) **అన్నీ** ఖాళీ చేస్తుంది, తర్వాత macrotasks (`setTimeout`, clicks) నుండి **ఒక్కటే** తీసుకుంటుంది. ~~ JavaScript does one thing at a time. When the call stack is empty, the event loop first runs **all** the microtasks (promises), then takes just **one** macrotask (`setTimeout`, clicks).",
  steps: [
    {
      say: "Hotel లో ఒక్కడే వంటవాడు ఉన్నాడనుకోండి. ఒకసారి ఒకే వంటకం. JavaScript కూడా అంతే: ఇప్పుడు చేస్తున్న పని **call stack** లో ఉంటుంది. ~~ Imagine a hotel with a single cook. One dish at a time. JavaScript is the same: the work it is doing now sits on the **call stack**.",
      art: [
        ["icon", "person", 90, 82, 84, "ఒక్క వంటవాడు ~~ only one cook"],
        ["box", 28, 178, 130, 200, "Call stack", { at: "top" }],
        ["box", 42, 326, 102, 38, "print A", { c: "b", fill: 1 }]
      ]
    },
    {
      say: "వేచి ఉండాల్సిన పనులు (timer, network) browser కి ఇచ్చేస్తాడు. తను ఖాళీగా నిలబడడు, తర్వాతి line కి వెళ్తాడు. ~~ Work that needs waiting (timers, network) is handed to the browser. The cook does not stand idle; he goes on to the next line.",
      art: [
        ["box", 240, 40, 150, 86, "Browser", { at: "top", c: "m" }],
        ["icon", "timer", 284, 92, 44], ["icon", "globe", 346, 92, 44],
        ["arrow", 160, 200, 238, 110, "setTimeout", { c: "m", at: "right" }]
      ]
    },
    {
      say: "పని పూర్తయ్యాక callback వరుసలో నిలబడుతుంది. Promises కి **VIP వరుస** (microtasks). Timer, click కి **మామూలు వరుస** (macrotasks). ~~ When that work is done, its callback joins a queue. Promises get the **VIP queue** (microtasks). Timers and clicks get the **ordinary queue** (macrotasks).",
      art: [
        ["text", 270, 186, "Microtasks · VIP", { at: "left", c: "g" }],
        ["box", 268, 202, 300, 52, { c: "g" }],
        ["text", 270, 290, "Macrotasks", { at: "left", c: "b" }],
        ["box", 268, 306, 300, 52, { c: "b" }],
        ["send", 330, 100, 330, 332, "timer", { c: "b" }],
        ["box", 278, 312, 84, 40, "timer", { c: "b", fill: 1 }],
        ["send", 480, 120, 330, 228, "promise", { c: "g" }],
        ["box", 278, 208, 84, 40, "then 1", { c: "g", fill: 1 }],
        ["box", 370, 208, 84, 40, "then 2", { c: "g", fill: 1 }]
      ]
    },
    {
      say: "Stack ఖాళీ అవగానే ఒకటే నియమం: ముందు VIP వరుస **మొత్తం ఖాళీ**, తర్వాత మామూలు వరుస నుండి **ఒక్కటి**. మళ్ళీ మొదటికి. ~~ When the stack is empty there is one rule: first **empty the whole** VIP queue, then take **one** from the ordinary queue. Then start again.",
      art: [
        ["arrow", 266, 228, 162, 228, "1 · అన్నీ ~~ 1 · all", { c: "g" }],
        ["arrow", 266, 332, 162, 332, "2 · ఒక్కటి ~~ 2 · one", { c: "b" }]
      ]
    },
    {
      clear: true,
      say: "ఇప్పుడు interview ప్రశ్న: ఇది ఏ వరుసలో print చేస్తుంది? `setTimeout` కి 0 ఇచ్చాం కాబట్టి B ముందు వస్తుందా? ~~ Now the interview question: in which order does this print? We gave `setTimeout` a 0, so does B come early?",
      art: [
        ["box", 40, 34, 520, 190, { c: "m" }],
        ["text", 64, 64, "print A", { at: "left" }],
        ["text", 64, 106, "setTimeout( print B, 0 )", { at: "left", c: "b" }],
        ["text", 64, 148, "promise.then( print C )", { at: "left", c: "g" }],
        ["text", 64, 190, "print D", { at: "left" }]
      ]
    },
    {
      say: "A, D మామూలు lines, వెంటనే. తర్వాత VIP వరుసలోని C. చివరగా B. **0 అంటే “వెంటనే” కాదు, “వరుసలో నిలబడు”.** ~~ A and D are ordinary lines, so they run at once. Then C from the VIP queue. B comes last. **0 does not mean “now”, it means “join the queue”.**",
      art: [
        ["box", 60, 270, 80, 70, "A", { size: 40, fill: 1 }], ["arrow", 146, 305, 186, 305],
        ["box", 192, 270, 80, 70, "D", { size: 40, fill: 1 }], ["arrow", 278, 305, 318, 305],
        ["box", 324, 270, 80, 70, "C", { size: 40, fill: 1, c: "g" }], ["arrow", 410, 305, 450, 305],
        ["box", 456, 270, 80, 70, "B", { size: 40, fill: 1, c: "b" }],
        ["text", 166, 368, "ముందు ఇవి ~~ first these", { c: "m" }],
        ["text", 364, 368, "microtask", { c: "g", size: 23 }], ["text", 496, 368, "macrotask", { c: "b", size: 23 }]
      ]
    }
  ],
  pts: [
    "Microtasks: `promise.then`, `await` తర్వాతి code, `queueMicrotask`, `MutationObserver`. ~~ Microtasks: `promise.then`, the code after `await`, `queueMicrotask`, `MutationObserver`.",
    "Macrotasks: `setTimeout`, `setInterval`, clicks, messages. ~~ Macrotasks: `setTimeout`, `setInterval`, clicks, messages.",
    "Browser screen ని గీసేది tasks మధ్యలో, microtasks అన్నీ అయ్యాకే. ~~ The browser paints between tasks, only after all microtasks are done."
  ],
  code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');\n// A D C B",
  trap: "“Async code వేరే thread లో నడుస్తుంది” అనకండి. Browser వేచి ఉంటుంది; మీ callback మాత్రం అదే ఒక్క thread మీదే నడుస్తుంది. ~~ Don't say “async code runs on another thread”. The browser does the waiting; your callback still runs on the same single thread.",
  more: [
    ["What happens if a microtask keeps adding new microtasks?", "VIP వరుస ఎప్పటికీ ఖాళీ అవ్వదు. Timers, clicks, painting అన్నీ ఆగిపోతాయి, page freeze అవుతుంది. ~~ The VIP queue never becomes empty. Timers, clicks and painting all stop, and the page freezes."],
    ["Where does the code after `await` run?", "అది microtask గా నడుస్తుంది. `await` వరకు ఉన్న code మాత్రం వెంటనే, synchronous గా నడుస్తుంది. ~~ It runs as a microtask. The code up to the `await` runs immediately and synchronously."]
  ]
});

TJS.board({
  id: "debounce-vs-throttle", group: "tricky", lv: "mid",
  q: "Debounce vs Throttle, where would you use each?",
  te: "Debounce, throttle మధ్య తేడా ఏమిటి? ఏది ఎక్కడ వాడతారు?",
  lessons: ["debounce-throttle", "closures"],
  short: "రెండూ ఒక function ఎక్కువసార్లు నడవకుండా ఆపుతాయి. **Debounce**: events ఆగాక ఒక్కసారి, అంటే చివరి విలువే కావాలి (search box). **Throttle**: events వస్తూ ఉన్నా N ms కి గరిష్ఠంగా ఒకసారి, అంటే మధ్యలో కూడా update కావాలి (scroll). ~~ Both stop a function from running too often. **Debounce** runs once after the events stop, for when only the final value matters (a search box). **Throttle** runs at most once every N ms while events keep coming, for when you need updates along the way (scrolling).",
  steps: [
    {
      say: "Lift తలుపు చూడండి. మూసుకోబోతుంటే ఇంకొకరు వస్తారు, మళ్ళీ మొదటి నుండి లెక్క. అందరూ ఆగాకే మూసుకుంటుంది. అదే **debounce**. ~~ Watch a lift door. It is about to close, someone walks up, and the wait starts again. It closes only when people stop coming. That is **debounce**.",
      art: [
        ["text", 121, 36, "Debounce", { c: "b", size: 30 }],
        ["box", 36, 66, 170, 240],
        ["bar", 40, 70, 34, 232, { c: "b" }], ["bar", 168, 70, 34, 232, { c: "b" }],
        ["icon", "person", 121, 214, 110],
        ["icon", "person", 266, 214, 90], ["arrow", 276, 150, 214, 150, { c: "o" }],
        ["text", 150, 346, "ఎవరొచ్చినా wait మళ్ళీ ~~ each arrival: wait again", { c: "o", size: 22 }]
      ]
    },
    {
      say: "ఇప్పుడు పది నిమిషాలకో bus. Stop లో ఇద్దరున్నా, ఇరవై మంది ఉన్నా సమయానికే బయలుదేరుతుంది. అదే **throttle**. ~~ Now a bus that leaves every ten minutes. Two people at the stop or twenty, it leaves on time. That is **throttle**.",
      art: [
        ["text", 452, 36, "Throttle", { c: "g", size: 30 }],
        ["box", 344, 72, 190, 104, "Bus", { c: "g", fill: 1, size: 32 }],
        ["oval", 386, 180, 18, 18, { c: "g" }], ["oval", 494, 180, 18, 18, { c: "g" }],
        ["arrow", 542, 124, 580, 124, { c: "g" }],
        ["icon", "clock", 380, 262, 84], ["icon", "group", 500, 262, 100],
        ["text", 446, 346, "10 నిమిషాలకి ఒకటి ~~ one every 10 min", { c: "g", size: 22 }]
      ]
    },
    {
      clear: true,
      say: "ఒకే events ని రెండింటికీ ఇద్దాం. User “biryani” type చేశాడు: ఏడు keys, 100 ms కి ఒకటి. ఏమీ వాడకపోతే ఏడు API calls. ~~ Let's give both the same events. A user types “biryani”: seven keys, one every 100 ms. With no protection that is seven API calls.",
      art: [
        ["text", 24, 32, "7 keys, 100 ms కి ఒకటి ~~ 7 keys, one every 100 ms", { at: "left" }],
        ["box", 24, 54, 40, 42, "b"], ["box", 79, 54, 40, 42, "i"], ["box", 134, 54, 40, 42, "r"],
        ["box", 189, 54, 40, 42, "y"], ["box", 244, 54, 40, 42, "a"], ["box", 299, 54, 40, 42, "n"], ["box", 354, 54, 40, 42, "i"],
        ["arrow", 24, 114, 576, 114, { c: "m" }],
        ["text", 548, 92, "time", { c: "m", size: 22 }]
      ]
    },
    {
      say: "**Debounce 300**: ప్రతి key పాత timer ని రద్దు చేసి కొత్తది పెడుతుంది. చివరి key తర్వాత 300 ms నిశ్శబ్దం. అప్పుడు ఒక్క call, పూర్తి మాటతో. ~~ **Debounce 300**: every key cancels the old timer and starts a new one. After the last key there are 300 ms of quiet. Then one call goes out, with the whole word.",
      art: [
        ["text", 24, 146, "Debounce", { at: "left", c: "b" }],
        ["text", 138, 146, "ప్రతి key కి timer రద్దు ~~ each key cancels the timer", { at: "left", c: "m", size: 22 }],
        ["cross", 44, 192, 18], ["cross", 99, 192, 18], ["cross", 154, 192, 18], ["cross", 209, 192, 18], ["cross", 264, 192, 18], ["cross", 319, 192, 18],
        ["arrow", 374, 192, 488, 192, "300 ms", { c: "b" }],
        ["box", 494, 170, 88, 44, "biryani", { c: "b", fill: 1, size: 23 }],
        ["text", 538, 146, "1 call", { c: "b" }]
      ]
    },
    {
      say: "**Throttle 300**: మొదటి key కి వెంటనే ఒక call, తర్వాత 300 ms వరకు తలుపు మూత. మళ్ళీ ఒకటి. User ఆగకపోయినా calls క్రమంగా వెళ్తాయి. ~~ **Throttle 300**: the first key gets a call at once, then the door stays shut for 300 ms. Then one more. Calls go out steadily even if the user never stops.",
      art: [
        ["text", 24, 278, "Throttle", { at: "left", c: "g" }],
        ["box", 24, 300, 40, 44, "b", { c: "g", fill: 1 }],
        ["arrow", 68, 322, 168, 322, "300 ms", { c: "g" }],
        ["box", 174, 300, 70, 44, "biry", { c: "g", fill: 1 }],
        ["arrow", 248, 322, 324, 322, "300 ms", { c: "g", size: 21 }],
        ["box", 330, 300, 88, 44, "biryani", { c: "g", fill: 1, size: 23 }],
        ["text", 538, 278, "3 calls", { c: "g" }]
      ]
    },
    {
      say: "ఒక్క ప్రశ్న వేసుకోండి: మధ్యలోవి కావాలా? Search కి “biry” అక్కర్లేదు, debounce. Scroll progress మధ్యలో కూడా కదలాలి, throttle. ~~ Ask yourself one question: do I need the in-between values? Search doesn't need “biry”, so debounce. A scroll progress bar must move along the way, so throttle.",
      art: [
        ["icon", "search", 42, 234, 30, { c: "b" }],
        ["text", 66, 236, "search · auto-save · resize", { at: "left" }],
        ["icon", "phone", 42, 376, 40, { c: "g" }],
        ["text", 66, 376, "scroll · mouse move · drag", { at: "left" }],
        ["box", 372, 364, 204, 26, { c: "g" }], ["bar", 376, 368, 128, 18, { c: "g" }]
      ]
    }
  ],
  pts: [
    "Debounce కి నష్టం: user ఆగే వరకు ఏమీ జరగదు. ఆగకుండా scroll చేస్తే function అసలు నడవకపోవచ్చు. ~~ The cost of debounce: nothing happens until the user stops. During endless scrolling the function may never run.",
    "Throttle కి నష్టం: మధ్యలో పనికిరాని calls వెళ్తాయి, సరళమైన version చివరి event ని వదిలేయవచ్చు. చివరిది ముఖ్యమైతే trailing call పెట్టండి. ~~ The cost of throttle: some calls carry useless in-between values, and a simple version can miss the last event. If the last one matters, add a trailing call.",
    "Leading, trailing రెండింటికీ ఉంటాయి. Double click ఆపాలంటే leading debounce: మొదటిది వెంటనే, మిగతావి వదిలేయి. ~~ Both have leading and trailing options. To ignore a double click, use a leading debounce: run the first at once and skip the rest.",
    "కొన్నిచోట్ల రెండూ వద్దు: “తెరమీదకి వచ్చిందా” కి `IntersectionObserver`, animation కి `requestAnimationFrame`. ~~ Sometimes you need neither: `IntersectionObserver` for “is it on screen”, `requestAnimationFrame` for animation."
  ],
  code: "function debounce(fn, ms) {\n  let id;\n  return (...args) => {\n    clearTimeout(id);\n    id = setTimeout(() => fn(...args), ms);\n  };\n}\ninput.addEventListener('input', debounce(search, 300));\nwindow.addEventListener('scroll', throttle(track, 200));",
  trap: "“రెండూ calls తగ్గిస్తాయి” దగ్గర ఆగకండి. తేడా **ఎప్పుడు నడుస్తుంది** అన్నది: ఆగాక, లేదా జరుగుతుండగా. దాన్ని ఒక నిజమైన screen తో చెప్పండి. ~~ Don't stop at “both reduce calls”. The difference is **when it runs**: after things stop, or while they are happening. Tie each one to a real screen.",
  more: [
    ["Your search box is debounced. Can old results still replace new ones?", "అవును. ముందు వెళ్ళిన request ఆలస్యంగా తిరిగి రావచ్చు. Debounce calls తగ్గిస్తుంది, వచ్చే వరుసకి హామీ ఇవ్వదు. కొత్త search మొదలవగానే `AbortController` తో పాతది ఆపండి. ~~ Yes. An earlier request can come back late. Debounce reduces the calls but doesn't control the order of replies. When a new search starts, cancel the old one with `AbortController`."],
    ["Why does debounce often break inside a React component?", "`debounce(...)` ని render లోనే రాస్తే ప్రతి render కి కొత్త function, కొత్త timer. పాత timer రద్దు అవ్వదు. Input విలువని state లో ఉంచి, effect లో `setTimeout` పెట్టి, cleanup లో `clearTimeout` చేయండి. ~~ If you call `debounce(...)` during render, each render makes a new function with its own timer, so the old timer is never cancelled. Keep the input in state, start a `setTimeout` in an effect and `clearTimeout` in its cleanup."]
  ]
});

TJS.board({
  id: "closure-real", group: "tricky", lv: "mid", star: true,
  q: "Explain closure with a real-world example",
  te: "Closure అంటే ఏమిటి? నిజ జీవితంలోని ఉదాహరణతో చెప్పండి.",
  lessons: ["closures", "scope"],
  short: "Closure అంటే function, **తాను పుట్టిన చోటు variables** ని తనతో ఉంచుకోవడం. బయటి function ముగిసినా అవి బతికే ఉంటాయి. ఊరి ఇల్లు మూసేసినా అబ్బాయి సంచిలో ఆవకాయ ఉన్నట్టు. Private data, debounce, event handlers అన్నీ దీని మీదే నడుస్తాయి. ~~ A closure is a function that keeps **the variables from the place where it was created**. They stay alive even after the outer function has finished, like the pickle in a boy's bag after the village house is locked. Private data, debounce and event handlers all rely on it.",
  steps: [
    {
      say: "అబ్బాయి ఉద్యోగానికి city కి వెళ్తున్నాడు. ఊరిలో ఇల్లు తాళం వేశారు. అయినా అమ్మ ఇచ్చిన ఆవకాయ అతని సంచిలో ఉంది, ఎప్పుడైనా తినవచ్చు. ~~ A boy leaves for a job in the city. The village house is locked. But his mother's mango pickle is in his bag, and he can eat it whenever he likes.",
      art: [
        ["box", 50, 150, 160, 140], ["line", 30, 152, 130, 66], ["line", 130, 66, 230, 152],
        ["icon", "lock", 130, 222, 76, { c: "m" }],
        ["arrow", 240, 270, 350, 270, { c: "m" }],
        ["icon", "person", 412, 206, 160],
        ["icon", "pack", 532, 206, 84, "ఆవకాయ ~~ pickle", { c: "o" }],
        ["text", 300, 356, "ఇల్లు మూసినా, సంచి తనతోనే ~~ the house is shut, the bag goes along", { c: "o", size: 26 }]
      ]
    },
    {
      clear: true,
      say: "Code లో చూద్దాం. కిరాణా కొట్టులో ఒక్కో customer కి ఒక్కో ఖాతా. `createKhata` లోపల `total` ఉంది, దాన్ని పెంచే చిన్న function `add` కూడా ఉంది. ~~ Now in code. A kirana shop keeps a credit book for each customer. Inside `createKhata` there is a `total`, and a small function `add` that increases it.",
      art: [
        ["box", 24, 60, 300, 270, "createKhata( )", { at: "top", id: "outer" }],
        ["box", 74, 120, 200, 64, "total = 0", { c: "o", fill: 1, id: "o1" }],
        ["line", 174, 188, 174, 226, { c: "o", id: "o2" }],
        ["box", 74, 230, 200, 64, "add( )", { c: "g", fill: 1, id: "o3" }]
      ]
    },
    {
      say: "`createKhata` పని ముగిసింది, `add` బయటికి వచ్చింది. మామూలుగా `total` కూడా పోవాలి. కానీ `add` కి అది కావాలి, అందుకే **సంచిలో** పట్టుకెళ్ళింది. ~~ `createKhata` has finished and `add` comes out. Normally `total` would be gone as well. But `add` still needs it, so it leaves with it **in its bag**.",
      rub: ["outer", "o1", "o2", "o3"],
      art: [
        ["box", 24, 60, 300, 270, "createKhata( )", { at: "top", c: "m", dash: 1 }],
        ["text", 174, 200, "పని అయిపోయింది ~~ finished", { c: "m" }],
        ["arrow", 330, 196, 392, 196, { c: "g" }],
        ["box", 400, 90, 170, 60, "ravi( )", { c: "g", fill: 1 }],
        ["line", 485, 152, 485, 194, { c: "o" }],
        ["oval", 485, 210, 26, 16, { c: "o" }],
        ["box", 400, 212, 170, 90, "total = 0", { c: "o", fill: 1 }]
      ]
    },
    {
      clear: true,
      say: "రవి 50 కి సరుకులు తీసుకున్నాడు, తర్వాత 30 కి. ప్రతి call అదే సంచి తెరిచి అదే `total` ని మారుస్తుంది. మళ్ళీ 0 నుండి మొదలవ్వదు. ~~ Ravi buys groceries for 50, then for 30. Every call opens the same bag and changes the same `total`. It doesn't start again from 0.",
      art: [
        ["box", 40, 30, 210, 58, "ravi( )", { c: "g", fill: 1 }],
        ["line", 145, 90, 145, 122, { c: "o" }], ["oval", 145, 138, 28, 16, { c: "o" }],
        ["box", 40, 140, 210, 120, { c: "o", fill: 1 }],
        ["text", 145, 176, "total"],
        ["send", 290, 58, 145, 190, "50", { c: "g" }], ["send", 290, 58, 145, 190, "30", { c: "g" }],
        ["text", 78, 224, "0", { c: "m" }], ["line", 66, 230, 90, 218, { c: "r" }],
        ["text", 126, 224, "50", { c: "m" }], ["line", 108, 230, 144, 218, { c: "r" }],
        ["text", 196, 222, "80", { size: 40, c: "g" }]
      ]
    },
    {
      say: "సీతకి ఇంకో `createKhata()` call. ఆమెకి **వేరే సంచి**, వేరే `total`. ఇద్దరి ఖాతాలు ఎప్పుడూ కలవవు. ~~ For Sita we call `createKhata()` again. She gets **her own bag** and her own `total`. The two accounts never mix.",
      art: [
        ["box", 350, 30, 210, 58, "sita( )", { c: "g", fill: 1 }],
        ["line", 455, 90, 455, 122, { c: "o" }], ["oval", 455, 138, 28, 16, { c: "o" }],
        ["box", 350, 140, 210, 120, { c: "o", fill: 1 }],
        ["text", 455, 176, "total"],
        ["text", 455, 222, "20", { size: 40, c: "g" }],
        ["text", 300, 200, "≠", { size: 44, c: "b" }]
      ]
    },
    {
      say: "బయటి code `total` ని నేరుగా ముట్టుకోలేదు. దారి ఆ function ఒక్కటే. Debounce లో timer id, “Pay ఒక్కసారే” button, అన్నీ ఇదే పద్ధతి. ~~ Outside code can't touch `total` directly. The function is the only way in. The timer id in debounce and a “pay only once” button work exactly like this.",
      art: [
        ["box", 200, 330, 200, 58, "total = 0", { c: "r", dash: 1 }],
        ["arrow", 220, 326, 168, 268, { c: "r" }], ["cross", 194, 298, 34],
        ["arrow", 380, 326, 432, 268, { c: "r" }], ["cross", 406, 298, 34],
        ["icon", "lock", 92, 326, 62, "private", { c: "b" }],
        ["text", 494, 358, "బయటి code ~~ outside code", { c: "r", size: 23 }]
      ]
    }
  ],
  pts: [
    "నిర్వచనం ఒక్క వాక్యంలో: function + అది రాయబడిన scope లోని variables. ~~ The definition in one line: a function plus the variables of the scope it was written in.",
    "అది **variable** నే పట్టుకుంటుంది, ఆ క్షణంలోని విలువ copy ని కాదు. అందుకే `total` మారుతూ ఉంటుంది. ~~ It holds the **variable** itself, not a copy of its value at that moment. That is why `total` can keep changing.",
    "బయటి function ని పిలిచిన ప్రతిసారీ కొత్త closure, వేరే data. ~~ Every call of the outer function makes a new closure with separate data.",
    "ఖర్చు: function బతికి ఉన్నంతవరకు ఆ data memory లో ఉంటుంది. వాడని listeners, timers తీసేయండి. ~~ The cost: that data stays in memory as long as the function is alive. Remove listeners and timers you no longer need."
  ],
  code: "function createKhata() {\n  let total = 0;\n  return function add(amount) {\n    total += amount;\n    return total;\n  };\n}\nconst ravi = createKhata();\nconst sita = createKhata();\nravi(50);\nconsole.log(ravi(30)); // 80\nconsole.log(sita(20)); // 20",
  trap: "“Function లోపల function ఉంటే closure” అని ఆపేయకండి. అసలు విషయం: బయటి function ముగిశాక కూడా లోపలిది ఆ variables ని చదవగలదు, మార్చగలదు. ~~ Don't stop at “a function inside a function”. The real point is that the inner one can still read and change those variables after the outer one has finished.",
  more: [
    ["Why does `var` in a loop with `setTimeout` print the same number each time?", "`var i` loop మొత్తానికి ఒక్కటే. Callbacks అన్నీ అదే variable ని పట్టుకున్నాయి, అవి నడిచేసరికి loop ముగిసింది. `let` వాడితే ప్రతి round కి కొత్త variable, కాబట్టి సరైన numbers వస్తాయి. ~~ There is only one `var i` for the whole loop. All the callbacks hold that same variable, and the loop is over by the time they run. With `let`, each round gets a new variable, so you see the right numbers."],
    ["What is a stale closure in React?", "ప్రతి render కి సొంత variables ఉంటాయి. Effect లోని timer మొదటి render లో పుడితే, ఎప్పుడూ ఆ మొదటి `count` నే చూస్తుంది. సరైన dependencies ఇవ్వండి, లేదా `setCount(c => c + 1)` వాడండి. ~~ Each render has its own variables. A timer started by an effect in the first render keeps seeing that first `count`. List the right dependencies, or use `setCount(c => c + 1)`."]
  ]
});

TJS.board({
  id: "shallow-vs-deep", group: "tricky", lv: "mid",
  q: "Shallow copy vs Deep copy?",
  te: "Shallow copy, deep copy మధ్య తేడా ఏమిటి?",
  lessons: ["copying", "spread-rest", "objects"],
  short: "**Shallow copy** పై పొరని మాత్రమే కొత్తగా చేస్తుంది; లోపలి objects ఇద్దరికీ ఒకటే. **Deep copy** లోపలివన్నీ కూడా కొత్తగా చేస్తుంది. Shallow కి `{ ...obj }`, deep కి `structuredClone(obj)`. React state లో మాత్రం మారే దారిని మాత్రమే copy చేస్తే చాలు. ~~ A **shallow copy** makes only the top level new; the nested objects are still shared. A **deep copy** makes everything inside new as well. Use `{ ...obj }` for shallow and `structuredClone(obj)` for deep. For React state it is enough to copy the path that changes.",
  steps: [
    {
      say: "మీ గది తాళంచెవికి duplicate చేయించి friend కి ఇచ్చారు. చెవులు రెండు, గది ఒక్కటే. అతను గోడకి ఎరుపు రంగు వేస్తే, మీ గది కూడా ఎరుపే. ~~ You get a duplicate key made and give it to a friend. Two keys, but one room. If he paints the wall red, your room is red too.",
      art: [
        ["icon", "key", 90, 120, 110, "మీరు ~~ you"],
        ["icon", "key", 510, 120, 110, "friend"],
        ["box", 215, 50, 170, 210, "గది ~~ room", { at: "top" }],
        ["arrow", 152, 130, 208, 130], ["arrow", 448, 130, 392, 130],
        ["bar", 224, 160, 152, 92, "ఎరుపు ~~ red wall", { c: "r" }],
        ["text", 300, 326, "చెవులు రెండు, గది ఒక్కటే ~~ two keys, one room", { c: "o", size: 32 }],
        ["wave", 140, 354, 460, { c: "o" }]
      ]
    },
    {
      clear: true,
      say: "Object లో కూడా ఇదే. `name` విలువ అక్కడే ఉంది. కానీ `addr` లో ఉన్నది ఇంకో object కాదు, దాని **తాళంచెవి** మాత్రమే (reference). ~~ Objects work the same way. The value of `name` sits right there. But `addr` doesn't hold the other object, only the **key** to it (a reference).",
      art: [
        ["text", 119, 32, "me", { size: 28 }],
        ["box", 24, 54, 190, 112],
        ["text", 42, 86, "name: Ravi", { at: "left" }],
        ["text", 42, 134, "addr:", { at: "left" }], ["icon", "key", 128, 130, 44, { c: "o" }],
        ["arrow", 128, 170, 208, 268, { c: "o" }],
        ["box", 214, 256, 172, 74, { c: "k" }],
        ["text", 300, 293, "city: Vizag", { id: "viz" }]
      ]
    },
    {
      say: "`{ ...me }` పై పెట్టెని కొత్తగా చేస్తుంది. `name` విలువ వచ్చింది, `addr` లోని **చెవి** కూడా వచ్చింది. కానీ లోపలి గది కొత్తది కాదు. ~~ `{ ...me }` makes a new outer box. The value of `name` is copied, and so is the **key** in `addr`. But no new room is built.",
      art: [
        ["text", 481, 32, "copy", { size: 28, c: "b" }],
        ["arrow", 220, 100, 380, 100, "{ ...me }", { c: "b" }],
        ["box", 386, 54, 190, 112, { c: "b" }],
        ["text", 404, 86, "name: Ravi", { at: "left", id: "rv" }],
        ["text", 404, 134, "addr:", { at: "left" }], ["icon", "key", 490, 130, 44, { c: "o" }],
        ["arrow", 472, 170, 392, 268, { c: "o" }]
      ]
    },
    {
      say: "`copy.name` మార్చితే `me` కి ఏమీ కాదు. కానీ `copy.addr.city` మార్చితే `me` లోని city కూడా మారిపోతుంది. Bug ఇక్కడే పుడుతుంది. ~~ Change `copy.name` and `me` is untouched. Change `copy.addr.city` and the city in `me` changes too. This is where the bug starts.",
      rub: ["viz", "rv"],
      art: [
        ["text", 404, 86, "name: Sita", { at: "left", c: "g" }], ["tick", 550, 84, 24],
        ["bar", 220, 262, 160, 62, "city: Pune", { c: "r", size: 25 }],
        ["text", 300, 368, "ఇద్దరికీ మారిపోయింది ~~ changed for both", { c: "r", size: 30 }],
        ["icon", "bug", 92, 312, 76, { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "**Deep copy** అంటే లోపలి గదులు కూడా కొత్తగా కట్టడం. `structuredClone` అదే చేస్తుంది. ఇప్పుడు ఎవరి గది వారిది. కానీ పెద్ద data కి సమయం, memory ఎక్కువ. ~~ A **deep copy** builds new inner rooms as well. `structuredClone` does exactly that. Now each has a separate room. With large data it costs more time and memory.",
      art: [
        ["text", 105, 38, "Shallow", { c: "r", size: 28 }],
        ["oval", 60, 104, 36, 26, "me"], ["oval", 150, 104, 36, 26, "copy", { c: "b", fill: 1, size: 22 }],
        ["line", 66, 131, 96, 214], ["line", 144, 131, 114, 214, { c: "b" }],
        ["oval", 105, 242, 40, 28, "addr", { c: "r", fill: 1, size: 22 }],
        ["text", 105, 314, "లోపల ఒకటే ~~ inside is shared", { size: 23 }],
        ["text", 300, 38, "Deep", { c: "g", size: 28 }],
        ["oval", 255, 104, 36, 26, "me"], ["oval", 345, 104, 36, 26, "copy", { c: "b", fill: 1, size: 22 }],
        ["line", 255, 131, 255, 212], ["line", 345, 131, 345, 212, { c: "b" }],
        ["oval", 255, 242, 38, 28, "addr", { size: 22 }], ["oval", 345, 242, 38, 28, "addr", { c: "b", fill: 1, size: 22 }],
        ["text", 300, 314, "అంతా కొత్తది ~~ everything is new", { size: 23 }]
      ]
    },
    {
      say: "React state లో మధ్య దారి: **మారే దారిని మాత్రమే** copy చేయండి. `addr` మారితే `addr` కొత్తది, `tags` పాతదే. వేగం, భద్రత రెండూ. ~~ For React state there is a middle way: copy **only the path that changes**. If `addr` changes, `addr` is new and `tags` is reused. It is fast and it is safe.",
      art: [
        ["text", 494, 38, "Path copy", { c: "b", size: 28 }],
        ["oval", 450, 104, 36, 26, "me"], ["oval", 540, 104, 36, 26, "copy", { c: "b", fill: 1, size: 22 }],
        ["line", 446, 131, 434, 214], ["line", 458, 131, 486, 214], ["line", 532, 131, 502, 214, { c: "b" }], ["line", 544, 131, 552, 214, { c: "b" }],
        ["oval", 430, 242, 26, 26, "addr", { size: 20 }], ["oval", 494, 242, 26, 26, "tags", { c: "g", fill: 1, size: 20 }], ["oval", 558, 242, 26, 26, "addr", { c: "b", fill: 1, size: 20 }],
        ["text", 494, 314, "మారేది మాత్రమే ~~ only what changes", { size: 23 }],
        ["text", 105, 362, "{ ...me }", { c: "m", size: 23 }], ["text", 300, 362, "structuredClone", { c: "m", size: 23 }], ["text", 494, 362, "React state", { c: "m", size: 23 }]
      ]
    }
  ],
  pts: [
    "`b = a` copy కాదు, అదే object కి రెండో పేరు. ~~ `b = a` is not a copy. It is a second name for the same object.",
    "Shallow: `{ ...o }`, `[...a]`, `Object.assign`, `slice`. లోపల numbers, strings మాత్రమే ఉంటే ఇది చాలు. ~~ Shallow: `{ ...o }`, `[...a]`, `Object.assign`, `slice`. That is enough when the values are only numbers and strings.",
    "`structuredClone` కి Date, Map, Set, circular references సరే. Functions, DOM nodes ఇస్తే error. ~~ `structuredClone` handles Date, Map, Set and circular references. Functions and DOM nodes make it throw.",
    "Deep copy ని అలవాటుగా వాడకండి: పెద్ద state ని ప్రతి మార్పుకి copy చేస్తే నెమ్మది, React లో ఏమీ మారని భాగాలు కూడా కొత్తవిగా కనిపిస్తాయి. ~~ Don't deep copy by habit. Copying a large state on every change is slow, and in React even unchanged parts then look new."
  ],
  code: "const me = { name: 'Ravi', addr: { city: 'Vizag' } };\n\nconst shallow = { ...me };\nshallow.addr.city = 'Pune';\nconsole.log(me.addr.city); // Pune (surprise!)\n\nconst deep = structuredClone(me);\ndeep.addr.city = 'Delhi';\nconsole.log(me.addr.city); // Pune (safe)\n\n// React state: copy only the path that changes\nconst next = { ...me, addr: { ...me.addr, city: 'Goa' } };",
  trap: "Deep copy కి “`JSON.parse(JSON.stringify(x))`” ఒక్కటే చెప్పకండి. Date string అవుతుంది, `undefined`, functions మాయమవుతాయి, Map ఖాళీ `{}` అవుతుంది, circular అయితే error. ~~ Don't give `JSON.parse(JSON.stringify(x))` as the only way to deep copy. Dates become strings, `undefined` and functions vanish, a Map becomes an empty `{}`, and circular data throws.",
  more: [
    ["Is `const` enough to stop an object from changing?", "లేదు. `const` పేరుని మాత్రమే కట్టేస్తుంది; లోపలి properties మార్చవచ్చు. `Object.freeze` ఆపుతుంది, కానీ అది కూడా shallow: లోపలి objects ఇంకా మారతాయి. ~~ No. `const` only fixes the name; the properties can still change. `Object.freeze` stops that, but it is shallow too: nested objects can still be changed."],
    ["What happens to a class instance in `structuredClone`?", "Data వస్తుంది కానీ prototype పోతుంది. Copy మామూలు object అవుతుంది, methods ఉండవు. అలాంటి class కి సొంత `clone()` method రాయడం మంచిది. ~~ The data is copied but the prototype is lost. The copy is a plain object with no methods. For such a class it is better to write your own `clone()` method."]
  ]
});
