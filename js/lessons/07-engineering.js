/* దశ 7: Modules, Patterns, Testing */
TJS.lesson({
  id: "modules", min: 9, t: "Modules & Bundlers", te: "ఒకే పెద్ద గదిలో అన్నీ కాకుండా, ఏ సామాను ఆ గదిలో",
  steps: [
    {
      k: "concept", t: "ఇంటికి గదులు ఎందుకు?",
      b: ["5000 lines ఒకే file లో ఉంటే వెతకలేం, ఇద్దరు కలిసి పనిచేయలేరు, పేర్లు గుద్దుకుంటాయి. **Module** అంటే ఒక file = ఒక గది. బయటికి ఇవ్వాలనుకున్నది మాత్రమే `export`; కావలసింది `import`."],
      code: "// price.js\nconst GST = 0.05;                         // బయటికి కనిపించదు\nexport const withGst = x => x * (1 + GST);  // named export\nexport default function format(x) { return '₹' + x; }\n\n// cart.js\nimport format, { withGst } from './price.js';\nimport * as price from './price.js';      // అన్నీ ఒక object గా\nimport { withGst as addTax } from './price.js';\n\n// కావలసినప్పుడే (code splitting)\nbtn.onclick = async () => {\n  const { openMap } = await import('./map.js');\n  openMap();\n};",
      viz: {
        nodes: [["app", "app.js", "entry", 14, 50], ["cart", "cart.js", "", 45, 20], ["map", "map.js", "🗺️ పెద్దది", 45, 82], ["price", "price.js", "", 80, 20]],
        links: [["app", "cart"], ["cart", "price"], ["app", "map"]],
        f: [
          ["@app", {}, "Browser మొదట `app.js` ని చదువుతుంది."],
          ["app>cart:import", {}, "`import` చూసి `cart.js` ని తెస్తుంది."],
          ["cart>price:import", {}, "అది అడిగినది కూడా. ఇలా **dependency graph** తయారవుతుంది."],
          ["price>cart:withGst", { price: "+run ✓" }, "లోపలివి ముందు run. ఒక module ఎన్నిసార్లు import చేసినా **ఒక్కసారే** run అవుతుంది."],
          ["cart>app:Cart", { cart: "+run ✓", app: "+run ✓" }, "తరువాత పైవి."],
          ["app>map:import()", { map: "+ఇప్పుడే" }, "Map button నొక్కినప్పుడే `map.js` download. మొదటి load వేగంగా ఉంటుంది."]
        ]
      },
      tip: "ఎక్కువగా named exports వాడండి: పేరు మార్చితే editor పట్టుకుంటుంది, tree shaking సులభం."
    },
    {
      k: "trade", t: "CommonJS vs ES Modules",
      table: [
        ["", "CommonJS (CJS)", "ES Modules (ESM)"],
        ["Syntax", "`require()`, `module.exports`", "`import`, `export`"],
        ["ఎక్కడ", "Node (పాత default)", "Browser + Node"],
        ["ఎప్పుడు తెలుస్తుంది", "Run అయ్యేటప్పుడు", "Run కాకముందే (static)"],
        ["Export విలువ", "ఆ క్షణపు విలువ copy", "Live binding"],
        ["Tree shaking", "కష్టం", "సులభం"],
        ["Top-level `await`", "లేదు", "ఉంది"]
      ],
      b: ["కొత్త project కి **ESM**. పాత Node code లో CJS ఇంకా కనిపిస్తుంది కాబట్టి చదవడం రావాలి."]
    },
    {
      k: "how", t: "Bundler: సామాను సర్దే packers",
      b: ["200 చిన్న files, TypeScript, CSS… వీటిని browser కి వేగంగా వెళ్ళే కొన్ని files గా సర్దేది **bundler** (Vite, esbuild, webpack). వాడని సామాను పారేయడమే **tree shaking**."],
      viz: {
        code: "// utils.js\nexport const add = (a, b) => a + b;\nexport const huge = () => '900 lines';\n\n// app.js\nimport { add } from './utils.js';\nconsole.log(add(2, 3));", nv: true,
        panels: [["src", "మీ files"], ["graph", "Bundler గుర్తించినది"], ["dist", "User కి వెళ్ళేది"]],
        f: [
          [0, { src: ["app.js", "utils.js", "style.css"] }, "మీ source files."],
          [6, { graph: ["app → utils.add ✓"] }, "Import static కాబట్టి run చేయకుండానే ఎవరికి ఏం కావాలో తెలుస్తుంది."],
          [3, { graph: ["app → utils.add ✓", "!huge: ఎవరూ అడగలేదు"] }, "`huge` ని ఎవరూ import చేయలేదు."],
          [2, { dist: ["+app.8f3a.js (add మాత్రమే)", "style.c21b.css"] }, "**Tree shaking**: `huge` పోయింది. Minify (పేర్లు చిన్నవి చేయడం) కూడా జరిగింది."],
          [0, {}, "File పేరులోని hash వల్ల content మారితేనే కొత్త పేరు; browser cache నిశ్చింతగా వాడుకోవచ్చు."]
        ]
      },
      real: ["`import _ from 'lodash'`", "ఒక్క `debounce` కోసం మొత్తం lodash (~70 KB minified) వస్తుంది. `lodash-es` నుండి named import చేస్తే కావలసింది మాత్రమే."]
    },
    {
      k: "example", t: "`package.json`: project జాతకం",
      code: "{\n  \"name\": \"kirana-app\",\n  \"version\": \"1.4.2\",\n  \"type\": \"module\",\n  \"scripts\": { \"dev\": \"vite\", \"test\": \"vitest\" },\n  \"dependencies\": { \"date-fns\": \"^4.1.0\" },\n  \"devDependencies\": { \"vite\": \"^8.0.0\" }\n}",
      pts: [["`dependencies`", "App నడవడానికి కావలసినవి"], ["`devDependencies`", "తయారుచేసేటప్పుడు మాత్రమే: tests, bundler"], ["`^4.1.0`", "4.x.x లో కొత్తది సరే, 5 వద్దు"], ["`package-lock.json`", "ఖచ్చితంగా ఏ version వచ్చిందో. Git లో తప్పక పెట్టండి"]]
    }
  ],
  quiz: [
    ["ఒకే module ని 5 files import చేస్తే ఎన్నిసార్లు run?", ["1", "5"], 0, "ఒక్కసారే; అందరూ అదే instance పంచుకుంటారు."],
    ["Tree shaking కి ఏది కావాలి?", ["`require`", "`import`/`export`"], 1, "Static గా తెలియాలి."],
    ["Test library ఎక్కడ ఉండాలి?", ["dependencies", "devDependencies"], 1, "User కి అవసరం లేదు."]
  ],
  qa: [
    [124, "What are modules and why are they useful?", "సొంత scope ఉన్న files; `export` చేసినవే బయటికి. లాభాలు: విడదీయడం, మళ్ళీ వాడటం, పేర్ల గొడవ లేకపోవడం, స్పష్టమైన dependencies, విడిగా test చేయడం."],
    [125, "CommonJS vs ES Modules?", "CJS: `require`, run-time, sync, Node. ESM: `import/export`, static, live bindings, browser + Node, tree shaking, top-level await. Node లో `\"type\": \"module\"` లేదా `.mjs`."],
    [126, "How do you import and export modules?", "Named: `export const x`, `import { x as y }`. Default: `export default`, `import anything`. Namespace: `import * as m`. Dynamic: `await import('./x.js')`. CJS: `module.exports = {}`, `require('./x')`."],
    [127, "What is a module bundler?", "Dependency graph ని చూసి files ని optimized bundles గా తయారుచేసే tool: Vite, webpack, esbuild, Rollup, Parcel. Code splitting, minify, TypeScript/CSS మార్పు, dev server, hash పేర్లు."],
    [128, "What is tree shaking?", "వాడని exports ని bundle నుండి తీసేయడం. ESM static structure మీద ఆధారం. `package.json` లో `\"sideEffects\": false` సాయపడుతుంది. CJS, side effects ఉన్న modules లో పనిచేయకపోవచ్చు."],
    [129, "What does package metadata (package.json) contain?", "`name`, `version`, `type`, `main`/`exports`, `scripts`, `dependencies`, `devDependencies`, `peerDependencies`, `engines`, `license`. Semver: major.minor.patch. ఖచ్చితమైన versions lock file లో."],
    [130, "What is your opinion on CommonJS vs ES Modules?", "కొత్త code కి ESM: ప్రామాణికం, browser లో నేరుగా, tree shaking. పాత Node projects లో CJS పనిచేస్తూ ఉంటే తొందరపడి మార్చక్కర్లేదు; కొత్త Node versions ESM ని `require` చేయగలవు. ఒకే package లో రెండూ ఇస్తే “dual package” సమస్య జాగ్రత్త."]
  ]
});

TJS.lesson({
  id: "patterns-create", min: 8, t: "Design Patterns 1: తయారుచేయడం", te: "అనుభవజ్ఞులు వందసార్లు ఎదుర్కొని కనుక్కున్న వంటకాలు",
  steps: [
    {
      k: "concept", t: "Pattern అంటే code కాదు, ఆలోచన",
      b: ["సాంబార్ కి ఒక పద్ధతి ఉంది; ప్రతి ఇంట్లో కొద్దిగా వేరు. **Design pattern** కూడా తరచు వచ్చే సమస్యకి తెలిసిన పద్ధతి. లాభం: “ఇక్కడ Observer వాడాం” అంటే team మొత్తానికి ఒక్క మాటలో అర్థం."],
      table: [["రకం", "ప్రశ్న", "ఉదాహరణలు"], ["Creational", "Objects ఎలా తయారుచేయాలి?", "Singleton, Factory, Prototype"], ["Structural", "ఎలా కలపాలి?", "Module, Decorator, Facade"], ["Behavioral", "ఎలా మాట్లాడుకోవాలి?", "Observer, Strategy, Command"]]
    },
    {
      k: "how", t: "Singleton: ఊరికి ఒకే water tank",
      b: ["App మొత్తానికి ఒక్క object చాలు: database connection, app settings. JavaScript లో module లో export చేసిన object ఎలాగూ ఒక్కటే, కాబట్టి ప్రత్యేక class తరచు అక్కర్లేదు."],
      viz: {
        code: "let instance;\nfunction getStore() {\n  if (!instance) instance = { user: 'guest' };\n  return instance;\n}\nconst a = getStore();\na.user = 'రవి';\nconst b = getStore();\nconsole.log(a === b, b.user);",
        panels: [["i", "instance"], ["v", "Variables"], ["out", "Console", "out"]],
        f: [
          [1, { i: ["undefined"] }, "ఇంకా ఎవరూ అడగలేదు."],
          [[3, 6], { i: ["+{ user: 'guest' }"], v: ["a → instance"] }, "మొదటిసారి: తయారుచేసింది."],
          [7, { i: ["{ user: 'రవి' }"] }, "`a` ద్వారా మార్చాం."],
          [[4, 8], { v: ["a → instance", "b → instance"] }, "రెండోసారి: ఉన్నదే ఇచ్చింది."],
          [9, { out: ["true రవి"] }, "ఇద్దరూ ఒకటే. శక్తి, ప్రమాదం రెండూ ఇదే."]
        ]
      },
      warn: "Singleton అంటే పేరు మార్చుకున్న global variable. Test లో ఒకదాని data మరొకదానికి అంటుకుంటుంది. నిజంగా ఒక్కటే ఉండాలన్నప్పుడే."
    },
    {
      k: "example", t: "Factory, Prototype",
      b: ["**Factory**: “నాకు UPI payment కావాలి” అని చెప్పండి; ఏ class, ఎలా తయారుచేయాలి అన్నది factory చూసుకుంటుంది."],
      code: "const makers = {\n  upi:  d => ({ pay: amt => `UPI ${d.id}: ₹${amt}` }),\n  card: d => ({ pay: amt => `Card **${d.last4}: ₹${amt}` }),\n  cod:  () => ({ pay: amt => `Delivery లో ₹${amt}` })\n};\nfunction createPayment(type, details) {\n  if (!Object.hasOwn(makers, type)) throw new Error('తెలియని payment: ' + type);\n  return makers[type](details);\n}\nconsole.log(createPayment('upi', { id: 'ravi@upi' }).pay(250));\nconsole.log(createPayment('cod').pay(99));\n\n// Prototype pattern: ఉన్నదాని నుండి కొత్తది\nconst baseThali = { rice: true, curry: 'పప్పు', price: 120 };\nconst special = Object.assign(Object.create(baseThali), { curry: 'గుత్తి వంకాయ', price: 160 });\nconsole.log(special.rice, special.curry);",
      out: "UPI ravi@upi: ₹250\nDelivery లో ₹99\ntrue గుత్తి వంకాయ",
      real: ["Checkout page", "కొత్త payment పద్ధతి (Wallet) రావాలంటే `makers` లో ఒక్క line. Checkout code ని తాకనక్కర్లేదు."]
    },
    {
      k: "how", t: "Module pattern: దాచి, కావలసింది ఇవ్వడం",
      b: ["ES Modules రాకముందు private data కి closure + IIFE వాడేవారు. పాత code లో ఇప్పటికీ కనిపిస్తుంది."],
      code: "const cart = (() => {\n  const items = [];                    // private\n  return {\n    add: x => items.push(x),\n    get count() { return items.length; }\n  };\n})();\ncart.add('పాలు');\nconsole.log(cart.count, cart.items);",
      out: "1 undefined"
    }
  ],
  quiz: [
    ["Type బట్టి వేరువేరు objects తయారుచేయాలి. ఏ pattern?", ["Singleton", "Factory", "Observer"], 1, "తయారీ వివరాలు ఒకేచోట."],
    ["Singleton కి ప్రధాన ఇబ్బంది?", ["నెమ్మది", "Hidden global state, test కష్టం"], 1, "ఎవరు మార్చారో తెలియదు."]
  ],
  qa: [
    [165, "What are design patterns and why use them?", "తరచు వచ్చే సమస్యలకి పరీక్షించిన, తిరిగి వాడగల పరిష్కార నమూనాలు. Creational, Structural, Behavioral. లాభం: ఉమ్మడి భాష, నిర్వహణ సులభం. సమస్య లేనిచోట పెడితే అనవసర సంక్లిష్టత."],
    [166, "Explain the Singleton pattern.", "ఒక్కటే instance, అందరికీ అదే. Config, logger, store. JS లో module-level object చాలు. ఇబ్బంది: దాగిన global state, tests మధ్య కలుషితం; కాబట్టి dependency ని parameter గా ఇవ్వడం తరచు మేలు."],
    [167, "Explain the Factory pattern.", "`new X` ని నేరుగా పిలవకుండా, input బట్టి సరైన object తయారుచేసి ఇచ్చే function. పిలిచేవాళ్ళకి class వివరాలు తెలియనక్కర్లేదు; కొత్త రకం చేర్చడం సులభం."],
    [169, "Explain the Module pattern.", "Closure (IIFE) తో private data ని దాచి, public methods మాత్రమే ఇచ్చే పద్ధతి. ఇప్పుడు ES Modules, `#private` fields ఆ పని చేస్తాయి; ఆలోచన (encapsulation) అదే."],
    [170, "Explain the Prototype pattern.", "ఉన్న object ని నమూనాగా వాడి కొత్తవి తయారుచేయడం: `Object.create(proto)`. Methods పంచుకోవడం వల్ల memory ఆదా. JavaScript వారసత్వమే ఈ ఆలోచన మీద నిర్మించబడింది."]
  ]
});

TJS.lesson({
  id: "patterns-behave", min: 9, t: "Design Patterns 2: ప్రవర్తన", te: "YouTube bell icon, Google Maps దారులు, Ctrl+Z",
  steps: [
    {
      k: "concept", t: "Observer: bell icon నొక్కినట్టు",
      b: ["Channel కొత్త video పెడితే subscribers అందరికీ notification. Channel కి ఒక్కొక్కరు ఎవరో తెలియనక్కర్లేదు. DOM `addEventListener` కూడా ఇదే."],
      viz: {
        nodes: [["ch", "Cart", "📢 subject", 16, 50], ["a", "Badge", "🔢", 80, 16], ["b", "Total", "₹", 80, 50], ["c", "Offers", "🎁", 80, 84]],
        links: [["ch", "a"], ["ch", "b"], ["ch", "c"]],
        f: [
          ["a>ch:subscribe", { ch: "1" }, "Badge: “మార్పు వస్తే చెప్పు”."],
          ["b>ch:subscribe", { ch: "2" }, "Total కూడా."],
          ["c>ch:subscribe", { ch: "3" }, "Offers కూడా. Cart code లో ఒక్క అక్షరం మారలేదు."],
          ["ch>a:changed", { a: "+3" }, "Cart మారింది. అందరికీ ఒక్కొక్కరికి చెబుతుంది."],
          ["ch>b:changed", { b: "+₹840" }, "Total తన పని తాను చూసుకుంటుంది."],
          ["ch>c:changed", { c: "+Free delivery" }, "Offers కూడా."],
          ["c>ch:unsubscribe", { ch: "2", c: null }, "Screen మూసేటప్పుడు **తప్పక unsubscribe**. లేకపోతే memory leak."]
        ]
      },
      code: "function createEmitter() {\n  const subs = new Set();\n  return {\n    subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },\n    emit(data) { for (const fn of [...subs]) fn(data); }\n  };\n}\nconst cart = createEmitter();\nconst off = cart.subscribe(n => console.log('Badge:', n));\ncart.subscribe(n => console.log('Total: ₹' + n * 50));\ncart.emit(2);\noff();\ncart.emit(3);",
      out: "Badge: 2\nTotal: ₹100\nTotal: ₹150"
    },
    {
      k: "example", t: "Strategy: గమ్యం ఒకటే, దారులు వేరు",
      b: ["Maps లో bike, car, నడక: గమ్యం అదే, లెక్క వేరు. పెద్ద `if/else` బదులు పద్ధతులను object లో పెట్టి ఎంచుకోవడం."],
      code: "const offers = {\n  none: t => t,\n  festival: t => t * 0.8,\n  flat50: t => Math.max(0, t - 50)\n};\nconst bill = (total, offer = 'none') => (offers[offer] ?? offers.none)(total);\n\nconsole.log(bill(500), bill(500, 'festival'), bill(30, 'flat50'));",
      out: "500 400 0",
      real: ["Shopping offers", "పండగకి కొత్త offer అంటే ఒక్క function చేర్చడం. పాత offers పాడవుతాయని భయం లేదు; ఒక్కోదాన్ని విడిగా test చేయవచ్చు."]
    },
    {
      k: "how", t: "Command: Ctrl+Z ఎలా పనిచేస్తుంది",
      b: ["ప్రతి పనిని `do`, `undo` ఉన్న చీటీగా రాసి దొంతర పెట్టడం. Undo అంటే పై చీటీ తీసి `undo` పిలవడమే."],
      viz: {
        code: "let text = '';\nconst done = [];\nconst type = s => ({ do: () => text += s, undo: () => text = text.slice(0, -s.length) });\nconst run = cmd => { cmd.do(); done.push(cmd); };\n\nrun(type('నమస్తే '));\nrun(type('రవి'));\ndone.pop().undo();\nconsole.log(text.trim());",
        panels: [["t", "text"], ["h", "History", "stack"], ["out", "Console", "out"]],
        f: [
          [1, { t: ["''"] }, "ఖాళీ editor."],
          [6, { t: ["'నమస్తే '"], h: ["type(నమస్తే)"] }, "పని చేసి, చీటీని history లో పెట్టాం."],
          [7, { t: ["'నమస్తే రవి'"], h: ["type(నమస్తే)", "type(రవి)"] }, "ఇంకో చీటీ."],
          [8, { t: ["'నమస్తే '"], h: ["type(నమస్తే)"] }, "**Undo**: పై చీటీ తీసి వెనక్కి."],
          [9, { out: ["నమస్తే"] }, "ఎన్ని మెట్లైనా వెనక్కి వెళ్ళవచ్చు."]
        ]
      }
    },
    {
      k: "pitfall", t: "Decorator, built-ins ని తాకడం",
      b: ["**Decorator**: అసలు function మార్చకుండా చుట్టూ అదనపు సామర్థ్యం. గిఫ్ట్ కి wrapper లా."],
      code: "const withLog = fn => (...args) => {\n  const r = fn(...args);\n  console.log(`${fn.name}(${args}) → ${r}`);\n  return r;\n};\nconst add = (a, b) => a + b;\nwithLog(add)(2, 3);\n\n// ❌ Built-in ని మార్చడం\nArray.prototype.last = function () { return this[this.length - 1]; };\nfor (const i in ['a']) console.log(i);     // 'last' కూడా వచ్చేసింది!\ndelete Array.prototype.last;",
      out: "add(2,3) → 5\n0\nlast",
      warn: "`Array.prototype` ని మార్చితే page లోని **అన్ని** libraries మీద ప్రభావం. MooTools చేసిన ఇలాంటి మార్పు వల్లే JavaScript లో `flatten` అనాల్సిన method కి `flat` అని పేరు పెట్టాల్సి వచ్చింది."
    }
  ],
  quiz: [
    ["Undo/redo కి ఏ pattern?", ["Command", "Factory", "Singleton"], 0, "ప్రతి పనికి `undo` ఉన్న object."],
    ["పెద్ద `if/else` discount లెక్కల బదులు?", ["Strategy", "Observer"], 0, "పద్ధతులు మార్చుకోగల functions."],
    ["Observer లో మర్చిపోకూడనిది?", ["`unsubscribe`", "`new`"], 0, "లేకపోతే memory leak."]
  ],
  qa: [
    [168, "Explain the Observer pattern.", "Subject దగ్గర subscribers list; మార్పు జరిగితే అందరికీ తెలియజేస్తుంది. ఉదా: DOM events, `EventEmitter`, RxJS, state stores. Loose coupling లాభం; unsubscribe మర్చిపోతే leak, ఎవరు ఎప్పుడు run అవుతారో వెతకడం కష్టం."],
    [171, "Explain the Decorator pattern.", "అసలు code మార్చకుండా చుట్టి అదనపు ప్రవర్తన: logging, caching, auth, retry. JS లో higher-order function చాలు. Class decorators (`@log`) TC39 stage 3; TypeScript, Babel తో వాడవచ్చు."],
    [172, "Explain the Strategy pattern.", "ఒకే పని చేసే వేరువేరు algorithms ని మార్చుకోగల functions/objects గా పెట్టి run time లో ఎంచుకోవడం. పెద్ద `switch` తొలగిపోతుంది. Sorting, validation, pricing, payment."],
    [173, "Explain the Command pattern.", "ఒక చర్యని object (`execute`, `undo`) గా మార్చడం. Undo/redo, queue, macro, logging సాధ్యం. Editors, drawing apps; Redux actions దగ్గరి బంధువులు."],
    [174, "Why avoid extending built-in objects?", "Global గా అందరినీ తాకుతుంది; libraries తో, భవిష్యత్తు ప్రామాణిక methods తో పేర్ల గొడవ; `for...in` లో కనిపించవచ్చు. బదులు utility function లేదా `class MyArray extends Array`. ప్రామాణిక polyfill మాత్రమే మినహాయింపు."]
  ]
});

TJS.lesson({
  id: "testing", min: 9, t: "Testing", te: "వడ్డించే ముందు ఒక్కసారి రుచి చూడటం",
  steps: [
    {
      k: "concept", t: "మూడు స్థాయిలు",
      b: ["ఉప్పు విడిగా రుచి చూడటం: **unit**. కూర మొత్తం రుచి: **integration**. అతిథిలా కూర్చుని పూర్తి భోజనం: **end-to-end (E2E)**."],
      viz: {
        nodes: [["e", "E2E", "🎭 కొన్ని, నెమ్మది", 50, 14], ["i", "Integration", "🔗 కొన్ని ఎక్కువ", 50, 50], ["u", "Unit", "🧱 చాలా, వేగం", 50, 86]],
        links: [], tall: true,
        f: [
          ["@u", { u: "ms లో" }, "**Unit**: ఒక్క function. `total([10,20]) === 30`. వందలు ఉన్నా సెకన్లలో అయిపోతాయి."],
          ["@i", { i: "భాగాలు కలిపి" }, "**Integration**: cart + price + offer కలిసి సరిగ్గా పనిచేస్తున్నాయా?"],
          ["@e", { e: "నిజమైన browser" }, "**E2E**: robot user login అయి, కొని, payment వరకు వెళ్తుంది. నమ్మకం ఎక్కువ, నెమ్మది, తరచు విరుగుతుంది."],
          ["@u,i,e", {}, "అడుగున ఎక్కువ, పైన తక్కువ: **test pyramid**."]
        ]
      },
      table: [["", "Unit", "Integration", "E2E"], ["వేగం", "చాలా వేగం", "మధ్యస్థం", "నెమ్మది"], ["తప్పు ఎక్కడో", "వెంటనే తెలుస్తుంది", "కొంత వెతకాలి", "కష్టం"], ["Tools", "Vitest, Jest", "Testing Library", "Playwright, Cypress"]]
    },
    {
      k: "example", t: "చిన్న test runner మనమే రాద్దాం",
      b: ["Jest, Vitest మాయ కాదు. 10 lines లో అసలు ఆలోచన ఇదే:"],
      code: "function test(name, fn) {\n  try { fn(); console.log('✓', name); }\n  catch (e) { console.log('✗', name, '→', e.message); }\n}\nconst expect = got => ({\n  toBe(want) { if (!Object.is(got, want)) throw new Error(`${want} రావాలి, ${got} వచ్చింది`); }\n});\n\nconst total = items => items.reduce((s, i) => s + i.price * i.qty, 0);\n\ntest('రెండు వస్తువులు', () => expect(total([{ price: 10, qty: 2 }, { price: 5, qty: 1 }])).toBe(25));\ntest('ఖాళీ cart', () => expect(total([])).toBe(0));\ntest('qty లేకపోతే 1 అనుకోవాలి', () => expect(total([{ price: 10 }])).toBe(10));",
      out: "✓ రెండు వస్తువులు\n✓ ఖాళీ cart\n✗ qty లేకపోతే 1 అనుకోవాలి → 10 రావాలి, NaN వచ్చింది",
      tip: "మూడో test ఒక bug ని పట్టుకుంది! `i.qty ?? 1` అని మార్చి Playground లో మళ్ళీ run చేయండి.",
      pts: [["Arrange", "Data సిద్ధం చేయి"], ["Act", "Function పిలువు"], ["Assert", "అనుకున్నది వచ్చిందా?"]]
    },
    {
      k: "how", t: "TDD: ఎరుపు, పచ్చ, శుభ్రం",
      viz: {
        nodes: [["r", "Red", "❌ test రాయి, fail", 20, 25], ["g", "Green", "✅ pass అయ్యేంత code", 80, 25], ["f", "Refactor", "🧹 శుభ్రం చేయి", 50, 82]],
        links: [["r", "g"], ["g", "f"], ["f", "r"]],
        f: [
          ["@r", { r: "!fail" }, "ముందు test రాయండి. Code లేదు కాబట్టి fail అవ్వాలి. ఏం కావాలో స్పష్టమైంది."],
          ["r>g:కొంచెం code", { r: null, g: "+pass" }, "Pass అవ్వడానికి సరిపడా code మాత్రమే."],
          ["g>f:tests ఉన్నాయి, భయం లేదు", { g: null, f: "మెరుగుపరుచు" }, "ఇప్పుడు శుభ్రం చేయండి. ఏదైనా విరిగితే test చెబుతుంది."],
          ["f>r:తరువాతి అవసరం", { f: null, r: "!కొత్త test" }, "మళ్ళీ మొదటి నుండి."]
        ]
      },
      b: ["Bug వచ్చినప్పుడు కూడా ఇదే: ముందు ఆ bug ని చూపించే test, తరువాత fix. ఆ bug మళ్ళీ తిరిగి రాదు."]
    },
    {
      k: "real", t: "నకిలీ bank: mocks, stubs, async tests",
      b: ["Payment test చేసిన ప్రతిసారీ నిజంగా డబ్బు కట్ అయితే? సినిమాలో stunt double లా నకిలీ bank వాడతాం. **Stub**: చెప్పిన జవాబు ఇస్తుంది. **Mock/spy**: ఎవరు, ఎన్నిసార్లు పిలిచారో కూడా గుర్తుంచుకుంటుంది."],
      code: "async function checkout(cart, bank) {\n  if (!cart.length) return 'ఖాళీ';\n  const r = await bank.charge(cart.length * 100);\n  return r.ok ? 'విజయం' : 'విఫలం';\n}\n\nconst calls = [];\nconst fakeBank = { charge: async amt => { calls.push(amt); return { ok: amt < 300 }; } };\n\n(async () => {\n  console.log(await checkout(['a', 'b'], fakeBank));\n  console.log(await checkout(['a', 'b', 'c'], fakeBank));\n  console.log(await checkout([], fakeBank));\n  console.log('bank ని పిలిచినవి:', calls);\n})();",
      out: "విజయం\nవిఫలం\nఖాళీ\nbank ని పిలిచినవి: [ 200, 300 ]",
      real: ["Testability = మంచి design", "`bank` ని parameter గా ఇచ్చాం కాబట్టి నకిలీది ఇవ్వగలిగాం. Function లోపలే `fetch` రాసి ఉంటే test కష్టమయ్యేది."],
      warn: "Async test లో `await`/`return` మర్చిపోతే, assert run కాకముందే test “pass” అయిపోతుంది!"
    },
    {
      k: "trade", t: "100% coverage అంటే bugs లేవనా?",
      b: ["Coverage “ఏ lines run అయ్యాయి” అని మాత్రమే చెబుతుంది; “సరైన జవాబు తనిఖీ చేశామా” అని కాదు. `expect` లేని test కూడా 100% ఇవ్వగలదు."],
      pts: [["మంచి test", "ప్రవర్తనని చూస్తుంది, లోపలి code తీరుని కాదు"], ["హద్దులు", "0, ఖాళీ, null, చాలా పెద్దది, తప్పు input"], ["స్వతంత్రం", "ఏ వరుసలో run చేసినా అదే ఫలితం"], ["పేరు", "“ఖాళీ cart కి 0” అని చదివితే అర్థం కావాలి"]]
    }
  ],
  quiz: [
    ["Login నుండి payment వరకు నిజమైన browser లో test?", ["Unit", "E2E"], 1, "User ప్రయాణం మొత్తం."],
    ["100% coverage అంటే?", ["Bugs లేవు", "అన్ని lines run అయ్యాయి, అంతే"], 1, "తనిఖీ నాణ్యత గురించి చెప్పదు."],
    ["TDD లో మొదటి మెట్టు?", ["Code రాయడం", "Fail అయ్యే test"], 1, "Red → Green → Refactor."]
  ],
  qa: [
    [155, "What are the types of software testing?", "Unit, integration, E2E, component, snapshot, visual regression, performance, accessibility, security, smoke, regression, acceptance. చేత్తో, automatic గా."],
    [156, "Unit vs integration vs end-to-end tests?", "Unit: ఒక function ఒంటరిగా, చాలా వేగం. Integration: భాగాలు కలిసి. E2E: నిజమైన browser లో పూర్తి user ప్రయాణం; నమ్మకం ఎక్కువ, నెమ్మది, సున్నితం. కింద ఎక్కువ, పైన తక్కువ."],
    [157, "What are popular JavaScript testing frameworks?", "Vitest, Jest, Mocha + Chai, Node built-in `node:test` (unit); Testing Library (component); Playwright, Cypress (E2E)."],
    [158, "How do you write unit tests?", "`describe`/`test` లో Arrange → Act → Assert. ఒక test ఒక ప్రవర్తన. హద్దు పరిస్థితులు, తప్పు input. బయటి dependencies ని నకిలీ చేయండి. Pure functions test చేయడం అతి సులభం."],
    [159, "What is test-driven development?", "Red (fail అయ్యే test) → Green (కనీస code) → Refactor. లాభం: స్పష్టమైన design, regression రక్షణ. ఖర్చు: మొదట నెమ్మది, UI అన్వేషణ దశలో అంతగా సరిపోదు."],
    [160, "What are mocks and stubs?", "Stub ముందే నిర్ణయించిన జవాబు ఇస్తుంది. Mock పిలుపుల మీద అంచనాలు తనిఖీ చేస్తుంది. Spy నిజమైనదాన్ని గమనిస్తుంది. Network, సమయం, payment కి. ఎక్కువ mock చేస్తే test నిజానికి దూరమవుతుంది."],
    [161, "How do you test asynchronous code?", "`async` test లో `await`, లేదా promise return; `await expect(p).rejects.toThrow()`. Timers కి fake timers (`vi.useFakeTimers`). `await` మర్చిపోతే తప్పుడు pass."],
    [162, "What are testing best practices?", "ప్రవర్తనని test చేయండి, implementation ని కాదు; స్వతంత్ర, నిర్ణీత tests; స్పష్టమైన పేర్లు; bug కి ముందు test; CI లో ప్రతి push కి; flaky tests ని వెంటనే సరిచేయండి."],
    [163, "What is code coverage?", "Tests run చేసిన statements, branches, functions, lines శాతం. తాకని చోట్లు చూపిస్తుంది. Branch coverage ఎక్కువ అర్థవంతం. లక్ష్యంగా 100% వెంటపడటం కంటే కీలకమైన logic కి మంచి tests మేలు."],
    [164, "What tools are used for JavaScript testing?", "Runners: Vitest, Jest, `node:test`. DOM: jsdom, Testing Library. E2E: Playwright, Cypress. API నకిలీ: MSW. Coverage: V8/Istanbul. CI: GitHub Actions."]
  ]
});

TJS.lesson({
  id: "clean-debug", min: 7, t: "Debugging & Clean Code", te: "Detective లా ఆలోచించడం",
  steps: [
    {
      k: "concept", t: "ఊహించకండి, ఆధారాలు వెతకండి",
      b: ["మంచి detective “వీడే అయ్యుంటాడు” అనడు; ఆధారాలతో అనుమానితులను తగ్గిస్తాడు. Debugging కూడా ప్రతిసారీ **వెతికే చోటుని సగానికి తగ్గించడం**."],
      viz: {
        code: "const raw = [{ p: '100', q: 2 }, { p: '50', q: 1 }];\nconst lines = raw.map(r => r.p * r.q);\nconst sub = lines.reduce((a, b) => a + b, 0);\nconst fee = '20';\nconst total = sub + fee;\nconsole.log(total);",
        panels: [["w", "Watch (విలువలు)"], ["th", "ఆలోచన"], ["out", "Console", "out"]],
        f: [
          [6, { out: ["!25020"], th: ["270 రావాలి!"] }, "**1. తిరిగి తెప్పించు.** తప్పు ఏంటి, ఏం రావాలి?"],
          [3, { w: ["lines: [200, 50]", "sub: 250 ✓"], th: ["సగం వరకు సరే"] }, "**2. మధ్యలో ఆపి చూడు** (breakpoint). ఇక్కడి వరకు బాగుంది. తప్పు కింద సగంలోనే."],
          [4, { w: ["lines: [200, 50]", "sub: 250 ✓", "!fee: '20' (string!)"] }, "**3. దగ్గరికి.** `fee` string."],
          [5, { th: ["+250 + '20' = '25020'"] }, "**4. కారణం.** `+` కలపడం కాదు, అతికించడం చేసింది."],
          [4, { th: ["+Number() అంచున చేయాలి", "+Test రాయాలి"] }, "**5. సరిచేసి, test రాయి.** Lines మార్చి చూసి “ఏదో పనిచేసింది” అనడం fix కాదు."]
        ]
      }
    },
    {
      k: "how", t: "DevTools ఆయుధాలు",
      table: [
        ["Tool", "ఎప్పుడు"],
        ["`debugger;` / breakpoint", "ఆ క్షణంలో అన్ని విలువలు చూడాలి"],
        ["Conditional breakpoint", "1000 సార్లు తిరిగే loop లో `id === 42` దగ్గర మాత్రమే"],
        ["Network tab", "Request వెళ్ళిందా? ఏం వచ్చింది?"],
        ["`console.table(arr)`", "Objects array ని పట్టికగా"],
        ["`console.trace()`", "ఎవరు పిలిచారు?"],
        ["`console.time('x')`", "ఎంత సమయం?"],
        ["Source maps", "Minified code బదులు మీ అసలు code"]
      ],
      tip: "Error message మొత్తం చదవండి. “Cannot read properties of undefined (reading 'name')”: ఏది undefined, ఏ line, అన్నీ అందులోనే ఉన్నాయి."
    },
    {
      k: "example", t: "చదవగలిగే code",
      code: "// ముందు\nfunction f(d) {\n  if (d) { if (d.amount) { if (d.status !== 'cancelled') { return d.amount * 0.9; } } } return 0;\n}\n\n// తర్వాత\nconst DISCOUNT = 0.1;\nfunction payable(order) {\n  if (!order?.amount) return 0;\n  if (order.status === 'cancelled') return 0;\n  return order.amount * (1 - DISCOUNT);\n}\nconsole.log(payable({ amount: 200, status: 'new' }), payable(null));",
      out: "180 0",
      pts: [["పేర్లు", "`d`, `f` కాదు; `order`, `payable`"], ["Early return", "లోపలికి లోపలికి `if` కాదు"], ["ఒక function, ఒక పని", "Screen లో పట్టేంత"], ["Files", "Feature వారీగా: `cart/`, `payment/`"], ["ఉమ్మడి code", "Modules, npm packages, monorepo. రెండుసార్లు కనిపించగానే కాదు, మూడోసారికి విడదీయండి"]],
      real: ["Formatting గొడవలు", "Prettier (format), ESLint (తప్పులు), TypeScript (types): ఇవి పెడితే review లో semicolons గురించి కాకుండా logic గురించి మాట్లాడతారు."]
    }
  ],
  quiz: [
    ["Bug report వచ్చింది. మొదట?", ["Code మార్చి చూడటం", "Bug ని మళ్ళీ తెప్పించడం"], 1, "Reproduce చేయలేకపోతే fix అయిందని చెప్పలేరు."],
    ["Loop లో 500వ సారి మాత్రమే తప్పు. ఏది?", ["500 `console.log`", "Conditional breakpoint"], 1, "Condition నిజమైనప్పుడే ఆగుతుంది."]
  ],
  qa: [
    [187, "What tools and techniques do you use for debugging?", "Chrome/VS Code breakpoints, conditional breakpoints, call stack, watch; Network, Performance, Memory tabs; `console.table/trace/time`; source maps; `git bisect`; error monitoring (Sentry). పద్ధతి: reproduce → isolate → కారణం → fix → test."],
    [190, "How do you share code between JavaScript files or projects?", "Files మధ్య ES Modules. Projects మధ్య npm package (public/private), monorepo workspaces (pnpm, npm workspaces, Nx, Turborepo). Node, browser రెండింటికీ అయితే platform APIs లేని pure code గా ఉంచండి."],
    [191, "How do you organize your code?", "Feature వారీ folders, చిన్న modules, ఒకవైపు dependencies, UI నుండి logic వేరు, స్పష్టమైన పేర్లు, ESLint + Prettier + TypeScript, tests పక్కనే, README. Team ఒకే పద్ధతి పాటించడం ముఖ్యం."]
  ]
});
