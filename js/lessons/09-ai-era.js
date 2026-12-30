/* దశ 9: AI యుగం */
TJS.lesson({
  id: "ai-review", lv: "adv", min: 12, t: "AI Code ని Review చేయడం", te: "AI వేగమైన junior; సంతకం పెట్టేది మీరు",
  steps: [
    {
      k: "concept", t: "Concepts ఇప్పుడు ఇంకా ఎందుకు ముఖ్యం?",
      b: [
        "Calculator వచ్చాక గణితం అనవసరం కాలేదు; “జవాబు 10 రెట్లు ఎక్కువ ఉందే” అని గుర్తించేవాడి విలువ పెరిగింది.",
        "AI రాసిన code సాధారణంగా చూడటానికి బాగుంటుంది, మొదటి demo లో పనిచేస్తుంది. తప్పులు దాక్కునేది: వేగంగా నొక్కినప్పుడు, network పోయినప్పుడు, data ఖాళీగా ఉన్నప్పుడు."
      ],
      viz: {
        nodes: [["y", "మీరు", "🧠 ఏం కావాలి", 14, 24], ["ai", "AI", "🤖 draft", 50, 24], ["r", "Review", "🔎 concepts తో", 86, 24], ["t", "Test", "🧪 హద్దులు", 86, 82], ["p", "Production", "🚀", 36, 82]],
        links: [["y", "ai"], ["ai", "r"], ["r", "t"], ["t", "p"], ["r", "y"]],
        f: [
          ["y>ai:స్పష్టమైన అవసరం", { y: "context + హద్దులు" }, "“Search box రాయి” కాదు. “Debounce 300ms, పాత request రద్దు, error, ఖాళీ స్థితి చూపించు”. ఇది అడగాలంటే ముందు ఈ concepts తెలియాలి."],
          ["ai>r:code", { ai: "సెకన్లలో" }, "Draft వచ్చింది. ఇంకా పూర్తి కాలేదు."],
          ["@r", { r: "!race condition" }, "మీరు చదివి తప్పు పట్టుకున్నారు."],
          ["r>y:ఎందుకు తప్పో తెలుసు", { y: "+సరిచేయి" }, "కారణం తెలుసు కాబట్టి ఒక్క వాక్యంలో సరిచేయించగలరు."],
          ["r>t:", { r: "+సరే", t: "ఖాళీ, slow, error" }, "హద్దుల దగ్గర పరీక్ష."],
          ["t>p:", { t: "+pass", p: "+✓" }, "బాధ్యత మీది; AI ది కాదు."]
        ]
      }
    },
    {
      k: "example", t: "Bug వేట 1: “పనిచేస్తోంది” అనిపించే search",
      b: ["AI ఇచ్చిన ఈ code లో **కనీసం 4 తప్పులు** ఉన్నాయి. కింద చూసే ముందు మీరే వెతకండి."],
      code: "input.addEventListener('input', async () => {\n  const res = await fetch('/search?q=' + input.value);\n  const items = await res.json();\n  list.innerHTML = items.map(i => `<li>${i.name}</li>`).join('');\n});",
      table: [["తప్పు", "ఏమవుతుంది", "ఏ lesson"], ["Debounce లేదు", "ప్రతి అక్షరానికి request", "Debounce & Throttle"], ["పాత request రద్దు లేదు", "తప్పు ఫలితాలు కనిపించవచ్చు", "Fetch"], ["`res.ok`, try/catch లేదు", "500 వస్తే నిశ్శబ్దంగా విరుగుతుంది", "Fetch, Errors"], ["`innerHTML` + user data", "XSS", "XSS"], ["`q=` encode లేదు", "`tea & coffee` పనిచేయదు", "Fetch"]]
    },
    {
      k: "example", t: "Bug వేట 2: run చేసి చూడండి",
      b: ["“Cart total, sort చేసిన items ఇవ్వు” అని అడిగితే వచ్చిన code. Output ని ముందే ఊహించండి."],
      code: "function summary(cart) {\n  const sorted = cart.sort((a, b) => a.price > b.price);\n  const total = cart.reduce((s, i) => s + i.price);\n  return { sorted, total };\n}\nconst r = summary([{ price: 30 }, { price: 10 }]);\nconsole.log(r.total);\nconsole.log(r.sorted.map(i => i.price));\n\nfunction fixed(cart) {\n  return {\n    sorted: cart.toSorted((a, b) => a.price - b.price),\n    total: cart.reduce((s, i) => s + i.price, 0)\n  };\n}\nconst f = fixed([{ price: 30 }, { price: 10 }]);\nconsole.log(f.total, f.sorted.map(i => i.price));",
      out: "[object Object]10\n[ 30, 10 ]\n40 [ 10, 30 ]",
      pts: [["`reduce` కి మొదటి విలువ లేదు", "మొదటి object తోనే `+` మొదలైంది"], ["`a > b` boolean ఇస్తుంది", "`sort` కి negative/0/positive కావాలి. ఏమీ sort కాలేదు"], ["`sort` అసలు cart ని మారుస్తుంది", "పిలిచినవాళ్ళకి తెలియకుండా"]]
    },
    {
      k: "example", t: "Bug వేట 3: నెమ్మదైన, నిశ్శబ్దమైన save",
      code: "const save = async x => {\n  await new Promise(r => setTimeout(r, 10));\n  if (x === 2) throw new Error('server ఒప్పుకోలేదు');\n  return x;\n};\n\n(async () => {\n  // AI: items.forEach(async i => { await save(i); }); alert('అన్నీ save అయ్యాయి!');\n  const results = await Promise.allSettled([1, 2, 3].map(save));\n  const bad = results.filter(r => r.status === 'rejected');\n  console.log(`${results.length - bad.length} save అయ్యాయి, ${bad.length} కాలేదు`);\n  console.log(bad[0].reason.message);\n})();",
      out: "2 save అయ్యాయి, 1 కాలేదు\nserver ఒప్పుకోలేదు",
      b: ["Comment లోని AI version: `forEach` ఆగదు, కాబట్టి save కాకముందే “అన్నీ save అయ్యాయి” అంటుంది; error ఎవరికీ తెలియదు. User data పోతుంది."],
      real: ["ఇలాంటి bug demo లో కనిపించదు", "మీ laptop, వేగమైన Wi-Fi లో అంతా బాగుంటుంది. Train లో ఉన్న user కి మాత్రమే data పోతుంది. Concept తెలిసినవారే దీన్ని code చదివి పట్టుకోగలరు."]
    },
    {
      k: "how", t: "Review checklist: దీన్ని దాచుకోండి",
      table: [
        ["ప్రశ్న", "వెతకాల్సింది"],
        ["ఖాళీ/లేని data?", "`?.`, `??`, ఖాళీ list, `0`"],
        ["Fail అయితే?", "`res.ok`, `catch`, loading/error UI"],
        ["వేగంగా రెండుసార్లు నొక్కితే?", "Race, double submit, debounce"],
        ["అసలు data మారుతోందా?", "`sort`, `splice`, `push`, shallow copy"],
        ["User input ఎక్కడికి వెళ్తోంది?", "`innerHTML`, SQL string, redirect URL"],
        ["శుభ్రం చేస్తోందా?", "Listeners, timers, subscriptions"],
        ["ఈ package, API నిజంగా ఉందా?", "MDN, npm లో చూడండి"],
        ["నేను వివరించగలనా?", "కాకపోతే merge చేయకండి"]
      ],
      tip: "AI ని tutor గా వాడండి: “code రాయి” తో పాటు “ఇది ఎప్పుడు విరుగుతుంది?”, “నన్ను 5 ప్రశ్నలు అడుగు”, “ఇంకో పద్ధతి ఏంటి, తేడా ఏంటి?”. జవాబుని run చేసి నిర్ధారించుకోండి."
    }
  ],
  quiz: [
    ["AI code “మొదటిసారే పనిచేసింది”. తర్వాత?", ["Merge", "ఖాళీ data, slow network, error తో పరీక్ష"], 1, "Demo దారి కాదు, హద్దులే ముఖ్యం."],
    ["`items.sort((a, b) => a.p > b.p)` లో తప్పు?", ["ఏమీ లేదు", "Comparator boolean ఇస్తోంది"], 1, "`a.p - b.p` కావాలి."],
    ["AI ఇచ్చిన code అర్థం కాలేదు, కానీ పనిచేస్తోంది?", ["Merge", "అర్థమయ్యే వరకు అడిగి, test రాసి, తర్వాత"], 1, "రాత్రి 2 గంటలకి విరిగితే సరిచేయాల్సింది మీరే."]
  ]
});

TJS.lesson({
  id: "capstone", lv: "adv", min: 12, t: "అన్నీ కలిపి: ఒక్క Click కథ", te: "“Order చేయి” నొక్కినప్పటి నుండి “వచ్చేసింది” వరకు",
  steps: [
    {
      k: "concept", t: "ఒక food app లో ఒక్క click",
      b: ["ఇప్పటివరకు విడివిడిగా నేర్చుకున్నవన్నీ ఒకే button వెనుక కలిసి పనిచేయడం చూద్దాం. (ఇది నేర్చుకోవడానికి సరళమైన నమూనా; ఏ నిజమైన company లోపలి design కాదు.)"],
      viz: {
        nodes: [["u", "User", "👆", 10, 22], ["ui", "UI", "🖥️ DOM", 38, 22], ["st", "State", "🧺 cart", 38, 80], ["net", "fetch", "🌐", 66, 22], ["srv", "Server", "☁️", 91, 22], ["live", "SSE", "📡 live", 80, 80]],
        links: [["u", "ui"], ["ui", "st"], ["ui", "net"], ["net", "srv"], ["srv", "live"], ["live", "ui"]], tall: true,
        f: [
          ["u>ui:click", { u: null }, "**Events**: click bubble అయి ఒక్క delegated listener కి చేరింది."],
          ["ui>st:cart చదువు", { st: "3 items" }, "**Closures / Module**: cart data private; `total()` తో లెక్క (`reduce`)."],
          ["@ui", { ui: "⏳ button off" }, "Button disable + loader. రెండోసారి నొక్కకుండా (double order వద్దు)."],
          ["ui>net:POST /orders", { net: "pending" }, "**Promises**: `await fetch`. Stack ఖాళీ; page scroll అవుతూనే ఉంది (**event loop**)."],
          ["net>srv:cookie + key", { srv: "తనిఖీ" }, "HttpOnly, SameSite cookie. Server **ధరని తానే** మళ్ళీ లెక్కిస్తుంది; browser చెప్పింది నమ్మదు."],
          ["srv>net:!timeout", { net: "!retry" }, "Network తడబడింది. **Errors**: అదే idempotency key తో మళ్ళీ. అందుకే రెండు orders పడవు."],
          ["net>ui:201 #71", { net: "+✓", ui: "+Order #71" }, "**DOM**: `textContent` తో చూపించాం. State కొత్త copy గా మారింది (immutable)."],
          ["srv>live:status", { live: "వంట అవుతోంది" }, "**Real-time**: ఇకపై server తానే చెబుతుంది."],
          ["live>ui:వచ్చేసింది!", { ui: "+🎉", live: "+చేరింది" }, "Screen మూస్తే `EventSource.close()`. **Memory** leak లేదు."]
        ]
      }
    },
    {
      k: "example", t: "చిన్న నమూనా: నిజంగా నడిచే code",
      code: "const createStore = state => {\n  const subs = new Set();\n  return {\n    get: () => state,\n    set(patch) { state = { ...state, ...patch }; subs.forEach(f => f(state)); },\n    subscribe(f) { subs.add(f); return () => subs.delete(f); }\n  };\n};\nconst sleep = ms => new Promise(r => setTimeout(r, ms));\nasync function retry(fn, times = 3) {\n  for (let i = 1; ; i++) {\n    try { return await fn(); }\n    catch (e) { if (i === times) throw e; console.log(`ప్రయత్నం ${i} విఫలం`); await sleep(5 * 2 ** i); }\n  }\n}\n\nconst seen = new Map();\nlet hits = 0;\nconst server = async ({ key, items }) => {\n  if (!seen.has(key)) seen.set(key, { id: 71, total: items.reduce((s, i) => s + i.price * i.qty, 0) });\n  if (++hits === 1) throw new Error('timeout');   // order పడింది, కానీ జవాబు దారిలో పోయింది!\n  return seen.get(key);\n};\n\nconst store = createStore({ status: 'idle', items: [{ price: 120, qty: 2 }, { price: 40, qty: 1 }] });\nstore.subscribe(s => console.log('UI:', s.status));\n\nasync function placeOrder() {\n  if (store.get().status === 'sending') return;\n  store.set({ status: 'sending' });\n  const key = 'order-abc';\n  try {\n    const o = await retry(() => server({ key, items: store.get().items }));\n    store.set({ status: `#${o.id} ₹${o.total}` });\n  } catch { store.set({ status: 'error' }); }\n}\nplaceOrder(); placeOrder();                    // రెండుసార్లు నొక్కారు\nsleep(100).then(() => console.log('Server లో orders:', seen.size));",
      out: "UI: sending\nప్రయత్నం 1 విఫలం\nUI: #71 ₹280\nServer లో orders: 1",
      b: ["రెండు clicks, ఒక timeout, అయినా ఒక్కటే order. Observer, closures, immutability, retry, idempotency అన్నీ ఇక్కడే ఉన్నాయి. Playground లో `if (… === 'sending') return` line తీసేసి ఏమవుతుందో చూడండి."]
    },
    {
      k: "real", t: "మీ చివరి project",
      b: ["చదవడం సగం; కట్టడం మిగతా సగం. ఈ app ని framework లేకుండా కట్టండి. తరువాత React నేర్చుకుంటే అది ఏ సమస్య తీరుస్తుందో వెంటనే అర్థమవుతుంది."],
      table: [["వారం", "ఏం కట్టాలి", "ఏ దశ"], ["1", "Menu list, search, filter", "1–3"], ["2", "Cart, total, localStorage", "3, 6"], ["3", "నకిలీ API, loading/error, retry", "5, 6"], ["4", "Modules, 10 tests", "7"], ["5", "Lighthouse 90+, XSS check, deploy", "8"], ["6", "AI తో ఒక feature, మీ review రాసి", "9"]],
      real: ["Interview లో", "“ఈ project లో కష్టమైన bug ఏది? ఎలా కనుక్కున్నారు?” అన్న ప్రశ్నకి మీ సొంత కథ ఉంటుంది. 193 జవాబులు బట్టీ పట్టినదానికంటే అదే బలం."],
      tip: "తరువాత ఎక్కడికి? TypeScript → React → Node.js → System Design. ఈ పునాది అన్నింటికీ పనికొస్తుంది."
    }
  ],
  quiz: [
    ["Timeout తర్వాత retry చేస్తే రెండు orders పడకుండా ఆపేది?", ["Debounce", "Idempotency key"], 1, "Server అదే key ని చూసి పాత ఫలితమే ఇస్తుంది."],
    ["Total ధరని ఎవరు నిర్ణయించాలి?", ["Browser", "Server"], 1, "Browser data ని ఎవరైనా మార్చవచ్చు."],
    ["`await fetch` జరుగుతున్నా page ఎందుకు ఆగదు?", ["JS multi-threaded", "Function పక్కకి తప్పుకుని stack ఖాళీ అవుతుంది"], 1, "Event loop మిగతా పనులు చూసుకుంటుంది."]
  ]
});
