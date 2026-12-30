/* దశ 2: Functions & Scope */
TJS.lesson({
  id: "functions", min: 9, t: "Functions", te: "ఒకసారి రాసి, వంద సార్లు వాడుకునే యంత్రం",
  steps: [
    {
      k: "concept", t: "Mixer లాంటిది: వేసింది మారితే వచ్చేది మారుతుంది",
      b: [
        "Mixer లో మామిడి వేస్తే mango juice, దానిమ్మ వేస్తే pomegranate juice. యంత్రం ఒకటే. **Function** కూడా అంతే: ఒక పనికి పేరు పెట్టి, వేరువేరు విలువలతో మళ్ళీ మళ్ళీ వాడుకోవడం."
      ],
      viz: {
        nodes: [["in", "విలువలు", "🥭", 13, 50], ["fn", "gst(price, rate)", "⚙️", 50, 50], ["out", "ఫలితం", "🧾", 87, 50]],
        f: [
          ["@fn", { fn: "సిద్ధం" }, "Function ఒకసారి రాశాం: `gst(price, rate)`. `price`, `rate` ఖాళీ గిన్నెలు. వీటిని **parameters** అంటారు."],
          ["in>fn:1000, 18", {}, "పిలిచేటప్పుడు ఇచ్చే నిజమైన విలువలు **arguments**: `gst(1000, 18)`."],
          ["fn>out:+180", { out: "₹180" }, "`return` ద్వారా ఫలితం బయటికి వస్తుంది."],
          ["in>fn:500, 5", { out: null }, "అదే function, వేరే విలువలు: `gst(500, 5)`."],
          ["fn>out:+25", { out: "₹25" }, "వేరే ఫలితం. Code ఒక్క line కూడా మళ్ళీ రాయలేదు."]
        ]
      },
      pts: [["Parameter", "Function రాసేటప్పుడు పెట్టిన ఖాళీ పేరు"], ["Argument", "Function పిలిచేటప్పుడు ఇచ్చిన నిజమైన విలువ"]],
      tip: "**P**arameter = **P**laceholder. **A**rgument = **A**ctual value."
    },
    {
      k: "trade", t: "Function రాసే మూడు దారులు",
      code: "// 1. Declaration\nfunction add(a, b) { return a + b; }\n\n// 2. Expression\nconst sub = function (a, b) { return a - b; };\n\n// 3. Arrow\nconst mul = (a, b) => a * b;\n\nconsole.log(add(5, 2), sub(5, 2), mul(5, 2));",
      out: "7 3 10",
      table: [
        ["", "Declaration", "Expression", "Arrow"],
        ["రాసిన line కంటే పైన పిలవవచ్చా?", "అవును", "కాదు", "కాదు"],
        ["సొంత `this`", "ఉంది", "ఉంది", "లేదు (బయటిది వాడుతుంది)"],
        ["`new` తో వాడవచ్చా?", "అవును", "అవును", "కాదు"],
        ["ఎక్కడ బాగుంటుంది", "ముఖ్యమైన, పేరున్న పనులు", "Condition ని బట్టి తయారుచేయడం", "చిన్న callbacks"]
      ]
    },
    {
      k: "example", t: "Default parameters: ఇవ్వకపోతే ఏం చేయాలి?",
      b: ["“కారం ఎంత?” అని అడిగితే customer ఏమీ చెప్పకపోతే, medium అనుకుంటారు. అదే default."],
      code: "function order(dish, spice = 'medium', qty = 1) {\n  console.log(`${dish}, ${spice}, ${qty}`);\n}\n\norder('Biryani');\norder('Biryani', 'high');\norder('Biryani', undefined, 3); // undefined → default వస్తుంది\norder('Biryani', null, 3);      // null → default రాదు!",
      out: "Biryani, medium, 1\nBiryani, high, 1\nBiryani, medium, 3\nBiryani, null, 3",
      warn: "`null` అంటే “కావాలని ఖాళీ” అని అర్థం. కాబట్టి default వర్తించదు. API నుండి null వచ్చే చోట ఇది bug గా మారుతుంది.",
      real: ["Search page", "`search(query, page = 1, limit = 20)`: user మొదటిసారి వెతికినప్పుడు page, limit పంపనవసరం లేదు."]
    }
  ],
  quiz: [
    ["`function f(x) {}` లో `x`, `f(10)` లో `10` వరుసగా?", ["argument, parameter", "parameter, argument"], 1, "ఖాళీ పేరు parameter, నిజమైన విలువ argument."],
    ["`f(null)` పిలిస్తే, `function f(a = 5)` లో `a`?", ["5", "`null`"], 1, "Default కేవలం `undefined` కి మాత్రమే."]
  ],
  qa: [
    [27, "Function declaration vs function expression?", "Declaration: `function f() {}`; పూర్తిగా hoist అవుతుంది, రాసిన line కంటే ముందే పిలవవచ్చు. Expression: `const f = function () {}`; variable కి ఇచ్చిన విలువ, కాబట్టి ఆ line run అయ్యాకే వాడగలం. Expression ని callback గా పంపవచ్చు, condition లో తయారుచేయవచ్చు."],
    [28, "Parameter vs argument?", "Parameter: function definition లో ఉండే పేరు. Argument: పిలిచేటప్పుడు ఇచ్చే నిజమైన విలువ. తక్కువ arguments ఇస్తే మిగతావి `undefined`; ఎక్కువ ఇస్తే వదిలేస్తుంది (`arguments` లేదా rest లో దొరుకుతాయి)."],
    [37, "What are default parameters?", "Argument ఇవ్వకపోయినా, `undefined` ఇచ్చినా వాడే విలువ: `function f(a = 1)`. `null` కి వర్తించదు. Default expression ప్రతి call లో కొత్తగా లెక్కించబడుతుంది, ముందు parameters ని వాడుకోవచ్చు: `(w, h = w)`."]
  ]
});

TJS.lesson({
  id: "hoisting", min: 9, t: "Hoisting & TDZ", te: "రాసిన line కంటే ముందే వాడితే ఏమవుతుంది?",
  steps: [
    {
      k: "concept", t: "Attendance register",
      b: [
        "Class మొదలవ్వకముందే teacher దగ్గర పిల్లల పేర్ల list ఉంటుంది. పిల్లలు ఇంకా రాలేదు, కానీ పేర్లు తెలుసు. JavaScript కూడా code run చేసే ముందు declarations అన్నీ నమోదు చేసుకుంటుంది. దీన్నే **hoisting** అంటారు.",
        "“Code పైకి జరుగుతుంది” అని చాలా చోట్ల చెబుతారు. నిజానికి ఏదీ కదలదు; **Round 1 లో పేర్లు ముందే memory లో చేరతాయి**, అంతే."
      ],
      viz: {
        code: "console.log(a);\ngreet();\ntry {\n  console.log(b);\n} catch (e) { console.log(e.name); }\nvar a = 1;\nlet b = 2;\nfunction greet() { console.log('నమస్తే'); }",
        panels: [["mem", "Memory"], ["out", "Console", "out"]],
        f: [
          [[6, 7, 8], { mem: ["a: undefined", "!b: ⛔ TDZ (తాకకూడదు)", "+greet: ƒ పూర్తిగా సిద్ధం"] }, "**Round 1.** మూడు పేర్లూ నమోదయ్యాయి, కానీ మూడు రకాలుగా. ఇదే hoisting మొత్తం కథ."],
          [1, { out: ["undefined"] }, "**Round 2.** `var a` కి విలువ ఇంకా రాలేదు. Error కాదు, `undefined`."],
          [2, { out: ["undefined", "నమస్తే"] }, "Function declaration పూర్తిగా సిద్ధంగా ఉంది కాబట్టి పనిచేసింది."],
          [4, { out: ["undefined", "నమస్తే", "!ReferenceError"] }, "`let b` నమోదైంది కానీ **TDZ** లో ఉంది. ముట్టుకుంటే error."],
          [6, { mem: ["a: 1", "!b: ⛔ TDZ (తాకకూడదు)", "+greet: ƒ పూర్తిగా సిద్ధం"] }, "ఇప్పుడు `a` కి 1 వచ్చింది."],
          [7, { mem: ["a: 1", "+b: 2", "+greet: ƒ పూర్తిగా సిద్ధం"] }, "ఈ line తో TDZ ముగిసింది. ఇక `b` ని వాడవచ్చు."]
        ]
      }
    },
    {
      k: "how", t: "TDZ: తాళం వేసిన గది",
      b: [
        "**Temporal Dead Zone**: block మొదలైనప్పటి నుండి `let`/`const` declare line వరకు ఉన్న కాలం. పేరు ఉంది అని JavaScript కి తెలుసు, కానీ వాడనివ్వదు.",
        "ఇది శిక్ష కాదు, రక్షణ. `var` లా నిశ్శబ్దంగా `undefined` ఇచ్చి bug దాచకుండా, తప్పు జరిగిన చోటే చెబుతుంది."
      ],
      code: "let price = 100;\n{\n  try {\n    console.log(price); // బయటి 100 వస్తుందా?\n  } catch (e) {\n    console.log(e.message);\n  }\n  let price = 50;\n}",
      out: "Cannot access 'price' before initialization",
      tip: "బయటి `price` ని చూపించలేదు అంటే, లోపలి `price` **hoist అయింది** అన్నమాట. “let, const hoist కావు” అనడం తప్పు అనడానికి ఇదే రుజువు."
    },
    {
      k: "trade", t: "ఏది ఎలా hoist అవుతుంది?",
      table: [
        ["ఏది", "Round 1 లో విలువ", "ముందే వాడితే"],
        ["`var x`", "`undefined`", "`undefined` వస్తుంది"],
        ["`let` / `const`", "TDZ", "`ReferenceError`"],
        ["`function f(){}`", "పూర్తి function", "పనిచేస్తుంది"],
        ["`var f = function(){}`", "`undefined`", "`TypeError: f is not a function`"],
        ["`const f = () => {}`", "TDZ", "`ReferenceError`"],
        ["`class A {}`", "TDZ", "`ReferenceError`"]
      ],
      code: "try { hi(); } catch (e) { console.log(e.name, e.message); }\nvar hi = function () {};\n\ntry { yo(); } catch (e) { console.log(e.name); }\nconst yo = () => {};",
      out: "TypeError hi is not a function\nReferenceError"
    },
    {
      k: "pitfall", t: "నిజంగా వచ్చే bugs, తప్పించుకునే దారి",
      code: "var discount = 10;\nfunction pay() {\n  console.log(discount);   // 10 అనుకున్నారా?\n  if (false) {\n    var discount = 50;     // ఎప్పుడూ run కాదు, కానీ hoist అవుతుంది\n  }\n}\npay();",
      out: "undefined",
      b: ["`if (false)` లోపల ఉన్నా, `var` function మొత్తానికి hoist అయి బయటి `discount` ని కప్పేసింది."],
      pts: [
        ["1", "`const` ముందు, అవసరమైతే `let`. `var` వద్దు."],
        ["2", "వాడే ముందే declare చేయండి, block పైభాగంలో."],
        ["3", "ESLint: `no-use-before-define`, `no-var`."]
      ],
      real: ["పాత projects ని మార్చేటప్పుడు", "`var` ని గుడ్డిగా `let` గా మారిస్తే, అంతవరకు `undefined` తో నడిచిన code ఒక్కసారిగా `ReferenceError` ఇస్తుంది. Migration లో ఒక్కో file మార్చి test చేయడానికి కారణం ఇదే."]
    }
  ],
  quiz: [
    ["`console.log(x); let x = 5;`", ["5", "`undefined`", "`ReferenceError`"], 2, "`x` TDZ లో ఉంది."],
    ["ఏది రాసిన line కంటే ముందే పిలవవచ్చు?", ["`const f = () => {}`", "`function f() {}`", "`var f = function () {}`"], 1, "Function declaration మాత్రమే పూర్తిగా hoist అవుతుంది."],
    ["“let hoist కాదు” అనే మాట?", ["నిజం", "తప్పు: hoist అవుతుంది, కానీ TDZ లో ఉంటుంది"], 1, "లోపలి `let` బయటి variable ని కప్పేయడం దీనికి రుజువు."]
  ],
  qa: [
    [12, "What is hoisting?", "Code run అయ్యే ముందు creation phase లో declarations memory లో నమోదవడం. Code స్థానం మారదు. `var` → `undefined`, function declaration → పూర్తి function, `let`/`const`/`class` → నమోదవుతాయి కానీ TDZ లో ఉంటాయి."],
    [13, "How does hoisting differ for var, let and const?", "మూడూ hoist అవుతాయి. `var` వెంటనే `undefined` తో మొదలవుతుంది కాబట్టి ముందే చదివితే error రాదు. `let`, `const` కి declare line run అయ్యేవరకు విలువ ఉండదు; ముందే వాడితే `ReferenceError` (TDZ)."],
    [14, "How does hoisting affect function declarations and expressions?", "Declaration body తో సహా hoist అవుతుంది, పైనుండే పిలవవచ్చు. Expression లో variable మాత్రమే hoist అవుతుంది: `var` అయితే `TypeError: not a function`, `let`/`const` అయితే `ReferenceError`."],
    [15, "What problems can hoisting cause?", "`undefined` నిశ్శబ్దంగా వ్యాపించడం, లోపలి `var` బయటి variable ని కప్పేయడం, loop లోని `var i` బయటికి కారడం, ఒకే పేరున్న రెండు functions లో చివరిది గెలవడం. Code చదివే order, run అయ్యే order వేరుగా అనిపిస్తాయి."],
    [16, "How do you avoid hoisting problems?", "`const`/`let` వాడండి (అవి hoist అవుతాయి, కానీ TDZ తప్పుని వెంటనే చూపిస్తుంది). వాడే ముందు declare చేయండి. Strict mode లేదా ES modules వాడితే, declare చేయని పేరుకి విలువ పెట్టినా వెంటనే error వస్తుంది. ESLint లో `no-var`, `no-use-before-define` పెట్టండి."],
    [29, "What is function hoisting?", "Function declaration తన body తో సహా creation phase లో సిద్ధమవడం. అందుకే file పైన ముఖ్యమైన logic, కింద helper functions పెట్టి చదవడానికి వీలుగా రాయవచ్చు. Arrow, function expressions కి ఇది వర్తించదు."]
  ]
});

TJS.lesson({
  id: "scope", min: 8, t: "Scope & Lexical Scope", te: "ఏ variable ఎక్కడి నుండి కనిపిస్తుంది?",
  steps: [
    {
      k: "concept", t: "ఇల్లు, గది, బీరువా",
      b: [
        "బీరువా పక్కన నిలబడి చూస్తే బీరువా, గది, ఇల్లు అన్నీ కనిపిస్తాయి. కానీ hall లో ఉన్నవాళ్ళకి bedroom బీరువా లోపల ఏముందో కనిపించదు. **లోపలి నుండి బయటికి కనిపిస్తుంది; బయటి నుండి లోపలికి కనిపించదు.**"
      ],
      viz: {
        code: "const city = 'Vizag';\nfunction shop() {\n  const owner = 'రాము';\n  if (true) {\n    const offer = '10%';\n    console.log(offer, owner, city);\n  }\n  console.log(typeof offer);\n}\nshop();",
        cols: 2,
        panels: [["b", "Block { }"], ["f", "Function shop"], ["g", "Global"], ["out", "Console", "out"]],
        f: [
          [1, { g: ["city: 'Vizag'"] }, "**Global scope**: అందరికీ కనిపిస్తుంది."],
          [3, { f: ["owner: 'రాము'"] }, "**Function scope**: `shop` లోపల మాత్రమే."],
          [5, { b: ["offer: '10%'"] }, "**Block scope**: ఈ `{ }` లోపల మాత్రమే."],
          [6, { b: ["+offer: '10%' ✓"] }, "`offer` కావాలి. ఇక్కడే ఉంది."],
          [6, { f: ["+owner: 'రాము' ✓"] }, "`owner` ఇక్కడ లేదు. ఒక మెట్టు బయట వెతికాం, దొరికింది."],
          [6, { g: ["+city: 'Vizag' ✓"], out: ["10% రాము Vizag"] }, "`city` కోసం ఇంకో మెట్టు బయటికి. ఈ మెట్ల వరుసే **scope chain**."],
          [8, { b: [], f: ["owner: 'రాము'"], g: ["city: 'Vizag'"], out: ["10% రాము Vizag", "undefined"] }, "Block అయిపోయింది. బయటి నుండి `offer` కనిపించదు."]
        ]
      }
    },
    {
      k: "how", t: "Lexical: ఎక్కడ **రాశారో** అదే ముఖ్యం",
      b: ["Function ఎక్కడి నుండి **పిలిచారు** అన్నది కాదు, ఎక్కడ **రాశారు** అన్నదే scope ని నిర్ణయిస్తుంది. దీన్నే lexical (static) scope అంటారు."],
      code: "const lang = 'తెలుగు';\nfunction show() { console.log(lang); }\n\nfunction other() {\n  const lang = 'English';\n  show();   // ఏది print అవుతుంది?\n}\nother();",
      out: "తెలుగు",
      like: "మీరు Delhi లో ఉన్నా, మీ సొంత ఊరు మారదు. Function పుట్టిన చోటే దాని “సొంత ఊరు”; బయటి variables ని అక్కడి నుండే వెతుక్కుంటుంది."
    },
    {
      k: "trade", t: "Scopes పోలిక",
      table: [
        ["Scope", "ఎవరు తయారుచేస్తారు", "ఎంతకాలం", "వాడకం"],
        ["Global", "File / script పైభాగం", "Page ఉన్నంతవరకు", "వీలైనంత తక్కువ"],
        ["Module", "`type=\"module\"` file", "Page ఉన్నంతవరకు", "Modern apps లో సహజం"],
        ["Function", "ప్రతి function call", "Call పూర్తయ్యేవరకు (closure లేకపోతే)", "Logic కి కావలసినవి"],
        ["Block", "`{ }` + `let`/`const`", "Block పూర్తయ్యేవరకు", "తాత్కాలిక విలువలు"]
      ],
      real: ["Third-party scripts", "ఒక page లో analytics, chat widget, ads scripts అన్నీ కలిసి ఉంటాయి. ఎవరైనా global లో `data` అనే పేరు పెడితే అందరితో గొడవ. అందుకే ప్రతి ఒక్కరూ తమ code ని function / module scope లో చుట్టేస్తారు."],
      warn: "`var` కి block తెలియదు. `if`, `for` లోపల రాసినా function మొత్తానికి కనిపిస్తుంది."
    }
  ],
  quiz: [
    ["Scope ని నిర్ణయించేది?", ["Function ఎక్కడ పిలిచాం", "Function ఎక్కడ రాశాం"], 1, "అదే lexical scope."],
    ["Variable ఏ scope లోనూ దొరకకపోతే?", ["`undefined`", "`ReferenceError`", "`null`"], 1, "Global వరకు వెతికి దొరకకపోతే `ReferenceError`."],
    ["లోపలి function నుండి బయటి variable ని చదవగలమా?", ["అవును", "కాదు"], 0, "Scope chain లోపలి నుండి బయటికి వెళ్తుంది."]
  ],
  qa: [
    [77, "What is lexical scoping?", "Variable ఎక్కడ దొరుకుతుందో code **రాసిన స్థానం** బట్టి నిర్ణయించడం, పిలిచిన చోటు బట్టి కాదు. లోపలి function తన చుట్టూ రాసిన scopes అన్నింటినీ చూడగలదు. Closures పనిచేయడానికి ఇదే పునాది."],
    [78, "What is scope in JavaScript?", "ఒక variable కనిపించే పరిధి. రకాలు: global, module, function, block (`let`/`const`). పేరు కావాలంటే ముందు ప్రస్తుత scope, తరువాత ఒక్కో బయటి scope (scope chain), చివరికి global; దొరకకపోతే `ReferenceError`."],
    [81, "Global vs function vs block scope?", "Global: అంతటా కనిపిస్తుంది, page ఉన్నంతవరకు ఉంటుంది. Function: ఆ function లోపల మాత్రమే (`var`, `let`, `const` మూడూ). Block: `{ }` లోపల మాత్రమే, `let`/`const`/`class` కి. `var` block ని పట్టించుకోదు."]
  ]
});

TJS.lesson({
  id: "closures", min: 11, t: "Closures", te: "ఇల్లు వదిలి వెళ్ళినా, ఊరి జ్ఞాపకాలు మూటగట్టుకున్న function",
  steps: [
    {
      k: "concept", t: "వీపున సంచి మోసుకెళ్ళే function",
      b: [
        "ఊరు వదిలి city కి వెళ్ళే అబ్బాయి, అమ్మ ఇచ్చిన ఆవకాయ సంచిలో పెట్టుకుని వెళ్తాడు. ఊరిలో ఇల్లు మూసేసినా, ఆవకాయ అతని దగ్గరే ఉంటుంది.",
        "Function కూడా తాను **పుట్టిన చోటు variables** ని సంచిలో మోసుకెళ్తుంది. బయటి function పూర్తైపోయినా అవి చెరిగిపోవు. ఈ **function + సంచి** కలిపి **closure**."
      ],
      viz: {
        code: "function createCounter() {\n  let count = 0;\n  return function () {\n    count++;\n    return count;\n  };\n}\nconst likes = createCounter();\nconsole.log(likes());\nconsole.log(likes());",
        panels: [["stack", "Call Stack", "stack"], ["bag", "🎒 likes సంచి (closure)"], ["out", "Console", "out"]],
        f: [
          [8, { stack: ["Global", "createCounter()"] }, "`createCounter` పిలిచాం."],
          [2, { stack: ["Global", "createCounter() · count: 0"] }, "లోపల `count = 0` తయారైంది."],
          [3, { bag: ["count: 0"] }, "ఒక కొత్త function పుట్టింది. అది `count` వాడుతుంది కాబట్టి దాన్ని సంచిలో పెట్టుకుంది."],
          [8, { stack: ["Global"] }, "`createCounter` పూర్తైంది, stack నుండి పోయింది. మామూలుగా `count` కూడా పోవాలి…"],
          [9, { stack: ["Global", "likes()"] }, "`likes()` పిలిచాం. `count` ఎక్కడ దొరుకుతుంది?"],
          [4, { bag: ["+count: 1"] }, "సంచిలో! అక్కడే పెంచింది."],
          [9, { stack: ["Global"], out: ["1"] }, "1 వచ్చింది."],
          [10, { bag: ["+count: 2"], out: ["1", "2"] }, "రెండోసారి 0 నుండి మొదలుకాలేదు. సంచిలో జ్ఞాపకం అలాగే ఉంది."]
        ]
      },
      tip: "ప్రతి `createCounter()` call కి **వేరే సంచి**. రెండు counters ఒకదానితో ఒకటి కలవవు."
    },
    {
      k: "example", t: "Private variables: ATM లాంటి భద్రత",
      b: ["ATM లో డబ్బు లోపల ఉంటుంది. మీరు చేయి పెట్టి తీయలేరు; buttons ద్వారా మాత్రమే. Closure తో అదే భద్రత."],
      code: "function createWallet(start) {\n  let balance = start;                 // బయటికి కనిపించదు\n  return {\n    add(amount) { balance += amount; },\n    pay(amount) {\n      if (amount > balance) return 'డబ్బు సరిపోదు';\n      balance -= amount;\n      return 'చెల్లించాం';\n    },\n    get balance() { return balance; }\n  };\n}\nconst w = createWallet(100);\nconsole.log(w.pay(500));\nw.add(500);\nconsole.log(w.pay(500), w.balance);\nw.balance = 999999;                    // దొంగతనం ప్రయత్నం\nconsole.log(w.balance);",
      out: "డబ్బు సరిపోదు\nచెల్లించాం 100\n100",
      real: ["React Hooks", "`useState` లోని state ని మీ component function run అయి ముగిసిన తర్వాత కూడా React గుర్తుంచుకుంటుంది; మీ click handlers ఆ render లోని విలువలను closure గా పట్టుకుంటాయి. “Stale closure” bug రావడానికి కారణం ఇదే."]
    },
    {
      k: "pitfall", t: "Interview favourite: loop లో `var`",
      code: "for (var i = 1; i <= 3; i++) {\n  setTimeout(() => console.log('var', i), 0);\n}\nfor (let j = 1; j <= 3; j++) {\n  setTimeout(() => console.log('let', j), 0);\n}",
      out: "var 4\nvar 4\nvar 4\nlet 1\nlet 2\nlet 3",
      b: [
        "`var i` మొత్తం loop కి **ఒక్కటే**. మూడు callbacks అదే `i` ని చూస్తున్నాయి. అవి run అయ్యేసరికి loop ముగిసి `i` 4 అయింది.",
        "`let j` కి ప్రతి round లో **కొత్త copy**. ప్రతి callback సంచిలో తన సొంత `j`."
      ],
      like: "`var`: ముగ్గురూ ఒకే గోడ గడియారం చూస్తున్నారు; ఆలస్యంగా చూస్తే అందరికీ ఒకే సమయం. `let`: ముగ్గురికీ ఆ క్షణంలో తీసిన photo ఇచ్చారు."
    },
    {
      k: "trade", t: "లాభాలు, ఖర్చులు",
      pts: [
        ["+ Private data", "బయటి నుండి ఎవరూ పాడుచేయలేరు"],
        ["+ గుర్తుంచుకోవడం", "Debounce, memoize, once, event handlers"],
        ["− Memory", "Function బతికి ఉన్నంతవరకు సంచిలోని data కూడా ఉంటుంది"],
        ["− పాత విలువ", "Closure తయారైనప్పటి variable ని పట్టుకుంటుంది; కొత్త render విలువ రాదు"]
      ],
      code: "function once(fn) {\n  let done = false, result;\n  return (...args) => {\n    if (!done) { done = true; result = fn(...args); }\n    return result;\n  };\n}\nconst pay = once(() => { console.log('💳 డబ్బు కట్ అయింది'); return 'TXN1'; });\nconsole.log(pay());\nconsole.log(pay()); // user రెండుసార్లు click చేశాడు",
      out: "💳 డబ్బు కట్ అయింది\nTXN1\nTXN1",
      real: ["Pay button", "User కంగారులో “Pay” ని రెండుసార్లు నొక్కినా డబ్బు ఒక్కసారే కట్ అవ్వాలి. Client లో `once` ఒక రక్షణ; server లో idempotency key తప్పనిసరి."]
    }
  ],
  quiz: [
    ["Closure అంటే?", ["Function ని మూసేయడం", "Function + తాను పుట్టిన scope లోని variables", "ఒక రకమైన loop"], 1, "Function ఎక్కడికి వెళ్ళినా తన lexical scope ని మోసుకెళ్తుంది."],
    ["`const a = createCounter(), b = createCounter(); a(); a(); b();` `b()` ఏమిచ్చింది?", ["1", "3"], 0, "ప్రతి call కి వేరే closure. `b` కి ఇది మొదటి call."],
    ["`for (var i…)` + `setTimeout` సమస్యకి సులభమైన పరిష్కారం?", ["`setTimeout` సమయం పెంచడం", "`var` ని `let` గా మార్చడం"], 1, "ప్రతి iteration కి కొత్త binding వస్తుంది."]
  ],
  qa: [
    [76, "What is a closure and why use one?", "Function, తాను రాయబడిన scope లోని variables ని కలిపి closure అంటారు. బయటి function ముగిసినా వాటిని చదవగలదు, మార్చగలదు. ఉపయోగాలు: private data, function factories, debounce/throttle, memoization, currying, event handlers లో state."],
    [79, "How do closures create private variables?", "బయటి function లో `let` variable పెట్టి, దాన్ని వాడే methods మాత్రమే return చేయండి. Variable కి నేరుగా దారి లేదు. Classes లో ఇదే పని `#field` చేస్తుంది. Closure పద్ధతిలో ప్రతి instance కి methods కొత్తగా తయారవుతాయి; class లో prototype మీద ఒకసారే."],
    [80, "What are the pitfalls of closures?", "(1) Memory: పెద్ద data ని closure పట్టుకుని ఉంటే GC విడుదల చేయలేదు; listeners తీసేయండి. (2) `var` + loop: అందరూ ఒకే variable. (3) Stale closure: React `useEffect` లో పాత state; సరైన dependencies లేదా functional update వాడండి. (4) అవసరం లేని చోట వాడితే debug కష్టం."]
  ]
});

TJS.lesson({
  id: "higher-order", min: 8, t: "Callbacks, Higher-Order, IIFE", te: "Function ని ఇంకో function చేతిలో పెట్టడం",
  steps: [
    {
      k: "concept", t: "“పని అయ్యాక ఈ number కి phone చేయి”",
      b: [
        "Mechanic కి bike ఇచ్చి, “అయ్యాక ఈ number కి call చేయి” అంటాం. ఆ number ఒక **callback**. ఎప్పుడు call చేయాలో mechanic నిర్ణయిస్తాడు, మనం కాదు.",
        "JavaScript లో function కూడా ఒక విలువే. దాన్ని variable లో పెట్టవచ్చు, వేరే function కి పంపవచ్చు, return చేయవచ్చు. Function ని తీసుకునే లేదా return చేసే function **higher-order function**."
      ],
      viz: {
        code: "const prices = [100, 250];\nconst addGst = p => p * 1.18;\n\nfunction myMap(list, fn) {\n  const out = [];\n  for (const x of list) out.push(fn(x));\n  return out;\n}\nconsole.log(myMap(prices, addGst));",
        panels: [["in", "list"], ["call", "fn(x) పిలుపు"], ["res", "out"], ["log", "Console", "out"]], cols: 2,
        f: [
          [[1, 2], { in: ["100", "250"] }, "ధరల list, మరియు “GST కలుపు” అనే చిన్న function."],
          [9, { call: ["addGst చేతికి ఇచ్చాం"] }, "`addGst` ని పిలవట్లేదు; brackets లేవు చూడండి. Function నే చేతికి ఇస్తున్నాం."],
          [6, { in: ["+100", "250"], call: ["addGst(100) → 118"], res: ["118"] }, "`myMap` ప్రతి వస్తువుకి మన function ని తానే పిలుస్తుంది."],
          [6, { in: ["100", "+250"], call: ["addGst(250) → 295"], res: ["118", "295"] }, "`myMap` కి GST గురించి ఏమీ తెలియదు. “ఏం చేయాలి” అనేది మనం ఇచ్చాం."],
          [9, { in: ["100", "250"], call: [], log: ["[ 118, 295 ]"] }, "ఇదే array లోని నిజమైన `map` వెనుక ఆలోచన."]
        ]
      },
      real: ["ఎక్కడ చూసినా callbacks", "`button.addEventListener('click', fn)`, `setTimeout(fn, 500)`, `array.sort(fn)`, React లో `onClick={fn}`: అన్నీ ఇదే పద్ధతి."]
    },
    {
      k: "example", t: "Anonymous function: పేరు లేని ఒక్కసారి పని",
      b: ["ఒకే చోట ఒకసారే వాడే చిన్న function కి పేరు అవసరం లేదు. కానీ పెద్దదైతే పేరు పెట్టండి; stack trace లో పేరు కనిపిస్తే debugging సులభం."],
      code: "const cart = [\n  { name: 'పాలు', price: 30, qty: 2 },\n  { name: 'Bread', price: 45, qty: 1 }\n];\nconst total = cart\n  .map(i => i.price * i.qty)\n  .reduce((sum, x) => sum + x, 0);\nconsole.log(total);",
      out: "105",
      warn: "`onClick={save()}` అని రాస్తే వెంటనే run అయిపోతుంది. `onClick={save}` లేదా `onClick={() => save(id)}` రాయాలి. Function ని **ఇవ్వడం**, **పిలవడం** వేరు."
    },
    {
      k: "how", t: "IIFE: పుట్టగానే పనిచేసి మాయమయ్యే function",
      b: [
        "**Immediately Invoked Function Expression**: రాసిన వెంటనే run అవుతుంది. లోపలి variables బయటికి కనిపించవు.",
        "Modules, `let`/`const` రాకముందు global ని శుభ్రంగా ఉంచడానికి ఇదే దారి. ఇప్పుడు ఎక్కువగా పాత code లో, bundler output లో కనిపిస్తుంది."
      ],
      code: "const bank = (function () {\n  let balance = 1000;               // బయటికి కనిపించదు\n  return { show: () => balance };\n})();\n\nconsole.log(bank.show());\nconsole.log(typeof balance);",
      out: "1000\nundefined"
    }
  ],
  quiz: [
    ["`setTimeout(greet(), 1000)` లో తప్పు ఏంటి?", ["ఏమీ లేదు", "`greet` వెంటనే run అవుతుంది"], 1, "Brackets పెడితే పిలిచినట్టే. `setTimeout(greet, 1000)` రాయాలి."],
    ["Higher-order function ఏది?", ["`Math.max`", "`array.map`", "`parseInt`"], 1, "`map` ఒక function ని argument గా తీసుకుంటుంది."]
  ],
  qa: [
    [33, "What is a higher-order function?", "Function ని argument గా తీసుకునే, లేదా function ని return చేసే function. ఉదా: `map`, `filter`, `reduce`, `setTimeout`, `debounce`. “ఎలా తిరగాలి” అనేదాన్ని “ఏం చేయాలి” నుండి వేరు చేసి code ని మళ్ళీ వాడుకునేలా చేస్తుంది."],
    [34, "What is a callback function?", "వేరే function కి argument గా ఇచ్చే function; అది సరైన సమయంలో పిలుస్తుంది. Synchronous (`arr.map(cb)`) లేదా asynchronous (`setTimeout(cb)`, click handler) కావచ్చు."],
    [35, "When are anonymous functions used?", "ఒకే చోట వాడే చిన్న callbacks, IIFE, array methods. నష్టాలు: stack trace లో పేరు ఉండకపోవచ్చు, తనని తానే పిలుచుకోలేదు, `removeEventListener` కి అదే reference కావాలి కాబట్టి తీసేయలేం."],
    [38, "What is an IIFE and why use it?", "`(function () { … })()`: తయారైన వెంటనే run అయ్యే function expression. వేరే scope సృష్టించి global ని కాపాడుతుంది, private data ఇస్తుంది. Async IIFE `(async () => { await … })()` ఇప్పటికీ ఉపయోగం. Modern code లో ES modules, block scope ఈ అవసరాన్ని తగ్గించాయి."]
  ]
});

TJS.lesson({
  id: "recursion", min: 8, t: "Recursion", te: "అద్దంలో అద్దం: తనని తానే పిలుచుకునే function",
  steps: [
    {
      k: "concept", t: "డబ్బాలో డబ్బా, అందులో ఇంకో డబ్బా",
      b: [
        "Gift డబ్బా తెరిస్తే ఇంకో డబ్బా, అది తెరిస్తే ఇంకోటి… చివరి డబ్బాలో gift. ప్రతిసారీ చేసే పని ఒకటే: “తెరువు, లోపల డబ్బా ఉంటే మళ్ళీ అదే పని చేయి”.",
        "Recursion కి రెండు భాగాలు తప్పనిసరి: **base case** (ఎప్పుడు ఆపాలి), **recursive case** (సమస్యని చిన్నది చేసి మళ్ళీ పిలవడం)."
      ],
      viz: {
        code: "function fact(n) {\n  if (n === 1) return 1;\n  return n * fact(n - 1);\n}\nconsole.log(fact(4));",
        panels: [["stack", "Call Stack", "stack"], ["calc", "లెక్క"], ["out", "Console", "out"]],
        f: [
          [5, { stack: ["fact(4)"] }, "4! కావాలి. `fact(4)` = 4 × `fact(3)`."],
          [3, { stack: ["fact(4) · 4 × ?", "fact(3)"] }, "`fact(4)` ఆగి `fact(3)` కోసం ఎదురుచూస్తోంది."],
          [3, { stack: ["fact(4) · 4 × ?", "fact(3) · 3 × ?", "fact(2)"] }, "దొంతర పెరుగుతోంది."],
          [2, { stack: ["fact(4) · 4 × ?", "fact(3) · 3 × ?", "fact(2) · 2 × ?", "+fact(1) = 1"] }, "**Base case!** ఇక్కడ ఆగి 1 ఇస్తుంది. ఇది లేకపోతే ఎప్పటికీ ఆగదు."],
          [3, { stack: ["fact(4) · 4 × ?", "fact(3) · 3 × ?", "+fact(2) = 2"], calc: ["2 × 1 = 2"] }, "ఇప్పుడు వెనక్కి: 2 × 1."],
          [3, { stack: ["fact(4) · 4 × ?", "+fact(3) = 6"], calc: ["2 × 1 = 2", "3 × 2 = 6"] }, "3 × 2."],
          [3, { stack: ["+fact(4) = 24"], calc: ["2 × 1 = 2", "3 × 2 = 6", "4 × 6 = 24"] }, "4 × 6."],
          [5, { stack: [], out: ["24"] }, "జవాబు 24."]
        ]
      }
    },
    {
      k: "example", t: "Real world: comments లో replies",
      b: ["ఒక comment కి reply, దానికి ఇంకో reply… ఎంత లోతు ఉంటుందో ముందు తెలియదు. Loop తో కష్టం, recursion తో సహజం."],
      code: "const thread = {\n  text: 'సినిమా బాగుంది!',\n  replies: [\n    { text: 'నిజమే', replies: [{ text: 'పాటలు కూడా', replies: [] }] },\n    { text: 'నాకు నచ్చలేదు', replies: [] }\n  ]\n};\n\nfunction show(c, depth = 0) {\n  console.log('—'.repeat(depth) + c.text);\n  c.replies.forEach(r => show(r, depth + 1));\n}\nconst count = c => 1 + c.replies.reduce((s, r) => s + count(r), 0);\n\nshow(thread);\nconsole.log('మొత్తం:', count(thread));",
      out: "సినిమా బాగుంది!\n—నిజమే\n——పాటలు కూడా\n—నాకు నచ్చలేదు\nమొత్తం: 4",
      real: ["ఎక్కడ కనిపిస్తుంది", "YouTube / Reddit లాంటి comment threads, folder లోపల folder, category → sub-category menus, DOM tree లో తిరగడం, deep clone."]
    },
    {
      k: "trade", t: "Recursion కావాలా, loop కావాలా?",
      pts: [
        ["Recursion", "Tree, nested data, లోతు తెలియనప్పుడు. Code చిన్నగా, సహజంగా ఉంటుంది."],
        ["Loop", "వరుస list, వేల సంఖ్యలో పనులు. Stack వాడదు కాబట్టి సురక్షితం."]
      ],
      code: "function forever(n) { return forever(n + 1); } // base case లేదు\ntry {\n  forever(1);\n} catch (e) {\n  console.log(e.name + ': ' + e.message);\n}",
      out: "RangeError: Maximum call stack size exceeded",
      warn: "User ఇచ్చే nested data కి లోతు పరిమితి పెట్టండి. లేకపోతే ఎవరైనా లక్ష లోతు JSON పంపి app ని పడగొట్టవచ్చు."
    }
  ],
  quiz: [
    ["Base case లేకపోతే?", ["`undefined` వస్తుంది", "Stack overflow", "వేగంగా run అవుతుంది"], 1, "ఎప్పటికీ ఆగక `RangeError`."],
    ["Folder లోపల folders లో ఉన్న files అన్నీ లెక్కపెట్టడానికి?", ["Recursion", "ఒకే `for` loop"], 0, "లోతు ముందు తెలియదు కాబట్టి recursion సహజం."]
  ],
  qa: [
    [36, "What is recursion and when is it useful?", "Function తనని తానే పిలుచుకోవడం. Base case (ఆగే condition), ప్రతి call లో సమస్య చిన్నదవడం తప్పనిసరి. Tree/graph traversal, nested comments, deep clone, merge sort కి మంచిది. లోతు ఎక్కువైతే `RangeError`; అప్పుడు loop + సొంత stack వాడండి. JavaScript engines లో tail-call optimization మీద ఆధారపడలేం (Safari లో మాత్రమే ఉంది)."]
  ]
});

TJS.lesson({
  id: "this", lv: "mid", min: 12, t: "this, call, apply, bind", te: "“నేను” అంటే ఎవరు? మాట్లాడేవాళ్ళని బట్టి మారుతుంది",
  steps: [
    {
      k: "concept", t: "“నేను” అనే పదం లాంటిది `this`",
      b: [
        "“నేను ఆకలిగా ఉన్నాను” అని రవి అంటే ఆకలి రవికి; సీత అంటే సీతకి. వాక్యం ఒకటే, అర్థం **ఎవరు అంటున్నారు** అనేదాన్ని బట్టి మారుతుంది.",
        "`this` విలువ function **ఎక్కడ రాశారు** అనేదాన్ని బట్టి కాదు, **ఎలా పిలిచారు** అనేదాన్ని బట్టి నిర్ణయమవుతుంది. (Arrow functions మాత్రం మినహాయింపు.)"
      ],
      viz: {
        code: "const ravi = { name: 'రవి', hi() { console.log(this.name); } };\nconst sita = { name: 'సీత', hi: ravi.hi };\n\nravi.hi();\nsita.hi();\nravi.hi.call({ name: 'గోపి' });",
        panels: [["call", "పిలిచిన తీరు"], ["who", "this ="], ["out", "Console", "out"]],
        f: [
          [[1, 2], {}, "ఒకే `hi` function. ఇద్దరి దగ్గరా అదే ఉంది."],
          [4, { call: ["ravi . hi()"], who: ["ravi"], out: ["రవి"] }, "చుక్కకి (dot) **ఎడమవైపు** ఎవరున్నారు? `ravi`. కాబట్టి `this = ravi`."],
          [5, { call: ["sita . hi()"], who: ["sita"], out: ["రవి", "సీత"] }, "Function అదే! ఎడమవైపు `sita`. కాబట్టి `this = sita`."],
          [6, { call: ["hi.call(obj)"], who: ["{ name: 'గోపి' }"], out: ["రవి", "సీత", "గోపి"] }, "`call` తో `this` ఎవరో మనమే చెప్పాం."]
        ]
      },
      tip: "ఒక్క ప్రశ్న అడగండి: **“ఎలా పిలిచారు?”** 90% సందర్భాల్లో జవాబు దొరుకుతుంది."
    },
    {
      k: "lab", t: "5 నియమాలు, ప్రాధాన్య క్రమంలో",
      b: ["పైనుండి కిందికి చూడండి. ముందుగా సరిపోయిన నియమమే వర్తిస్తుంది."],
      pts: [
        ["1. Arrow", "సొంత `this` లేదు; బయట ఉన్నదాన్ని వాడుతుంది"],
        ["2. `new F()`", "కొత్తగా తయారైన object"],
        ["3. `call/apply/bind`", "మీరు ఇచ్చిన object"],
        ["4. `obj.f()`", "చుక్కకి ఎడమవైపు ఉన్న object"],
        ["5. `f()`", "strict mode: `undefined`; లేకపోతే `window`"]
      ],
      lab: "this"
    },
    {
      k: "example", t: "call, apply, bind తేడా",
      code: "function order(dish, qty) {\n  console.log(`${this.name}: ${qty} ${dish}`);\n}\nconst user = { name: 'అనిల్' };\n\norder.call(user, 'దోశ', 2);          // వెంటనే, commas తో\norder.apply(user, ['ఇడ్లీ', 4]);      // వెంటనే, array తో\nconst later = order.bind(user, 'వడ'); // తరువాత కోసం కొత్త function\nlater(3);",
      out: "అనిల్: 2 దోశ\nఅనిల్: 4 ఇడ్లీ\nఅనిల్: 3 వడ",
      tip: "**C**all = **C**ommas. **A**pply = **A**rray. **B**ind = తరువాతకి **B**ook చేయడం.",
      real: ["ఇప్పుడు ఎక్కడ వాడతారు", "`Math.max.apply(null, arr)` బదులు ఇప్పుడు `Math.max(...arr)` వాడతాం. కానీ libraries లో, class methods ని event handler గా ఇచ్చేటప్పుడు `bind` ఇంకా సాధారణం."]
    },
    {
      k: "pitfall", t: "`this` ఎప్పుడు తప్పిపోతుంది?",
      code: "const timer = {\n  label: 'ఆట మొదలు',\n  start() {\n    const fn = this.show;     // చుక్క తెగిపోయింది\n    try { fn(); } catch (e) { console.log('1.', e.name); }\n    const arrow = () => this.show();\n    arrow();                  // బయటి this ని గుర్తుంచుకుంది\n    this.show.bind(this)();\n  },\n  show() { 'use strict'; console.log(this.label); }\n};\ntimer.start();",
      out: "1. TypeError\nఆట మొదలు\nఆట మొదలు",
      b: ["Method ని variable లో పెట్టినా, callback గా ఇచ్చినా చుక్క సంబంధం తెగిపోతుంది. `setTimeout(obj.show, 100)` లో ఇదే జరుగుతుంది."],
      pts: [
        ["పరిష్కారం 1", "Arrow తో చుట్టడం: `() => obj.show()`"],
        ["పరిష్కారం 2", "`obj.show.bind(obj)`"],
        ["పరిష్కారం 3", "Class field arrow: `show = () => { … }`"]
      ],
      warn: "Object method ని arrow గా రాయకండి: `{ name: 'x', hi: () => this.name }`. ఆ `this` object కాదు, బయటిది."
    },
    {
      k: "real", t: "Event handlers లో `this`",
      b: ["మామూలు function handler లో `this` అంటే listener పెట్టిన element (`event.currentTarget`). Arrow లో బయటి `this`. గందరగోళం వద్దు అనుకుంటే ఎప్పుడూ `event.currentTarget` వాడండి."],
      code: "button.addEventListener('click', function () {\n  this.classList.toggle('liked');        // this = button\n});\n\nbutton.addEventListener('click', (e) => {\n  e.currentTarget.classList.toggle('liked'); // స్పష్టం, సురక్షితం\n});",
      real: ["Like button", "Class component లో `onClick={this.like}` రాసి “Cannot read properties of undefined (reading 'setState')” అనే error చూడని React developer ఉండరు. React function components కి మారడానికి ఈ గందరగోళం కూడా ఒక కారణం."]
    }
  ],
  quiz: [
    ["`const f = user.getName; f();` strict mode లో `this`?", ["`user`", "`undefined`", "`f`"], 1, "చుక్క లేకుండా పిలిచాం, కాబట్టి default నియమం."],
    ["Arrow function కి `call` తో `this` మార్చగలమా?", ["అవును", "కాదు"], 1, "Arrow కి సొంత `this` లేదు; `call`/`bind` ఇచ్చిన `this` ని పట్టించుకోదు."],
    ["Arguments array గా ఉంటే ఏది?", ["`call`", "`apply`", "`bind`"], 1, "**A**pply = **A**rray. ఇప్పుడు `call(obj, ...arr)` కూడా రాయవచ్చు."]
  ],
  qa: [
    [30, "Difference between call and apply?", "రెండూ function ని వెంటనే, ఇచ్చిన `this` తో పిలుస్తాయి. `f.call(obj, a, b)`: arguments విడివిడిగా. `f.apply(obj, [a, b])`: array లో. Spread వచ్చాక `apply` అవసరం తగ్గింది."],
    [31, "When is arrow function syntax useful?", "చిన్న callbacks (`map`, `filter`), బయటి `this` కావలసిన చోట (`setTimeout`, class లోపల). వాడకూడని చోట్లు: object methods, constructors (`new` పనిచేయదు), prototype methods, `arguments` కావలసిన చోట, generators."],
    [82, "How does this work in JavaScript?", "`this` విలువ function ని పిలిచిన తీరుని బట్టి: `new` → కొత్త object; `call/apply/bind` → ఇచ్చిన object; `obj.f()` → `obj`; `f()` → strict లో `undefined`, లేకపోతే global. Arrow function కి సొంత `this` లేదు, lexical గా బయటిది తీసుకుంటుంది."],
    [83, "What does bind do?", "`this` ని శాశ్వతంగా కట్టేసిన **కొత్త function** ని ఇస్తుంది, వెంటనే పిలవదు. ముందే కొన్ని arguments కూడా ఇవ్వవచ్చు (partial application). ఒకసారి bind చేసినదాన్ని మళ్ళీ bind చేసినా `this` మారదు."],
    [84, "What are the types of this binding?", "Default (`f()`), implicit (`obj.f()`), explicit (`call/apply/bind`), `new` binding, మరియు arrow యొక్క lexical `this`. ప్రాధాన్యం: `new` > explicit > implicit > default. Arrow కి ఇవేవీ వర్తించవు."],
    [85, "Common pitfalls with this?", "Method ని callback గా ఇస్తే `this` పోవడం; nested మామూలు function లో `this` మారడం; object method ని arrow గా రాయడం; constructor ని `new` లేకుండా పిలవడం. పరిష్కారాలు: arrow, `bind`, class fields, strict mode."],
    [86, "How does this behave in event handlers?", "`addEventListener` కి ఇచ్చిన మామూలు function లో `this` = listener ఉన్న element (`event.currentTarget`). Arrow లో బయటి `this`. `event.target` అంటే నిజంగా click అయిన లోపలి element; రెండూ వేరు కావచ్చు."]
  ]
});

TJS.lesson({
  id: "currying", lv: "mid", min: 8, t: "Currying & Partial Application", te: "ఒకేసారి అన్నీ కాదు, ఒక్కొక్కటిగా ఇవ్వడం",
  steps: [
    {
      k: "concept", t: "Tea shop లో order",
      b: [
        "“టీ” → “అల్లం టీ” → “అల్లం టీ, చక్కెర తక్కువ”. ఒక్కో మాట చెప్పిన కొద్దీ order స్పష్టమవుతుంది. **Currying** అంటే చాలా arguments తీసుకునే function ని, ఒక్కొక్కటిగా తీసుకునే functions గొలుసుగా మార్చడం.",
        "`f(a, b, c)` → `f(a)(b)(c)`. ప్రతి మెట్టు వెనుక closure ఉంది: ముందు ఇచ్చిన విలువలను గుర్తుంచుకుంటుంది."
      ],
      viz: {
        code: "const price = gst => discount => amount =>\n  amount * (1 - discount) * (1 + gst);\n\nconst food = price(0.05);\nconst festival = food(0.20);\nconsole.log(festival(1000));\nconsole.log(festival(500));",
        panels: [["bag", "🎒 గుర్తున్నవి"], ["fn", "చేతిలో ఉన్న function"], ["out", "Console", "out"]],
        f: [
          [1, { fn: ["price(gst)"] }, "మూడు విలువలు కావాలి, కానీ ఒక్కొక్కటిగా."],
          [4, { bag: ["gst: 5%"], fn: ["food(discount)"] }, "GST ఇచ్చాం. ఇప్పుడు `food` అనే ప్రత్యేక function దొరికింది."],
          [5, { bag: ["gst: 5%", "discount: 20%"], fn: ["festival(amount)"] }, "Discount కూడా ఇచ్చాం. `festival` కి amount ఒక్కటే చాలు."],
          [6, { out: ["840"] }, "1000 → 20% తగ్గి 800 → 5% GST కలిపి 840."],
          [7, { out: ["840", "420"] }, "అదే `festival` మళ్ళీ మళ్ళీ. GST, discount మళ్ళీ చెప్పలేదు."]
        ]
      }
    },
    {
      k: "how", t: "మనమే `curry` రాద్దాం",
      b: ["Interview లో అడిగే ప్రశ్న. ఆలోచన: కావలసినన్ని arguments వచ్చాయా? వస్తే పిలువు; లేకపోతే మిగతావి తీసుకునే function ఇవ్వు. `fn.length` అంటే parameters సంఖ్య."],
      code: "function curry(fn) {\n  return function next(...args) {\n    return args.length >= fn.length\n      ? fn(...args)\n      : (...more) => next(...args, ...more);\n  };\n}\nconst add = curry((a, b, c) => a + b + c);\nconsole.log(add(1)(2)(3), add(1, 2)(3), add(1)(2, 3));",
      out: "6 6 6"
    },
    {
      k: "trade", t: "Partial application తో తేడా",
      table: [
        ["", "Currying", "Partial application"],
        ["ఏం చేస్తుంది", "ఒక్కో argument కి ఒక్కో function", "కొన్ని arguments ముందే నింపేస్తుంది"],
        ["ఆకారం", "`f(a)(b)(c)`", "`g(b, c)` (a ముందే ఇచ్చాం)"],
        ["ఎలా", "`curry(f)`", "`f.bind(null, a)` లేదా arrow"]
      ],
      code: "const log = (level, module, msg) => console.log(`[${level}] ${module}: ${msg}`);\n\nconst payError = log.bind(null, 'ERROR', 'payment'); // partial\npayError('bank server పనిచేయట్లేదు');\n\nconst curried = l => m => s => log(l, m, s);         // curried\ncurried('INFO')('cart')('వస్తువు కలిపాం');",
      out: "[ERROR] payment: bank server పనిచేయట్లేదు\n[INFO] cart: వస్తువు కలిపాం",
      real: ["Redux middleware, form handlers", "Redux middleware ఆకారం `store => next => action => …`. React forms లో `const onChange = field => e => update(field, e.target.value)` రాసి `onChange={onChange('phone')}` అని వాడతారు. రెండూ currying ఏ."],
      warn: "ప్రతి function ని curry చేయకండి. Team లో అందరికీ చదవడం కష్టం. మళ్ళీ మళ్ళీ అదే మొదటి argument ఇస్తున్నప్పుడే వాడండి."
    }
  ],
  quiz: [
    ["`const add = a => b => a + b; add(2)` ఏమిస్తుంది?", ["2", "`NaN`", "ఒక function"], 2, "`b` కోసం ఎదురుచూసే function వస్తుంది."],
    ["Currying పనిచేయడానికి ఆధారం?", ["Hoisting", "Closures", "Prototypes"], 1, "ముందు ఇచ్చిన విలువలు closure లో ఉంటాయి."]
  ],
  qa: [
    [136, "What is currying?", "n arguments తీసుకునే function ని, ఒక్కో argument తీసుకునే n functions గొలుసుగా మార్చడం: `f(a, b, c)` → `f(a)(b)(c)`. Closures వల్ల ముందు ఇచ్చిన విలువలు గుర్తుంటాయి."],
    [137, "What are the benefits of currying?", "ప్రత్యేక versions సులభంగా తయారుచేయవచ్చు (`const vip = price(0.3)`), అదే argument మళ్ళీ మళ్ళీ ఇవ్వనవసరం లేదు, `map`/`compose` తో బాగా కలుస్తుంది, configuration ముందు data తరువాత ఇవ్వవచ్చు."],
    [138, "Give examples of currying.", "`const has = key => obj => key in obj; users.filter(has('email'))`. `const onChange = field => e => setForm(f => ({ ...f, [field]: e.target.value }))`. Redux middleware: `store => next => action => next(action)`."],
    [139, "What is partial application?", "కొన్ని arguments ముందే నింపి, మిగతావి తీసుకునే కొత్త function తయారుచేయడం. `const payLog = log.bind(null, 'payment')` లేదా `const payLog = (...rest) => log('payment', ...rest)`."],
    [140, "Currying vs partial application?", "Currying function **ఆకారం** మారుస్తుంది: ఒక్కోసారి ఒక్క argument. Partial application కొన్ని arguments ని **స్థిరం** చేస్తుంది; మిగిలినవి ఒకేసారి ఇవ్వవచ్చు. Curried function ని మధ్యలో ఆపితే వచ్చేది కూడా partially applied function ఏ."]
  ]
});
