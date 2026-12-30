/* దశ 4: Prototypes & Classes */
TJS.lesson({
  id: "prototypes", min: 9, t: "Prototypes", te: "తన దగ్గర లేకపోతే తండ్రిని, తండ్రి దగ్గర లేకపోతే తాతని అడగడం",
  steps: [
    {
      k: "concept", t: "ఇంట్లో నిచ్చెన లేకపోతే?",
      b: [
        "మీ దగ్గర నిచ్చెన లేదు; నాన్నని అడుగుతారు. ఆయన దగ్గర కూడా లేకపోతే తాతని. ఎవరి దగ్గరా లేకపోతే “లేదు”.",
        "JavaScript objects కూడా అంతే. దాదాపు ప్రతి object కి **prototype** అనే పెద్దాయన link ఉంటుంది. Property దొరకకపోతే అక్కడ వెతుకుతుంది. ఆ వరుసే **prototype chain**; చివర `null`."
      ],
      lab: "proto",
      tip: "వెతకడం (read) మాత్రమే chain పైకి వెళ్తుంది. **రాయడం (write)** సాధారణంగా మీ object మీదే జరుగుతుంది; తండ్రిది మారదు."
    },
    {
      k: "how", t: "`[1,2].map` ఎక్కడి నుండి వచ్చింది?",
      b: ["మీరు రాసిన array లో `map` అనే function లేదు. అది `Array.prototype` లో ఒక్కసారే ఉంది; లక్షల arrays దాన్నే పంచుకుంటాయి."],
      code: "const arr = [1, 2];\nconsole.log(Object.hasOwn(arr, 'map'));\nconsole.log(Object.getPrototypeOf(arr) === Array.prototype);\nconsole.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);\nconsole.log(Object.getPrototypeOf(Object.prototype));",
      out: "false\ntrue\ntrue\nnull",
      viz: {
        nodes: [["a", "arr = [1, 2]", "📦", 50, 12], ["ap", "Array.prototype", "map, filter, push", 50, 38], ["op", "Object.prototype", "toString, hasOwnProperty", 50, 65], ["n", "null", "", 50, 90]],
        tall: true,
        f: [
          ["@a", {}, "`arr.toString` కావాలి అనుకుందాం… కాదు, ముందు `arr.map` చూద్దాం."],
          ["@a", { a: "!map లేదు" }, "`arr` లో సొంతంగా `map` లేదు. పైకి వెళ్దాం."],
          ["a>ap:map?", { ap: "+map ఉంది" }, "`Array.prototype` లో దొరికింది. అక్కడితో ఆగుతుంది."],
          ["a>ap:hasOwnProperty?", { a: null, ap: "!లేదు" }, "ఇప్పుడు `arr.hasOwnProperty`. ఇక్కడ లేదు."],
          ["ap>op:hasOwnProperty?", { op: "+ఉంది" }, "ఇంకో మెట్టు పైన దొరికింది."],
          ["op>n:xyz?", { ap: null, op: "!లేదు", n: "!ముగింపు" }, "`arr.xyz` అయితే చివరి `null` వరకు వెళ్ళి `undefined` వస్తుంది. Error రాదు."]
        ]
      }
    },
    {
      k: "trade", t: "Classical vs Prototypal",
      table: [
        ["", "Classical (Java, C++)", "Prototypal (JavaScript)"],
        ["దేని నుండి", "Class అనే నమూనా", "నిజమైన వేరే object"],
        ["సంబంధం", "Compile time లో స్థిరం", "Run time లో live link"],
        ["Methods", "Class నిర్వచనంలో", "Prototype object మీద, అందరికీ ఒకటే"],
        ["`class` పదం", "నిజమైన class", "Prototypes మీద సులభమైన syntax"]
      ],
      code: "const animal = { eat() { return `${this.name} తింటోంది`; } };\nconst dog = Object.create(animal);\ndog.name = 'టామీ';\nconsole.log(dog.eat());\n\nanimal.sleep = function () { return `${this.name} నిద్రపోతోంది`; };\nconsole.log(dog.sleep());   // dog తర్వాత చేర్చినా పనిచేసింది: live link",
      out: "టామీ తింటోంది\nటామీ నిద్రపోతోంది",
      real: ["Polyfills", "పాత browser లో `Array.prototype.at` లేకపోతే, ఒక్కసారి prototype మీద చేర్చితే page లోని అన్ని arrays కి వెంటనే వస్తుంది. Polyfills పనిచేసేది ఇలాగే."],
      warn: "మీ సొంత helper ని `Array.prototype` మీద పెట్టకండి. రేపు అదే పేరుతో browser కొత్త method తెస్తే గొడవ."
    }
  ],
  quiz: [
    ["Chain లో ఎక్కడా దొరకకపోతే?", ["`ReferenceError`", "`undefined`", "`null`"], 1, "Property లేకపోతే `undefined`. Variable లేకపోతేనే `ReferenceError`."],
    ["`child.color = 'red'` రాస్తే parent లోని `color` మారుతుందా?", ["అవును", "కాదు"], 1, "Child మీద సొంత property తయారై parent దాన్ని కప్పేస్తుంది (shadowing)."]
  ],
  qa: [
    [67, "How does prototypal inheritance work?", "ప్రతి object కి `[[Prototype]]` link ఉంటుంది. Property దొరకకపోతే ఆ link లోని object లో వెతుకుతుంది. తయారుచేసే దారులు: `Object.create(proto)`, constructor `.prototype` + `new`, `class extends`. రోజువారీ code లో `class extends` సులభం; తయారైన తర్వాత `Object.setPrototypeOf` తో మార్చడం నెమ్మది కాబట్టి మానుకోండి."],
    [68, "What is the prototype chain?", "Object → దాని prototype → దాని prototype … → `Object.prototype` → `null`. Property lookup ఈ వరుసలో జరుగుతుంది; మొదట దొరికినది వస్తుంది, ఎక్కడా లేకపోతే `undefined`. చూడటానికి `Object.getPrototypeOf(obj)` (`__proto__` పాత పద్ధతి)."],
    [69, "Classical vs prototypal inheritance?", "Classical: class అనే నమూనా నుండి objects; సంబంధం స్థిరం. Prototypal: objects నేరుగా వేరే objects నుండి; link live, run time లో మార్చవచ్చు. JavaScript `class` కూడా లోపల prototypes నే వాడుతుంది."]
  ]
});

TJS.lesson({
  id: "constructors", min: 7, t: "Constructor Functions & new", te: "`new` అనే మూడు అక్షరాల వెనుక నాలుగు పనులు",
  steps: [
    {
      k: "concept", t: "ఇటుకల అచ్చు",
      b: ["ఇటుకల అచ్చు ఒకటే; అందులో నుండి వేల ఇటుకలు. **Constructor function** ఆ అచ్చు. `new` పెట్టి పిలిస్తే ఒక కొత్త object తయారవుతుంది. పేరు పెద్ద అక్షరంతో మొదలుపెట్టడం సంప్రదాయం."],
      viz: {
        code: "function Player(name) {\n  this.name = name;\n  this.runs = 0;\n}\nPlayer.prototype.hit = function (r) { this.runs += r; };\n\nconst p = new Player('రోహిత్');\np.hit(6);\nconsole.log(p.name, p.runs, p instanceof Player);",
        panels: [["step", "new చేసే పని"], ["obj", "కొత్త object"], ["pr", "Player.prototype"], ["out", "Console", "out"]], cols: 2,
        f: [
          [5, { pr: ["hit: ƒ"] }, "Method ని prototype మీద పెట్టాం: అందరు players కి ఒకటే."],
          [7, { step: ["1. ఖాళీ {} తయారుచేయి"], obj: ["{ }"] }, "`new` మొదటి పని: ఖాళీ object."],
          [7, { step: ["1. ఖాళీ {} తయారుచేయి", "2. Prototype link కలుపు"], obj: ["{ }", "↑ Player.prototype"] }, "రెండో పని: దాని పెద్దాయన ఎవరో చెప్పడం."],
          [[2, 3], { step: ["1. ఖాళీ {} తయారుచేయి", "2. Prototype link కలుపు", "3. this = ఆ object, function run"], obj: ["name: 'రోహిత్'", "runs: 0", "↑ Player.prototype"] }, "మూడో పని: `this` ని కొత్త object కి చూపించి function run చేయడం."],
          [7, { step: ["1. ఖాళీ {} తయారుచేయి", "2. Prototype link కలుపు", "3. this = ఆ object, function run", "4. ఆ object ని return చేయి"] }, "నాలుగో పని: మీరు `return` రాయకపోయినా object వస్తుంది."],
          [8, { obj: ["name: 'రోహిత్'", "+runs: 6", "↑ Player.prototype"] }, "`p` లో `hit` లేదు; prototype లో దొరికింది. `this` మాత్రం `p`."],
          [9, { out: ["రోహిత్ 6 true"] }, "అయిపోయింది."]
        ]
      }
    },
    {
      k: "pitfall", t: "`new` మర్చిపోతే?",
      code: "function Person(name) {\n  'use strict';\n  this.name = name;\n}\ntry {\n  const a = Person('రవి');       // new లేదు\n} catch (e) { console.log(e.name); }\n\nconst b = new Person('రవి');\nconsole.log(b);\n\nclass Safe {}\ntry { Safe(); } catch (e) { console.log(e.message); }",
      out: "TypeError\nPerson { name: 'రవి' }\nClass constructor Safe cannot be invoked without 'new'",
      b: ["Strict mode లేకపోతే `this` అంటే global object: `window.name` నిశ్శబ్దంగా మారిపోతుంది. `class` వాడితే ఈ తప్పు వెంటనే పట్టుబడుతుంది."],
      real: ["రోజూ వాడేవే", "`new Date()`, `new Map()`, `new Promise(…)`, `new URL(…)`, `new Error(…)`: అన్నీ constructors ఏ."]
    }
  ],
  quiz: [
    ["Constructor లో `return` రాయలేదు. `new F()` ఏమిస్తుంది?", ["`undefined`", "కొత్త object"], 1, "`new` తానే కొత్త object ఇస్తుంది."],
    ["1000 players కి `hit` method ఎక్కడ పెట్టాలి?", ["Constructor లో `this.hit = …`", "`Player.prototype.hit`"], 1, "Prototype మీద ఒక్కటే copy; constructor లో అయితే 1000 copies."]
  ],
  qa: [
    [32, "What is the difference between Person() and new Person()?", "`Person()`: మామూలు function call; `this` strict లో `undefined`, లేకపోతే global; return రాయకపోతే `undefined`. `new Person()`: కొత్త object తయారుచేసి, prototype కలిపి, `this` గా వాడి, దాన్నే ఇస్తుంది."],
    [71, "What does the new keyword do?", "(1) ఖాళీ object, (2) దాని `[[Prototype]]` = `F.prototype`, (3) `this` = ఆ object తో function run, (4) function వేరే **object** return చేయకపోతే ఈ కొత్త object ఇస్తుంది. Primitive return చేస్తే పట్టించుకోదు."],
    [72, "How are constructor functions used?", "`function Car(m) { this.model = m; }`, `Car.prototype.drive = …`, `new Car('X')`. ఒకే ఆకారం ఉన్న చాలా objects కి. Methods prototype మీద పెడితే memory ఆదా. కొత్త code లో `class` వాడండి; లోపల జరిగేది ఇదే."]
  ]
});

TJS.lesson({
  id: "classes", min: 10, t: "Classes & Inheritance", te: "అదే prototype, శుభ్రమైన బట్టల్లో",
  steps: [
    {
      k: "concept", t: "Class: పద్ధతిగా రాసిన అచ్చు",
      code: "class Account {\n  #balance = 0;                       // # = బయటికి కనిపించదు\n  static bank = 'మన Bank';            // class కి, objects కి కాదు\n\n  constructor(owner) { this.owner = owner; }\n  deposit(x) { this.#balance += x; return this; }\n  get balance() { return this.#balance; }\n}\n\nclass Savings extends Account {\n  constructor(owner, rate) {\n    super(owner);                     // ముందు తండ్రి constructor\n    this.rate = rate;\n  }\n  yearly() { return this.balance * this.rate; }\n}\n\nconst s = new Savings('లక్ష్మి', 0.04);\nconsole.log(s.deposit(1000).deposit(500).balance);\nconsole.log(s.yearly(), Account.bank, s.bank);",
      out: "1500\n60 మన Bank undefined",
      b: ["Constructor, methods, private data, static అన్నీ ఒకేచోట. `extends` తో వారసత్వం, `super` తో తండ్రిని పిలవడం."],
      pts: [
        ["`#x`", "నిజమైన private. బయటి నుండి తాకితే `SyntaxError`."],
        ["`static`", "Class మీదే పిలవాలి: `Account.bank`"],
        ["`super()`", "Child constructor లో `this` వాడే ముందు తప్పనిసరి"]
      ]
    },
    {
      k: "how", t: "`super.method()` ఎలా వెళ్తుంది?",
      viz: {
        code: "class Notify {\n  send(msg) { console.log('SMS: ' + msg); }\n}\nclass WhatsApp extends Notify {\n  send(msg) {\n    super.send(msg);\n    console.log('WhatsApp: ' + msg);\n  }\n}\nnew WhatsApp().send('Order వచ్చింది');",
        panels: [["obj", "object"], ["w", "WhatsApp.prototype"], ["n", "Notify.prototype"], ["out", "Console", "out"]], cols: 2,
        f: [
          [10, { obj: ["{ }"], w: ["send: ƒ"], n: ["send: ƒ"] }, "ఇద్దరి దగ్గరా `send` ఉంది. ఏది run అవుతుంది?"],
          [5, { obj: ["{ } → send?"], w: ["+send: ƒ ← దొరికింది"] }, "Chain లో మొదట దొరికినది: `WhatsApp` ది. దీన్ని **overriding** అంటారు."],
          [6, { w: ["send: ƒ … ఆగింది"], n: ["+send: ƒ ← super"], out: ["SMS: Order వచ్చింది"] }, "`super.send` ఒక మెట్టు పైన ఉన్నదాన్ని పిలిచింది."],
          [7, { w: ["+send: ƒ"], n: ["send: ƒ"], out: ["SMS: Order వచ్చింది", "WhatsApp: Order వచ్చింది"] }, "తిరిగి వచ్చి తన సొంత పని చేసింది. పాత ప్రవర్తన + కొత్తది."]
        ]
      },
      real: ["Custom errors, UI components", "`class PaymentError extends Error`, Web Components లో `class MyCard extends HTMLElement`: రెండూ inheritance రోజువారీ వాడకాలు."]
    },
    {
      k: "trade", t: "Class vs ES5 constructor",
      table: [
        ["", "Constructor function", "`class`"],
        ["`new` లేకుండా పిలిస్తే", "నిశ్శబ్దంగా తప్పు", "`TypeError`"],
        ["Hoisting", "పూర్తిగా hoist", "TDZ"],
        ["Strict mode", "మీరు పెట్టాలి", "ఎప్పుడూ on"],
        ["Methods enumerable?", "అవును", "కాదు"],
        ["Private fields", "Closure తో మాత్రమే", "`#field`"]
      ],
      code: "class A { hi() {} }\nconsole.log(typeof A, Object.hasOwn(A.prototype, 'hi'));\nconsole.log(Object.keys(A.prototype));",
      out: "function true\n[]",
      tip: "`typeof class` = `'function'`. లోపల prototypes ఏ; కానీ private fields, `super`, `new` తప్పనిసరి లాంటివి కలవడం వల్ల “కేవలం syntax sugar” అనడం పూర్తి నిజం కాదు."
    },
    {
      k: "pitfall", t: "Arrow methods: లాభం, ఖర్చు",
      b: ["Class field గా arrow రాస్తే `this` ఎప్పుడూ ఆ object కే కట్టి ఉంటుంది. Event handler గా ఇచ్చినా తప్పిపోదు. కానీ ప్రతి object కి కొత్త copy."],
      code: "class Btn {\n  label = 'Pay';\n  normal() { return this?.label; }\n  arrow = () => this.label;\n}\nconst b = new Btn(), c = new Btn();\nconst { normal, arrow } = b;       // object నుండి విడదీశాం\nconsole.log(normal(), arrow());\nconsole.log(b.normal === c.normal, b.arrow === c.arrow);",
      out: "undefined Pay\ntrue false",
      warn: "Arrow field ని child class లో `super.arrow()` తో పిలవలేం; prototype మీద లేదు కాబట్టి. Handlers కి మాత్రమే arrow, మిగతావన్నీ మామూలు methods."
    }
  ],
  quiz: [
    ["`static` method ని ఎలా పిలుస్తారు?", ["`obj.method()`", "`ClassName.method()`"], 1, "అది class కి చెందినది, instance కి కాదు."],
    ["Child constructor లో `super()` కి ముందు `this.x = 1` రాస్తే?", ["పనిచేస్తుంది", "`ReferenceError`"], 1, "`super()` run అయ్యాకే `this` తయారవుతుంది."],
    ["`#pin` ని class బయట `obj.#pin` అని చదివితే?", ["`undefined`", "`SyntaxError`"], 1, "Parse దశలోనే ఆపేస్తుంది."]
  ],
  qa: [
    [70, "Explain inheritance with ES2015 classes.", "`class Child extends Parent`. Child constructor లో `this` వాడే ముందు `super(...)` పిలవాలి. Method override చేసి `super.method()` తో తండ్రిది పిలవవచ్చు. Static methods కూడా వారసత్వంగా వస్తాయి. లోపల `Child.prototype` → `Parent.prototype` link."],
    [73, "ES2015 classes vs ES5 constructor functions?", "Class కి `new` తప్పనిసరి, TDZ ఉంటుంది, body ఎప్పుడూ strict, methods non-enumerable, `extends`/`super`/`#private`/`static` నేరుగా ఉన్నాయి. ES5 లో వారసత్వానికి `Parent.call(this)` + `Object.create(Parent.prototype)` చేత్తో రాయాలి."],
    [74, "Why use arrow functions for methods in a constructor or class field?", "`this` ని ఆ instance కి శాశ్వతంగా కట్టేస్తుంది; callback గా ఇచ్చినా `bind` అవసరం లేదు. ఖర్చు: ప్రతి instance కి కొత్త function, prototype మీద ఉండదు, `super` తో అందదు, mock చేయడం కష్టం."],
    [75, "What are static members used for?", "Instance data అవసరం లేని విషయాలు: utility (`Math.max` లాంటివి), factory (`User.fromJSON(json)`), constants, cache, instance count. `static { }` block తో ఒకసారి setup చేయవచ్చు. Instance మీద `obj.staticMethod` దొరకదు."]
  ]
});
