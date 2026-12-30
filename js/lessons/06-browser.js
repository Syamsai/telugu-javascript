/* దశ 6: Browser */
TJS.lesson({
  id: "dom", min: 9, t: "DOM", te: "HTML అనే కాగితం నుండి కదిలే చెట్టు",
  steps: [
    {
      k: "concept", t: "HTML text, DOM చెట్టు",
      b: ["HTML ఇంటి plan (కాగితం). Browser దాన్ని చదివి కట్టిన ఇల్లు **DOM**. JavaScript మార్చేది ఇంటిని, కాగితాన్ని కాదు. అందుకే “View Source” లో పాతదే కనిపిస్తుంది; “Inspect” లో కొత్తది."],
      viz: {
        nodes: [["doc", "document", "📄", 50, 10], ["body", "body", "", 50, 34], ["h1", "h1", "మన హోటల్", 22, 62], ["ul", "ul", "menu", 68, 62], ["l1", "li", "ఇడ్లీ", 46, 90], ["l2", "li", "దోశ", 88, 90]],
        links: [["doc", "body"], ["body", "h1"], ["body", "ul"], ["ul", "l1"], ["ul", "l2"]], tall: true,
        f: [
          ["@doc", {}, "`document`: చెట్టు వేరు. అంతా ఇక్కడి నుండే మొదలు."],
          ["@body,h1,ul", {}, "ప్రతి tag ఒక **node**. లోపల ఉన్నవి పిల్లలు."],
          ["@ul", { ul: "దొరికింది" }, "`document.querySelector('ul')` చెట్టులో వెతికి ఇచ్చింది."],
          ["ul>l2:append(li)", { l2: "+కొత్తది" }, "`ul.append(li)`: కొత్త కొమ్మ. Screen లో వెంటనే కనిపిస్తుంది."],
          ["@l1", { l1: "+₹30" }, "`li.textContent = 'ఇడ్లీ ₹30'`: ఉన్నదాన్ని మార్చాం."],
          ["@l1", { l1: "!తీసేశాం" }, "`li.remove()`: కొమ్మ తీసేశాం."]
        ]
      }
    },
    {
      k: "how", t: "వెతకడం, మార్చడం, తీసేయడం",
      code: "// వెతకడం\nconst list = document.querySelector('#menu');     // మొదటిది లేదా null\nconst items = document.querySelectorAll('.item'); // అన్నీ\n\n// తయారుచేసి చేర్చడం\nconst li = document.createElement('li');\nli.className = 'item';\nli.textContent = 'పూరీ';\nlist.append(li);          // చివర\nlist.prepend(li);         // ముందు (అదే node కదులుతుంది)\n\n// మార్చడం, తీసేయడం\nli.classList.toggle('sold-out', true);\nli.dataset.id = '42';     // <li data-id=\"42\">\nli.replaceWith(other);\nli.remove();",
      table: [["", "`getElementById('x')`", "`querySelector('#x')`"], ["ఇచ్చేది", "id పేరు మాత్రమే (# లేకుండా)", "ఏ CSS selector అయినా"], ["దొరకకపోతే", "`null`", "`null`"], ["వేగం", "కొంచెం ఎక్కువ", "సరిపోతుంది; తేడా గమనించలేరు"]],
      tip: "`querySelectorAll` ఇచ్చేది ఆ క్షణపు photo (static). `getElementsByClassName` ఇచ్చేది live: DOM మారితే అదీ మారుతుంది."
    },
    {
      k: "pitfall", t: "`innerHTML` vs `textContent`",
      b: ["`textContent` అక్షరాలుగా పెడుతుంది. `innerHTML` HTML గా **అర్థం చేసుకుని** పెడుతుంది; user రాసిన దాన్ని అలా పెడితే వాళ్ళ code మీ page లో run అవుతుంది (XSS)."],
      code: "const comment = '<img src=x onerror=\"alert(document.cookie)\">';\n\nbox.innerHTML = comment;    // ❌ దాడి జరుగుతుంది\nbox.textContent = comment;  // ✅ అక్షరాలుగా కనిపిస్తుంది",
      warn: "Default గా `textContent`. HTML నిజంగా కావాలంటే DOMPurify లాంటి sanitizer తర్వాతే.",
      real: ["Reviews, chat, profile పేరు", "User type చేసే ప్రతి చోటా ఇదే నియమం. Security దశలో దీన్ని ప్రత్యక్షంగా చూస్తాం."]
    },
    {
      k: "trade", t: "Attribute vs property, styles",
      b: ["**Attribute**: HTML లో రాసినది (మొదటి విలువ). **Property**: DOM object లో ఇప్పటి విలువ. Input లో type చేశాక తేడా కనిపిస్తుంది."],
      code: "// <input id=\"qty\" value=\"1\">   … user 5 అని type చేశాడు\nqty.value;                  // '5'  property: ఇప్పటిది\nqty.getAttribute('value');  // '1'  attribute: మొదటిది\n\n// Styles\nbox.style.color = 'red';                     // ఒక్కటి, inline\nbox.style.setProperty('--gap', '8px');       // CSS variable\nbox.classList.add('active');                 // ✅ సాధారణంగా ఇదే మంచిది\ngetComputedStyle(box).fontSize;              // చివరికి వర్తించిన విలువ",
      tip: "Style వివరాలు CSS లో, “ఏ స్థితి” అన్నది మాత్రమే JS లో (`classList`). అప్పుడు design మార్చడానికి JS తాకనక్కర్లేదు."
    }
  ],
  quiz: [
    ["User పేరుని page లో చూపించడానికి?", ["`innerHTML`", "`textContent`"], 1, "HTML గా అర్థం చేసుకోదు; సురక్షితం."],
    ["`querySelector('.x')` దొరకకపోతే?", ["Error", "`null`", "`[]`"], 1, "అందుకే తర్వాత `.textContent` రాస్తే TypeError వస్తుంది."],
    ["Input లో ఇప్పుడున్న text?", ["`input.value`", "`input.getAttribute('value')`"], 0, "Attribute మొదటి విలువనే ఇస్తుంది."]
  ],
  qa: [
    [87, "What is the DOM?", "Document Object Model: browser HTML ని చదివి తయారుచేసే objects చెట్టు. JavaScript దీని ద్వారా page నిర్మాణం, text, style చదివి మారుస్తుంది. DOM JavaScript భాషలో భాగం కాదు; browser ఇచ్చే API."],
    [88, "Attribute vs property?", "Attribute HTML markup లోది, ఎప్పుడూ string (`getAttribute`). Property DOM object లోది, ఏ రకమైనా (`input.checked` boolean). `id` లాంటివి కలిసి మారతాయి; `value` attribute మొదటి విలువ, property ఇప్పటి విలువ."],
    [89, "querySelector() vs getElementById()?", "`getElementById` id ఒక్కటే, కొంచెం వేగం, `document` మీద మాత్రమే. `querySelector` ఏ CSS selector అయినా, ఏ element లోపలైనా, మొదటి match. రెండూ దొరకకపోతే `null`."],
    [90, "How do you add, remove and modify elements?", "`createElement` + `append/prepend/before/after`; `remove()`, `replaceWith()`; `textContent`, `classList`, `setAttribute`, `dataset`. చాలా elements అయితే `DocumentFragment` లేదా ఒకే `append(...nodes)`."],
    [99, "innerHTML vs textContent?", "`innerHTML` HTML ని parse చేస్తుంది; user data తో XSS ప్రమాదం, లోపలి పాత nodes, listeners పోతాయి. `textContent` అక్షరాలుగా; వేగం, సురక్షితం. `innerText` కనిపించే text మాత్రమే, layout లెక్క అవసరం కాబట్టి నెమ్మది."],
    [100, "How do you manipulate CSS with JavaScript?", "`classList.add/remove/toggle` (ఉత్తమం), `el.style.prop`, `el.style.cssText`, CSS variables కి `style.setProperty('--x', v)`, చదవడానికి `getComputedStyle(el)`. Layout ని కదిలించే properties బదులు `transform`, `opacity` animate చేయండి."]
  ]
});

TJS.lesson({
  id: "events", min: 11, t: "Events", te: "నీటిలో రాయి వేస్తే అలలు బయటికి వెళ్ళినట్టు",
  steps: [
    {
      k: "concept", t: "Click ఒక చోట, వినిపించేది అందరికీ",
      b: [
        "Event మూడు దశల్లో ప్రయాణిస్తుంది: పై నుండి కిందికి (**capturing**), అసలు చోట (**target**), కింద నుండి పైకి (**bubbling**).",
        "కింద లోపలి button నొక్కి అలలు ఎలా వెళ్తాయో చూడండి. `stopPropagation` on చేసి మళ్ళీ నొక్కండి."
      ],
      lab: "events",
      tip: "మనం రాసే listeners default గా **bubbling** లో పనిచేస్తాయి. Capture కావాలంటే `addEventListener('click', fn, { capture: true })`."
    },
    {
      k: "how", t: "Event delegation: watchman ఒక్కడే చాలు",
      b: ["100 flats కి 100 watchmen అక్కర్లేదు; gate దగ్గర ఒక్కడు చాలు. 100 items కి 100 listeners బదులు, parent మీద **ఒక్కటే**. Bubbling వల్ల click అక్కడికే వస్తుంది."],
      viz: {
        nodes: [["u", "User", "👆", 10, 50], ["b1", "Delete #1", "button", 40, 18], ["b2", "Delete #2", "button", 40, 50], ["b3", "Delete #3", "తరువాత చేర్చినది", 40, 82], ["ul", "ul.cart", "👂 ఒక్క listener", 82, 50]],
        f: [
          ["@ul", { ul: "listener ×1" }, "Buttons మీద ఏ listener లేదు. Parent మీద మాత్రమే."],
          ["u>b2:click", { b2: "target" }, "రెండో button నొక్కారు."],
          ["b2>ul:bubble", { ul: "target = #2" }, "Click పైకి తేలింది. `e.target.closest('[data-id]')` ఎవరు నొక్కారో చెబుతుంది."],
          ["@b3", { b2: null, b3: "+కొత్తది" }, "కొత్త item చేరింది. దానికి listener పెట్టలేదు."],
          ["u>b3:click", { b3: "target" }, "అయినా నొక్కితే?"],
          ["b3>ul:bubble", { ul: "+target = #3" }, "పనిచేస్తుంది! భవిష్యత్తు items కి కూడా అదే listener."]
        ]
      },
      code: "cart.addEventListener('click', e => {\n  const btn = e.target.closest('button[data-id]');\n  if (!btn) return;            // ఖాళీ చోట నొక్కారు\n  removeItem(btn.dataset.id);\n});",
      real: ["Shopping cart, chat list, పెద్ద tables", "Items వస్తూ పోతూ ఉండే ఏ list కైనా. Memory తక్కువ, కొత్త వాటికి మళ్ళీ listener పెట్టే పని లేదు."]
    },
    {
      k: "trade", t: "`preventDefault` vs `stopPropagation`",
      pts: [
        ["`e.preventDefault()`", "Browser చేసే **సహజమైన పని** ఆపు: form page reload, link వెళ్ళడం"],
        ["`e.stopPropagation()`", "Event **ప్రయాణం** ఆపు: parent కి చెప్పకు"],
        ["`e.stopImmediatePropagation()`", "అదే element మీద మిగతా listeners కూడా ఆపు"]
      ],
      code: "form.addEventListener('submit', e => {\n  e.preventDefault();          // page reload వద్దు\n  save(new FormData(form));\n});\n\nconst onScroll = () => { /* … */ };\nwindow.addEventListener('scroll', onScroll, { passive: true });\nwindow.removeEventListener('scroll', onScroll);  // అదే function reference కావాలి\n\nbtn.addEventListener('click', pay, { once: true });  // ఒక్కసారే",
      warn: "`stopPropagation` ని అలవాటుగా వాడకండి. “బయట నొక్కితే menu మూసేయి” లాంటి వేరే code మౌనంగా పాడవుతుంది."
    },
    {
      k: "pitfall", t: "`mouseover` ఎందుకు పదేపదే వస్తోంది?",
      b: ["Card లోపల icon, text ఉన్నాయి. Mouse వాటి మధ్య కదిలినప్పుడల్లా `mouseover` మళ్ళీ మళ్ళీ వస్తుంది (bubble అవుతుంది కాబట్టి). `mouseenter` card లోకి **ప్రవేశించినప్పుడు ఒక్కసారే**."],
      table: [["", "`mouseenter`", "`mouseover`"], ["Bubble", "కాదు", "అవును"], ["పిల్లల మధ్య కదిలితే", "మళ్ళీ రాదు", "మళ్ళీ వస్తుంది"], ["Delegation", "కుదరదు", "కుదురుతుంది"], ["జత", "`mouseleave`", "`mouseout`"]],
      tip: "Hover రంగు మార్పు మాత్రమే అయితే JS వద్దు: CSS `:hover` చాలు. Phone లో hover ఉండదని గుర్తుంచుకోండి."
    }
  ],
  quiz: [
    ["Form submit అయినప్పుడు page reload ఆపాలి?", ["`preventDefault()`", "`stopPropagation()`"], 0, "Reload అనేది browser సహజ పని."],
    ["500 rows table, ప్రతి row కి delete button. ఉత్తమం?", ["500 listeners", "Table మీద ఒక్క listener"], 1, "Event delegation."],
    ["Bubbling దిశ?", ["పై నుండి కిందికి", "Target నుండి పైకి"], 1, "బుడగలు పైకే తేలుతాయి."]
  ],
  qa: [
    [91, "What are event listeners?", "`el.addEventListener(type, handler, options)`: ఏదైనా జరిగినప్పుడు పిలవాల్సిన function. Options: `once`, `passive`, `capture`, `signal`. తీసేయడానికి అదే function reference తో `removeEventListener` లేదా `AbortController`. `onclick =` ఒక్క handler కే చోటు ఇస్తుంది."],
    [92, "What are the phases of event propagation?", "Capturing (window → target), target, bubbling (target → window). Listeners default గా bubbling. `focus`, `mouseenter` లాంటివి bubble కావు."],
    [93, "What is event bubbling?", "Event target మీద జరిగి, తర్వాత parent, grandparent… ఇలా `document` వరకు పైకి వెళ్ళడం. దీనివల్లే delegation సాధ్యం. `stopPropagation()` ఆపుతుంది."],
    [94, "What is event capturing?", "Event పై నుండి target వైపు దిగే మొదటి దశ. `{ capture: true }` ఇచ్చిన listeners ఇక్కడ run అవుతాయి. పిల్లల కంటే ముందే పట్టుకోవాలన్నప్పుడు (logging, focus tracking) ఉపయోగం."],
    [95, "What is event delegation?", "చాలా పిల్లలకి బదులు parent మీద ఒక్క listener పెట్టి, `e.target.closest(selector)` తో ఎవరో గుర్తించడం. తక్కువ memory, తరువాత చేర్చిన elements కి కూడా పనిచేస్తుంది."],
    [96, "How do you prevent the default behaviour?", "`event.preventDefault()`: form submit reload, link navigation, right-click menu. ఇది bubbling ని ఆపదు. `passive: true` listener లో పనిచేయదు. ఆపగలమా అని `event.cancelable` చెబుతుంది."],
    [97, "preventDefault() vs stopPropagation()?", "మొదటిది browser default చర్యని, రెండోది event ప్రయాణాన్ని ఆపుతుంది. ఒకటి మరొకదాని పని చేయదు; రెండూ కావాలంటే రెండూ పిలవాలి."],
    [98, "mouseenter vs mouseover?", "`mouseenter` bubble కాదు, పిల్లల మీదకి కదిలినా మళ్ళీ రాదు. `mouseover` bubble అవుతుంది, ప్రతి పిల్ల element కి మళ్ళీ వస్తుంది. Hover card కి `mouseenter`/`mouseleave`; delegation కి `mouseover`."]
  ]
});

TJS.lesson({
  id: "page-loading", min: 7, t: "Page Loading & Scripts", te: "Address నొక్కాక screen కనిపించే వరకు",
  steps: [
    {
      k: "concept", t: "`<script>` ఎందుకు page ని ఆపుతుంది?",
      b: ["Browser HTML చదువుతూ ఉండగా మామూలు `<script>` కనిపిస్తే ఆగిపోతుంది: download, run అయ్యాకే ముందుకి. పుస్తకం చదువుతూ మధ్యలో “ఆ పుస్తకం తెచ్చి చదివి రా” అన్నట్టు."],
      viz: {
        code: "<script src=\"a.js\"></script>\n<script async src=\"b.js\"></script>\n<script defer src=\"c.js\"></script>", nv: true,
        panels: [["html", "HTML చదవడం"], ["net", "Download"], ["run", "JS run"]],
        f: [
          [1, { html: ["!⏸ ఆగింది"], net: ["a.js ⬇"], run: [] }, "**మామూలు**: HTML ఆగింది. User కి తెల్ల screen."],
          [1, { net: [], run: ["a.js"] }, "Run అయ్యేవరకు కూడా ఆగే ఉంటుంది."],
          [2, { html: ["▶ చదువుతోంది"], net: ["b.js ⬇"], run: [] }, "**async**: download పక్కన జరుగుతుంది, HTML ఆగదు."],
          [2, { html: ["!⏸ కొద్దిగా ఆగింది"], net: [], run: ["b.js"] }, "కానీ రాగానే వెంటనే run. ఏ script ముందు వస్తుందో చెప్పలేం."],
          [3, { html: ["▶ చదువుతోంది"], net: ["c.js ⬇"], run: [] }, "**defer**: ఇదీ పక్కనే download."],
          [3, { html: ["+✓ మొత్తం చదివేసింది"], net: [], run: ["+c.js"] }, "HTML పూర్తయ్యాకే run, రాసిన వరుసలోనే. **సాధారణంగా ఇదే ఎంచుకోండి.**"]
        ]
      },
      tip: "`<script type=\"module\">` కి `defer` ప్రవర్తన దానంతట అదే వస్తుంది. Analytics లాంటి స్వతంత్ర scripts కి `async`."
    },
    {
      k: "how", t: "రెండు ముఖ్యమైన క్షణాలు",
      pts: [["`DOMContentLoaded`", "HTML చెట్టు సిద్ధం. Images ఇంకా రాకపోవచ్చు. Buttons కి listeners ఇప్పుడే"], ["`load`", "Images, CSS, iframes అన్నీ వచ్చేశాయి. Image కొలతలు కావాలంటే ఇప్పుడు"]],
      code: "document.addEventListener('DOMContentLoaded', () => console.log('చెట్టు సిద్ధం'));\nwindow.addEventListener('load', () => console.log('అంతా వచ్చేసింది'));\n\nwindow.innerWidth;       // window: browser tab మొత్తం\ndocument.title;          // document: అందులోని page",
      real: ["News site", "Article text ముందు కనిపించి చదవడం మొదలుపెడతారు; photos తర్వాత ఒక్కొక్కటి వస్తాయి. ఆ రెండు క్షణాల మధ్య దూరమే ఇది."],
      warn: "`defer` వాడితే DOM ఎలాగూ సిద్ధంగా ఉంటుంది; `DOMContentLoaded` అవసరం తరచుగా ఉండదు."
    },
    {
      k: "pitfall", t: "`document.write`, `<noscript>`",
      b: ["`document.write` page load అయ్యాక పిలిస్తే **మొత్తం page చెరిగిపోతుంది**. Loading సమయంలో కూడా నెమ్మది; slow 2G లో Chrome కొన్నిసార్లు దాన్ని ఆపేస్తుంది. వాడకండి.", "`<noscript>` లోపలి HTML JavaScript off ఉన్నప్పుడు మాత్రమే కనిపిస్తుంది."],
      code: "document.write('<p>hi</p>');         // ❌\ndocument.body.append('hi');           // ✅\n\n// <noscript>ఈ app కి JavaScript కావాలి. దయచేసి on చేయండి.</noscript>"
    }
  ],
  quiz: [
    ["రెండు scripts, రెండోది మొదటిదాని మీద ఆధారం. ఏది?", ["`async`", "`defer`"], 1, "`defer` వరుస కాపాడుతుంది."],
    ["Image వెడల్పు కొలవాలి. ఏ event?", ["`DOMContentLoaded`", "`load`"], 1, "Images వచ్చేది అప్పటికే."]
  ],
  qa: [
    [101, "<script> vs async vs defer?", "మామూలు: HTML parse ఆపి download + run. `async`: పక్కన download, రాగానే run (వరుస హామీ లేదు). `defer`: పక్కన download, HTML పూర్తయ్యాక, `DOMContentLoaded` కి ముందు, వరుసలో run. App code కి `defer`/module, స్వతంత్ర analytics కి `async`."],
    [102, "Window vs Document?", "`window` browser tab/frame కి global object: `innerWidth`, `location`, `localStorage`, timers. `document` అందులో load అయిన page (DOM వేరు): `window.document`."],
    [114, "What is the <noscript> tag for?", "Browser లో JavaScript off ఉన్నా, support లేకపోయినా చూపించే content. ముఖ్యమైన సమాచారం, సూచన. Script ఉంది కానీ error వచ్చింది అన్న సందర్భంలో ఇది కనిపించదు."],
    [119, "window load vs DOMContentLoaded?", "`DOMContentLoaded`: HTML parse, deferred scripts అయ్యాక; images కోసం ఆగదు. `load`: images, stylesheets, iframes సహా అన్నీ అయ్యాక. UI setup కి మొదటిది."],
    [193, "What is document.write() and why avoid it?", "Parse అవుతున్న document లోకి HTML string రాస్తుంది. Load అయ్యాక పిలిస్తే page మొత్తం చెరిపేస్తుంది; parser ని ఆపుతుంది; XSS ప్రమాదం; Chrome slow connections లో అడ్డుకోవచ్చు. `append`, `insertAdjacentHTML` (నమ్మకమైన HTML కి) వాడండి."]
  ]
});

TJS.lesson({
  id: "storage", min: 6, t: "Browser Storage", te: "జేబు, table, అల్మారా: ఏది ఎక్కడ దాచాలి?",
  steps: [
    {
      k: "concept", t: "మూడు చోట్లు",
      b: ["**Cookie**: జేబులోని ID card; ప్రతి request తో server కి చూపిస్తారు. **sessionStorage**: ఈ tab table మీది కాగితం; tab మూస్తే పోతుంది. **localStorage**: అల్మారా; మీరు తీసేసేవరకు ఉంటుంది."],
      viz: {
        nodes: [["app", "మీ page", "🖥️", 14, 50], ["ck", "Cookie", "~4 KB", 50, 14], ["ss", "sessionStorage", "~5 MB, ఈ tab", 50, 50], ["ls", "localStorage", "~5 MB, ఈ site", 50, 86], ["srv", "Server", "☁️", 88, 14]],
        f: [
          ["app>ss:form draft", { ss: "+draft" }, "Form సగం నింపారు. ఈ tab కే చాలు: sessionStorage."],
          ["app>ls:theme=dark", { ls: "+dark" }, "Theme ఎంపిక రేపు కూడా ఉండాలి: localStorage."],
          ["srv>ck:Set-Cookie", { ck: "+session 🔒" }, "Login అయ్యాక server HttpOnly cookie పెట్టింది. JavaScript కి కనిపించదు."],
          ["ck>srv:ప్రతి request తో", {}, "Cookie **దానంతట అదే** ప్రతి request తో వెళ్తుంది. మిగతా రెండూ వెళ్ళవు."],
          ["@ss,ls,ck", { ss: "!పోయింది", ls: "dark ✓", ck: "గడువు వరకు ✓" }, "Tab మూసి మళ్ళీ తెరిచారు. ఏది మిగిలిందో చూడండి."]
        ]
      }
    },
    {
      k: "how", t: "వాడే పద్ధతి",
      code: "// strings మాత్రమే దాస్తుంది, కాబట్టి JSON\nlocalStorage.setItem('cart', JSON.stringify([{ id: 1, qty: 2 }]));\nconst cart = JSON.parse(localStorage.getItem('cart') ?? '[]');\nlocalStorage.removeItem('cart');\n\n// వేరే tab లో మారితే తెలుసుకోవడం\nwindow.addEventListener('storage', e => {\n  if (e.key === 'theme') applyTheme(e.newValue);\n});",
      real: ["ఈ website కూడా!", "మీరు ఏ lessons పూర్తిచేశారు, dark theme ఎంచుకున్నారా: ఇవన్నీ మీ browser `localStorage` లోనే ఉన్నాయి. ఏ server కీ వెళ్ళవు. DevTools → Application → Local Storage లో చూడండి."]
    },
    {
      k: "pitfall", t: "Login token ఎక్కడ దాచాలి?",
      b: ["చాలా tutorials “token ని localStorage లో పెట్టండి” అంటాయి. ఒక్క XSS తప్పు దొరికితే attacker script `localStorage.getItem('token')` తో దాన్ని తీసుకెళ్తుంది."],
      pts: [["ఉత్తమం", "Server పెట్టే `HttpOnly; Secure; SameSite=Lax` cookie. JS చదవలేదు"], ["localStorage కి సరే", "Theme, భాష, చదివిన lesson"], ["ఎప్పుడూ వద్దు", "Password, card వివరాలు, OTP"]],
      warn: "localStorage **sync**: పెద్ద data అయితే page ఆగుతుంది. చాలా data కి IndexedDB."
    }
  ],
  quiz: [
    ["Login session కి సురక్షితమైన చోటు?", ["localStorage", "sessionStorage", "HttpOnly cookie"], 2, "JavaScript కి అందదు కాబట్టి XSS దొంగిలించలేదు."],
    ["`localStorage.setItem('n', 5)`; తిరిగి చదివితే?", ["5", "`'5'`"], 1, "అన్నీ strings."]
  ],
  qa: [
    [103, "Cookie vs sessionStorage vs localStorage?", "Cookie: ~4KB, ప్రతి request తో server కి వెళ్తుంది, గడువు పెట్టవచ్చు, `HttpOnly` సాధ్యం. sessionStorage: ~5MB, ఆ tab మూసేవరకు. localStorage: ~5MB, తీసేసేవరకు, అదే origin tabs అన్నింటికీ. చివరి రెండూ strings, sync. Tokens ని Web Storage లో దాచవద్దు."]
  ]
});

TJS.lesson({
  id: "fetch", min: 11, t: "Fetch & APIs", te: "Waiter కి order చెప్పి, వంటగది నుండి తెప్పించుకోవడం",
  steps: [
    {
      k: "concept", t: "Page మారకుండా data",
      b: ["మీరు customer, server వంటగది, **API** waiter. పాతకాలంలో ప్రతి order కి హోటల్ బయటికి వెళ్ళి మళ్ళీ రావాలి (page reload). **AJAX** ఆలోచన: కూర్చున్న చోటికే తెప్పించుకోవడం. ఇప్పుడు ఆ పని చేసే tool `fetch`."],
      viz: {
        nodes: [["ui", "UI", "🖥️ loader…", 12, 28], ["js", "fetch()", "Promise", 38, 70], ["net", "HTTP", "GET /orders", 63, 28], ["srv", "Server", "☁️ + database", 88, 70]],
        f: [
          ["ui>js:button నొక్కారు", { ui: "loader" }, "ముందు loader చూపండి. User కి “నొక్కాను” అని తెలియాలి."],
          ["js>net:request", { js: "pending" }, "`fetch` వెంటనే promise ఇస్తుంది."],
          ["net>srv:GET /orders", {}, "Method + URL + headers."],
          ["srv>net:200 + headers", { net: "200" }, "మొదట status, headers వస్తాయి. ఇక్కడే మొదటి `await` పూర్తవుతుంది."],
          ["net>js:body (JSON)", { js: "+data" }, "Body తర్వాత వస్తుంది. అందుకే రెండో `await res.json()`."],
          ["js>ui:చూపించు", { ui: "+orders ✓" }, "Page reload లేకుండా screen మారింది."]
        ]
      }
    },
    {
      k: "pitfall", t: "`fetch` 404 ని error అనుకోదు!",
      b: ["Network అసలు తగలకపోతేనే reject. Server “404 లేదు”, “500 పాడైంది” అని చెప్పినా fetch దృష్టిలో అది “జవాబు వచ్చింది”."],
      code: "async function getJSON(url, options) {\n  const res = await fetch(url, options);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);   // ఈ line మర్చిపోకండి\n  return res.json();\n}\n\n// పంపడం\nawait getJSON('/api/orders', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ item: 'దోశ', qty: 2 })\n});",
      tip: "AI ఇచ్చిన fetch code లో మొదట వెతకాల్సింది `res.ok` check."
    },
    {
      k: "real", t: "Search box: పాత జవాబు కొత్తదాన్ని తొక్కేస్తే",
      b: ["“biry” కోసం request ఆలస్యమై, “biryani” జవాబు తర్వాత వచ్చింది. Screen మీద తప్పు ఫలితాలు! దీన్ని **race condition** అంటారు. **AbortController** పాత request ని రద్దు చేస్తుంది."],
      viz: {
        code: "let ctrl;\nasync function search(q) {\n  ctrl?.abort();\n  ctrl = new AbortController();\n  try {\n    const res = await fetch('/s?q=' + q, { signal: ctrl.signal });\n    show(await res.json());\n  } catch (e) {\n    if (e.name !== 'AbortError') showError(e);\n  }\n}", nv: true,
        panels: [["type", "User type చేసింది"], ["net", "నడుస్తున్న requests"], ["ui", "Screen"]],
        f: [
          [2, { type: ["biry"], net: [] }, "User “biry” అని ఆగాడు."],
          [6, { net: ["q=biry …"] }, "Request వెళ్ళింది. Network నెమ్మదిగా ఉంది."],
          [3, { type: ["biryani"], net: ["!q=biry ✕ రద్దు"] }, "ఇంకా type చేశాడు. ముందు పాతదాన్ని రద్దు చేశాం."],
          [6, { net: ["q=biryani …"] }, "కొత్త request."],
          [9, {}, "పాతదానికి `AbortError` వస్తుంది. అది నిజమైన తప్పు కాదు, వదిలేస్తాం."],
          [7, { net: [], ui: ["+biryani ఫలితాలు"] }, "సరైనవి మాత్రమే కనిపిస్తాయి."]
        ]
      },
      real: ["Search suggestions, filters, map కదపడం", "User వేగంగా మార్చే ఏ screen కైనా ఇదే పద్ధతి. సమయపరిమితికి `AbortSignal.timeout(5000)`."]
    },
    {
      k: "trade", t: "fetch vs XMLHttpRequest, JSONP",
      table: [
        ["", "`fetch`", "`XMLHttpRequest`"],
        ["శైలి", "Promise", "Events, callbacks"],
        ["Streaming", "అవును", "కాదు"],
        ["Upload progress", "నేరుగా లేదు", "అవును"],
        ["404/500", "`res.ok` చూడాలి", "`status` చూడాలి"],
        ["ఎక్కడిది", "Web API (browser, Node కూడా ఇస్తుంది)", "Browser మాత్రమే"]
      ],
      b: ["**JSONP** చరిత్ర: same-origin పరిమితిని `<script>` tag తో దాటే పాత కిటుకు. వేరే site ఇచ్చిన ఏ code అయినా run అవుతుంది, కాబట్టి ప్రమాదం. ఇప్పుడు **CORS** ఉంది."],
      code: "const p = new URLSearchParams('q=biryani&veg=true&tag=a&tag=b');\nconsole.log(p.get('q'), p.has('veg'), p.getAll('tag'));\np.set('page', 2);\np.delete('tag');\nconsole.log(p.toString());\nconsole.log(new URLSearchParams({ q: 'tea & coffee' }).toString());",
      out: "biryani true [ 'a', 'b' ]\nq=biryani&veg=true&page=2\nq=tea+%26+coffee",
      tip: "URL లో `+` తో strings కలపకండి; `&` ఉన్న పేరు పాడుచేస్తుంది. `URLSearchParams` అన్నీ చూసుకుంటుంది."
    }
  ],
  quiz: [
    ["Server 500 ఇచ్చింది. `fetch` promise?", ["Reject", "Fulfil, `res.ok` = false"], 1, "Network స్థాయి failure కే reject."],
    ["`res.json()` కి `await` ఎందుకు?", ["Body ఇంకా వస్తూ ఉంటుంది", "అలవాటు"], 0, "Headers ముందు, body తర్వాత."],
    ["వేగంగా type చేసినప్పుడు పాత requests ని ఏం చేయాలి?", ["వదిలేయాలి", "`abort()`"], 1, "లేకపోతే race condition."]
  ],
  qa: [
    [104, "How do you make API requests with fetch?", "`const res = await fetch(url, { method, headers, body, signal })`; `res.ok` చూడండి; `await res.json()`. POST కి `JSON.stringify` + `Content-Type: application/json`. HTTP errors కి reject కాదు."],
    [105, "What are the different ways to make API calls?", "`fetch` (ప్రామాణికం), `XMLHttpRequest` (పాతది, upload progress), axios లాంటి libraries (interceptors, HTTP error కి reject), TanStack Query/SWR (cache, retry), WebSocket/SSE (live), GraphQL clients."],
    [106, "What is AJAX?", "Asynchronous JavaScript And XML: page reload లేకుండా server తో మాట్లాడి page లో భాగాన్ని మార్చే పద్ధతి. ఇప్పుడు XML బదులు JSON, XHR బదులు `fetch`. పద్ధతి పేరు; ఒక్క technology కాదు."],
    [107, "Advantages and disadvantages of AJAX?", "లాభాలు: వేగం, తక్కువ data, మృదువైన అనుభవం. నష్టాలు: JS లేకపోతే పనిచేయదు, back button/URL మనమే చూసుకోవాలి, SEO జాగ్రత్త, loading/error స్థితులు రాయాలి, same-origin/CORS."],
    [108, "XMLHttpRequest vs fetch?", "`fetch`: promises, streaming, Request/Response objects, service worker తో పనిచేస్తుంది. XHR: events, upload progress, sync mode (వాడకండి). `fetch` JavaScript భాషలో భాగం కాదు; Web API. రెండూ HTTP error status కి reject/error చేయవు."],
    [109, "How do you abort a request?", "`const c = new AbortController(); fetch(url, { signal: c.signal }); c.abort();` → `AbortError`. సమయ పరిమితికి `AbortSignal.timeout(ms)`. ఒకే signal తో చాలా requests, event listeners కూడా ఆపవచ్చు. Server పని ఆగుతుందని హామీ లేదు."],
    [110, "What is JSONP and why isn't it used now?", "`<script src=\"…?callback=fn\">` తో వేరే origin data తెచ్చుకునే పాత పద్ధతి. GET మాత్రమే, error handling బలహీనం, వేరేవారి code నేరుగా run అవుతుంది (security). ఇప్పుడు CORS + fetch."],
    [121, "How do you work with query strings?", "`new URLSearchParams(location.search)`: `get`, `getAll`, `has`, `set`, `append`, `delete`, `toString`. లేదా `new URL(href).searchParams`. Encoding దానంతట అదే."]
  ]
});

TJS.lesson({
  id: "realtime", min: 6, t: "Real-time: WebSocket & SSE", te: "ఉత్తరం, radio, phone call",
  steps: [
    {
      k: "concept", t: "మూడు రకాల సంభాషణ",
      b: ["**Polling**: ప్రతి 5 నిమిషాలకి “వచ్చిందా?” అని అడగడం. **SSE**: radio; ఒకవైపే వింటాం. **WebSocket**: phone call; ఇద్దరూ ఎప్పుడైనా మాట్లాడవచ్చు."],
      viz: {
        nodes: [["c", "Browser", "🖥️", 16, 50], ["s", "Server", "☁️", 84, 50]],
        f: [
          ["c>s:కొత్తది ఉందా?", { c: "Polling", s: "లేదు" }, "**Polling**: అడగడం…"],
          ["s>c:లేదు", {}, "…ఖాళీ జవాబు. ఎక్కువసార్లు వృథా."],
          ["c>s:connect (HTTP)", { c: "SSE", s: "వింటోంది" }, "**SSE**: ఒకసారి connect."],
          ["s>c:score 142/3", { s: "+పంపుతోంది" }, "తరువాత server ఎప్పుడంటే అప్పుడు పంపుతుంది."],
          ["s>c:score 148/3 SIX!", {}, "Browser మళ్ళీ అడగలేదు. తెగిపోతే తానే మళ్ళీ connect అవుతుంది."],
          ["c>s:Upgrade: websocket", { c: "WebSocket", s: "101 సరే" }, "**WebSocket**: HTTP తో మొదలై వేరే protocol కి మారుతుంది."],
          ["c>s:typing…", {}, "Browser పంపవచ్చు…"],
          ["s>c:సీత: hi!", {}, "…server కూడా, అదే connection మీద, ఎప్పుడైనా."]
        ]
      }
    },
    {
      k: "example", t: "Code లో",
      code: "// SSE: వినడం మాత్రమే\nconst live = new EventSource('/score');\nlive.onmessage = e => showScore(JSON.parse(e.data));\n\n// WebSocket: రెండు వైపులా\nconst ws = new WebSocket('wss://chat.example.com');\nws.onopen = () => ws.send(JSON.stringify({ text: 'hi' }));\nws.onmessage = e => addMessage(JSON.parse(e.data));\nws.onclose = () => setTimeout(connect, 2000);   // reconnect మనమే రాయాలి"
    },
    {
      k: "trade", t: "ఏది ఎప్పుడు?",
      table: [["అవసరం", "ఎంపిక"], ["Chat, multiplayer game, కలిసి edit", "WebSocket"], ["Cricket score, stock ధర, AI జవాబు పదం పదంగా", "SSE"], ["10 నిమిషాలకోసారి weather", "Polling చాలు"]],
      real: ["AI chat", "ChatGPT తరహా apps లో జవాబు పదం పదంగా వస్తుంది. ఒకవైపే ప్రవాహం కాబట్టి SSE తరహా HTTP streaming సరిపోతుంది; WebSocket తప్పనిసరి కాదు."],
      warn: "Network తెగడం సహజం. మళ్ళీ connect అయ్యాక మధ్యలో పోయిన messages ని తెచ్చుకోవడం కూడా ఆలోచించాలి."
    }
  ],
  quiz: [
    ["Live cricket score చూపించడానికి సరళమైనది?", ["SSE", "WebSocket"], 0, "Server నుండి ఒకవైపే."],
    ["Reconnect దానంతట అదే చేసేది?", ["EventSource", "WebSocket"], 0, "WebSocket కి మనమే రాయాలి."]
  ],
  qa: [
    [112, "What are WebSockets used for?", "Browser, server మధ్య ఒకే TCP connection మీద రెండువైపులా, తక్కువ ఆలస్యంతో సందేశాలు. Chat, games, collaborative editing, live tracking. `wss://` వాడండి; reconnect, heartbeat, authentication మీరే చూసుకోవాలి."],
    [122, "What are Server-Sent Events?", "`EventSource` తో server నుండి browser కి ఒకవైపు text ప్రవాహం, మామూలు HTTP మీద. Auto-reconnect, `Last-Event-ID` ఉన్నాయి. Notifications, scores, AI streaming. HTTP/1.1 లో ఒక్కో domain కి 6 connections పరిమితి గుర్తుంచుకోండి."]
  ]
});

TJS.lesson({
  id: "workers-pwa", lv: "adv", min: 7, t: "Workers & PWA", te: "భారమైన పనికి సహాయకుడు, network లేకపోయినా పనిచేసే app",
  steps: [
    {
      k: "concept", t: "Web Worker: వెనుక గదిలో సహాయకుడు",
      b: ["Counter దగ్గర ఒక్కడే ఉన్నాడు. 10,000 బియ్యం గింజలు లెక్కపెట్టమంటే customers ఆగిపోతారు. వెనుక గదిలో సహాయకుడికి ఇస్తే? అదే **Web Worker**: వేరే thread."],
      viz: {
        nodes: [["u", "User", "👆 scroll, click", 12, 22], ["m", "Main thread", "UI", 45, 22], ["w", "Worker", "🧮 వేరే thread", 45, 80], ["r", "ఫలితం", "", 86, 22]],
        f: [
          ["u>m:click", { m: "!భారీ లెక్క" }, "Worker లేకుండా: main thread లెక్కలో మునిగింది. Page freeze."],
          ["m>w:postMessage(data)", { m: "+ఖాళీ", w: "లెక్క…" }, "Worker కి data **copy** చేసి పంపాం."],
          ["u>m:scroll", { m: "+మృదువుగా" }, "లెక్క జరుగుతున్నా UI స్పందిస్తోంది."],
          ["w>m:postMessage(ఫలితం)", { w: "అయింది" }, "అయ్యాక message."],
          ["m>r:చూపించు", { r: "+42,000" }, "DOM ని మార్చేది main thread మాత్రమే. Worker కి DOM అందదు."]
        ]
      },
      code: "// main.js\nconst w = new Worker('sum.js');\nw.postMessage([1, 2, 3]);\nw.onmessage = e => { total.textContent = e.data; };\n\n// sum.js\nonmessage = e => postMessage(e.data.reduce((a, b) => a + b, 0));",
      real: ["ఈ site లోని Playground", "మీరు రాసిన code ఒక Worker లో run అవుతుంది. `while(true){}` రాసినా page ఆగదు; 4 సెకన్లకి worker ని ఆపేస్తాం. ప్రయత్నించండి!"]
    },
    {
      k: "trade", t: "Workers రకాలు",
      table: [["", "పని", "జీవితం"], ["Web Worker", "భారీ లెక్కలు: image, CSV, గణితం", "Page తో పాటు"], ["Service Worker", "Network ని మధ్యలో పట్టుకోవడం: offline, push", "Page మూసినా బతకవచ్చు"], ["Shared Worker", "చాలా tabs కి ఒకటే", "ఏదో ఒక tab ఉన్నంతవరకు"]],
      warn: "Worker లో DOM లేదు, `localStorage` లేదు. `fetch`, IndexedDB, WebSocket ఉన్నాయి."
    },
    {
      k: "how", t: "PWA: website, కానీ app లా",
      b: ["**Service Worker** మీ app కి, internet కి మధ్య కూర్చునే postman. Network ఉంటే తెస్తాడు; లేకపోతే తన సంచిలో (cache) ఉన్నది ఇస్తాడు."],
      viz: {
        nodes: [["p", "Page", "📱", 12, 50], ["sw", "Service Worker", "📮", 45, 50], ["ca", "Cache", "🎒", 84, 18], ["n", "Network", "🌐", 84, 82]],
        f: [
          ["p>sw:menu కావాలి", {}, "ప్రతి request ముందు service worker దగ్గరికి."],
          ["sw>n:fetch", { n: "ఉంది" }, "మొదటిసారి network నుండి."],
          ["sw>ca:దాచు", { ca: "+menu" }, "ఒక copy సంచిలో."],
          ["sw>p:menu", { p: "+menu ✓" }, "Page కి ఇచ్చింది."],
          ["sw>n:fetch", { n: "!📵 లేదు", p: null }, "Train tunnel లో ఉంది. Network పోయింది."],
          ["ca>sw:menu", {}, "సంచిలో ఉంది!"],
          ["sw>p:menu", { p: "+offline ✓" }, "User కి dinosaur కనిపించలేదు."]
        ]
      },
      pts: [["HTTPS", "తప్పనిసరి (localhost మినహా)"], ["Manifest", "`manifest.json`: పేరు, icon, రంగు → home screen కి install"], ["Service worker", "Offline, push notifications"]]
    }
  ],
  quiz: [
    ["Worker నుండి `document.querySelector` పనిచేస్తుందా?", ["అవును", "కాదు"], 1, "Worker కి DOM లేదు. Message పంపాలి."],
    ["Offline లో పని చేయించేది?", ["Web Worker", "Service Worker"], 1, "Requests ని పట్టుకుని cache నుండి ఇవ్వగలదు."]
  ],
  qa: [
    [111, "What are workers in JavaScript?", "Main thread బయట code నడిపేవి. Dedicated Web Worker: భారీ లెక్కలు. Shared Worker: అదే origin tabs మధ్య. Service Worker: network proxy, offline, push. `postMessage` తో మాట్లాడతాయి; DOM అందదు. Web Storage (`localStorage`) కూడా workers లో లేదు; IndexedDB వాడవచ్చు."],
    [123, "What is a Progressive Web App?", "Web technologies తోనే install, offline, push ఇచ్చే app. కావలసినవి: HTTPS, web app manifest, సాధారణంగా service worker. లాభం: ఒకే code, app store అక్కర్లేదు, చిన్న size. పరిమితి: కొన్ని device APIs, iOS లో కొన్ని తేడాలు."],
    [151, "How do Web Workers improve performance?", "భారీ CPU పనిని వేరే thread కి పంపడం వల్ల main thread clicks, scroll, animation కి ఖాళీగా ఉంటుంది. లెక్క వేగం పెరగదు; UI ఆగదు. Data copy ఖర్చు ఉంటుంది; పెద్ద `ArrayBuffer` ని transfer చేయండి. చిన్న పనులకి అనవసరం."]
  ]
});

TJS.lesson({
  id: "platform-apis", min: 8, t: "Browser APIs Toolbox", te: "Browser ముందే ఇచ్చిన పనిముట్లు; library వెతికే ముందు ఇవి చూడండి",
  steps: [
    {
      k: "concept", t: "History API: page మారకుండా URL మారడం",
      b: ["Single Page App లో “Orders” నొక్కితే URL మారుతుంది, back button పనిచేస్తుంది, కానీ page reload కాదు. ఎలా?"],
      viz: {
        code: "history.pushState({ v: 'menu' }, '', '/menu');\nhistory.pushState({ v: 'cart' }, '', '/cart');\n// user ← Back నొక్కాడు\nwindow.addEventListener('popstate', e => render(e.state?.v));\nhistory.replaceState({ v: 'done' }, '', '/done');", nv: true,
        panels: [["h", "History", "stack"], ["ui", "Screen"]],
        f: [
          [0, { h: ["/home"], ui: ["Home"] }, "మొదట ఒకటే."],
          [1, { h: ["/home", "/menu"], ui: ["Menu"] }, "`pushState`: కొత్త పుట. Server కి request వెళ్ళలేదు."],
          [2, { h: ["/home", "/menu", "/cart"], ui: ["Cart"] }, "ఇంకొకటి."],
          [4, { h: ["/home", "/menu"], ui: ["Menu"] }, "Back నొక్కితే `popstate` event. Screen ని మనమే మార్చాలి."],
          [5, { h: ["/home", "+/done"], ui: ["Done"] }, "`replaceState`: ఉన్న పుటనే మార్చు. Payment అయ్యాక వెనక్కి వెళ్ళకుండా ఉండటానికి."]
        ]
      }
    },
    {
      k: "example", t: "`Intl`: తెలుగులో తేదీ, రూపాయలు, library లేకుండా",
      code: "const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });\nconsole.log(inr.format(1234567));\n\nconst d = new Date(Date.UTC(2025, 0, 14));\nconsole.log(new Intl.DateTimeFormat('te-IN', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(d));\n\nconsole.log(new Intl.RelativeTimeFormat('te', { numeric: 'auto' }).format(-1, 'day'));\n\nconst seg = new Intl.Segmenter('te', { granularity: 'grapheme' });\nconsole.log('దోశ'.length, [...seg.segment('దోశ')].length);",
      out: "₹12,34,567\n14 జనవరి\nనిన్న\n3 2",
      real: ["Indian apps", "₹12,34,567 (lakhs పద్ధతి) అని చూపాలా, ₹1,234,567 అనా? `'en-IN'` చెబితే చాలు. అక్షరాల లెక్క: `'దోశ'.length` 3, కానీ మనం చూసేది 2 అక్షరాలు. తెలుగు character counter కి `Segmenter` కావాలి."]
    },
    {
      k: "how", t: "Form validation, redirect, iframe",
      code: "// <input id=\"mob\" pattern=\"[6-9][0-9]{9}\" required>\nif (!mob.checkValidity()) {\n  mob.setCustomValidity('10 అంకెల mobile number ఇవ్వండి');\n  mob.reportValidity();        // browser తానే చూపిస్తుంది\n}\nmob.oninput = () => mob.setCustomValidity('');   // మళ్ళీ type చేస్తే clear\n\n// Redirect\nlocation.href = '/login';        // Back తో తిరిగి రావచ్చు\nlocation.replace('/login');      // రాలేరు\n\n// iframe తో మాట్లాడటం\nframe.contentWindow.postMessage({ pay: 499 }, 'https://pay.example.com');\nwindow.addEventListener('message', e => {\n  if (e.origin !== 'https://pay.example.com') return;   // తప్పనిసరి!\n  handle(e.data);\n});",
      warn: "`message` event లో `e.origin` చూడకపోతే ఏ site అయినా మీ page కి ఆదేశాలు ఇవ్వగలదు. పంపేటప్పుడు `'*'` వాడకండి.",
      real: ["Payment gateway popup", "Checkout లో కనిపించే payment పెట్టె చాలాసార్లు వేరే site iframe. “Payment అయింది” అని `postMessage` తో చెబుతుంది."]
    },
    {
      k: "pitfall", t: "Polyfill: పాత browser కి ఊతకర్ర",
      b: ["కొత్త feature లేని browser లో అదే పని చేసే code ని **polyfill** అంటారు. ఉందో లేదో చూసి, లేకపోతేనే చేర్చాలి."],
      code: "if (!Array.prototype.at) {\n  Array.prototype.at = function (i) {\n    i = Math.trunc(i) || 0;\n    return this[i < 0 ? this.length + i : i];\n  };\n}\nconsole.log([10, 20, 30].at(-1));",
      out: "30",
      warn: "`polyfill.io` script ని వాడకండి. 2024 లో ఆ domain చేతులు మారి, లక్షకు పైగా sites కి malware పంపింది. `core-js` ని npm ద్వారా మీ bundle లోనే పెట్టుకోండి."
    }
  ],
  quiz: [
    ["Login అయ్యాక Back నొక్కినా login page కి రాకూడదు?", ["`location.href`", "`location.replace()`"], 1, "History లో పుట మిగలదు."],
    ["`postMessage` అందుకున్నాక మొదట చూడాల్సింది?", ["`e.data`", "`e.origin`"], 1, "ఎవరు పంపారో ముందు."]
  ],
  qa: [
    [113, "What are polyfills for?", "పాత browser లో లేని feature ని JavaScript తో అందించే code (Babel syntax ని మారుస్తుంది; polyfill APIs ని చేరుస్తుంది). Feature detection తర్వాతే. `core-js` ని మీ bundle లో ఉంచండి; `polyfill.io` 2024 supply-chain దాడిలో malware పంచింది, వాడకండి."],
    [115, "What does the Intl namespace do?", "భాష, ప్రాంతానికి తగ్గ formatting: `NumberFormat`, `DateTimeFormat`, `RelativeTimeFormat`, `Collator` (sort), `PluralRules`, `ListFormat`, `Segmenter`. Library లేకుండానే ₹, తెలుగు తేదీలు."],
    [116, "What is the Constraint Validation API?", "HTML `required`, `pattern`, `min`, `type` ఆధారంగా JS నుండి validation: `checkValidity()`, `reportValidity()`, `validity`, `setCustomValidity()`. Server validation కి ప్రత్యామ్నాయం కాదు."],
    [117, "How do you use the History API?", "`pushState(state, '', url)` కొత్త entry, `replaceState` ఉన్నదాన్ని మార్చు, `back/forward/go`, back/forward కి `popstate` event. `pushState` పిలిస్తే `popstate` రాదు. SPA routers దీని మీదే."],
    [118, "How do iframes communicate with the parent?", "వేరే origin అయితే `postMessage(data, targetOrigin)`, అందుకునే వైపు `message` event లో `event.origin` తనిఖీ. ఒకే origin అయితే `contentWindow`/`parent` నేరుగా అందుతుంది."],
    [120, "How do you redirect to another page?", "`location.href = url` / `location.assign(url)` history లో ఉంటుంది; `location.replace(url)` ఉండదు. User ఇచ్చిన URL కి redirect చేస్తే open redirect ప్రమాదం: ముందే అనుమతించిన దారులతో పోల్చండి."]
  ]
});
