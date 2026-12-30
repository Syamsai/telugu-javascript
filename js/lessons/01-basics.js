/* దశ 1: పునాది */
TJS.lesson({
  id: "how-js-runs", min: 10, t: "JavaScript ఎలా run అవుతుంది?", te: "మీరు రాసిన code వెనుక జరిగే రెండు rounds",
  steps: [
    {
      k: "concept", t: "Engine అంటే ఎవరు?",
      b: [
        "మీరు రాసిన JavaScript ని computer నేరుగా అర్థం చేసుకోలేదు. మధ్యలో ఒక అనువాదకుడు కావాలి. ఆ అనువాదకుడే **JavaScript engine**. Chrome, Edge, Node.js లో దాని పేరు **V8**; Firefox లో SpiderMonkey; Safari లో JavaScriptCore.",
        "Engine మీ code ని చదువుతుంది (parse), computer కి అర్థమయ్యే భాషలోకి మారుస్తుంది (compile), run చేస్తుంది. తరచుగా run అయ్యే functions ని మధ్యలోనే మరింత వేగంగా ఉండేలా మళ్ళీ compile చేస్తుంది. దీన్ని **JIT** (Just-In-Time) compilation అంటారు."
      ],
      viz: {
        nodes: [["src", "మీ code", "📝", 12, 50], ["parse", "Parser", "🔍", 37, 50], ["ast", "Bytecode", "⚙️", 63, 50], ["cpu", "CPU", "💻", 88, 50], ["jit", "JIT compiler", "🚀", 63, 86]],
        links: [["src", "parse"], ["parse", "ast"], ["ast", "cpu"], ["ast", "jit"], ["jit", "cpu"]],
        f: [
          ["src>parse:let a = 5", {}, "Engine ముందుగా మీ code ని text గా చదువుతుంది."],
          ["@parse", { parse: "+syntax సరే" }, "Parser వ్యాకరణం (syntax) చూస్తుంది. ఒక్క bracket తప్పినా ఇక్కడే `SyntaxError`: ఒక్క line కూడా run కాదు."],
          ["parse>ast:అర్థమైంది", { ast: "తయారు" }, "Code ని bytecode అనే మధ్య భాషలోకి మారుస్తుంది."],
          ["ast>cpu:run", { cpu: "run అవుతోంది" }, "ఇప్పుడు నిజంగా run అవుతుంది."],
          ["ast>jit:వేలసార్లు పిలిచిన function", { jit: "వేగంగా మారుస్తోంది" }, "ఒక function ని మళ్ళీ మళ్ళీ పిలుస్తుంటే engine గమనిస్తుంది."],
          ["jit>cpu:+fast code", { cpu: "+ఇంకా వేగం" }, "దాన్ని machine code గా మార్చి, తరువాత నుండి నేరుగా run చేస్తుంది."]
        ]
      },
      like: "Hotel లో కొత్త వంటవాడు మొదట recipe book చూసి వండుతాడు. అదే biryani రోజూ వంద సార్లు వండితే, book అవసరం లేకుండా చేతులే వేగంగా కదులుతాయి. JIT కూడా అంతే."
    },
    {
      k: "how", t: "రెండు rounds: ముందు గుర్తు, తరువాత పని",
      b: [
        "ప్రతి code run అయ్యే ముందు engine ఒక **execution context** తయారుచేస్తుంది. ఇది ఆ code కి ఇచ్చిన ఒక గది లాంటిది. అందులో రెండు rounds జరుగుతాయి.",
        "**Round 1 (creation):** పైనుండి కిందికి చూసి variables, functions పేర్లను memory లో నమోదు చేస్తుంది. **Round 2 (execution):** ఒక్కో line run చేసి విలువలు నింపుతుంది."
      ],
      viz: {
        code: "var item = 'Idli';\nfunction bill(price) {\n  return price * 2;\n}\nvar total = bill(40);\nconsole.log(item, total);",
        panels: [["mem", "Memory"], ["stack", "Call Stack", "stack"], ["out", "Console", "out"]],
        f: [
          [0, { stack: ["Global"] }, "Program మొదలైంది. **Global execution context** stack లోకి వచ్చింది."],
          [[1, 2, 5], { mem: ["item: undefined", "bill: ƒ పూర్తి function", "total: undefined"] }, "**Round 1.** ఇంకా ఏ line run కాలేదు. కానీ పేర్లు అన్నీ నమోదయ్యాయి. `var` కి `undefined`, function కి పూర్తి code."],
          [1, { mem: ["item: 'Idli'", "bill: ƒ పూర్తి function", "total: undefined"] }, "**Round 2.** మొదటి line run అయింది. `item` కి నిజమైన విలువ వచ్చింది."],
          [5, { stack: ["Global", "bill(40)"] }, "`bill(40)` పిలిచాం. దానికి ఒక కొత్త context తయారై stack పైకి వచ్చింది."],
          [3, { mem: ["item: 'Idli'", "bill: ƒ పూర్తి function", "total: undefined", "price: 40 (bill లోపల)"] }, "`price` అనేది `bill` గదిలో మాత్రమే ఉంది. 40 × 2 = 80 తిరిగి ఇస్తుంది."],
          [5, { stack: ["Global"], mem: ["item: 'Idli'", "bill: ƒ పూర్తి function", "total: 80"] }, "పని అయిపోగానే `bill` గది stack నుండి తీసేస్తారు. `price` కూడా పోయింది. `total` కి 80 వచ్చింది."],
          [6, { out: ["Idli 80"] }, "Output వచ్చింది."],
          [0, { stack: [] }, "అన్నీ అయిపోయాయి, stack ఖాళీ."]
        ]
      },
      like: "పెళ్ళిలో వంట మొదలవ్వకముందే సామాన్ల list రాసుకుంటారు (Round 1: పేర్లు మాత్రమే). తరువాత ఒక్కో వంట చేస్తారు (Round 2: నిజమైన పని)."
    },
    {
      k: "example", t: "Call Stack: ప్లేట్ల దొంతర",
      b: [
        "ఒక function ఇంకో function ని పిలిస్తే, కొత్తది పైన చేరుతుంది. **చివరిగా వచ్చింది ముందు వెళ్తుంది** (Last In, First Out). Error వచ్చినప్పుడు console లో కనిపించే stack trace ఈ దొంతరే.",
        "ఎవరూ ఆపకుండా function తనని తానే పిలుచుకుంటూ పోతే దొంతర పడిపోతుంది: `RangeError: Maximum call stack size exceeded`."
      ],
      viz: {
        code: "function pay() {\n  console.log('డబ్బు తీసుకున్నాం');\n}\nfunction checkout() {\n  pay();\n  console.log('order అయింది');\n}\ncheckout();",
        panels: [["stack", "Call Stack", "stack"], ["out", "Console", "out"]],
        f: [
          [8, { stack: ["Global", "checkout()"] }, "`checkout` పిలిచాం. అది stack పైన చేరింది."],
          [5, { stack: ["Global", "checkout()", "pay()"] }, "`checkout` మధ్యలో `pay` ని పిలిచింది. `checkout` అక్కడే ఆగి ఎదురుచూస్తుంది."],
          [2, { out: ["డబ్బు తీసుకున్నాం"] }, "పైన ఉన్న `pay` మాత్రమే run అవుతోంది."],
          [3, { stack: ["Global", "checkout()"] }, "`pay` పూర్తైంది, పైనుండి తీసేశారు. మళ్ళీ `checkout` కి వచ్చాం."],
          [6, { out: ["డబ్బు తీసుకున్నాం", "order అయింది"] }, "ఆగిన చోటి నుండే `checkout` కొనసాగింది."],
          [0, { stack: [] }, "అన్నీ పూర్తయ్యాయి."]
        ]
      },
      real: ["Error tracking tools", "App లో crash అయినప్పుడు Sentry లాంటి tools పంపే report లో ఈ call stack ఉంటుంది: `pay` ← `checkout` ← `onClick`. ఏ దారిలో వెళ్ళి పగిలిందో అది చెబుతుంది. Stack చదవడం వస్తే సగం debugging అయిపోయినట్టే."]
    },
    {
      k: "trade", t: "`'use strict'` ఎందుకు?",
      b: [
        "పాత JavaScript కొన్ని తప్పులను చూసీ చూడనట్టు వదిలేస్తుంది. File లేదా function మొదట్లో `'use strict'` రాస్తే ఆ తప్పులను errors గా చూపిస్తుంది.",
        "ES modules లో, `class` లోపల strict mode ఎప్పుడూ on లోనే ఉంటుంది. కాబట్టి React, Vue లాంటి modern projects లో మీరు విడిగా రాయనవసరం లేదు."
      ],
      code: "function strictBill() {\n  'use strict';\n  try {\n    totl = 500; // spelling తప్పు: total\n  } catch (e) {\n    console.log(e.name + ': ' + e.message);\n  }\n}\nstrictBill();",
      out: "ReferenceError: totl is not defined",
      tip: "Strict mode లేకపోతే `totl` అనే కొత్త global variable నిశ్శబ్దంగా తయారయ్యేది. Bill తప్పు వచ్చినా ఎందుకో తెలిసేది కాదు."
    }
  ],
  quiz: [
    ["Round 1 (creation) లో `var x = 10` కి memory లో ఏముంటుంది?", ["10", "`undefined`", "ఏమీ ఉండదు", "`null`"], 1, "Round 1 లో పేరు మాత్రమే నమోదవుతుంది. `var` కి `undefined` ఇస్తారు; 10 అనేది Round 2 లో వస్తుంది."],
    ["`a()` లోపల `b()`, `b()` లోపల `c()` పిలిస్తే, ముందుగా stack నుండి ఎవరు వెళ్తారు?", ["a", "b", "c"], 2, "చివరిగా వచ్చిన `c` పైన ఉంటుంది, అదే ముందు పూర్తై వెళ్తుంది."],
    ["File చివరి line లో bracket మర్చిపోతే, మొదటి line లోని `console.log` print అవుతుందా?", ["అవును", "కాదు"], 1, "Parse దశలోనే `SyntaxError` వస్తుంది. ఒక్క line కూడా run కాదు."]
  ],
  qa: [
    [186, "What does 'use strict' do? Pros and cons?", "తప్పులను నిశ్శబ్దంగా వదిలేయకుండా errors గా చూపించే mode.\n**లాభాలు:** declare చేయని variable కి విలువ ఇస్తే `ReferenceError`; read-only property మారిస్తే `TypeError`; సాధారణ function లో `this` అనేది `undefined` (window కాదు); ఒకే పేరుతో రెండు parameters ఉండనివ్వదు.\n**నష్టం:** strict కాని పాత scripts ని, strict files తో కలిపి ఒకే file గా concat చేస్తే పాత code పగిలిపోవచ్చు. ES modules, classes లో ఇది ఎప్పుడూ on లోనే ఉంటుంది."],
    [192, "Why use languages that compile to JavaScript?", "ఉదాహరణ: TypeScript. Code run అవ్వకముందే type తప్పులను పట్టుకుంటుంది, editor లో autocomplete బాగా వస్తుంది, పెద్ద team లో refactoring సురక్షితం.\n**నష్టాలు:** build step కావాలి, నేర్చుకోవాలి, debug కి source maps కావాలి. Types run time లో ఉండవు; కాబట్టి API నుండి వచ్చే data ని విడిగా validate చేయాల్సిందే."]
  ]
});

TJS.lesson({
  id: "variables", min: 9, t: "Variables: let, const, var", te: "డబ్బాకి పేరు పెట్టి విలువ దాచుకోవడం",
  steps: [
    {
      k: "concept", t: "Variable అంటే పేరు రాసిన డబ్బా",
      b: [
        "వంటింట్లో పంచదార డబ్బా మీద “పంచదార” అని label అంటిస్తాం. తరువాత label చూసి తీసుకుంటాం. Variable కూడా అంతే: ఒక విలువకి పెట్టిన పేరు.",
        "డబ్బా తయారుచేయడానికి మూడు పదాలు ఉన్నాయి: `const`, `let`, `var`."
      ],
      pts: [
        ["`const`", "పేరుకి ఒకసారి ఇచ్చిన విలువని మళ్ళీ మార్చలేరు. **ఎప్పుడూ దీనితోనే మొదలుపెట్టండి.**"],
        ["`let`", "విలువ మారుతుంది అని తెలిసినప్పుడు: score, counter, మొత్తం bill."],
        ["`var`", "పాత పద్ధతి. కొత్త code లో వాడకండి; పాత code చదవడానికి తెలిసి ఉండాలి."]
      ],
      viz: {
        code: "const shop = 'రాము కిరాణా';\nlet total = 0;\ntotal = total + 120;\ntotal = total + 45;\ntry {\n  shop = 'సీత కిరాణా';\n} catch (e) {\n  console.log(e.message);\n}\nconsole.log(shop, total);",
        panels: [["mem", "Memory (డబ్బాలు)"], ["out", "Console", "out"]],
        f: [
          [1, { mem: ["🔒 shop: 'రాము కిరాణా'"] }, "`const` డబ్బాకి తాళం ఉంటుంది."],
          [2, { mem: ["🔒 shop: 'రాము కిరాణా'", "total: 0"] }, "`let` డబ్బాకి తాళం లేదు."],
          [3, { mem: ["🔒 shop: 'రాము కిరాణా'", "total: 120"] }, "పాత విలువ 0 కి 120 కలిపి, అదే డబ్బాలో పెట్టాం."],
          [4, { mem: ["🔒 shop: 'రాము కిరాణా'", "total: 165"] }, "మళ్ళీ మారింది. ఇప్పుడు 165."],
          [6, {}, "తాళం ఉన్న డబ్బాలో కొత్త విలువ పెట్టాలని చూశాం…"],
          [8, { out: ["!Assignment to constant variable."] }, "JavaScript ఒప్పుకోదు: `TypeError`."],
          [10, { out: ["!Assignment to constant variable.", "రాము కిరాణా 165"] }, "`shop` సురక్షితంగా పాత విలువతోనే ఉంది."]
        ]
      }
    },
    {
      k: "how", t: "`const` గురించి పెద్ద అపోహ",
      b: ["`const` అంటే “విలువ అసలు మారదు” అని కాదు. “ఈ **పేరు** వేరే దానికి చూపించదు” అని. Object లోపలి వస్తువులను మార్చవచ్చు."],
      code: "const cart = { items: 1 };\ncart.items = 5;        // సరే: లోపల మార్చాం\nconsole.log(cart.items);\n\ntry {\n  cart = {};           // తప్పు: పేరుని వేరే object కి తిప్పుతున్నాం\n} catch (e) {\n  console.log(e.name);\n}",
      out: "5\nTypeError",
      like: "మీ ఇంటి address మారదు (`const`). కానీ ఇంట్లో sofa జరపవచ్చు, రంగు వేయవచ్చు.",
      tip: "లోపల కూడా మారకూడదు అంటే `Object.freeze` కావాలి. అది Phase 3 లో వస్తుంది."
    },
    {
      k: "trade", t: "మూడింటి తేడా ఒకేచోట",
      table: [
        ["", "`var`", "`let`", "`const`"],
        ["ఎక్కడ కనిపిస్తుంది", "Function అంతా", "`{ }` block లోపల మాత్రమే", "`{ }` block లోపల మాత్రమే"],
        ["మళ్ళీ విలువ ఇవ్వడం", "అవును", "అవును", "కాదు"],
        ["అదే పేరు మళ్ళీ declare", "అవును (ప్రమాదం)", "కాదు", "కాదు"],
        ["Declare చేయకముందు చదివితే", "`undefined`", "Error", "Error"]
      ],
      code: "if (true) {\n  var oldWay = 'బయటికి కారిపోయింది';\n  let newWay = 'లోపలే ఉంది';\n}\nconsole.log(oldWay);\nconsole.log(typeof newWay);",
      out: "బయటికి కారిపోయింది\nundefined",
      real: ["పెద్ద code base", "`var` వాడితే ఒక `for` loop లోని `i`, function లో కింద ఇంకెక్కడో ఉన్న `i` తో కలిసిపోతుంది. Payment page లో amount తప్పు రావడానికి ఇలాంటి చిన్న leak చాలు. అందుకే teams ESLint లో `no-var`, `prefer-const` rules పెడతాయి."]
    },
    {
      k: "pitfall", t: "null, undefined, undeclared: మూడు రకాల “లేదు”",
      b: ["మూడూ “ఏమీ లేదు” లాగే అనిపిస్తాయి. కానీ అర్థాలు వేరు."],
      pts: [
        ["`undefined`", "డబ్బా ఉంది, లోపల ఇంకా ఏమీ పెట్టలేదు. JavaScript తనంతట తానే ఇస్తుంది."],
        ["`null`", "“ఇక్కడ ఏమీ లేదు” అని **మీరు కావాలని** చెప్పారు. ఉదా: logout తర్వాత `user = null`."],
        ["undeclared", "అసలు ఆ పేరుతో డబ్బానే లేదు. చదివితే `ReferenceError`."]
      ],
      code: "let coupon;\nlet user = null;\nconsole.log(coupon, user);\nconsole.log(typeof wallet); // declare చేయలేదు, అయినా error రాదు\nconsole.log(coupon == null, user == null);",
      out: "undefined null\nundefined\ntrue true",
      tip: "`x == null` అనేది null, undefined రెండింటినీ ఒకేసారి పట్టుకుంటుంది. `==` వాడటం ఆమోదయోగ్యమైన ఏకైక సందర్భం ఇదే అని చాలా teams అనుకుంటాయి."
    }
  ],
  quiz: [
    ["`const user = { name: 'రవి' }; user.name = 'సీత';` ఏమవుతుంది?", ["Error వస్తుంది", "పేరు 'సీత' గా మారుతుంది", "ఏమీ మారదు"], 1, "`const` పేరుని మాత్రమే lock చేస్తుంది, object లోపలి విషయాలను కాదు."],
    ["User logout అయ్యాడు. `currentUser` కి ఏ విలువ సరైనది?", ["`undefined`", "`null`", "`''`"], 1, "కావాలని “ఎవరూ లేరు” అని చెబుతున్నాం కాబట్టి `null`."],
    ["Cricket score ని దేనితో declare చేస్తారు?", ["`const`", "`let`", "`var`"], 1, "Score మారుతూ ఉంటుంది కాబట్టి `let`."]
  ],
  qa: [
    [3, "How do you tell null, undefined and undeclared apart?", "`undefined`: declare చేశాం, విలువ ఇవ్వలేదు. `null`: కావాలని ఖాళీ అని చెప్పాం. Undeclared: అసలు declare చేయలేదు; వాడితే `ReferenceError`.\nCheck: `x === undefined`, `x === null`, undeclared కి `typeof x === 'undefined'` (ఇది error ఇవ్వదు). `typeof null` మాత్రం `'object'` అని గుర్తుంచుకోండి."],
    [4, "Differences between let, var and const?", "`var` function-scoped, మళ్ళీ declare చేయవచ్చు, hoist అయి `undefined` గా మొదలవుతుంది. `let`, `const` block-scoped, మళ్ళీ declare చేయలేరు, declare line వరకు TDZ లో ఉంటాయి. `const` కి మళ్ళీ విలువ ఇవ్వలేరు, కానీ object లోపల మార్చవచ్చు. Global లో `var` మాత్రమే `window` property అవుతుంది."],
    [5, "Why avoid polluting the global scope?", "Global లో పెట్టినవి page లోని అన్ని scripts కి కనిపిస్తాయి. రెండు libraries ఒకే పేరు (`user`, `data`) వాడితే ఒకటి ఇంకొకదాన్ని చెరిపేస్తుంది. ఎవరు మార్చారో కనుక్కోవడం కష్టం, testing కష్టం, memory కూడా విడుదల కాదు.\n**పరిష్కారం:** ES modules, functions/blocks లోపల declare చేయడం, `let`/`const`."]
  ]
});

TJS.lesson({
  id: "data-types", min: 9, t: "Data Types", te: "విలువలు ఎన్ని రకాలు? Computer కి రకం ఎందుకు ముఖ్యం?",
  steps: [
    {
      k: "concept", t: "7 చిన్న రకాలు, 1 పెద్ద రకం",
      b: [
        "JavaScript లో విలువలు రెండు కుటుంబాలు. **Primitives**: ఒకే ఒక్క సాధారణ విలువ. **Objects**: చాలా విలువలను కలిపి పెట్టే సంచి (arrays, functions, dates కూడా objects ఏ)."
      ],
      pts: [
        ["`string`", "అక్షరాలు: `'హైదరాబాద్'`"],
        ["`number`", "పూర్ణ, దశాంశ సంఖ్యలు రెండూ: `99`, `4.5`, `NaN`"],
        ["`boolean`", "`true` / `false`: login అయ్యాడా?"],
        ["`undefined`", "ఇంకా విలువ ఇవ్వలేదు"],
        ["`null`", "కావాలని ఖాళీ"],
        ["`bigint`", "చాలా పెద్ద పూర్ణ సంఖ్యలు: `12345678901234567890n`"],
        ["`symbol`", "ఇంకెవరితోనూ కలవని ప్రత్యేక గుర్తు"],
        ["`object`", "`{}`, `[]`, functions, `Date`, `Map` …"]
      ],
      lab: "typeof",
      real: ["Order details screen", "Restaurant పేరు string, ధర number, “veg?” boolean, coupon లేకపోతే null, వస్తువుల list array. ఒక్క screen లో దాదాపు అన్ని రకాలు కనిపిస్తాయి."]
    },
    {
      k: "how", t: "Copy చేస్తే ఏమవుతుంది? ఇదే అసలు తేడా",
      b: ["Primitive ని copy చేస్తే **విలువ** copy అవుతుంది. Object ని copy చేస్తే **address** మాత్రమే copy అవుతుంది; రెండు పేర్లూ ఒకే object ని చూపిస్తాయి."],
      viz: {
        code: "let a = 10;\nlet b = a;\nb = 99;\nconst cart1 = { qty: 1 };\nconst cart2 = cart1;\ncart2.qty = 7;\nconsole.log(a, cart1.qty);",
        panels: [["vars", "Variables (Stack)"], ["heap", "Objects (Heap)"], ["out", "Console", "out"]],
        f: [
          [1, { vars: ["a: 10"] }, "`a` లో 10."],
          [2, { vars: ["a: 10", "b: 10"] }, "`b` కి 10 యొక్క **కొత్త copy** వచ్చింది."],
          [3, { vars: ["a: 10", "b: 99"] }, "`b` మార్చినా `a` కి సంబంధం లేదు."],
          [4, { vars: ["a: 10", "b: 99", "cart1: → #1"], heap: ["#1 { qty: 1 }"] }, "Object వేరే చోట (heap) ఉంటుంది. `cart1` లో దాని address మాత్రమే."],
          [5, { vars: ["a: 10", "b: 99", "cart1: → #1", "cart2: → #1"] }, "Copy అయింది object కాదు, **address**. రెండూ #1 వైపే."],
          [6, { heap: ["!#1 { qty: 7 }"] }, "`cart2` ద్వారా మార్చినా, ఉన్నది ఒకే object."],
          [7, { out: ["10 7"] }, "`cart1.qty` కూడా 7! Real apps లో వచ్చే అతి సాధారణ bug ఇది."]
        ]
      },
      like: "Primitive: మీ notes xerox తీసి ఇచ్చారు; వాళ్ళు గీతలు గీసినా మీ notes కి ఏమీ కాదు. Object: ఒకే Google Doc link ఇచ్చారు; ఎవరు మార్చినా అందరికీ మారుతుంది."
    },
    {
      k: "example", t: "`typeof` తో రకం కనుక్కోవడం",
      code: "console.log(typeof 'దోశ');\nconsole.log(typeof 45);\nconsole.log(typeof true);\nconsole.log(typeof undefined);\nconsole.log(typeof null);      // ⚠️\nconsole.log(typeof [1, 2]);    // ⚠️\nconsole.log(typeof function () {});\nconsole.log(Array.isArray([1, 2]));",
      out: "string\nnumber\nboolean\nundefined\nobject\nobject\nfunction\ntrue",
      warn: "`typeof null` అనేది `'object'` అని రావడం 1995 నాటి పాత bug. సరిచేస్తే లక్షల websites పగిలిపోతాయని అలాగే ఉంచారు. Array కి `Array.isArray()`, null కి `=== null` వాడండి."
    },
    {
      k: "example", t: "Symbol: ఎవరితోనూ కలవని key",
      b: ["`Symbol()` ప్రతిసారీ కొత్తది ఇస్తుంది. ఒకే పేరు ఇచ్చినా రెండూ వేరే. Object లో పాత keys తో గొడవ లేకుండా కొత్త key కలపడానికి ఇది ఉపయోగం."],
      code: "const id = Symbol('id');\nconst user = { name: 'లక్ష్మి', id: 7, [id]: 'internal-42' };\n\nconsole.log(Symbol('id') === Symbol('id'));\nconsole.log(user.id, user[id]);\nconsole.log(Object.keys(user));",
      out: "false\n7 internal-42\n[ 'name', 'id' ]",
      real: ["Libraries లోపల", "React తన elements ని `Symbol.for('react.element')` లాంటి గుర్తుతో mark చేస్తుంది. JSON లో symbol పంపలేరు కాబట్టి, server నుండి వచ్చిన నకిలీ element ని ఇది అడ్డుకుంటుంది. `for...of` పనిచేయడానికి కారణం కూడా `Symbol.iterator`."],
      warn: "Symbol keys నిజంగా private కావు. `Object.getOwnPropertySymbols()` తో చూడవచ్చు."
    },
    {
      k: "pitfall", t: "0.1 + 0.2 ఎందుకు 0.3 కాదు?",
      b: ["`number` లోపల binary దశాంశాలు వాడుతుంది. 1/3 ని 0.333… అని పూర్తిగా రాయలేనట్టే, 0.1 ని binary లో పూర్తిగా రాయలేం."],
      code: "console.log(0.1 + 0.2);\nconsole.log(0.1 + 0.2 === 0.3);\n\nconst price1 = 1010, price2 = 2020;   // పైసల్లో\nconsole.log((price1 + price2) / 100);",
      out: "0.30000000000000004\nfalse\n30.3",
      real: ["Payment apps", "డబ్బుని ఎప్పుడూ **పైసల్లో పూర్ణ సంఖ్యగా** దాచుకుంటారు: ₹10.10 → `1010`. Razorpay, Stripe లాంటి payment APIs కూడా amount ని చిన్న unit లోనే అడుగుతాయి."]
    }
  ],
  quiz: [
    ["`typeof []` ఏమిస్తుంది?", ["`'array'`", "`'object'`", "`'list'`"], 1, "Array కూడా ఒక object. ఖచ్చితంగా తెలుసుకోవడానికి `Array.isArray()`."],
    ["`const x = { n: 1 }; const y = x; y.n = 5;` తర్వాత `x.n`?", ["1", "5", "`undefined`"], 1, "`y` కి address మాత్రమే copy అయింది. ఇద్దరూ ఒకే object."],
    ["₹249.50 ని database లో ఎలా దాస్తారు?", ["`249.5`", "`24950` (పైసలు)", "`'₹249.50'`"], 1, "పూర్ణ సంఖ్యలతో కూడికలు ఖచ్చితంగా వస్తాయి."]
  ],
  qa: [
    [1, "What data types does JavaScript have?", "7 primitives: `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`. మిగతావన్నీ `object`: plain objects, arrays, functions, `Date`, `RegExp`, `Map`, `Set`. Primitives మారవు (immutable), విలువగా copy అవుతాయి; objects మారతాయి, reference గా copy అవుతాయి. JavaScript dynamically typed: ఒకే variable లో ఏ రకమైనా పెట్టవచ్చు."],
    [2, "How do you check a variable's data type?", "`typeof x` చాలా వాటికి సరిపోతుంది. కానీ `typeof null` = `'object'`, `typeof []` = `'object'`. కాబట్టి null కి `x === null`, array కి `Array.isArray(x)`, class కి `x instanceof Date`, ఖచ్చితమైన tag కి `Object.prototype.toString.call(x)`."],
    [10, "What are Symbols used for?", "ప్రతిసారీ unique గా ఉండే primitive. ఉపయోగాలు: (1) వేరే వాళ్ళ object కి, పేరు గొడవ లేకుండా key కలపడం; (2) `Symbol.iterator`, `Symbol.asyncIterator`, `Symbol.toPrimitive` లాంటి built-in ప్రవర్తనలను మార్చడం; (3) unique constants. `Object.keys`, `JSON.stringify`, `for...in` వీటిని చూపించవు. `Symbol.for('x')` మాత్రం అందరికీ ఒకటే ఇస్తుంది."]
  ]
});

TJS.lesson({
  id: "type-conversion", min: 8, t: "Type Conversion, == vs ===", te: "'5' + 1 ఎందుకు 51? JavaScript చేసే నిశ్శబ్ద మార్పులు",
  steps: [
    {
      k: "concept", t: "ఒక రకం నుండి ఇంకో రకానికి",
      b: [
        "Form లో user ఏది type చేసినా అది **string** గానే వస్తుంది. వయసు `'25'` అంటే అది అంకె కాదు, రెండు అక్షరాలు. లెక్క చేయాలంటే number గా మార్చాలి.",
        "మీరు మార్చకపోతే JavaScript తనకు నచ్చినట్టు మారుస్తుంది. దీన్ని **type coercion** అంటారు."
      ],
      viz: {
        nodes: [["a", "'5' + 1", "", 18, 25], ["b", "'5' - 1", "", 18, 75], ["js", "JavaScript", "🤔", 50, 50], ["ra", "'51'", "", 84, 25], ["rb", "4", "", 84, 75]],
        links: [["a", "js"], ["b", "js"], ["js", "ra"], ["js", "rb"]],
        f: [
          ["a>js:string + number", {}, "`+` కి రెండు పనులు ఉన్నాయి: కూడిక, మరియు అక్షరాలు అతికించడం."],
          ["js>ra:!అతికించింది", { ra: "!string" }, "ఒకవైపు string ఉంటే `+` అతికిస్తుంది. కాబట్టి `'51'`. మీరు 6 అనుకున్నారు."],
          ["b>js:string - number", {}, "`-` కి ఒకే పని: తీసివేత."],
          ["js>rb:+number గా మార్చింది", { rb: "+number" }, "కాబట్టి `'5'` ని 5 గా మార్చి తీసేస్తుంది. జవాబు 4."],
          ["@ra,rb", {}, "ఒకే `'5'`, రెండు వేరు ఫలితాలు. అందుకే మార్పు **మీరే** స్పష్టంగా చేయాలి: `Number('5') + 1`."]
        ]
      },
      real: ["Shopping cart", "Quantity box నుండి `input.value` నేరుగా తీసుకుని `qty + 1` చేస్తే 2 బదులు `'11'` అవుతుంది. User కి 11 వస్తువుల bill! `Number(input.value)` లేదా `input.valueAsNumber` వాడాలి."]
    },
    {
      k: "example", t: "String ని number గా మార్చే దారులు",
      code: "console.log(Number('42'), Number('42px'), Number(''));\nconsole.log(parseInt('42px', 10), parseFloat('4.75kg'));\nconsole.log(+'7', Math.round('7.6'));\nconsole.log(Number.isNaN(Number('abc')));",
      out: "42 NaN 0\n42 4.75\n7 8\ntrue",
      pts: [
        ["`Number(x)`", "మొత్తం అంకె అయితేనే ఒప్పుకుంటుంది. Form data కి మంచిది."],
        ["`parseInt(x, 10)`", "మొదటి నుండి అంకెలు ఉన్నంతవరకు తీసుకుంటుంది. `'42px'` కి మంచిది. 10 (base) తప్పక ఇవ్వండి."],
        ["`+x`", "`Number(x)` కి short cut. చదివేవాళ్ళకి స్పష్టత తక్కువ."]
      ],
      warn: "`Number('')` = 0. ఖాళీ box ని 0 గా తీసుకోవడం ప్రమాదం. ముందు `value.trim() === ''` చూడండి."
    },
    {
      k: "lab", t: "`==` vs `===`: మీరే పోల్చి చూడండి",
      b: [
        "`===` (strict): రకం, విలువ రెండూ ఒకటేనా?",
        "`==` (loose): రకాలు వేరైతే, ముందు మార్చి తరువాత పోలుస్తుంది. ఆ మార్పు నియమాలు గుర్తుంచుకోవడం కష్టం."
      ],
      lab: "equality",
      like: "`==`: “పేరు రవి యే కదా, లోపలికి వెళ్ళు”. `===`: “పేరు, Aadhaar రెండూ చూపించు”.",
      tip: "ఎప్పుడూ `===` వాడండి. ఒక్క మినహాయింపు: `x == null` (null, undefined రెండింటికీ)."
    },
    {
      k: "how", t: "Truthy, Falsy: `if` లో ఏమవుతుంది?",
      b: [
        "`if (x)` లో x ని boolean గా మారుస్తారు. **Falsy** విలువలు కొన్నే: `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`. మిగతావన్నీ truthy; `[]`, `{}`, `'0'`, `'false'` కూడా!"
      ],
      code: "const delivery = 0;              // free delivery!\nconsole.log(delivery || 40);     // 0 falsy కాబట్టి 40 😱\nconsole.log(delivery ?? 40);     // null/undefined అయితేనే 40\n\nif ([]) console.log('ఖాళీ array కూడా truthy');\nconsole.log(Boolean('false'));",
      out: "40\n0\nఖాళీ array కూడా truthy\ntrue",
      real: ["Free delivery bug", "`fee || 40` రాస్తే free delivery (0) ఉన్న customer కి కూడా ₹40 పడుతుంది. Default విలువకి `??` (nullish coalescing) వాడండి."]
    }
  ],
  quiz: [
    ["`'10' + 5` ఫలితం?", ["15", "`'105'`", "Error"], 1, "ఒకవైపు string ఉంటే `+` అతికిస్తుంది."],
    ["`0 ?? 100` ఫలితం?", ["0", "100"], 0, "`??` కేవలం null / undefined కి మాత్రమే default ఇస్తుంది."],
    ["`null === undefined`?", ["true", "false"], 1, "రకాలు వేరు కాబట్టి false. `null == undefined` మాత్రం true."]
  ],
  qa: [
    [6, "How do you convert a string to a number?", "`Number(str)`, unary `+str`, `parseInt(str, 10)`, `parseFloat(str)`, `Math.floor(str)`. తేడా: `Number('12px')` → `NaN`, `parseInt('12px', 10)` → 12, `Number('')` → 0. మార్చాక `Number.isNaN(n)` తో check చేయండి. `parseInt` కి radix 10 తప్పక ఇవ్వండి."],
    [17, "What is the difference between == and ===?", "`===` రకం, విలువ రెండూ పోలుస్తుంది; మార్పులు చేయదు. `==` రకాలు వేరైతే coerce చేసి పోలుస్తుంది: `'5' == 5` true, `0 == ''` true, `null == undefined` true. ఊహించని ఫలితాల వల్ల `===` వాడాలి. Objects కి రెండూ reference నే పోలుస్తాయి. `NaN` ఏదానితోనూ సమానం కాదు; `Object.is(NaN, NaN)` true."]
  ]
});

TJS.lesson({
  id: "strings", min: 7, t: "Strings & Template Literals", te: "అక్షరాలతో ఆట: ఖాళీలు నింపే message",
  steps: [
    {
      k: "concept", t: "ఖాళీలు ఉన్న wedding card",
      b: [
        "పెళ్ళి card లో మిగతా అంతా ముందే print అయి ఉంటుంది; “శ్రీ ______ గారికి” దగ్గర మాత్రమే పేరు రాస్తాం. **Template literal** అంతే: backticks మధ్య text, `${ }` లో ఖాళీ. (Backtick key సాధారణంగా keyboard లో Esc కింద ఉంటుంది.)",
        "పాత పద్ధతి: `'నమస్తే ' + name + ', మీ bill ₹' + total`. Quotes, plus గుర్తులు లెక్కపెట్టడానికే సమయం పోతుంది."
      ],
      viz: {
        code: "const name = 'అనిత';\nconst items = 3, price = 40;\nconst msg = `నమస్తే ${name},\nమీ bill ₹${items * price}`;\nconsole.log(msg);",
        panels: [["tpl", "తయారవుతున్న string"], ["out", "Console", "out"]],
        f: [
          [[1, 2], {}, "ముందు విలువలు సిద్ధం."],
          [3, { tpl: ["నమస్తే ${ … }"] }, "Backtick మొదలైంది. మామూలు text అలాగే వెళ్తుంది."],
          [3, { tpl: ["+నమస్తే అనిత,"] }, "`${name}` దగ్గర variable విలువ వచ్చి కూర్చుంది."],
          [4, { tpl: ["+నమస్తే అనిత,", "మీ bill ₹${ … }"] }, "కొత్త line కూడా నేరుగా రాయవచ్చు. `\\n` అవసరం లేదు."],
          [4, { tpl: ["+నమస్తే అనిత,", "+మీ bill ₹120"] }, "`${ }` లో ఏ expression అయినా సరే: 3 × 40 = 120."],
          [5, { out: ["నమస్తే అనిత,", "మీ bill ₹120"] }, "పూర్తి message సిద్ధం."]
        ]
      },
      real: ["SMS / WhatsApp notifications", "“Hi {name}, your order #{id} is out for delivery” లాంటి ప్రతి message వెనుక ఒక template ఉంటుంది."]
    },
    {
      k: "example", t: "రోజూ వాడే string పనులు",
      code: "const s = '  Hyderabad Biryani  ';\nconsole.log(s.trim().toLowerCase());\nconsole.log(s.includes('Biryani'), s.trim().length);\nconsole.log('2025-01-15'.split('-'));\nconsole.log(['a', 'b'].join(' + '));\nconsole.log('9876543210'.slice(-4).padStart(10, '*'));",
      out: "hyderabad biryani\ntrue 17\n[ '2025', '01', '15' ]\na + b\n******3210",
      tip: "Strings **మారవు** (immutable). `s.trim()` కొత్త string ఇస్తుంది; `s` అలాగే ఉంటుంది. ఫలితాన్ని దాచుకోవడం మర్చిపోకండి.",
      real: ["Banking app", "Phone, card number లో చివరి 4 అంకెలు మాత్రమే చూపించడం: `slice(-4)` + `padStart`."]
    },
    {
      k: "how", t: "Tagged templates: string ని ముందే తనిఖీ చేయడం",
      b: [
        "Backtick ముందు function పేరు రాస్తే, JavaScript string ని నేరుగా అతికించకుండా ముక్కలుగా ఆ function కి ఇస్తుంది: ఒక list లో స్థిరమైన text, మిగతావి `${}` విలువలు.",
        "Function వాటిని శుభ్రం చేసి, మార్చి, కావలసినట్టు కలపవచ్చు."
      ],
      code: "function safe(parts, ...values) {\n  const clean = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');\n  return parts.reduce((out, p, i) =>\n    out + p + (i < values.length ? clean(values[i]) : ''), '');\n}\n\nconst comment = '<script>దొంగ code</script>';\nconsole.log(safe`<p>${comment}</p>`);",
      out: "<p>&lt;script>దొంగ code&lt;/script></p>",
      real: ["styled-components, GraphQL", "`styled.button`, `gql` తర్వాత bracket బదులు నేరుగా backtick రాయడం చూసి “ఇదేం syntax?” అనుకుని ఉంటారు. అవి tagged templates ఏ."],
      warn: "ఈ `safe` నేర్చుకోవడానికి మాత్రమే. నిజమైన HTML శుభ్రతకి DOMPurify లాంటి పరీక్షించిన library వాడండి."
    }
  ],
  quiz: [
    ["`let s = 'abc'; s.toUpperCase(); console.log(s);`", ["`ABC`", "`abc`"], 1, "Strings మారవు. కొత్త string ని దాచుకోలేదు కాబట్టి `s` పాతదే."],
    ["`${}` లోపల ఏమి రాయవచ్చు?", ["Variable పేరు మాత్రమే", "ఏ expression అయినా", "String మాత్రమే"], 1, "లెక్కలు, function calls, ternary: విలువ ఇచ్చే ఏదైనా సరే."]
  ],
  qa: [
    [7, "What are template literals and how are they used?", "Backticks తో రాసే strings. (1) `${expression}` తో విలువలు నేరుగా పెట్టవచ్చు, (2) `\\n` లేకుండా చాలా lines రాయవచ్చు, (3) `+` తో అతికించే అవసరం లేదు కాబట్టి చదవడం సులభం."],
    [8, "Explain tagged templates.", "Template literal ముందు ఒక function పేరు. ఆ function కి మొదటి argument స్థిరమైన string ముక్కల array, తరువాత `${}` విలువలు వస్తాయి. ఫలితం string కానవసరం లేదు. ఉపయోగాలు: HTML escape, SQL parameters, translation, styled-components, `gql`."]
  ]
});

TJS.lesson({
  id: "control-flow", min: 9, t: "Conditions & Loops", te: "నిర్ణయాలు తీసుకోవడం, అదే పని మళ్ళీ మళ్ళీ చేయడం",
  steps: [
    {
      k: "concept", t: "Traffic signal లాంటి నిర్ణయాలు",
      b: ["Program ఎప్పుడూ నేరుగా కిందికే వెళ్ళదు. “ఇది నిజమైతే ఈ దారి, లేకపోతే ఆ దారి” అని నిర్ణయించాలి. దానికి మూడు పనిముట్లు."],
      pts: [
        ["`if / else`", "ఏ రకమైన condition అయినా. ఎక్కువగా వాడేది ఇదే."],
        ["`? :` (ternary)", "రెండు విలువల్లో ఒకటి ఎంచుకోవాలి. ఒక్క line."],
        ["`switch`", "ఒకే variable కి చాలా నిర్దిష్ట విలువలు: order status, రోజు పేరు."]
      ],
      code: "const total = 640;\nconst fee = total >= 500 ? 0 : 40;\nconsole.log(`Delivery: ₹${fee}`);\n\nconst status = 'cooking';\nswitch (status) {\n  case 'placed':  console.log('Order అందింది'); break;\n  case 'cooking': console.log('వంట జరుగుతోంది'); break;\n  case 'onway':   console.log('దారిలో ఉంది'); break;\n  default:        console.log('తెలియదు');\n}",
      out: "Delivery: ₹0\nవంట జరుగుతోంది",
      warn: "`switch` లో `break` మర్చిపోతే కింద cases కూడా run అవుతాయి (fall-through). Ternary లోపల ternary రాయకండి; చదవడం నరకం."
    },
    {
      k: "how", t: "Loop: నగలు ఒక్కొక్కటిగా లెక్కపెట్టడం",
      viz: {
        code: "const bill = [120, 60, 0, 200];\nlet total = 0;\nfor (const price of bill) {\n  if (price === 0) continue;\n  total += price;\n  if (total > 300) break;\n}\nconsole.log(total);",
        panels: [["now", "ఇప్పటి వస్తువు"], ["mem", "Memory"], ["out", "Console", "out"]],
        f: [
          [[1, 2], { mem: ["total: 0"] }, "Bill లో నాలుగు ధరలు. మొత్తం ఇంకా 0."],
          [3, { now: ["price: 120"] }, "**Round 1.** మొదటి ధర తీసుకున్నాం."],
          [5, { mem: ["total: 120"] }, "కలిపాం."],
          [3, { now: ["price: 60"] }, "**Round 2.** తరువాతి ధర."],
          [5, { mem: ["total: 180"] }, "180."],
          [3, { now: ["price: 0"] }, "**Round 3.** ఇది free వస్తువు."],
          [4, { now: ["!price: 0 → దాటేశాం"] }, "`continue`: ఈ round మిగతా భాగం వదిలేసి, నేరుగా తరువాతి round కి."],
          [3, { now: ["price: 200"] }, "**Round 4.**"],
          [5, { mem: ["total: 380"] }, "380."],
          [6, { now: ["!300 దాటింది → ఆపేశాం"] }, "`break`: loop మొత్తం ఆగిపోతుంది."],
          [8, { out: ["380"] }, "Loop బయటికి వచ్చి print చేసింది."]
        ]
      },
      pts: [["`continue`", "ఈ ఒక్క round దాటెయ్యి"], ["`break`", "Loop మొత్తం ఆపు"]],
      like: "కూరగాయల బుట్టలో ఒక్కొక్కటి తీసి చూస్తారు. కుళ్ళినది వస్తే పక్కన పడేసి తరువాతది (`continue`). సంచి నిండిపోతే ఇక ఆపేస్తారు (`break`)."
    },
    {
      k: "trade", t: "ఏ loop ఎప్పుడు?",
      table: [
        ["Loop", "ఎప్పుడు వాడాలి", "గమనిక"],
        ["`for (let i…)`", "Index కావాలి, వెనక నుండి వెళ్ళాలి", "మొత్తం నియంత్రణ మీదే"],
        ["`for...of`", "Array, string, Map, Set విలువలు", "`break`, `await` పనిచేస్తాయి"],
        ["`for...in`", "Object **keys**", "Array కి వాడకండి: keys strings గా వస్తాయి, prototype keys కూడా రావచ్చు"],
        ["`forEach`", "ప్రతి వస్తువుకి ఒక పని", "`break` చేయలేరు, `await` కోసం ఆగదు"],
        ["`while`", "ఎన్నిసార్లో ముందు తెలియదు", "Condition మారకపోతే infinite loop"]
      ],
      code: "const team = ['రోహిత్', 'స్మృతి'];\nfor (const [i, name] of team.entries()) console.log(i + 1, name);\n\nconst scores = { రోహిత్: 82, స్మృతి: 97 };\nfor (const [name, runs] of Object.entries(scores)) {\n  console.log(`${name}: ${runs}`);\n}",
      out: "1 రోహిత్\n2 స్మృతి\nరోహిత్: 82\nస్మృతి: 97"
    },
    {
      k: "real", t: "Real world: OTP retry",
      b: ["Network పడిపోయినప్పుడు కొన్నిసార్లు ప్రయత్నించి, విజయం వచ్చిన వెంటనే ఆపాలి. ఇది `for` + `break` కి సరైన ఉదాహరణ."],
      code: "const replies = ['fail', 'fail', 'ok', 'ok']; // నకిలీ server జవాబులు\nlet sent = false;\n\nfor (let attempt = 1; attempt <= 3; attempt++) {\n  const r = replies[attempt - 1];\n  console.log(`ప్రయత్నం ${attempt}: ${r}`);\n  if (r === 'ok') { sent = true; break; }\n}\nconsole.log(sent ? 'OTP పంపాం' : 'తరువాత ప్రయత్నించండి');",
      out: "ప్రయత్నం 1: fail\nప్రయత్నం 2: fail\nప్రయత్నం 3: ok\nOTP పంపాం",
      real: ["Login screens", "OTP పంపడం, payment status చూడటం, photo upload: అన్నింటిలో ఒక పరిమితితో retry ఉంటుంది. పరిమితి లేకపోతే server మీద దాడి చేసినట్టే."]
    }
  ],
  quiz: [
    ["`forEach` లోపల `break` రాస్తే?", ["Loop ఆగుతుంది", "`SyntaxError`", "ఏమీ కాదు"], 1, "`break` నిజమైన loops లో మాత్రమే. ఆపాలంటే `for...of` లేదా `some()` వాడండి."],
    ["Array విలువలు ఒక్కొక్కటి కావాలి, మధ్యలో ఆపాల్సి రావచ్చు. ఏది?", ["`for...in`", "`for...of`", "`forEach`"], 1, "`for...of` విలువలు ఇస్తుంది, `break` కూడా పనిచేస్తుంది."],
    ["Loop లో `continue` ఏం చేస్తుంది?", ["Loop ఆపేస్తుంది", "ఈ round వదిలేసి తరువాతిదానికి వెళ్తుంది", "మొదటి నుండి మొదలుపెడుతుంది"], 1, "ఈ ఒక్క round మాత్రమే దాటేస్తుంది."]
  ],
  qa: [
    [18, "How do you iterate over objects and arrays?", "Array: `for...of`, `forEach`, `map`, సాధారణ `for`. Object: `Object.keys(o)`, `Object.values(o)`, `Object.entries(o)` ని `for...of` తో; లేదా `for...in` + `Object.hasOwn(o, k)`. `for...in` inherited keys కూడా ఇస్తుంది, array కి వాడకూడదు."],
    [19, "What do break and continue do?", "`break` loop (లేదా `switch`) నుండి వెంటనే బయటికి తెస్తుంది. `continue` ప్రస్తుత iteration మాత్రమే వదిలి తరువాతిదానికి వెళ్తుంది. Nested loops లో లోపలి loop కే వర్తిస్తాయి; బయటిది ఆపాలంటే label వాడవచ్చు. `forEach` లో పనిచేయవు."],
    [20, "What is the ternary operator?", "`condition ? a : b`. Condition truthy అయితే `a`, కాకపోతే `b` విలువ ఇస్తుంది. `if` statement; ternary expression, కాబట్టి JSX లో, template literal లో, assignment లో నేరుగా పెట్టవచ్చు. Nested ternary మానుకోండి."],
    [21, "How do you get the current index while iterating?", "`arr.forEach((v, i) => …)`, `map((v, i) => …)`, `for (const [i, v] of arr.entries())`, లేదా సాధారణ `for (let i = 0; …)`. మధ్యలో ఆపాల్సి ఉంటే `entries()` లేదా `for` మంచిది."],
    [22, "When is a switch statement useful?", "ఒకే విలువని చాలా నిర్దిష్ట options తో పోల్చినప్పుడు: status, action type. పోలిక `===` తో జరుగుతుంది. ప్రతి case కి `break`/`return`, ఒక `default` ఉండాలి. కేవలం key → value అయితే object lookup ఇంకా శుభ్రంగా ఉంటుంది: `labels[status] ?? 'తెలియదు'`."]
  ]
});
