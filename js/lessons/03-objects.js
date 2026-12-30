/* దశ 3: Objects & Arrays */
TJS.lesson({
  id: "objects", min: 9, t: "Objects", te: "ఒకరి వివరాలన్నీ ఒకే card మీద",
  steps: [
    {
      k: "concept", t: "Ration card లాంటిది",
      b: [
        "పేరు, address, సభ్యుల సంఖ్య… ఇవన్నీ వేరువేరు కాగితాల మీద రాస్తే గందరగోళం. ఒకే card మీద **పేరు: విలువ** జతలుగా ఉంటే సులభం. అదే **object**.",
        "ప్రతి జతలో ఎడమవైపు **key**, కుడివైపు **value**. Value గా function పెడితే దాన్ని **method** అంటారు."
      ],
      viz: {
        code: "const order = { id: 71, item: 'దోశ' };\norder.qty = 2;\norder.item = 'మసాలా దోశ';\nconst field = 'qty';\nconsole.log(order[field]);\ndelete order.id;\nconsole.log(Object.keys(order));",
        panels: [["o", "order object"], ["v", "Variables"], ["out", "Console", "out"]],
        f: [
          [1, { o: ["id: 71", "item: 'దోశ'"] }, "రెండు జతలతో object."],
          [2, { o: ["id: 71", "item: 'దోశ'", "+qty: 2"] }, "లేని key కి విలువ ఇస్తే కొత్తగా చేరుతుంది."],
          [3, { o: ["id: 71", "item: 'మసాలా దోశ'", "qty: 2"] }, "ఉన్న key కి ఇస్తే మారుతుంది."],
          [4, { v: ["field: 'qty'"] }, "Key పేరు ఒక variable లో ఉంది."],
          [5, { out: ["2"] }, "`order[field]` → `order['qty']`. చుక్క వాడితే `order.field` అనే key కోసం వెతికేది, `undefined` వచ్చేది."],
          [6, { o: ["item: 'మసాలా దోశ'", "qty: 2"] }, "`delete` ఆ జతని తీసేస్తుంది."],
          [7, { out: ["2", "[ 'item', 'qty' ]"] }, "మిగిలిన keys."]
        ]
      },
      pts: [
        ["`obj.key`", "Key పేరు ముందే తెలుసు, మామూలు పేరు"],
        ["`obj[expr]`", "Key variable లో ఉంది, లేదా ఖాళీ, hyphen ఉన్న పేరు: `obj['first-name']`"]
      ]
    },
    {
      k: "example", t: "Object తయారుచేసే దారులు",
      code: "const a = { name: 'రవి' };                    // literal: 95% సార్లు ఇదే\nconst b = Object.create({ role: 'guest' });   // prototype ఇచ్చి\nclass User { constructor(n) { this.name = n; } }\nconst c = new User('సీత');                     // ఒకే ఆకారం చాలా సార్లు\nconst makeUser = name => ({ name });          // factory function\nconst d = makeUser('గీత');\nconst e = Object.fromEntries([['x', 1], ['y', 2]]);\n\nconsole.log(a.name, b.role, c.name, d.name, e);",
      out: "రవి guest సీత గీత { x: 1, y: 2 }",
      tip: "ఒక్క object కావాలంటే literal. ఒకే ఆకారం చాలా కావాలంటే class లేదా factory."
    },
    {
      k: "how", t: "Key ఉందా? ఖాళీ object ఆ?",
      code: "const user = { name: 'అనూష', phone: undefined };\n\nconsole.log(user.phone !== undefined);      // false, కానీ key ఉంది!\nconsole.log('phone' in user);\nconsole.log(Object.hasOwn(user, 'phone'));\nconsole.log('toString' in user, Object.hasOwn(user, 'toString'));\n\nconsole.log(Object.keys({}).length === 0);  // ఖాళీ\nconsole.log(user.address?.city ?? 'ఊరు ఇవ్వలేదు');",
      out: "false\ntrue\ntrue\ntrue false\ntrue\nఊరు ఇవ్వలేదు",
      pts: [
        ["`Object.hasOwn(o, k)`", "ఈ object కి సొంతంగా ఉందా? **ఇదే వాడండి.**"],
        ["`k in o`", "Prototype లో ఉన్నా true"],
        ["`o.k?.x`", "మధ్యలో null/undefined ఉన్నా error రాదు (optional chaining)"]
      ],
      real: ["API responses", "User profile లో address ఇంకా నింపకపోవచ్చు. `user.address.city` రాస్తే error వచ్చి ఆ code అక్కడే ఆగుతుంది; React app లో page మొత్తం ఖాళీ కావచ్చు. `user.address?.city` రాస్తే ఆ ఒక్క చోటే ఖాళీ. Production లో ఎక్కువగా కనిపించే error “Cannot read properties of undefined”."]
    },
    {
      k: "trade", t: "Mutable vs Immutable",
      b: ["**Mutable**: తయారయ్యాక లోపల మార్చగలం (objects, arrays). **Immutable**: మార్చలేం, కొత్తది తయారుచేయాలి (strings, numbers).", "Object ని కూడా “మార్చకుండా” వాడే అలవాటు ముఖ్యం: పాతదాన్ని అలాగే ఉంచి కొత్తది తయారుచేయడం."],
      code: "const before = { item: 'Tea', qty: 1 };\nconst after = { ...before, qty: 2 }; // కొత్త object\n\nconsole.log(before.qty, after.qty);\nconsole.log(before === after);        // మారిందని ఒక్క పోలికతో తెలిసింది",
      out: "1 2\nfalse",
      pts: [["లాభం", "మార్పు గుర్తించడం సులభం, undo సులభం, ఊహించని మార్పులు ఉండవు"], ["నష్టం", "Copy ఖర్చు; లోతైన objects కి code పెరుగుతుంది"]],
      real: ["React, Redux", "`state.items.push(x)` చేస్తే array address మారదు, కాబట్టి React “ఏమీ మారలేదు” అనుకుని screen update చేయదు. `[...items, x]` ఇస్తే వెంటనే గుర్తిస్తుంది."]
    }
  ],
  quiz: [
    ["`const k = 'age'; user.k` ఏం వెతుకుతుంది?", ["`age` key", "`k` అనే key"], 1, "చుక్క తర్వాత రాసింది అక్షరాలా key పేరు. Variable కి `user[k]`."],
    ["`{}` ఖాళీనా అని ఎలా చూస్తారు?", ["`if (!obj)`", "`Object.keys(obj).length === 0`", "`obj === {}`"], 1, "`{}` truthy; `obj === {}` ఎప్పుడూ false (వేరే reference)."]
  ],
  qa: [
    [39, "How do you create objects in JavaScript?", "Literal `{}`, `new Object()`, `Object.create(proto)`, constructor function + `new`, `class`, factory function, `Object.fromEntries()`, spread `{ ...a }`. సాధారణంగా literal; ఒకే ఆకారం మళ్ళీ మళ్ళీ అయితే class/factory."],
    [40, "Dot notation vs bracket notation?", "`obj.key`: key పేరు సరైన identifier, ముందే తెలిసినది. `obj[expr]`: key variable లో ఉన్నా, `'first-name'` లాంటి పేరైనా, అంకె అయినా, Symbol అయినా. User ఇచ్చిన key ని నేరుగా `obj[key] = value` చేయకండి; `__proto__` తో prototype pollution జరగవచ్చు."],
    [46, "How do you check if an object has a property?", "`Object.hasOwn(obj, 'k')` (లేదా పాత `obj.hasOwnProperty('k')`) సొంత property కి. `'k' in obj` prototype chain కూడా చూస్తుంది. `obj.k !== undefined` నమ్మకం కాదు: విలువే `undefined` కావచ్చు."],
    [47, "Mutable vs immutable objects?", "Mutable ని తయారయ్యాక మార్చవచ్చు (objects, arrays, Map). Immutable ని మార్చలేం (strings, numbers). లాభాలు: సులభమైన మార్పు గుర్తింపు, undo, తక్కువ bugs. నష్టాలు: copies వల్ల memory, code. పద్ధతులు: spread, `map`/`filter`, `Object.freeze`, Immer."],
    [54, "How do you check if an object is empty?", "`Object.keys(obj).length === 0`. Symbol keys కూడా చూడాలంటే `Reflect.ownKeys(obj).length === 0`. `for...in` తో కూడా చేయవచ్చు. ముందు null కాదని చూడండి; `Object.keys(null)` error ఇస్తుంది."]
  ]
});

TJS.lesson({
  id: "arrays", min: 10, t: "Arrays & Array Methods", te: "వరుసగా పెట్టిన వస్తువులు: వడపోయి, మార్చి, కలపడం",
  steps: [
    {
      k: "concept", t: "Train bogies లాంటి వరుస",
      b: ["Array అంటే వరుసలో ఉన్న విలువలు. ప్రతి దానికి ఒక సంఖ్య (index), **0 నుండి** మొదలు."],
      viz: {
        code: "const q = ['రవి', 'సీత'];\nq.push('గోపి');\nq.unshift('VIP');\nq.pop();\nq.shift();\nq.splice(1, 0, 'అనూ');\nq[0] = 'రవి ✓';\nconsole.log(q);",
        panels: [["q", "Ticket queue", "queue"], ["out", "Console", "out"]], cols: 1,
        f: [
          [1, { q: ["రవి", "సీత"] }, "ఇద్దరు వరుసలో ఉన్నారు."],
          [2, { q: ["రవి", "సీత", "+గోపి"] }, "`push`: చివర చేర్చు."],
          [3, { q: ["+VIP", "రవి", "సీత", "గోపి"] }, "`unshift`: ముందు చేర్చు. అందరూ ఒక అడుగు వెనక్కి జరగాలి, కాబట్టి పెద్ద array లో నెమ్మది."],
          [4, { q: ["VIP", "రవి", "సీత"] }, "`pop`: చివరివాళ్ళని తీసెయ్."],
          [5, { q: ["రవి", "సీత"] }, "`shift`: మొదటివాళ్ళని తీసెయ్."],
          [6, { q: ["రవి", "+అనూ", "సీత"] }, "`splice(1, 0, x)`: 1వ స్థానంలో, 0 మందిని తీసి, అనూ ని పెట్టు."],
          [7, { q: ["రవి ✓", "అనూ", "సీత"] }, "Index తో నేరుగా మార్చాం."],
          [8, { out: ["[ 'రవి ✓', 'అనూ', 'సీత' ]"] }, "ఈ methods అన్నీ **అసలు array నే** మారుస్తాయి."]
        ]
      },
      warn: "అసలు array ని మార్చేవి: `push pop shift unshift splice sort reverse`. కొత్తది ఇచ్చేవి: `map filter slice concat toSorted toReversed with`."
    },
    {
      k: "lab", t: "map, filter, reduce: చూసి నేర్చుకోండి",
      b: [
        "Cart లోని వస్తువుల మీద ఒక్కో method ఏం చేస్తుందో button నొక్కి చూడండి."
      ],
      pts: [
        ["`filter`", "జల్లెడ: condition కి సరిపోయినవి మాత్రమే"],
        ["`map`", "మార్పిడి: ప్రతి దాన్ని కొత్తగా మార్చు, సంఖ్య మారదు"],
        ["`reduce`", "కలపడం: అన్నింటినీ ఒక్క విలువగా"],
        ["`find`", "మొదట దొరికిన ఒక్కటి"],
        ["`some` / `every`", "ఒక్కటైనా ఉందా? / అన్నీ అలాగే ఉన్నాయా?"]
      ],
      lab: "arrays"
    },
    {
      k: "example", t: "మూడూ కలిపి: నిజమైన bill",
      code: "const orders = [\n  { item: 'Pizza', price: 300, veg: true },\n  { item: 'Chicken 65', price: 220, veg: false },\n  { item: 'Lassi', price: 60, veg: true }\n];\nconst vegTotal = orders\n  .filter(o => o.veg)\n  .map(o => o.price)\n  .reduce((sum, p) => sum + p, 0);\nconsole.log(vegTotal);\n\nconst byType = Object.groupBy(orders, o => (o.veg ? 'veg' : 'nonveg'));\nconsole.log(Object.keys(byType), byType.veg.length);",
      out: "360\n[ 'veg', 'nonveg' ] 2",
      real: ["Food / shopping apps", "“Veg only” filter, “ధర: తక్కువ నుండి ఎక్కువ”, మొత్తం bill, categories గా విడదీయడం: అన్నీ ఈ methods తోనే."],
      warn: "`reduce` కి మొదటి విలువ (`0`) ఇవ్వడం మర్చిపోతే ఖాళీ array దగ్గర `TypeError` వస్తుంది."
    },
    {
      k: "pitfall", t: "`sort` చేసే మాయ",
      code: "console.log([10, 9, 100, 1].sort());\nconsole.log([10, 9, 100, 1].sort((a, b) => a - b));\n\nconst original = [3, 1, 2];\nconst sorted = original.toSorted();\nconsole.log(original, sorted);",
      out: "[ 1, 10, 100, 9 ]\n[ 1, 9, 10, 100 ]\n[ 3, 1, 2 ] [ 1, 2, 3 ]",
      b: ["`sort()` కి ఏమీ చెప్పకపోతే అన్నింటినీ **strings** గా మార్చి dictionary order లో పెడుతుంది. సంఖ్యలకి ఎప్పుడూ `(a, b) => a - b` ఇవ్వండి.", "ఇంకా `sort()` అసలు array నే మారుస్తుంది. `toSorted()` కొత్తది ఇస్తుంది."],
      real: ["Price sorting bug", "“ధర: తక్కువ నుండి” నొక్కితే ₹100 ముందు, ₹90 తర్వాత వస్తే కారణం ఇదే."]
    }
  ],
  quiz: [
    ["10 వస్తువుల్లో 3 మాత్రమే చూపించాలి. ఏ method?", ["`map`", "`filter`", "`forEach`"], 1, "సంఖ్య తగ్గాలంటే `filter`. `map` సంఖ్యని మార్చదు."],
    ["ఏది అసలు array ని మారుస్తుంది?", ["`slice`", "`splice`", "`concat`"], 1, "`splice` మారుస్తుంది; `slice` copy ఇస్తుంది."],
    ["Array మొత్తాన్ని ఒకే సంఖ్యగా మార్చాలి?", ["`reduce`", "`find`", "`every`"], 0, "Sum, max, count: అన్నీ `reduce` తో."]
  ],
  qa: [
    [41, "What methods iterate over an array?", "`for`, `for...of`, `forEach`, `map`, `filter`, `reduce`, `find`, `findIndex`, `some`, `every`, `entries()`. ఎంపిక: కొత్త array → `map`; వడపోత → `filter`; ఒక్క విలువ → `reduce`; మధ్యలో ఆపాలి → `for...of`/`some`; side effect మాత్రమే → `forEach`."],
    [42, "How do you add, remove and update array elements?", "చివర: `push`/`pop`. ముందు: `unshift`/`shift`. మధ్యలో: `splice(i, n, ...items)`. మార్చడం: `arr[i] = x`.\nఅసలు మారకుండా: `[...a, x]`, `a.filter((_, i) => i !== k)`, `a.map((v, i) => i === k ? x : v)`, `a.with(k, x)`, `a.toSpliced(…)`."]
  ]
});

TJS.lesson({
  id: "spread-rest", min: 8, t: "Spread, Rest, Destructuring", te: "మూడు చుక్కలు: విప్పడం, మూట కట్టడం",
  steps: [
    {
      k: "concept", t: "ఒకే `...`, రెండు వ్యతిరేక పనులు",
      b: ["**Spread**: మూట విప్పి ఒక్కొక్కటి బయటపెట్టడం. **Rest**: విడివిడిగా ఉన్నవాటిని మూట కట్టడం. గుర్తు ఒకటే; **స్థానం** అర్థాన్ని మారుస్తుంది."],
      viz: {
        code: "const veg = ['ఉల్లి', 'టమాట'];\nconst bag = ['పాలు', ...veg];\nconsole.log(bag);\n\nfunction total(first, ...others) {\n  return first + others.length;\n}\nconsole.log(total(10, 20, 30));",
        panels: [["a", "విడివిడిగా"], ["b", "మూటలో"], ["out", "Console", "out"]],
        f: [
          [1, { b: ["veg: [ ఉల్లి, టమాట ]"] }, "ఒక array మూట."],
          [2, { a: ["ఉల్లి", "టమాట"] }, "**Spread**: `...veg` మూట విప్పింది."],
          [3, { b: ["veg: [ ఉల్లి, టమాట ]", "+bag: [ పాలు, ఉల్లి, టమాట ]"], a: [], out: ["[ 'పాలు', 'ఉల్లి', 'టమాట' ]"] }, "కొత్త array లో చేరాయి. పాత `veg` కి ఏమీ కాలేదు."],
          [8, { a: ["10", "20", "30"] }, "మూడు విడి arguments ఇచ్చాం."],
          [5, { a: ["first: 10"], b: ["veg: [ ఉల్లి, టమాట ]", "bag: [ పాలు, ఉల్లి, టమాట ]", "+others: [ 20, 30 ]"] }, "**Rest**: మొదటిది `first`. మిగతావి అన్నీ మూట కట్టి `others`."],
          [6, { out: ["[ 'పాలు', 'ఉల్లి', 'టమాట' ]", "12"] }, "10 + 2."]
        ]
      },
      tip: "`=` కి **కుడివైపు**, లేదా function **పిలిచేటప్పుడు** → spread (విప్పు). `=` కి **ఎడమవైపు**, లేదా function **రాసేటప్పుడు** → rest (మూట)."
    },
    {
      k: "how", t: "Destructuring: డబ్బా నుండి కావలసినవి మాత్రమే",
      code: "const res = {\n  id: 7,\n  user: { name: 'మీనా', city: 'గుంటూరు' },\n  tags: ['new', 'vip', 'prime']\n};\n\nconst { id, user: { name, city: town }, phone = 'లేదు' } = res;\nconst [first, , third] = res.tags;\nconst { tags, ...rest } = res;\n\nconsole.log(id, name, town, phone);\nconsole.log(first, third, Object.keys(rest));\n\nlet a = 1, b = 2;\n[a, b] = [b, a];            // మూడో variable లేకుండా swap\nconsole.log(a, b);",
      out: "7 మీనా గుంటూరు లేదు\nnew prime [ 'id', 'user' ]\n2 1",
      pts: [
        ["`{ city: town }`", "`city` ని తీసుకుని `town` అని పేరు పెట్టు"],
        ["`phone = 'లేదు'`", "లేకపోతే (`undefined`) default"],
        ["`[first, , third]`", "రెండోది వద్దు"]
      ],
      real: ["React components", "`function Card({ title, price, ...props })`: కావలసినవి తీసుకుని, మిగతావి లోపలి element కి పంపడం. ప్రతి React file లో కనిపిస్తుంది."]
    },
    {
      k: "example", t: "Spread రోజువారీ వాడకాలు",
      code: "const defaults = { theme: 'light', lang: 'te' };\nconst saved = { theme: 'dark' };\nconsole.log({ ...defaults, ...saved });   // తరువాతది గెలుస్తుంది\nconsole.log({ ...saved, ...defaults });   // వరుస మారితే ఫలితం మారుతుంది!\n\nconsole.log(Math.max(...[3, 9, 4]));\nconsole.log([...'దోశ!'].length, [...new Set([1, 1, 2])]);",
      out: "{ theme: 'dark', lang: 'te' }\n{ theme: 'light', lang: 'te' }\n9\n4 [ 1, 2 ]",
      b: ["`[...'దోశ!']` లో 4 వచ్చింది: ద, ో, శ, ! అని విడిపోతుంది. తెలుగు అక్షరాలు లెక్కపెట్టాలంటే `Intl.Segmenter` వాడాలి."],
      warn: "Spread చేసేది **పై పొర copy మాత్రమే** (shallow). లోపలి objects ఇద్దరికీ ఒకటే. తరువాతి lesson ఇదే."
    }
  ],
  quiz: [
    ["`function f(...args)` లో `...`?", ["Spread", "Rest"], 1, "Function రాసేటప్పుడు కాబట్టి మూట కట్టడం: rest."],
    ["`{ ...{ a: 1 }, a: 2 }`", ["`{ a: 1 }`", "`{ a: 2 }`"], 1, "తరువాత వచ్చింది గెలుస్తుంది."],
    ["`const { x = 5 } = { x: null }` లో x?", ["5", "`null`"], 1, "Default `undefined` కి మాత్రమే."]
  ],
  qa: [
    [9, "What is the spread operator?", "`...` iterable (array, string, Set) ని లేదా object properties ని విప్పి విడివిడిగా పెడుతుంది. Array/object literal లో, function call లో వాడతారు: `[...a, ...b]`, `{ ...o }`, `f(...args)`."],
    [23, "What are rest parameters?", "Function చివరి parameter ముందు `...` పెడితే మిగిలిన arguments అన్నీ నిజమైన array గా వస్తాయి. `arguments` కంటే మెరుగు: array methods పనిచేస్తాయి, arrow లో కూడా పనిచేస్తుంది. ఒక్కటే ఉండాలి, చివర ఉండాలి."],
    [24, "What are the uses of the spread operator?", "Array/object copy (shallow), కలపడం, అసలు మార్చకుండా update, function కి array ని arguments గా ఇవ్వడం, string/Set ని array గా మార్చడం, defaults మీద user settings వేయడం."],
    [25, "Spread vs rest?", "Spread విప్పుతుంది (విలువలు వాడే చోట), rest మూట కడుతుంది (విలువలు అందుకునే చోట). `f(...arr)` spread; `function f(...arr)` rest; `const [a, ...b] = arr` rest."],
    [45, "Advantages of using spread with arrays and objects?", "చిన్న, చదవగలిగే code; అసలు data మారదు; `concat`, `Object.assign`, `apply` అవసరం తగ్గుతుంది. గుర్తుంచుకోవాల్సినవి: shallow copy మాత్రమే, prototype/getters copy కావు, చాలా పెద్ద array ని `f(...arr)` గా ఇస్తే stack error రావచ్చు."],
    [48, "What is destructuring assignment?", "Array/object నుండి విలువలను నేరుగా variables లోకి తీసుకునే syntax: `const { a, b: x = 1, ...rest } = obj`, `const [p, , q] = arr`. Function parameters లో, swap లో ఉపయోగం. `null`/`undefined` ని destructure చేస్తే `TypeError`; అందుకే `= {}` default ఇస్తారు."]
  ]
});

TJS.lesson({
  id: "copying", min: 9, t: "Shallow vs Deep Copy", te: "Xerox తీశాం అనుకున్నారు, కానీ ఇద్దరూ ఒకే కాగితం రాస్తున్నారు",
  steps: [
    {
      k: "concept", t: "మూడు రకాల “copy”",
      b: ["మీ friend ఇంటి plan కావాలి. మూడు దారులు ఉన్నాయి:"],
      pts: [
        ["Reference", "అదే plan చూస్తున్నారు. ఎవరు గీసినా ఇద్దరికీ మారుతుంది. `b = a`"],
        ["Shallow copy", "పై page xerox. కానీ “వంటగది వివరాలకు ఈ link చూడండి” అని ఉంది; link ఒకటే. `{ ...a }`"],
        ["Deep copy", "Link లోపలివి కూడా అన్నీ xerox. పూర్తిగా వేరు. `structuredClone(a)`"]
      ],
      lab: "copy"
    },
    {
      k: "how", t: "Step by step: shallow copy ఎక్కడ మోసం చేస్తుంది",
      viz: {
        code: "const me = { name: 'రవి', addr: { city: 'Vizag' } };\nconst copy = { ...me };\ncopy.name = 'సీత';\ncopy.addr.city = 'Pune';\nconsole.log(me.name, me.addr.city);",
        panels: [["me", "me"], ["cp", "copy"], ["heap", "లోపలి object"], ["out", "Console", "out"]], cols: 2,
        f: [
          [1, { me: ["name: 'రవి'", "addr: → #9"], heap: ["#9 { city: 'Vizag' }"] }, "`addr` లో ఉన్నది object కాదు, దాని address (#9)."],
          [2, { cp: ["name: 'రవి'", "addr: → #9"] }, "Spread పై పొరని copy చేసింది. `name` విలువ, `addr` address."],
          [3, { cp: ["+name: 'సీత'", "addr: → #9"] }, "`name` primitive. మార్చినా `me` కి ఏమీ కాలేదు."],
          [4, { heap: ["!#9 { city: 'Pune' }"] }, "`copy.addr` వెళ్ళింది అదే #9 కి. అక్కడ మార్చేశాం!"],
          [5, { out: ["రవి Pune"] }, "`me` address కూడా మారిపోయింది."]
        ]
      },
      real: ["“Edit profile” screen", "Form తెరిచి city మార్చి “Cancel” నొక్కారు. అయినా వెనుక profile లో city మారిపోయి కనిపిస్తుంది. కారణం: form కి shallow copy ఇచ్చారు."]
    },
    {
      k: "trade", t: "Deep copy చేసే దారులు",
      table: [
        ["దారి", "బాగుంటుంది", "పనిచేయనివి"],
        ["`structuredClone(x)`", "Date, Map, Set, circular references", "Functions, DOM nodes (error), class prototype పోతుంది"],
        ["`JSON.parse(JSON.stringify(x))`", "సాధారణ JSON data", "Date → string, `undefined`/functions మాయం, circular error"],
        ["lodash `cloneDeep`", "దాదాపు అన్నీ", "Library కావాలి"],
        ["`{ ...x, a: { ...x.a } }`", "React state update కి ఉత్తమం", "మార్చే దారిని చేత్తో రాయాలి"]
      ],
      code: "const o = { when: new Date(0), tags: new Set(['a']), note: undefined };\n\nconst j = JSON.parse(JSON.stringify(o));\nconsole.log(typeof j.when, j.tags, 'note' in j);\n\nconst s = structuredClone(o);\nconsole.log(s.when instanceof Date, s.tags.has('a'), 'note' in s);",
      out: "string {} false\ntrue true true"
    },
    {
      k: "example", t: "Objects సమానమా?",
      b: ["`===` రెండు objects ని పోలిస్తే **address** పోలుస్తుంది, లోపల ఏముందో కాదు."],
      code: "console.log({ a: 1 } === { a: 1 });\n\nfunction isEqual(a, b) {\n  if (Object.is(a, b)) return true;\n  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length &&\n    ka.every(k => Object.hasOwn(b, k) && isEqual(a[k], b[k]));\n}\nconsole.log(isEqual({ x: { y: [1, 2] } }, { x: { y: [1, 2] } }));\nconsole.log(isEqual({ x: 1 }, { x: 1, z: 2 }));",
      out: "false\ntrue\nfalse",
      warn: "`JSON.stringify(a) === JSON.stringify(b)` సులభం, కానీ keys వరుస మారితే తప్పు జవాబు ఇస్తుంది. ఈ `isEqual` కూడా Date, Map, circular ని చూడదు; నిజమైన app లో lodash `isEqual` వాడండి."
    }
  ],
  quiz: [
    ["`const b = [...a]` ఏ రకమైన copy?", ["Shallow", "Deep"], 0, "పై పొర మాత్రమే."],
    ["Date, Map ఉన్న object ని deep copy చేయడానికి?", ["`JSON.parse(JSON.stringify())`", "`structuredClone()`", "spread"], 1, "JSON దగ్గర Date string అవుతుంది, Map `{}` అవుతుంది."],
    ["`[1] === [1]`?", ["true", "false"], 1, "వేరువేరు arrays, వేరువేరు addresses."]
  ],
  qa: [
    [43, "How do you copy objects and arrays?", "Shallow: `{ ...o }`, `Object.assign({}, o)`, `[...a]`, `a.slice()`, `Array.from(a)`. Deep: `structuredClone(o)`, పరిమితులతో JSON పద్ధతి, lodash `cloneDeep`. `b = a` copy కాదు, అదే reference."],
    [44, "Shallow copy vs deep copy?", "Shallow: పై పొర properties కొత్తవి, లోపలి objects ఇద్దరికీ ఒకటే. Deep: ప్రతి పొర కొత్తది, పూర్తి స్వతంత్రం. Deep నెమ్మది, ఎక్కువ memory; లోపలి data మార్చాల్సినప్పుడే వాడండి."],
    [145, "How do you compare two objects for equality?", "`===` reference మాత్రమే పోలుస్తుంది. Shallow: keys సంఖ్య, ప్రతి విలువ `Object.is`. Deep: recursive గా పోల్చాలి లేదా lodash `isEqual`, Node లో `util.isDeepStrictEqual`. JSON పోలిక key order, `undefined`, Date దగ్గర తప్పుతుంది."]
  ]
});

TJS.lesson({
  id: "object-control", lv: "adv", min: 10, t: "Freeze, Getters, Proxy", te: "Object కి తాళం, కాపలాదారు",
  steps: [
    {
      k: "concept", t: "మూడు స్థాయిల తాళాలు",
      b: ["Exam hall ఊహించుకోండి. మూడు కఠినత్వ స్థాయిలు:"],
      table: [
        ["", "కొత్తది చేర్చడం", "తీసేయడం", "మార్చడం", "Hall లో"],
        ["`preventExtensions`", "❌", "✅", "✅", "ఇక ఎవరూ లోపలికి రాకూడదు"],
        ["`seal`", "❌", "❌", "✅", "రాకూడదు, వెళ్ళకూడదు; రాయవచ్చు"],
        ["`freeze`", "❌", "❌", "❌", "పెన్ను కింద పెట్టండి"]
      ],
      code: "'use strict';\nconst cfg = Object.freeze({ api: '/v1', limits: { max: 5 } });\n\ntry { cfg.api = '/v2'; } catch (e) { console.log(e.name); }\n\ncfg.limits.max = 999;          // లోపలి object freeze కాలేదు!\nconsole.log(cfg.limits.max, Object.isFrozen(cfg));",
      out: "TypeError\n999 true",
      warn: "Freeze కూడా **పై పొరకే** (shallow). ఇంకా strict mode లేకపోతే error కూడా రాదు; మార్పు నిశ్శబ్దంగా వదిలేస్తుంది."
    },
    {
      k: "how", t: "Getter, Setter: తలుపు దగ్గర కాపలా",
      b: ["బయటి నుండి మామూలు property లాగే కనిపిస్తుంది; లోపల function run అవుతుంది. చదివేటప్పుడు లెక్క కట్టవచ్చు, రాసేటప్పుడు తనిఖీ చేయవచ్చు."],
      code: "const product = {\n  mrp: 1000,\n  discount: 10,\n  get price() { return this.mrp * (1 - this.discount / 100); },\n  set price(v) {\n    if (v > this.mrp) throw new RangeError('MRP కంటే ఎక్కువ కాకూడదు');\n    this.discount = (1 - v / this.mrp) * 100;\n  }\n};\nconsole.log(product.price);\nproduct.price = 750;\nconsole.log(product.discount);\ntry { product.price = 1200; } catch (e) { console.log(e.message); }",
      out: "900\n25\nMRP కంటే ఎక్కువ కాకూడదు"
    },
    {
      k: "how", t: "Property descriptor: ప్రతి property వెనుక మూడు switches",
      pts: [
        ["`writable`", "విలువ మార్చవచ్చా?"],
        ["`enumerable`", "`Object.keys`, `for...in` లో కనిపిస్తుందా?"],
        ["`configurable`", "తీసేయవచ్చా, ఈ switches మళ్ళీ మార్చవచ్చా?"]
      ],
      code: "const o = { a: 1 };                               // literal: అన్నీ true\nObject.defineProperty(o, 'id', { value: 42 });     // ఇవ్వనివి అన్నీ false!\n\nconsole.log(Object.getOwnPropertyDescriptor(o, 'a'));\nconsole.log(Object.getOwnPropertyDescriptor(o, 'id'));\nconsole.log(Object.keys(o), o.id);",
      out: "{ value: 1, writable: true, enumerable: true, configurable: true }\n{ value: 42, writable: false, enumerable: false, configurable: false }\n[ 'a' ] 42",
      tip: "Literal లో రాస్తే మూడూ `true`. `defineProperty` లో చెప్పకపోతే మూడూ `false`. Interview లో ఇదే ఉచ్చు."
    },
    {
      k: "how", t: "Proxy: object ముందు నిలబడే watchman",
      b: ["Apartment watchman ప్రతి visitor ని ఆపి, “ఎవరు, ఎందుకు” అని అడిగి, లోపలికి పంపుతాడు లేదా ఆపుతాడు. **Proxy** object మీద జరిగే ప్రతి పనిని అలా మధ్యలో పట్టుకుంటుంది."],
      viz: {
        code: "const user = { age: 20 };\nconst guard = new Proxy(user, {\n  get: (t, k) => k in t ? t[k] : `'${k}' లేదు`,\n  set(t, k, v) {\n    if (k === 'age' && v < 0) throw new Error('తప్పు వయసు');\n    t[k] = v; return true;\n  }\n});\nguard.age = 21;\nconsole.log(guard.age, guard.phone);\ntry { guard.age = -5; } catch (e) { console.log(e.message); }",
        panels: [["ask", "వచ్చిన అభ్యర్థన"], ["trap", "🛡️ Proxy (traps)"], ["t", "అసలు object"], ["out", "Console", "out"]], cols: 2,
        f: [
          [[1, 2], { t: ["age: 20"], trap: ["get, set కాపలా"] }, "అసలు object ముందు Proxy నిలబడింది. ఇకపై అందరూ `guard` తోనే మాట్లాడాలి."],
          [9, { ask: ["age = 21"], trap: ["+set: 21 ≥ 0 ✓"] }, "రాయాలనుకుంటే `set` trap run అవుతుంది."],
          [6, { t: ["age: 21"] }, "సరే అనిపించి అసలు object లోకి పంపింది."],
          [10, { ask: ["age? phone?"], trap: ["get: age ఉంది, phone లేదు"], out: ["21 'phone' లేదు"] }, "చదివేటప్పుడు `get`. లేనిదానికి మనం చెప్పిన జవాబు."],
          [11, { ask: ["!age = -5"], trap: ["!set: ఆపేశాం"], out: ["21 'phone' లేదు", "!తప్పు వయసు"] }, "తప్పు విలువ అసలు object ని చేరనే లేదు."]
        ]
      },
      real: ["Vue 3, MobX, Immer", "Vue 3 లో `reactive()` data ని Proxy లో చుడుతుంది. మీరు `state.count++` రాయగానే `set` trap పట్టుకుని screen ని update చేస్తుంది. మాయ కాదు, Proxy."],
      warn: "ప్రతి access కి అదనపు పని ఉంటుంది. వేగం కీలకమైన loops లో వాడకండి."
    }
  ],
  quiz: [
    ["`Object.freeze(o)` తర్వాత `o.address.city = 'X'`?", ["మారదు", "మారుతుంది"], 1, "Freeze shallow. లోపలి object కి వర్తించదు."],
    ["ఉన్న విలువలు మార్చవచ్చు, కొత్తవి చేర్చకూడదు, తీసేయకూడదు. ఏది?", ["`freeze`", "`seal`", "`preventExtensions`"], 1, "`seal` రెండింటినీ ఆపుతుంది, మార్పుని అనుమతిస్తుంది."],
    ["`defineProperty(o, 'x', { value: 1 })` తర్వాత `o.x = 2`?", ["2 అవుతుంది", "మారదు"], 1, "`writable` default `false`. Strict mode లో అయితే TypeError కూడా వస్తుంది."]
  ],
  qa: [
    [11, "What is a Proxy object?", "వేరే object (target) ముందు ఉండి దాని మీద operations (`get`, `set`, `has`, `deleteProperty`, `apply`…) ని traps తో పట్టుకునే object. ఉపయోగాలు: validation, logging, default విలువలు, reactivity (Vue 3), access control. సరైన default ప్రవర్తనకి traps లో `Reflect` వాడతారు."],
    [49, "What does Object.freeze() do?", "Properties చేర్చడం, తీసేయడం, మార్చడం అన్నీ ఆపుతుంది. Shallow మాత్రమే. Strict mode లో `TypeError`, లేకపోతే నిశ్శబ్దంగా వదిలేస్తుంది. వెనక్కి తీసుకోలేం. Constants, config కి ఉపయోగం."],
    [50, "What does Object.seal() do?", "కొత్తవి చేర్చడం, తీసేయడం ఆపుతుంది (`configurable: false`), కానీ ఉన్న writable విలువలు మార్చవచ్చు. Check: `Object.isSealed(o)`."],
    [51, "What does Object.preventExtensions() do?", "కొత్త properties చేర్చడం మాత్రమే ఆపుతుంది. ఉన్నవాటిని మార్చవచ్చు, తీసేయవచ్చు. కఠినత్వం వరుస: `preventExtensions` < `seal` < `freeze`."],
    [52, "What are getters and setters?", "`get x()` చదివేటప్పుడు, `set x(v)` రాసేటప్పుడు run అయ్యే functions; బయటికి property లా కనిపిస్తాయి. Computed విలువలు, validation, private field కి నియంత్రిత దారి. Getter లో భారీ పని, side effects పెట్టకండి."],
    [53, "What are property flags and descriptors?", "ప్రతి property కి descriptor ఉంటుంది: data అయితే `value`, `writable`, `enumerable`, `configurable`; accessor అయితే `get`, `set`, `enumerable`, `configurable`. మామూలు assignment/literal తో తయారైతే flags `true`; `Object.defineProperty` లో చెప్పకపోతే `false`."]
  ]
});

TJS.lesson({
  id: "collections", min: 8, t: "Map, Set, WeakMap", te: "అతిథుల list లో పేరు రెండుసార్లు ఉండకూడదు",
  steps: [
    {
      k: "concept", t: "Set, Map అంటే",
      b: [
        "**Set**: అతిథుల list. ఒక పేరు ఒకసారే. “వచ్చారా?” అని వెంటనే చెప్పగలదు.",
        "**Map**: phone contacts. Key → value. Object లాంటిదే, కానీ key గా **ఏ రకమైనా** (object కూడా) వాడవచ్చు."
      ],
      viz: {
        code: "const seen = new Set();\nseen.add('రవి').add('సీత').add('రవి');\nconsole.log(seen.size, seen.has('సీత'));\n\nconst u1 = { id: 1 };\nconst cart = new Map();\ncart.set(u1, ['పాలు']);\ncart.set('guest', []);\nconsole.log(cart.get(u1), cart.size);",
        panels: [["s", "Set"], ["m", "Map: key → value"], ["out", "Console", "out"]],
        f: [
          [1, {}, "ఖాళీ Set."],
          [2, { s: ["రవి", "సీత"] }, "“రవి” ని రెండుసార్లు చేర్చినా ఒక్కటే ఉంది."],
          [3, { out: ["2 true"] }, "`has` చాలా వేగం: list ఎంత పెద్దదైనా దాదాపు ఒకే సమయం."],
          [7, { m: ["{id:1} → ['పాలు']"] }, "Key గా ఒక **object**! మామూలు object లో అయితే ఇది `'[object Object]'` అనే string అయిపోయేది."],
          [8, { m: ["{id:1} → ['పాలు']", "'guest' → []"] }, "String key కూడా సరే. రెండూ కలిసి ఉండవచ్చు."],
          [9, { out: ["2 true", "[ 'పాలు' ] 2"] }, "`get`, `size` నేరుగా."]
        ]
      },
      real: ["ఎక్కడ పనికొస్తుంది", "Set: “ఈ post ని ఇప్పటికే like చేశాడా?”, ఎంచుకున్న filters, duplicates తీసేయడం. Map: product id → stock, API cache."]
    },
    {
      k: "example", t: "Set ↔ Array",
      code: "const tags = ['veg', 'spicy', 'veg', 'new'];\nconst unique = [...new Set(tags)];\nconsole.log(unique);\nconsole.log(Array.from(new Set([1, 2, 2]), x => x * 10));\n\nconst a = new Set([1, 2, 3]), b = new Set([2, 3, 4]);\nconsole.log([...a].filter(x => b.has(x)));   // ఇద్దరిలో ఉన్నవి",
      out: "[ 'veg', 'spicy', 'new' ]\n[ 10, 20 ]\n[ 2, 3 ]",
      warn: "Set లో objects ని చేర్చితే reference పోలుస్తుంది. `{id:1}` రెండుసార్లు చేర్చితే రెండూ ఉంటాయి. Id తో unique కావాలంటే `new Map(list.map(x => [x.id, x]))`."
    },
    {
      k: "trade", t: "Map కావాలా, object కావాలా?",
      table: [
        ["", "Object", "Map"],
        ["Keys", "string, symbol మాత్రమే", "ఏదైనా"],
        ["Order", "ముందు పూర్ణ సంఖ్య keys (చిన్న నుండి పెద్ద), తరువాత చేర్చిన వరుస", "చేర్చిన వరుస"],
        ["సంఖ్య", "`Object.keys(o).length`", "`m.size`"],
        ["JSON", "నేరుగా పనిచేస్తుంది", "ముందు మార్చాలి"],
        ["తరచుగా add/delete", "నెమ్మది కావచ్చు", "దీని కోసమే తయారైంది"],
        ["ఎప్పుడు", "స్థిరమైన ఆకారం: user, order", "మారుతూ ఉండే నిఘంటువు: id → విలువ"]
      ],
      code: "const o = { b: 1, 2: 'x', a: 1, 1: 'y' };\nconsole.log(Object.keys(o));\nconst m = new Map([['b', 1], [2, 'x'], [1, 'y']]);\nconsole.log([...m.keys()]);",
      out: "[ '1', '2', 'b', 'a' ]\n[ 'b', 2, 1 ]"
    },
    {
      k: "how", t: "WeakMap, WeakSet: గట్టిగా పట్టుకోని చెయ్యి",
      b: [
        "Map ఒక object ని key గా పెట్టుకుంటే, మీరు దాన్ని మర్చిపోయినా Map గట్టిగా పట్టుకునే ఉంటుంది; memory విడుదల కాదు.",
        "**WeakMap** వదులుగా పట్టుకుంటుంది. ఆ object ని ఇంకెవరూ వాడకపోతే garbage collector తీసేస్తుంది; WeakMap లోని విలువ కూడా దానితో పోతుంది."
      ],
      code: "const secret = new WeakMap();\nclass User {\n  constructor(name, pin) { this.name = name; secret.set(this, pin); }\n  check(pin) { return secret.get(this) === pin; }\n}\nconst u = new User('రవి', 4321);\nconsole.log(u, u.check(4321));\nconsole.log(secret.size);           // లెక్కపెట్టలేం",
      out: "User { name: 'రవి' } true\nundefined",
      pts: [["Keys", "Objects (లేదా register కాని symbols) మాత్రమే"], ["తిరగడం", "`size`, `forEach`, `keys` ఉండవు: ఎప్పుడు ఏది పోతుందో చెప్పలేం కాబట్టి"]],
      real: ["DOM elements కి అదనపు data", "Button element → దాని click సంఖ్య. Button ని page నుండి తీసేస్తే data కూడా తానే శుభ్రమవుతుంది; memory leak ఉండదు."]
    }
  ],
  quiz: [
    ["10,000 ids లో ఒకటి ఉందా అని మళ్ళీ మళ్ళీ చూడాలి. ఏది వేగం?", ["`array.includes`", "`set.has`"], 1, "Array మొత్తం వెతకాలి; Set నేరుగా చెబుతుంది."],
    ["WeakMap ని `for...of` తో తిప్పగలమా?", ["అవును", "కాదు"], 1, "Garbage collection ఎప్పుడైనా జరగవచ్చు కాబట్టి iterate చేయనివ్వరు."],
    ["Object ని key గా వాడాలంటే?", ["`{}`", "`Map`"], 1, "`{}` లో అది `'[object Object]'` string అవుతుంది."]
  ],
  qa: [
    [141, "What are Set and Map used for?", "Set: unique విలువలు, వేగమైన `has`, duplicates తీసేయడం. Map: ఏ రకమైన key కైనా విలువ, `size`, చేర్చిన వరుసలో iteration. రెండింటిలో NaN కూడా సరిగ్గా పోలుస్తుంది (SameValueZero)."],
    [142, "How do Map/Set differ from WeakMap/WeakSet?", "Weak versions లో keys/values objects (లేదా non-registered symbols) మాత్రమే, బలహీనమైన reference తో; వేరే ఎవరూ వాడకపోతే GC తీసేస్తుంది. Iterate చేయలేం, `size` లేదు. Private data, DOM metadata, cache కి ఉపయోగం."],
    [143, "How do you convert a Set to an array?", "`[...set]` లేదా `Array.from(set)`; మార్పుతో కలిపి `Array.from(set, fn)`. తిరిగి: `new Set(arr)`. Duplicates తీసేయడం: `[...new Set(arr)]`."],
    [144, "Map vs plain object?", "Map: ఏ key రకమైనా, `size`, నేరుగా iterable, తరచు add/delete కి మంచిది, prototype keys గొడవ లేదు. Object: JSON, literal syntax, destructuring సులభం. గమనిక: object key order నిర్వచితమే: integer keys పెరిగే వరుసలో, తరువాత strings చేర్చిన వరుసలో."]
  ]
});

TJS.lesson({
  id: "iterators", lv: "adv", min: 8, t: "Iterators & Generators", te: "అడిగినప్పుడే ఇచ్చే యంత్రం",
  steps: [
    {
      k: "concept", t: "Token machine",
      b: [
        "Bank లో token machine వెయ్యి tokens ముందే print చేసి పెట్టదు. Button నొక్కినప్పుడే ఒక్కటి ఇస్తుంది. ఇంతకు ముందు ఏ number ఇచ్చిందో గుర్తుంచుకుంటుంది.",
        "**Iterator** అంటే అదే: `next()` అడిగిన ప్రతిసారీ `{ value, done }` ఇచ్చే object. **Generator** (`function*`) దాన్ని సులభంగా రాసే దారి; `yield` దగ్గర **ఆగి**, మళ్ళీ అడిగినప్పుడు అక్కడి నుండే కొనసాగుతుంది."
      ],
      viz: {
        code: "function* tokens() {\n  let n = 1;\n  while (true) {\n    yield 'T' + n;\n    n++;\n  }\n}\nconst machine = tokens();\nconsole.log(machine.next().value);\nconsole.log(machine.next().value);",
        panels: [["st", "Generator స్థితి"], ["mem", "గుర్తున్నది"], ["out", "Console", "out"]],
        f: [
          [8, { st: ["⏸ మొదలుకాలేదు"] }, "Generator ని పిలిచినా లోపలి code run **కాలేదు**. యంత్రం చేతికి వచ్చింది అంతే."],
          [9, { st: ["▶ run అవుతోంది"], mem: ["n: 1"] }, "`next()`: ఇప్పుడు మొదలైంది."],
          [4, { st: ["⏸ yield దగ్గర ఆగింది"], out: ["T1"] }, "`yield` దగ్గర T1 ఇచ్చి **ఆగిపోయింది**. `while(true)` అయినా hang కాలేదు!"],
          [10, { st: ["▶ అక్కడి నుండే"] }, "మళ్ళీ `next()`."],
          [5, { mem: ["n: 2"] }, "ఆగిన చోటి నుండి కొనసాగింది."],
          [4, { st: ["⏸ yield దగ్గర ఆగింది"], out: ["T1", "T2"] }, "T2 ఇచ్చి మళ్ళీ ఆగింది."]
        ]
      }
    },
    {
      k: "how", t: "`for...of` లోపల జరిగేది",
      b: ["ఏ object కైనా `[Symbol.iterator]` అనే method ఉంటే `for...of`, spread, destructuring పనిచేస్తాయి. Array, String, Map, Set కి ఇది ముందే ఉంది; మన object కి మనమే ఇవ్వవచ్చు."],
      code: "const seats = {\n  from: 1, to: 4,\n  *[Symbol.iterator]() {\n    for (let i = this.from; i <= this.to; i++) yield `S${i}`;\n  }\n};\nfor (const s of seats) console.log(s);\nconsole.log([...seats].length);",
      out: "S1\nS2\nS3\nS4\n4"
    },
    {
      k: "real", t: "Real world: page తర్వాత page",
      b: ["Orders 50 pages ఉన్నాయి. అన్నీ ఒకేసారి తెచ్చుకోవడం వృథా. **Async generator** కావలసినప్పుడే తరువాతి page తెస్తుంది."],
      code: "const fakeApi = async page => ({ items: [`order-${page}a`, `order-${page}b`], more: page < 50 });\n\nasync function* allOrders() {\n  for (let page = 1; ; page++) {\n    console.log(`page ${page} తెస్తున్నాం`);\n    const { items, more } = await fakeApi(page);\n    yield* items;\n    if (!more) return;\n  }\n}\n(async () => {\n  for await (const o of allOrders()) {\n    console.log(o);\n    if (o === 'order-2a') break;   // దొరికింది, ఇక చాలు\n  }\n})();",
      out: "page 1 తెస్తున్నాం\norder-1a\norder-1b\npage 2 తెస్తున్నాం\norder-2a",
      real: ["ఎక్కడ కనిపిస్తుంది", "Infinite scroll, పెద్ద CSV files చదవడం, AI chat జవాబు పదం పదంగా రావడం (stream): అన్నీ “అడిగినప్పుడు కొంచెం” పద్ధతి. 50 pages బదులు 2 మాత్రమే తెచ్చాం చూడండి."]
    }
  ],
  quiz: [
    ["Generator function ని పిలవగానే ఏమవుతుంది?", ["Code మొత్తం run అవుతుంది", "Iterator వస్తుంది, code ఇంకా run కాదు"], 1, "మొదటి `next()` వరకు ఆగుతుంది."],
    ["`next()` ఏమిస్తుంది?", ["విలువ మాత్రమే", "`{ value, done }`"], 1, "`done: true` అంటే అయిపోయింది."]
  ],
  qa: [
    [26, "What are iterators and generators?", "Iterator: `next()` తో `{ value, done }` ఇచ్చే object. Iterable: `[Symbol.iterator]()` ఉన్న object; `for...of`, spread దీన్ని వాడతాయి. Generator (`function*`): `yield` దగ్గర ఆగి కొనసాగే function; తానే iterator కూడా. ఉపయోగాలు: lazy/అనంత sequences, pagination, streams, సొంత data structures. Async కి `async function*`, `for await...of`."]
  ]
});
