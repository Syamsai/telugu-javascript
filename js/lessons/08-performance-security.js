/* దశ 8: Performance & Security */
TJS.lesson({
  id: "rendering", lv: "adv", min: 8, t: "Rendering: Reflow & Repaint", te: "గోడ రంగు మార్చడం వేరు, గోడనే జరపడం వేరు",
  steps: [
    {
      k: "concept", t: "Browser ఒక frame ఎలా గీస్తుంది?",
      b: ["ఇంటికి రంగు మార్చడం సులభం (**repaint**). గోడ ఒక అడుగు జరిపితే పక్క గదుల కొలతలు అన్నీ మళ్ళీ (**reflow / layout**). Photo frame ని కదపడం అతి సులభం (**composite**)."],
      viz: {
        nodes: [["js", "JS / Style", "🧮", 12, 26], ["lay", "Layout", "📐 కొలతలు", 38, 72], ["pa", "Paint", "🎨 రంగులు", 63, 26], ["co", "Composite", "🗂️ పొరలు కలుపు", 88, 72]],
        f: [
          ["js>lay:width మార్చాం", { js: "width", lay: "!మళ్ళీ లెక్క" }, "`width`, `top`, `font-size` మార్చితే **layout** నుండి మొదలు. అత్యంత ఖరీదు."],
          ["lay>pa:", { pa: "!మళ్ళీ గీయాలి" }, "కొలతలు మారితే గీయడం కూడా తప్పదు."],
          ["pa>co:", { co: "కలిపింది" }, "చివరికి పొరలు కలిపి screen మీదకి."],
          ["js>lay:color మార్చాం", { js: "color", lay: "+దాటేసింది", pa: "మళ్ళీ గీయాలి" }, "`color`, `background`: layout అక్కర్లేదు. **Repaint** మాత్రమే."],
          ["js>co:transform", { js: "transform", lay: "+దాటేసింది", pa: "+దాటేసింది", co: "+GPU" }, "`transform`, `opacity`: నేరుగా composite. Animation కి ఇవే వాడండి."],
          ["@js,lay,pa,co", { js: "≤16ms", lay: null, pa: null, co: "60fps" }, "సెకనుకి 60 frames కావాలంటే మొత్తం ~16ms లో అయిపోవాలి."]
        ]
      }
    },
    {
      k: "lab", t: "Layout thrashing: మీరే కొలవండి",
      b: ["**చదువు, రాయి, చదువు, రాయి**… ప్రతి చదువుకీ browser “ఆగు, మళ్ళీ కొలుస్తా” అంటుంది. అన్నీ ముందు చదివి, తర్వాత అన్నీ రాస్తే ఒక్కసారే కొలత. మీ browser లోనే తేడా కొలవండి."],
      lab: "thrash",
      code: "// ❌ ప్రతి box కి layout\nboxes.forEach(b => { b.style.width = b.offsetWidth + 1 + 'px'; });\n\n// ✅ ముందు అన్నీ చదువు, తర్వాత అన్నీ రాయి\nconst w = boxes.map(b => b.offsetWidth);\nboxes.forEach((b, i) => { b.style.width = w[i] + 1 + 'px'; });"
    },
    {
      k: "example", t: "DOM ని తక్కువసార్లు తాకండి",
      code: "// 1000 rows ని ఒకేసారి\nconst frag = document.createDocumentFragment();\nfor (const o of orders) {\n  const li = document.createElement('li');\n  li.textContent = o.name;\n  frag.append(li);\n}\nlist.append(frag);              // ఒక్క layout\n\n// Animation\nfunction step() { box.style.transform = `translateX(${x++}px)`; requestAnimationFrame(step); }\nrequestAnimationFrame(step);",
      pts: [["`DocumentFragment`", "బయట కట్టి ఒకేసారి పెట్టడం"], ["Virtual list", "10,000 లో కనిపించే 20 మాత్రమే DOM లో"], ["`content-visibility: auto`", "కింద ఉన్న sections ని ఇప్పుడే గీయకు"], ["Class మార్చడం", "10 styles విడిగా కాదు"]],
      real: ["Contacts list", "2000 contacts ఉన్నా phone మృదువుగా scroll అవుతుంది: కనిపించే కొన్నే నిజంగా గీస్తుంది. Web లో `react-window` లాంటివి ఇదే చేస్తాయి."]
    }
  ],
  quiz: [
    ["Menu ని slide చేయడానికి మృదువైనది?", ["`left`", "`transform: translateX()`"], 1, "Layout, paint దాటేస్తుంది."],
    ["`background` మార్చితే?", ["Reflow + repaint", "Repaint మాత్రమే"], 1, "కొలతలు మారలేదు."]
  ],
  qa: [
    [148, "How do you optimize DOM manipulation?", "మార్పులు batch చేయండి (`DocumentFragment`, ఒకే `append`), చదవడం/రాయడం వేరుచేయండి, class మార్చండి, event delegation, animations కి `transform`/`opacity` + `requestAnimationFrame`, పెద్ద lists కి virtualization, elements ని cache చేయండి."],
    [149, "What are reflow and repaint?", "Reflow (layout): స్థానం, కొలతలు మళ్ళీ లెక్కించడం; ఖరీదు, చుట్టుపక్కల వాటిని కూడా తాకుతుంది. Repaint: రంగులు మళ్ళీ గీయడం. Reflow తర్వాత సాధారణంగా repaint. `offsetWidth` లాంటివి రాసిన వెంటనే చదివితే forced synchronous layout."]
  ]
});

TJS.lesson({
  id: "debounce-throttle", min: 7, t: "Debounce & Throttle", te: "Lift తలుపు, మరియు పది నిమిషాలకో bus",
  steps: [
    {
      k: "concept", t: "Lift తలుపు vs పది నిమిషాల bus",
      b: ["**Debounce**: lift తలుపు. ఎవరైనా వస్తూ ఉంటే మూయదు; అందరూ ఆగాక కొంతసేపటికి మూస్తుంది. **Throttle**: పది నిమిషాలకో bus. ఎంతమంది వచ్చినా bus సమయానికే.", "కింద box మీద mouse కదపండి (లేదా వేలితో) లేదా “Auto” నొక్కండి."],
      lab: "debounce"
    },
    {
      k: "how", t: "Debounce లోపల: closure + timer",
      viz: {
        code: "function debounce(fn, ms) {\n  let id;\n  return (...args) => {\n    clearTimeout(id);\n    id = setTimeout(() => fn(...args), ms);\n  };\n}\nconst search = debounce(q => console.log('API:', q), 30);\nsearch('b'); search('bi'); search('biryani');",
        panels: [["t", "Timer (id)"], ["out", "Console", "out"]], cols: 1,
        f: [
          [8, { t: [] }, "`id` closure లో దాగి ఉంది. ఇంకా timer లేదు."],
          [5, { t: ["⏱ 'b' 30ms"] }, "`b` type చేశారు. Timer మొదలు."],
          [4, { t: ["!⏱ 'b' ✕"] }, "వెంటనే `bi`. పాత timer రద్దు…"],
          [5, { t: ["⏱ 'bi' 30ms"] }, "…కొత్తది మొదలు."],
          [5, { t: ["⏱ 'biryani' 30ms"] }, "మళ్ళీ అదే. ఇప్పటికి ఒక్క API call కూడా వెళ్ళలేదు."],
          [5, { t: [], out: ["API: biryani"] }, "User ఆగాడు. 3 బదులు **ఒక్క** call."]
        ]
      }
    },
    {
      k: "example", t: "Throttle రాయడం",
      code: "function throttle(fn, ms) {\n  let last = -Infinity;\n  return (...args) => {\n    const now = Date.now();\n    if (now - last < ms) return;\n    last = now;\n    fn(...args);\n  };\n}\nlet runs = 0;\nconst onScroll = throttle(() => runs++, 1000);\nfor (let i = 0; i < 500; i++) onScroll();\nconsole.log('500 events →', runs, 'సారి run');",
      out: "500 events → 1 సారి run",
      warn: "ఈ సరళమైన throttle **చివరి** event ని వదిలేయవచ్చు. చివరి స్థానం ముఖ్యమైతే trailing call ఉన్న lodash `throttle` వాడండి."
    },
    {
      k: "trade", t: "ఏది ఎప్పుడు?",
      table: [["", "Debounce", "Throttle"], ["ఎప్పుడు run", "ఆగాక ఒక్కసారి", "క్రమం తప్పకుండా"], ["Search box", "✅", ""], ["Window resize అయ్యాక layout", "✅", ""], ["Auto-save draft", "✅", ""], ["Scroll progress bar", "", "✅"], ["Game లో fire button", "", "✅"]],
      real: ["Search suggestions", "User 7 అక్షరాలు type చేస్తే 7 calls బదులు 1. లక్షమంది users ఉంటే server ఖర్చు నేరుగా తగ్గుతుంది."],
      tip: "కొన్నిసార్లు రెండూ అక్కర్లేదు: “screen లోకి వచ్చిందా” అంటే `IntersectionObserver`; animation కి `requestAnimationFrame`."
    }
  ],
  quiz: [
    ["“Type చేయడం ఆపాక” వెతకాలి?", ["Debounce", "Throttle"], 0, "ఆగిన తర్వాత ఒకసారి."],
    ["Scroll లో ప్రతి 200ms కి స్థానం?", ["Debounce", "Throttle"], 1, "క్రమం తప్పకుండా."]
  ],
  qa: [
    [147, "Explain debouncing and throttling.", "Debounce: events ఆగి N ms గడిచాకే run (search, resize, auto-save). Throttle: N ms కి గరిష్ఠంగా ఒకసారి (scroll, mousemove). రెండూ closure లో timer/సమయం గుర్తుంచుకుంటాయి. Leading/trailing ఎంపికలు, `cancel` తెలుసుకోండి."]
  ]
});

TJS.lesson({
  id: "load-performance", lv: "adv", min: 9, t: "Loading Performance", te: "ముందు tiffin, తరువాత పూర్తి భోజనం",
  steps: [
    {
      k: "concept", t: "ముందు కొలవండి, తర్వాత మార్చండి",
      b: ["జ్వరం ఉందని మందు వేసే ముందు thermometer. Performance కూడా అంతే. Google చెప్పే మూడు ముఖ్య కొలతలు (**Core Web Vitals**):"],
      table: [["", "ప్రశ్న", "మంచిది"], ["LCP", "ముఖ్యమైన content ఎప్పుడు కనిపించింది?", "≤ 2.5 s"], ["INP", "నొక్కితే ఎంత త్వరగా స్పందించింది?", "≤ 200 ms"], ["CLS", "చదువుతుండగా page దూకిందా?", "≤ 0.1"]],
      viz: {
        nodes: [["dns", "DNS + TLS", "📞", 11, 28], ["html", "HTML", "📄", 37, 28], ["css", "CSS, JS", "🎨", 63, 28], ["img", "పెద్ద image", "🖼️ LCP", 89, 28], ["use", "వాడగలం", "👆 INP", 63, 82]],
        links: [["dns", "html"], ["html", "css"], ["css", "img"], ["css", "use"]],
        f: [
          ["@dns", { dns: "100ms" }, "ముందు server ఎక్కడుందో కనుక్కోవాలి. CDN దగ్గర ఉంటే తక్కువ."],
          ["dns>html:request", { html: "300ms" }, "HTML వచ్చింది. Screen ఇంకా తెల్లగానే."],
          ["html>css:", { css: "!900ms" }, "పెద్ద JS bundle అడ్డం. **Code splitting**, `defer` ఇక్కడ పనిచేస్తాయి."],
          ["css>img:", { img: "2.1s" }, "ముఖ్యమైన photo కనిపించింది: **LCP**. దీనికి `loading=\"lazy\"` పెట్టకండి!"],
          ["css>use:", { use: "+సిద్ధం" }, "ఇప్పుడు నొక్కితే స్పందిస్తుంది."]
        ]
      },
      tip: "మీ laptop లో వేగంగా ఉంటే చాలదు. DevTools → Network → “Slow 4G”, CPU 4× slowdown పెట్టి చూడండి. మన users చాలామంది అలాగే వాడతారు."
    },
    {
      k: "how", t: "Lazy loading: కావలసినప్పుడే",
      code: "<img src=\"dosa.webp\" width=\"400\" height=\"300\" loading=\"lazy\" alt=\"దోశ\">\n\n// Page/feature వారీగా JS\nconst Chart = () => import('./chart.js');\n\n// కిందకి రాగానే ఇంకొన్ని\nconst io = new IntersectionObserver(([e]) => { if (e.isIntersecting) loadMore(); });\nio.observe(document.querySelector('#end'));",
      real: ["Shopping feed", "200 photos ఉన్న feed లో మొదట కనిపించేవి 6. మిగతావి lazy: data ఆదా, వేగం."],
      warn: "`width`, `height` ఇవ్వకపోతే photo రాగానే text కిందకి దూకుతుంది (CLS). ఇవ్వడం మర్చిపోకండి."
    },
    {
      k: "how", t: "Caching: మళ్ళీ అడగకండి",
      viz: {
        nodes: [["b", "Browser", "🖥️", 12, 50], ["hc", "HTTP cache", "🗄️", 40, 50], ["cdn", "CDN", "🏪 దగ్గరి shop", 67, 50], ["o", "Server", "🏭 దూరం", 91, 50]],
        f: [
          ["b>hc:app.8f3a.js", { hc: "లేదు" }, "మొదటిసారి: దగ్గర లేదు."],
          ["hc>cdn:అడుగు", { cdn: "లేదు" }, "CDN కూడా కొత్తది."],
          ["cdn>o:అడుగు", { o: "ఉంది" }, "అసలు server వరకు వెళ్ళింది. నెమ్మది."],
          ["o>cdn:file", { cdn: "+దాచింది" }, "తిరిగి వస్తూ ప్రతిచోటా copy."],
          ["cdn>b:file", { hc: "+దాచింది", b: "+✓" }, "`Cache-Control: max-age=31536000, immutable`."],
          ["hc>b:0 ms", { o: null }, "రెండోసారి: network అక్కర్లేదు."]
        ]
      },
      pts: [["Hash ఉన్న files", "`app.8f3a.js` → ఒక సంవత్సరం, `immutable`"], ["HTML", "`no-cache`: ప్రతిసారీ “మారిందా?” అడుగు"], ["API", "`ETag`, `stale-while-revalidate`, memory cache"]]
    },
    {
      k: "trade", t: "ఏ సమస్యకి ఏ tool",
      table: [["లక్షణం", "అనుమానం", "Tool"], ["మొదటి screen ఆలస్యం", "పెద్ద JS, images", "Lighthouse, bundle analyzer"], ["నొక్కితే ఆలస్యం", "Long tasks (>50ms)", "Performance tab"], ["Scroll ఆగి ఆగి", "Layout thrash", "Performance → Rendering"], ["సమయంతో నెమ్మదిస్తుంది", "Memory leak", "Memory tab"], ["Requests ఎక్కువ", "Waterfall, cache లేదు", "Network tab"]],
      b: ["Network ఆదా: Brotli/gzip, HTTP/2 లేదా 3, AVIF/WebP images, `preconnect`, అనవసర third-party scripts తీసేయడం, requests ని ఒకేసారి పంపడం."],
      warn: "`for` వేగమా `forEach` వేగమా అని చర్చించడం ఎక్కువగా వృథా. ఒక పెద్ద image తగ్గిస్తే దానికంటే వెయ్యి రెట్లు లాభం. కొలిచి, పెద్దదాన్ని ముందు సరిచేయండి."
    }
  ],
  quiz: [
    ["Page పైన ఉన్న పెద్ద hero image కి `loading=\"lazy\"`?", ["పెట్టాలి", "పెట్టకూడదు"], 1, "LCP ఆలస్యం అవుతుంది. కింద ఉన్నవాటికే lazy."],
    ["App నెమ్మది అన్నారు. మొదటి పని?", ["Code తిరగరాయడం", "కొలవడం"], 1, "ఊహతో మారిస్తే సమయం వృథా."],
    ["`app.8f3a.js` ని ఎంతకాలం cache చేయవచ్చు?", ["ఒక సంవత్సరం", "ఎప్పుడూ వద్దు"], 0, "Content మారితే పేరే మారుతుంది."]
  ],
  qa: [
    [146, "What are common performance bottlenecks?", "పెద్ద JS bundles, optimize చేయని images, main thread long tasks, layout thrashing, ఎక్కువ DOM nodes, వరుస requests (waterfall), memory leaks, third-party scripts, O(n²) loops. ముందు profile చేయండి."],
    [150, "What is lazy loading?", "అవసరమైనప్పుడే load చేయడం: `loading=\"lazy\"` images/iframes, dynamic `import()`, `IntersectionObserver`. మొదటి load వేగం, data ఆదా. పైన కనిపించే ముఖ్య image కి వాడకండి; layout కి చోటు ముందే ఉంచండి."],
    [152, "How does caching improve performance?", "మళ్ళీ download/లెక్క తప్పుతుంది. స్థాయిలు: memory (memoize), HTTP cache (`Cache-Control`, `ETag`), service worker, CDN, server. కష్టమైన భాగం: పాతదాన్ని ఎప్పుడు పారేయాలి; hash పేర్లు దానికి పరిష్కారం."],
    [153, "What tools measure JavaScript performance?", "Lighthouse, PageSpeed Insights, Chrome Performance/Memory tabs, WebPageTest, `performance.now()/mark/measure`, `PerformanceObserver`, web-vitals library, bundle analyzers. JSPerf ఇప్పుడు పనిచేయడం లేదు; micro-benchmarks ని జాగ్రత్తగా నమ్మండి."],
    [154, "How do you optimize network requests?", "తక్కువ, చిన్న, దగ్గర: bundle/split, compress (Brotli), modern images, CDN, cache, HTTP/2+, `Promise.all`, pagination, debounce, `preconnect`/`preload` పొదుపుగా, పాత requests abort."]
  ]
});

TJS.lesson({
  id: "memory", lv: "adv", min: 7, t: "Memory & Garbage Collection", te: "దారం తెగిన గాలిపటం",
  steps: [
    {
      k: "concept", t: "ఎవరు పట్టుకున్నారు?",
      b: ["గాలిపటం దారం చేతిలో ఉన్నంతవరకు మీది. దారం తెగితే పోయినట్టే. JavaScript లో object కి ఎక్కడి నుండైనా **దారి (reference)** ఉంటే బతుకుతుంది; లేకపోతే garbage collector తీసేస్తుంది.", "కింద దారాలు తెంపి GC నడపండి. `A ⇄ B` ఒకరినొకరు పట్టుకున్నా ఏమవుతుందో గమనించండి."],
      lab: "gc"
    },
    {
      k: "how", t: "Mark & sweep, రెండు వయసులు",
      viz: {
        nodes: [["root", "Roots", "🌱 globals, stack", 12, 50], ["y", "Young", "👶 కొత్తవి", 48, 22], ["o", "Old", "👴 బతికినవి", 84, 22], ["bin", "విడుదల", "🗑️", 48, 84]],
        links: [["root", "y"], ["y", "o"], ["y", "bin"], ["root", "o"]],
        f: [
          ["@y", { y: "100" }, "కొత్త objects అన్నీ **young** భాగంలో పుడతాయి."],
          ["root>y:mark", { y: "8 గుర్తు" }, "**Mark**: roots నుండి దారి ఉన్నవాటికి గుర్తు."],
          ["y>bin:గుర్తు లేని 92", { bin: "+92 ✓" }, "**Sweep**: మిగతావి విడుదల. చాలా objects చిన్న వయసులోనే చనిపోతాయి, కాబట్టి ఇది వేగం."],
          ["y>o:బతికిన 8", { y: "0", o: "8" }, "కొన్ని సార్లు బతికినవి **old** భాగానికి మారతాయి. అక్కడ తక్కువసార్లు చూస్తుంది."],
          ["@root", {}, "ఎప్పుడు నడుస్తుందో engine నిర్ణయిస్తుంది. మీరు ఆజ్ఞాపించలేరు; దారాలు తెంపడం మాత్రమే మీ పని."]
        ]
      }
    },
    {
      k: "pitfall", t: "నాలుగు సాధారణ leaks",
      code: "// 1. తీసేయని listener / timer\nconst id = setInterval(refresh, 1000);   // screen మూసినా నడుస్తూనే\nclearInterval(id);                       // ✅\n\n// 2. పెరుగుతూనే ఉండే cache\nconst cache = {};                        // ఎప్పటికీ పెరుగుతుంది → హద్దు పెట్టండి / WeakMap\n\n// 3. DOM నుండి తీసినా పట్టుకున్న element\nlet saved = document.querySelector('#modal');\nsaved.remove();\nsaved = null;                            // ✅\n\n// 4. ఒకేసారి అన్నీ తెంపడం\nconst ac = new AbortController();\naddEventListener('resize', fit, { signal: ac.signal });\naddEventListener('scroll', move, { signal: ac.signal });\nac.abort();                              // రెండూ పోయాయి",
      real: ["రోజంతా తెరిచి ఉండే dashboard", "ఉదయం వేగంగా, సాయంత్రానికి నెమ్మదిగా? చాలావరకు leak. DevTools → Memory → heap snapshot ముందు, తర్వాత తీసి పోల్చండి; పెరుగుతూనే ఉన్నది దొంగ."]
    }
  ],
  quiz: [
    ["`a.b = b; b.a = a; a = b = null`. విడుదల అవుతాయా?", ["అవును", "కాదు, ఒకరినొకరు పట్టుకున్నారు"], 0, "Roots నుండి దారి లేదు. Mark & sweep కి circular సమస్య కాదు."],
    ["కొత్త object మొదట ఎక్కడ ఉంటుంది?", ["Young generation", "Old generation"], 0, "బతికితే old కి మారుతుంది."]
  ],
  qa: [
    [188, "How does garbage collection work in JavaScript?", "Automatic. Mark-and-sweep: roots (globals, stack) నుండి చేరగలిగినవి గుర్తించి మిగతావి విడుదల. V8 generational: **కొత్త objects young generation లో** పుట్టి, బతికినవి old కి వెళ్తాయి. Leaks: listeners, timers, హద్దులేని caches, detached DOM. `WeakMap`, `WeakRef` సాయపడతాయి."]
  ]
});

TJS.lesson({
  id: "spa-seo", min: 6, t: "SPA & SEO", te: "ఖాళీ plate, లేక వడ్డించిన plate?",
  steps: [
    {
      k: "concept", t: "CSR, SSR, SSG",
      b: ["**CSR**: ఖాళీ plate + వంట సామాను ఇస్తారు; మీ table దగ్గరే వంట. **SSR**: ప్రతి order కి వంటగదిలో వండి వడ్డిస్తారు. **SSG**: ముందే వండి pack చేసి ఉంచుతారు."],
      viz: {
        nodes: [["u", "User / Google", "👤🤖", 14, 50], ["s", "Server", "☁️", 54, 50], ["r", "కనిపించేది", "🖥️", 88, 50]],
        f: [
          ["u>s:CSR: page ఇవ్వు", { s: "ఖాళీ HTML" }, "**CSR**"],
          ["s>u:<div id=root>", { r: "!ఖాళీ…" }, "ఖాళీ HTML + పెద్ద JS. JS run అయ్యేవరకు ఏమీ లేదు. కొన్ని bots ఇక్కడే వెళ్ళిపోతాయి."],
          ["u>s:SSR: page ఇవ్వు", { s: "ఇప్పుడే వండుతోంది", r: null }, "**SSR**"],
          ["s>u:నిండిన HTML", { r: "+content ✓" }, "వెంటనే content. తరువాత JS వచ్చి buttons కి ప్రాణం పోస్తుంది: **hydration**."],
          ["u>s:SSG: page ఇవ్వు", { s: "ముందే సిద్ధం", r: null }, "**SSG**"],
          ["s>u:నిండిన HTML", { r: "+అతి వేగం ✓" }, "Build సమయంలోనే తయారైంది. Blog, docs కి అద్భుతం."]
        ]
      }
    },
    {
      k: "trade", t: "ఏది ఎంచుకోవాలి?",
      table: [["App", "ఎంపిక", "ఎందుకు"], ["Bank dashboard", "CSR", "Login వెనుక; Google కి అక్కర్లేదు"], ["Shopping product page", "SSR", "ధర మారుతుంది, Google లో కనిపించాలి"], ["Blog, recipes", "SSG", "అరుదుగా మారుతుంది"]],
      real: ["WhatsApp link preview", "Link share చేస్తే title, photo రావాలి. ఆ bots సాధారణంగా JavaScript run చేయవు; `<title>`, `og:image` మొదటి HTML లోనే ఉండాలి."]
    },
    {
      k: "how", t: "SEO checklist",
      pts: [["ప్రతి page కి సొంత URL", "`#/product/5` కాదు, `/product/5`: search engines `#` తర్వాతి భాగాన్ని వేరే page గా చూడవు"], ["`<title>`, description", "ప్రతి page కి వేరు"], ["నిజమైన `<a href>`", "`<div onclick>` ని bots నొక్కవు"], ["Semantic HTML", "`h1`, `main`, `article`, `alt`"], ["వేగం", "Core Web Vitals"], ["`sitemap.xml`, canonical", "దారి చూపడం"]],
      tip: "ఈ site `#/lesson/…` URLs వాడుతుంది: GitHub Pages లో server settings లేకుండా పనిచేస్తుంది. ధర: ప్రతి lesson విడిగా Google లో రాదు. ఇదే trade-off అంటే."
    }
  ],
  quiz: [
    ["Login తర్వాత మాత్రమే కనిపించే admin panel?", ["CSR చాలు", "SSR తప్పనిసరి"], 0, "SEO అవసరం లేదు."],
    ["SSR HTML కి తరువాత JS ప్రాణం పోయడం?", ["Hydration", "Hoisting"], 0, "Listeners అతికించడం."]
  ],
  qa: [
    [189, "What is an SPA and how do you make it SEO-friendly?", "ఒకే HTML page; navigation JS + History API తో. లాభం: మృదువైన అనుభవం. నష్టం: మొదటి load, SEO, focus/scroll నిర్వహణ. SEO కి: SSR/SSG (Next.js, Nuxt, Astro), నిజమైన URLs, `<a href>`, page వారీ meta, sitemap. Google JS run చేస్తుంది కానీ ఆలస్యం కావచ్చు; చాలా social bots చేయవు."]
  ]
});

TJS.lesson({
  id: "xss", lv: "adv", min: 8, t: "XSS & CSP", te: "Comment పెట్టెలో దాక్కున్న దొంగ",
  steps: [
    {
      k: "concept", t: "Notice board కథ",
      b: ["Apartment notice board మీద ఎవరైనా కాగితం అతికించవచ్చు. ఒకడు “మీ తాళాలు ఇక్కడ పెట్టండి – management” అని అతికించాడు. Board నమ్మి అందరూ పెట్టేశారు. **XSS** అదే: నమ్మకమైన site లో attacker code."],
      viz: {
        nodes: [["a", "Attacker", "🦹", 12, 24], ["s", "మీ site", "💬 comments", 50, 24], ["v", "వేరే user", "👤 login అయి ఉంది", 88, 24], ["e", "evil.com", "☠️", 50, 86]],
        links: [["a", "s"], ["s", "v"], ["v", "e"]],
        f: [
          ["a>s:!<img onerror=…>", { s: "!దాచుకుంది" }, "Comment గా HTML పెట్టాడు. Site అలాగే దాచుకుంది (**stored XSS**)."],
          ["s>v:!comments page", { v: "!code run" }, "వేరే user page తెరిచాడు. `innerHTML` ఆ code ని run చేసింది, **ఆ user హక్కులతో**."],
          ["v>e:!token, data", { e: "!దొరికాయి" }, "localStorage లోని token వెళ్ళిపోయింది."],
          ["@s", { s: "+textContent + CSP", v: "+సురక్షితం", e: null }, "Escape చేసి ఉంటే అది కేవలం అక్షరాలుగా కనిపించేది."]
        ]
      },
      pts: [["Stored", "Database లో దాగి అందరికీ"], ["Reflected", "URL లో ఉండి link నొక్కినవారికి"], ["DOM-based", "మీ JS తానే `location.hash` ని `innerHTML` లో పెడితే"]]
    },
    {
      k: "lab", t: "మీరే దాడి చేసి చూడండి",
      b: ["ఇది పూర్తిగా sandbox లో ఉంది; ఏ హానీ లేదు. అదే comment రెండు పద్ధతుల్లో ఏమవుతుందో చూడండి."],
      lab: "xss"
    },
    {
      k: "how", t: "రక్షణ పొరలు",
      code: "const esc = s => s.replace(/[&<>\"']/g, c => `&#${c.charCodeAt(0)};`);\nconsole.log(esc('<b>\"hi\"</b>'));\n\n// Links: javascript: URLs ని ఆపు\nconst safeUrl = u => {\n  try { return ['http:', 'https:'].includes(new URL(u, 'https://x.in').protocol) ? u : '#'; }\n  catch { return '#'; }\n};\nconsole.log(safeUrl('javascript:alert(1)'), safeUrl('/menu'));",
      out: "&#60;b&#62;&#34;hi&#34;&#60;/b&#62;\n# /menu",
      pts: [["1. Output encoding", "`textContent`; React/Vue తామే చేస్తాయి (`dangerouslySetInnerHTML`, `v-html` మినహా)"], ["2. Sanitize", "HTML నిజంగా కావాలంటే DOMPurify"], ["3. CSP", "అనుమతించిన scripts మాత్రమే"], ["4. HttpOnly cookies", "Code run అయినా token చదవలేదు"]],
      real: ["CSP header", "`Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-r4nd0m'`: మీ server ఇచ్చిన nonce ఉన్న scripts మాత్రమే run అవుతాయి. Attacker inline code ఆగిపోతుంది. ముందు `Content-Security-Policy-Report-Only` తో పరీక్షించండి."],
      warn: "Input validation మంచిదే, కానీ XSS కి అసలు రక్షణ **output దగ్గర** encoding. ఒకే పేరు `O'Brien <3` కూడా సరైన input కావచ్చు."
    }
  ],
  quiz: [
    ["User bio ని చూపించడానికి సురక్షితం?", ["`innerHTML = bio`", "`textContent = bio`"], 1, "HTML గా parse చేయదు."],
    ["CSP ఏం చేస్తుంది?", ["Input ని శుభ్రం చేస్తుంది", "ఏ scripts run కావచ్చో browser కి చెబుతుంది"], 1, "రెండో రక్షణ పొర."]
  ],
  qa: [
    [175, "What is XSS and how do you prevent it?", "Attacker script మీ site లో ఇతర users browser లో run కావడం. Stored, reflected, DOM-based. నివారణ: context కి తగిన output encoding, `textContent`, framework auto-escape, DOMPurify, CSP, HttpOnly cookies, `javascript:` URLs ఆపడం."],
    [179, "What is Content Security Policy?", "HTTP header; scripts, styles, images ఎక్కడి నుండి రావచ్చో browser కి చెబుతుంది. Nonce/hash ఆధారిత `script-src` ఉత్తమం; `'unsafe-inline'` వద్దు. XSS ప్రభావం తగ్గిస్తుంది; encoding కి ప్రత్యామ్నాయం కాదు. `frame-ancestors` clickjacking ఆపుతుంది."],
    [182, "What is input validation and why does it matter?", "Data ఊహించిన రకం, పొడవు, format లో ఉందా చూడటం. Browser లో UX కోసం, **server లో తప్పనిసరి** (browser దాటవచ్చు). Allowlist పద్ధతి, Zod లాంటి schemas. Output encoding, parameterized queries కి తోడు; వాటి బదులు కాదు."]
  ]
});

TJS.lesson({
  id: "auth-csrf", lv: "adv", min: 9, t: "Auth, CSRF & Same-Origin", te: "ID card చూపించడం వేరు, లోపలికి అనుమతి వేరు",
  steps: [
    {
      k: "concept", t: "ఎవరు నువ్వు? నీకు అనుమతి ఉందా?",
      b: ["**Authentication**: gate దగ్గర ID card. “నువ్వు ఎవరు?” **Authorization**: అకౌంట్స్ గదిలోకి వెళ్ళవచ్చా? “నీకు హక్కు ఉందా?”"],
      viz: {
        nodes: [["u", "రవి", "👤", 12, 50], ["g", "Login", "🪪 AuthN", 40, 50], ["d", "Rule check", "🔑 AuthZ", 68, 50], ["o", "Order #71", "సీత ది", 91, 50]],
        f: [
          ["u>g:email + OTP", { g: "+రవి ✓" }, "**Authentication**: రవి అని నిరూపించుకున్నాడు. తప్పైతే `401`."],
          ["g>d:GET /orders/71", { d: "ఎవరిది?" }, "Login అయ్యాడు. ఇప్పుడు order #71 అడిగాడు."],
          ["d>o:", { o: "owner: సీత" }, "ఆ order సీతది!"],
          ["d>u:!403", { d: "!కుదరదు" }, "**Authorization** విఫలం: `403`."],
          ["@d", {}, "ఈ check మర్చిపోతే URL లో సంఖ్య మార్చి అందరి orders చూడవచ్చు. నిజమైన apps లో అత్యంత సాధారణ లోపం ఇదే (broken access control)."]
        ]
      },
      warn: "Button దాచడం security కాదు. Attacker API ని నేరుగా పిలుస్తాడు. Check ఎప్పుడూ **server లో**."
    },
    {
      k: "how", t: "Same-Origin Policy, CORS",
      b: ["**Origin** = protocol + domain + port. ఒక site JavaScript వేరే origin **జవాబుని చదవకుండా** browser ఆపుతుంది. లేకపోతే ఏ website అయినా మీ bank page చదివేసేది."],
      code: "const origin = u => new URL(u).origin;\nconst me = 'https://shop.in/cart';\nfor (const u of ['https://shop.in/pay', 'http://shop.in', 'https://api.shop.in', 'https://shop.in:8443'])\n  console.log(origin(me) === origin(u), u);",
      out: "true https://shop.in/pay\nfalse http://shop.in\nfalse https://api.shop.in\nfalse https://shop.in:8443",
      tip: "**CORS** server ఇచ్చే అనుమతి: `Access-Control-Allow-Origin: https://shop.in`. CORS error వస్తే సరిచేయాల్సింది browser code కాదు, server.",
      warn: "CORS రక్షించేది browser users ని. `curl` కి వర్తించదు; కాబట్టి అది API security కాదు."
    },
    {
      k: "real", t: "CSRF: మీ సంతకంతో వేరేవాళ్ళ cheque",
      viz: {
        nodes: [["u", "మీరు", "👤 bank లో login", 14, 50], ["e", "free-gift.com", "🎁", 50, 14], ["b", "bank.com", "🏦", 86, 50]],
        links: [["u", "e"], ["e", "b"], ["u", "b"]],
        f: [
          ["u>b:login", { b: "+session" }, "Bank లో login అయ్యారు. Browser లో cookie ఉంది."],
          ["u>e:link నొక్కారు", { e: "!దాచిన form" }, "వేరే tab లో “free gift” page. అందులో కనిపించని form."],
          ["e>b:!POST /transfer + మీ cookie", { b: "!₹5000 వెళ్ళింది" }, "Form తానే submit. Browser మీ cookie ని **దానంతట అదే** జత చేసింది!"],
          ["@b", { b: "+SameSite + token" }, "రక్షణ: `SameSite=Lax/Strict` cookie, CSRF token, `Origin` header check."],
          ["e>b:!cookie లేదు", { b: "+401 ✓" }, "ఇప్పుడు వేరే site నుండి వచ్చిన POST కి cookie వెళ్ళదు."]
        ]
      },
      real: ["Transfer ముందు OTP / PIN", "Payment apps ప్రతి transfer కి PIN అడగడం కూడా ఇలాంటి మోసాలకి అదనపు పొర: cookie ఒక్కటే చాలదు."]
    },
    {
      k: "trade", t: "Session, cookies, headers",
      code: "Set-Cookie: sid=…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600\n\nStrict-Transport-Security: max-age=31536000; includeSubDomains\nContent-Security-Policy: default-src 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\nPermissions-Policy: camera=(), geolocation=()",
      pts: [
        ["Token ఎక్కడ?", "HttpOnly cookie. `localStorage`, `sessionStorage` లో వద్దు: ఒక్క XSS చాలు"],
        ["Password", "Server లో Argon2id/bcrypt hash. ఎప్పుడూ plain text కాదు"],
        ["Clickjacking", "మీ page ని కనిపించని iframe లో పెట్టి నొక్కించడం → `frame-ancestors`"],
        ["Secrets", "Frontend లో పెట్టిన API key అందరికీ కనిపిస్తుంది. Server లో ఉంచండి"]
      ],
      warn: "`X-XSS-Protection` header పాతబడింది; ఆధునిక browsers తీసేశాయి, కొన్నిసార్లు కొత్త లోపాలు తెచ్చింది. దాని బదులు CSP."
    }
  ],
  quiz: [
    ["Login అయిన user కి admin page హక్కు లేదు. Status?", ["401", "403"], 1, "401: ఎవరో తెలియదు. 403: తెలుసు, అనుమతి లేదు."],
    ["`https://a.in` మరియు `https://api.a.in` ఒకే origin ఆ?", ["అవును", "కాదు"], 1, "Subdomain వేరు."],
    ["CSRF ని ఆపే cookie flag?", ["`HttpOnly`", "`SameSite`"], 1, "`HttpOnly` XSS దొంగతనాన్ని ఆపుతుంది; `SameSite` cross-site పంపడాన్ని."]
  ],
  qa: [
    [176, "What is CSRF and how do you prevent it?", "Login అయిన user browser ని వాడి వేరే site అనుమతి లేని request పంపించడం; cookies దానంతట అవే వెళ్తాయి కాబట్టి. నివారణ: `SameSite` cookies, CSRF tokens, `Origin`/`Sec-Fetch-Site` తనిఖీ, GET తో మార్పులు చేయకపోవడం, కీలక పనులకి re-auth."],
    [178, "How do you protect sensitive data?", "HTTPS, server లో encryption, passwords కి Argon2id/bcrypt, secrets server/env లో, తక్కువ data సేకరణ, HttpOnly cookies, logs లో data దాచడం. Frontend code లో ఏదీ రహస్యం కాదు."],
    [180, "What are common security headers?", "`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors` (పాత browsers కి `X-Frame-Options`). `X-XSS-Protection` deprecated: వాడకండి."],
    [181, "What is clickjacking and how do you prevent it?", "మీ page ని కనిపించని iframe గా వేరే page మీద పరిచి, user ని తెలియకుండా నొక్కించడం. నివారణ: CSP `frame-ancestors 'none'` లేదా `'self'`, `X-Frame-Options: DENY`, `SameSite` cookies."],
    [184, "How do you implement authentication and authorization?", "AuthN: password + MFA, passkeys, OAuth/OIDC. Session id లేదా token ని `HttpOnly; Secure; SameSite` cookie లో ఉంచండి; **localStorage/sessionStorage లో కాదు** (XSS దొంగిలిస్తుంది). AuthZ: ప్రతి request కి server లో role/ownership check. చిన్న గడువు, rotation, logout లో server వైపు రద్దు."],
    [185, "What is the same-origin policy?", "Protocol, host, port మూడూ ఒకటైతేనే ఒకే origin. వేరే origin DOM, storage, response చదవడాన్ని browser ఆపుతుంది. Request పంపడం పూర్తిగా ఆగదు (అందుకే CSRF ఉంది). CORS, `postMessage` నియంత్రిత మినహాయింపులు."]
  ]
});

TJS.lesson({
  id: "server-security", lv: "adv", min: 6, t: "Injection & Dependency Safety", te: "Form లో రాసిన మాట ఆజ్ఞగా మారితే",
  steps: [
    {
      k: "concept", t: "SQL Injection",
      b: ["Bank గుమస్తా మీరు slip మీద రాసింది గట్టిగా చదివి అలాగే చేస్తాడనుకోండి. పేరు దగ్గర “రవి, మరియు అందరి ఖాతాలు చూపించు” అని రాస్తే? Data ని **ఆజ్ఞ** గా తీసుకోవడమే injection."],
      viz: {
        code: "const input = \"' OR '1'='1\";\nconst bad = \"SELECT * FROM users WHERE name = '\" + input + \"'\";\nconsole.log(bad);\n\nconst good = { text: 'SELECT * FROM users WHERE name = $1', values: [input] };\nconsole.log(good.text);",
        panels: [["db", "Database అర్థం చేసుకున్నది"], ["res", "ఫలితం"], ["out", "Console", "out"]], cols: 1,
        f: [
          [1, {}, "User “పేరు” దగ్గర ఇది రాశాడు."],
          [[2, 3], { db: ["name = ''", "!లేదా '1'='1' (ఎప్పుడూ నిజం)"], out: ["SELECT * FROM users WHERE name = '' OR '1'='1'"] }, "Quote మూసి, కొత్త condition కలిపాడు. ఆజ్ఞ మారిపోయింది."],
          [3, { res: ["!అందరు users బయటపడ్డారు"] }, "Database తప్పు చేయలేదు. మనమే data ని ఆజ్ఞలో కలిపాం."],
          [5, { db: ["ఆజ్ఞ: name = $1", "+విలువ: \"' OR '1'='1\" (కేవలం text)"], res: [] }, "**Parameterized query**: ఆజ్ఞ వేరు, data వేరు."],
          [6, { res: ["+0 rows ✓"], out: ["SELECT * FROM users WHERE name = '' OR '1'='1'", "SELECT * FROM users WHERE name = $1"] }, "అలాంటి విచిత్రమైన పేరు ఎవరికీ లేదు. సురక్షితం."]
        ]
      },
      warn: "NoSQL లో కూడా ఉంది: `{ password: req.body.password }` లో user `{ \"$ne\": null }` పంపితే? రకం string ఆ అని తనిఖీ చేయండి."
    },
    {
      k: "how", t: "మీరు రాయని code కూడా మీ బాధ్యత",
      b: ["ఒక npm package 100 packages ని తెస్తుంది. ఒక్కటి hack అయినా మీ app లోకి వస్తుంది. వంట మీదే అయినా పాలు కల్తీ అయితే సమస్య మీదే."],
      table: [["Tool", "ఏం చూస్తుంది"], ["`npm audit`", "తెలిసిన లోపాలున్న packages"], ["Dependabot, Snyk", "కొత్త లోపం రాగానే PR / హెచ్చరిక"], ["CodeQL, Semgrep", "మీ code లోనే ప్రమాదకర patterns"], ["OWASP ZAP", "నడుస్తున్న app మీద నకిలీ దాడి"], ["Secret scanning", "Commit లో keys"]],
      pts: [["`npm ci`", "Lock file లో ఉన్నదే install"], ["`integrity`", "CDN script మారితే browser ఆపేస్తుంది (SRI)"], ["AI చెప్పిన package పేరు", "నిజంగా ఉందా, ఎవరిది అని npm లో చూడండి. లేని పేర్లని ఊహిస్తుంది; attackers ఆ పేర్లతో packages పెడతారు"]],
      real: ["polyfill.io, 2024", "లక్షకు పైగా sites నేరుగా ఒక CDN script వాడేవి. Domain చేతులు మారింది; కొన్ని నెలలకే ఆ script కొందరు users కి malware పంపడం మొదలుపెట్టింది. వేరేవారి server script ని నేరుగా నమ్మకండి."]
    }
  ],
  quiz: [
    ["SQL injection కి సరైన రక్షణ?", ["Quotes తీసేయడం", "Parameterized queries"], 1, "ఆజ్ఞని, data ని పూర్తిగా విడదీస్తుంది."],
    ["AI `npm i fast-telugu-date` అని చెప్పింది. మొదట?", ["Install", "Package నిజమైనదా, ఎవరిదో చూడటం"], 1, "“Slopsquatting” దాడి గురించి జాగ్రత్త."]
  ],
  qa: [
    [177, "What is SQL injection and how do you prevent it?", "User input ని query string లో కలపడం వల్ల SQL అర్థం మారడం; data దొంగతనం, తొలగింపు. నివారణ: parameterized queries / prepared statements, ORM (raw జాగ్రత్త), validation, least-privilege DB user. Escape చేత్తో చేయకండి."],
    [183, "What tools find security vulnerabilities?", "Dependencies: `npm audit`, Dependabot, Snyk. Static: CodeQL, Semgrep, ESLint security rules. Dynamic: OWASP ZAP, Burp Suite. Secrets: gitleaks, GitHub secret scanning. CI లో నడపండి; design లోపాలకి మనిషి review కావాలి."]
  ]
});
