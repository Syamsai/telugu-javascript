TJS.board({
  id: "pagination", group: "concept", lv: "mid",
  q: "What is pagination? Offset vs cursor?",
  te: "Pagination అంటే ఏమిటి? Offset, cursor లో ఏది ఎప్పుడు వాడాలి?",
  lessons: ["fetch", "load-performance"],
  short: "పెద్ద list ని ముక్కలుగా తెచ్చుకోవడమే **pagination**. **Offset**: “ఇన్ని వదిలేసి, తర్వాతివి ఇవ్వు”. సులభం, ఏ page కైనా వెళ్ళవచ్చు; కానీ data మారితే తప్పులు, లోతుకి వెళ్తే నెమ్మది. **Cursor**: “ఈ item తర్వాతివి ఇవ్వు”. వేగంగా, స్థిరంగా ఉంటుంది; కానీ నేరుగా 50వ page కి వెళ్ళలేం. ~~ **Pagination** means fetching a big list in pieces. **Offset** says “skip this many, give me the next ones”. It is simple and can jump to any page, but it slips when data changes and slows down on deep pages. **Cursor** says “give me the ones after this item”. It is fast and stable, but you can't jump straight to page 50.",
  steps: [
    {
      say: "Bank లో passbook print చేయమంటే పదేళ్ల entries ఒకే కాగితం మీద ఇవ్వరు. App లో కూడా అంతే: 10,000 orders ఒకేసారి పంపితే server, network, phone అన్నీ అలసిపోతాయి. ~~ A bank doesn't print ten years of entries on one sheet. Apps are the same: send 10,000 orders at once and the server, the network and the phone all struggle.",
      art: [
        ["icon", "db", 80, 200, 100, "10,000 orders"],
        ["arrow", 140, 170, 226, 110, { c: "r" }],
        ["box", 240, 26, 110, 152, { c: "r", fill: 1 }], ["squiggle", 254, 42, 82, 10, { c: "r" }],
        ["arrow", 360, 102, 438, 102, { c: "r" }],
        ["icon", "phone", 490, 102, 120], ["icon", "fire", 556, 102, 50, { c: "r" }]
      ]
    },
    {
      say: "అందుకే passbook లా page page గా: ఒకసారికి 20. అసలు ప్రశ్న ఇక్కడే మొదలు: తర్వాతి 20 **ఎక్కడి నుండి** ఇవ్వాలో server కి ఎలా చెప్పాలి? ~~ So we go page by page, like the passbook: 20 at a time. The real question starts here: how do we tell the server **where** the next 20 begin?",
      art: [
        ["arrow", 140, 235, 226, 300, { c: "g" }],
        ["box", 240, 276, 110, 58, { c: "g", fill: 1 }], ["squiggle", 254, 292, 82, 3, { c: "g" }],
        ["arrow", 360, 304, 438, 304, { c: "g" }],
        ["icon", "phone", 490, 304, 120], ["tick", 556, 304, 36],
        ["text", 295, 360, "20 చాలు ~~ 20 is enough", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "**Offset** పద్ధతి: ration queue లో “ముందున్న 3 మందిని వదిలేసి, తర్వాతి 3 మందికి ఇవ్వు” అన్నట్టు. మనం చెప్పేది **స్థానం**, మనిషిని కాదు. ~~ The **offset** way is like a ration queue: “skip the first 3 people, serve the next 3”. We are naming a **position**, and not a person.",
      art: [
        ["text", 26, 38, "Offset: “3 వదిలేసి, తర్వాతి 3” ~~ Offset: “skip 3, take the next 3”", { at: "left", c: "b" }],
        ["box", 26, 66, 80, 54, "96", { c: "m" }], ["box", 118, 66, 80, 54, "95", { c: "m" }], ["box", 210, 66, 80, 54, "94", { c: "m" }],
        ["box", 302, 66, 80, 54, "93", { c: "b", fill: 1 }], ["box", 394, 66, 80, 54, "92", { c: "b", fill: 1 }], ["box", 486, 66, 80, 54, "91", { c: "b", fill: 1 }],
        ["text", 158, 142, "page 1", { c: "m" }], ["text", 434, 142, "page 2", { c: "b" }]
      ]
    },
    {
      say: "మీరు page 1 చదువుతుండగా కొత్త order 97 వచ్చి ముందు నిలబడింది. అందరూ ఒక అడుగు వెనక్కి. Page 2 అడిగితే చూసేసిన 94 మళ్ళీ వస్తుంది. ~~ While you read page 1, a new order, 97, joins at the front. Everyone moves back a step. Ask for page 2 and you get 94, which you have already seen.",
      art: [
        ["text", 26, 212, "కొత్త order 97 ~~ new order 97", { at: "left", c: "o" }],
        ["box", 26, 240, 80, 54, "97", { c: "o", fill: 1 }], ["box", 118, 240, 80, 54, "96", { c: "m" }], ["box", 210, 240, 80, 54, "95", { c: "m" }],
        ["arrow", 256, 126, 336, 234, { c: "r" }],
        ["box", 302, 240, 80, 54, "94", { c: "r", fill: 1 }], ["box", 394, 240, 80, 54, "93", { c: "b", fill: 1 }], ["box", 486, 240, 80, 54, "92", { c: "b", fill: 1 }],
        ["text", 434, 320, "page 2: 94 మళ్ళీ! ~~ page 2: 94 again!", { c: "r" }],
        ["text", 26, 374, "ఒకటి delete అయితే, ఇంకొకటి అసలు కనిపించదు ~~ If one is deleted, another is never shown", { at: "left" }]
      ]
    },
    {
      clear: true,
      say: "ఇంకో సమస్య: page 5,001. వదిలేయాలన్నా database ముందు లక్ష rows ని దాటాలి, తర్వాతే మీ 20. లోతుకి వెళ్ళే కొద్దీ నెమ్మది. ~~ Another problem: page 5,001. Even to skip rows, the database has to walk past 100,000 of them before it reaches your 20. The deeper you go, the slower it gets.",
      art: [
        ["text", 26, 38, "Offset · page 5,001", { at: "left", c: "r" }],
        ["bar", 26, 60, 486, 48, "1,00,000 rows దాటాలి ~~ walk past 100,000 rows", { c: "r" }],
        ["bar", 522, 60, 46, 48, "20", { c: "g" }],
        ["icon", "hourglass", 50, 142, 40, { c: "r" }],
        ["text", 82, 142, "లోతుకి వెళ్ళే కొద్దీ నెమ్మది ~~ the deeper, the slower", { at: "left", c: "r" }]
      ]
    },
    {
      say: "**Cursor** అంటే పుస్తకంలో bookmark: “94 తర్వాతివి ఇవ్వు”. Index తో నేరుగా అక్కడికే. ముందు కొత్తవి వచ్చినా bookmark కదలదు. Feeds కి cursor, page numbers ఉన్న చిన్న table కి offset. ~~ A **cursor** is a bookmark: “give me what comes after 94”. An index goes straight there, and new rows at the front don't move it. Cursor for feeds, offset for a small table with page numbers.",
      art: [
        ["line", 26, 176, 574, 176, { c: "m" }],
        ["text", 26, 206, "Cursor · “94 తర్వాతివి” ~~ Cursor · “after 94”", { at: "left", c: "g" }],
        ["box", 26, 232, 66, 50, "97", { c: "o", fill: 1 }], ["box", 100, 232, 66, 50, "96", { c: "m" }], ["box", 174, 232, 66, 50, "95", { c: "m" }], ["box", 248, 232, 66, 50, "94", { c: "m" }],
        ["box", 334, 232, 66, 50, "93", { c: "g", fill: 1 }], ["box", 408, 232, 66, 50, "92", { c: "g", fill: 1 }], ["box", 482, 232, 66, 50, "91", { c: "g", fill: 1 }],
        ["arrow", 324, 366, 324, 226, { c: "g" }],
        ["text", 338, 326, "index: నేరుగా ఇక్కడికి ~~ index: straight here", { at: "left", c: "g", size: 24 }],
        ["text", 26, 312, "కొత్తది వచ్చినా ~~ a new row arrives,", { at: "left", c: "o" }],
        ["text", 26, 342, "bookmark కదలదు ~~ the bookmark stays", { at: "left", c: "o" }],
        ["text", 324, 388, "WHERE id < 94 LIMIT 3", { c: "g" }]
      ]
    }
  ],
  pts: [
    "**Offset**: ఏ page కైనా jump, మొత్తం pages చూపించడం సులభం. చిన్న, తక్కువగా మారే data కి సరిపోతుంది. ~~ **Offset**: jumping to any page and showing page numbers is easy. Fine for small data that rarely changes.",
    "**Cursor**: కొత్త rows వచ్చినా duplicates లేవు, లోతులో కూడా అదే వేగం. ధర: “page 50 కి వెళ్ళు” ఉండదు. ~~ **Cursor**: no duplicates when rows are added, and the same speed at any depth. The price: no “go to page 50”.",
    "Sort వరుస **ప్రత్యేకంగా** ఉండాలి. ఒకే సమయానికి రెండు orders ఉండవచ్చు; అందుకే `created_at` కి తోడు `id`, రెండిటికీ కలిపి index. ~~ The sort order must be **unique**. Two orders can share a time, so sort by `created_at` plus `id`, with one index on both.",
    "Cursor ని client కి అర్థం కాని string గా (opaque) పంపండి. రేపు sort మార్చినా API పాడవదు. ~~ Send the cursor as an opaque string. Then you can change the sorting later without breaking the API."
  ],
  code: "-- Offset: page 3\nSELECT * FROM orders\nORDER BY created_at DESC, id DESC\nLIMIT 20 OFFSET 40;\n\n-- Cursor: after the last row the user saw\nSELECT * FROM orders\nWHERE (created_at, id) < ($1, $2)\nORDER BY created_at DESC, id DESC\nLIMIT 20;",
  trap: "“Cursor ఎప్పుడూ మంచిది” అనకండి. Admin table లో user 7వ page కి వెళ్ళాలి, మొత్తం ఎన్ని pages అని చూడాలి. అక్కడ offset సరైన ఎంపిక. ~~ Don't say “cursor is always better”. In an admin table people want to jump to page 7 and see how many pages there are. Offset is the right choice there.",
  more: [
    ["How do you know whether there is a next page?", "ఒకటి ఎక్కువ అడగండి: 20 కావాలంటే `LIMIT 21`. 21వది వస్తే ఇంకా ఉన్నట్టే; దాన్ని చూపించకుండా వదిలేయండి. ప్రతిసారీ `COUNT(*)` పెద్ద table లో ఖరీదైన పని. ~~ Ask for one extra: for 20 items use `LIMIT 21`. If the 21st arrives, there is more; just don't show it. A `COUNT(*)` on every request is expensive on a big table."],
    ["What if the row the cursor points to is deleted?", "పర్వాలేదు. Cursor లో ఉన్నది row కాదు, దాని **విలువలు** (`created_at`, `id`). “దీనికంటే చిన్నవి ఇవ్వు” అన్న పోలిక ఆ row లేకపోయినా పనిచేస్తుంది. ~~ Nothing breaks. The cursor holds the row's **values** (`created_at`, `id`), so “give me the ones smaller than this” still works when the row is gone."]
  ]
});

TJS.board({
  id: "infinite-scroll", group: "concept", lv: "mid",
  q: "How does infinite scrolling work?",
  te: "Infinite scroll ఎలా పనిచేస్తుంది?",
  lessons: ["load-performance", "debounce-throttle"],
  short: "List చివర ఒక ఖాళీ element (**sentinel**) పెడతాం. అది తెరకి దగ్గరైతే **IntersectionObserver** చెబుతుంది; తర్వాతి page తెచ్చి కింద చేరుస్తాం, sentinel ఇంకా కిందికి జరుగుతుంది. ఒకసారికి ఒకే request, error కి Retry, చివర “అయిపోయింది”: ఇవీ ఉండాలి. ~~ Put an empty element, the **sentinel**, at the end of the list. When it comes near the screen, an **IntersectionObserver** tells you; you fetch the next page and append it, and the sentinel moves further down. You also need one request at a time, a Retry on errors, and a clear end.",
  steps: [
    {
      say: "పెళ్లి భోజనాల్లో వడ్డించేవాడు మీరు అడిగేవరకు ఆగడు. Plate ఖాళీ అవుతుందనగానే మళ్ళీ వడ్డిస్తాడు. Infinite scroll చేసేది ఇదే: list అయిపోకముందే తర్వాతివి. ~~ At a wedding lunch, the man serving doesn't wait for you to ask. When your plate is nearly empty, he serves again. Infinite scroll does the same: more items before the list runs out.",
      art: [
        ["icon", "person", 90, 190, 140, "వడ్డించేవాడు ~~ the waiter"],
        ["icon", "eye", 230, 80, 66, { c: "o" }],
        ["arrow", 268, 98, 372, 188, { c: "o" }],
        ["text", 340, 100, "కొంచెమే ఉంది! ~~ almost empty!", { at: "left", c: "o" }],
        ["oval", 400, 220, 140, 62], ["oval", 400, 220, 46, 22, { c: "o", fill: 1 }],
        ["arrow", 150, 220, 252, 220, { c: "g" }], ["text", 198, 197, "అన్నం ~~ rice", { c: "g" }],
        ["text", 330, 350, "ఖాళీ అవ్వకముందే వడ్డించు ~~ refill before it is empty", { c: "g", size: 30 }],
        ["wave", 190, 374, 470, { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "Page లో items కొన్నే ఉన్నాయి. వాటి చివర కనిపించని చిన్న div పెడతాం, పేరు **sentinel**, అంటే కాపలాదారు. User ఇంకా పైనే ఉన్నాడు. ~~ The page holds only a few items. After the last one we put a small invisible div called the **sentinel**, a watchman. The user is still near the top.",
      art: [
        ["box", 212, 30, 146, 36, "post 1", { size: 22 }], ["box", 212, 76, 146, 36, "post 2", { size: 22 }], ["box", 212, 122, 146, 36, "post 3", { size: 22 }],
        ["box", 212, 168, 146, 36, "post 4", { size: 22, c: "m" }], ["box", 212, 214, 146, 36, "post 5", { size: 22, c: "m" }],
        ["box", 184, 20, 202, 144, { c: "b", id: "vp" }],
        ["text", 172, 92, "తెర ~~ screen", { at: "right", c: "b", id: "vp" }],
        ["bar", 212, 264, 146, 10, { c: "o", id: "s" }],
        ["text", 172, 270, "sentinel\n(ఖాళీ div) ~~ sentinel\n(empty div)", { at: "right", c: "o", id: "s" }]
      ]
    },
    {
      rub: ["vp"],
      say: "User scroll చేశాడు. **IntersectionObserver** కళ్ళు sentinel మీదే ఉంటాయి. `rootMargin` 600px ఇస్తే తెరలోకి రాకముందే చెబుతుంది; user కి loader దాదాపు కనిపించదు. ~~ The user scrolls. The **IntersectionObserver** keeps its eye on the sentinel. With a `rootMargin` of 600px it tells us before the sentinel is on screen, so the user rarely sees a loader.",
      art: [
        ["box", 184, 72, 202, 144, { c: "b" }],
        ["text", 172, 140, "తెర ~~ screen", { at: "right", c: "b" }],
        ["arrow", 32, 90, 32, 200, { c: "b" }],
        ["box", 184, 220, 202, 62, { c: "o", dash: 1, id: "m" }],
        ["text", 398, 268, "600px ముందే ~~ 600px early", { at: "left", c: "o", id: "m" }],
        ["icon", "eye", 490, 70, 72, "IntersectionObserver", { c: "o", w: 190 }],
        ["arrow", 470, 142, 394, 236, { c: "o", id: "m" }]
      ]
    },
    {
      rub: ["m", "s"],
      say: "వెంటనే “post 5 తర్వాతివి ఇవ్వు” అని request. వచ్చినవి కింద చేరతాయి, sentinel వాటి కిందికి జరుగుతుంది. మళ్ళీ అదే చక్రం. ~~ At once we ask for “the posts after 5”. The new ones are added at the bottom, and the sentinel moves below them. Then the same cycle starts again.",
      art: [
        ["arrow", 500, 142, 500, 296, "?after=5", { c: "b" }],
        ["icon", "server", 500, 344, 84],
        ["send", 450, 330, 290, 300, "6, 7, 8", { c: "g" }],
        ["box", 212, 260, 146, 36, "post 6", { size: 22, c: "g", fill: 1 }], ["box", 212, 306, 146, 36, "post 7", { size: 22, c: "g", fill: 1 }], ["box", 212, 352, 146, 36, "post 8", { size: 22, c: "g", fill: 1 }],
        ["arrow", 452, 344, 366, 330, { c: "g" }],
        ["bar", 212, 394, 146, 10, { c: "o" }],
        ["text", 172, 380, "sentinel\nకిందికి జరిగింది ~~ sentinel\nmoved down", { at: "right", c: "o" }]
      ]
    },
    {
      say: "వేగంగా scroll చేస్తే ఒకే page రెండుసార్లు అడగవచ్చు. అందుకే `loading` తాళం: ఒకటి నడుస్తుంటే ఇంకోటి వద్దు. తప్పు జరిగితే Retry button, data అయిపోతే observer ఆపండి. ~~ Fast scrolling can ask for the same page twice. So keep a `loading` lock: no second request while one is running. On an error show a Retry button, and when the data ends, stop observing.",
      art: [
        ["icon", "lock", 440, 194, 52, { c: "r" }],
        ["text", 440, 252, "ఒకసారికి\nఒకటే ~~ one at\na time", { c: "r", size: 24 }],
        ["text", 172, 226, "Error? Retry", { at: "right", c: "r" }],
        ["text", 172, 262, "చివర? ఆపు ~~ The end? Stop", { at: "right", c: "m" }]
      ]
    },
    {
      clear: true,
      say: "ప్రతి list కి ఇది సరిపోదు. Feed ఊరికే చూస్తూ పోవడానికి బాగుంటుంది. కానీ వెతికేవాడికి footer అందాలి, Back నొక్కితే అదే చోటు కావాలి: అక్కడ **Load more** button మంచిది. ~~ It doesn't suit every list. It's good for a feed that people browse idly. But someone searching must be able to reach the footer and come Back to the same spot. There, a **Load more** button is better.",
      art: [
        ["text", 130, 38, "Feed", { c: "g", size: 30 }],
        ["box", 50, 62, 160, 250, { c: "g" }],
        ["icon", "image", 90, 106, 50], ["squiggle", 126, 94, 66, 3],
        ["icon", "image", 90, 176, 50], ["squiggle", 126, 164, 66, 3],
        ["icon", "image", 90, 246, 50, { c: "m" }], ["squiggle", 126, 234, 66, 3, { c: "m" }],
        ["arrow", 130, 290, 130, 362, { c: "g" }],
        ["text", 130, 384, "ఆగకుండా ~~ keeps going", { c: "g" }],
        ["text", 430, 38, "Search results", { c: "b", size: 30 }],
        ["box", 340, 62, 180, 300, { c: "b" }],
        ["icon", "cart", 376, 98, 40], ["squiggle", 408, 90, 90, 2],
        ["icon", "cart", 376, 152, 40], ["squiggle", 408, 144, 90, 2],
        ["icon", "cart", 376, 206, 40], ["squiggle", 408, 198, 90, 2],
        ["box", 360, 242, 140, 46, "Load more", { c: "b", fill: 1 }],
        ["line", 342, 306, 518, 306, { c: "m" }],
        ["text", 430, 334, "footer · help", { c: "m" }],
        ["text", 430, 384, "footer అందుతుంది ~~ the footer is reachable", { c: "b", size: 23 }]
      ]
    }
  ],
  pts: [
    "`scroll` event + లెక్కల బదులు **IntersectionObserver**: main thread మీద భారం తక్కువ. ~~ **IntersectionObserver** instead of a `scroll` event with arithmetic: far less work on the main thread.",
    "Server లో **cursor pagination**. Feed లో కొత్తవి పైన చేరుతూ ఉంటాయి; offset అయితే అవే posts మళ్ళీ వస్తాయి. ~~ **Cursor pagination** on the server. New posts keep arriving at the top of a feed; with offset you would see repeats.",
    "నష్టాలు చెప్పండి: footer అందదు, Back నొక్కితే చోటు పోతుంది, keyboard, screen reader వాళ్లకి కష్టం. ~~ Say the costs: the footer can't be reached, Back loses your place, and it is hard for keyboard and screen reader users.",
    "వందల items చేరాక DOM బరువెక్కుతుంది. పొడవైన feed కి virtualization కలపండి. ~~ After hundreds of items the DOM gets heavy. For a long feed, add virtualization."
  ],
  code: "let cursor = '', loading = false;\nconst io = new IntersectionObserver(async ([entry]) => {\n  if (!entry.isIntersecting || loading) return;\n  loading = true;\n  try {\n    const page = await getPosts(cursor);\n    list.append(...page.items.map(toCard));\n    cursor = page.nextCursor;\n    io.unobserve(sentinel);\n    if (cursor) io.observe(sentinel);\n  } catch { showRetry(); }\n  loading = false;\n}, { rootMargin: '600px' });\nio.observe(sentinel);",
  trap: "“కిందికి చేరగానే fetch చేస్తా” అని ఆపేయకండి. ఒకే page రెండుసార్లు రావడం, error, list ముగింపు, Back నొక్కడం: నిజమైన పని వీటిలోనే ఉంది. ~~ Don't stop at “fetch when the user reaches the bottom”. Double requests, errors, the end of the list and the Back button are where the real work is.",
  more: [
    ["The first page is short and the sentinel is still visible. Why does loading stop?", "Observer స్థితి **మారినప్పుడే** చెబుతుంది. Items చేరాక కూడా sentinel తెరలోనే ఉంటే మార్పు లేదు, కాబట్టి callback రాదు. పరిష్కారం: ప్రతి page తర్వాత `unobserve`, మళ్ళీ `observe`; అప్పుడు కొత్తగా చూసి చెబుతుంది. ~~ The observer reports only **changes**. If the sentinel is still on screen after the append, nothing changed, so there is no callback. The fix: `unobserve` and `observe` again after each page, which forces a fresh report."],
    ["How do you keep the user's place when they press Back?", "తెచ్చిన pages ని, scroll స్థానాన్ని memory cache లో ఉంచండి; తిరిగి రాగానే ముందు list, తర్వాత scroll. లేదా కదులుతున్నప్పుడు URL లో cursor ని `history.replaceState` తో రాయండి; link share చేసినా అదే చోటు. ~~ Keep the loaded pages and the scroll position in a memory cache, then restore the list first and the scroll second. Or write the cursor into the URL with `history.replaceState` as they move, so a shared link also opens at that place."]
  ]
});

TJS.board({
  id: "debouncing", group: "concept", lv: "mid",
  q: "What is debouncing?",
  te: "Debouncing అంటే ఏమిటి? Timer ఎలా పనిచేస్తుంది?",
  lessons: ["debounce-throttle", "closures", "fetch"],
  short: "**Debouncing** అంటే “ఆగేవరకు ఆగు”: ఒకే పనిని గబగబా చాలాసార్లు పిలిస్తే, చివరి పిలుపు తర్వాత కొంతసేపు నిశ్శబ్దం ఉంటేనే ఒక్కసారి చేయడం. ప్రతి కొత్త పిలుపు పాత timer ని రద్దు చేస్తుంది. Search లో దీనికి తోడు పాత request ని కూడా `abort` చేయాలి. ~~ **Debouncing** means “wait until they stop”. When something is called again and again quickly, run it once, only after a quiet gap since the last call. Every new call cancels the old timer. In a search box, you should also `abort` the old request.",
  steps: [
    {
      say: "అమ్మ “ఉప్పు” అనగానే మీరు కొట్టుకి పరిగెత్తారు. తిరిగి రాగానే “పప్పు”, మళ్ళీ “నూనె”. మూడు వస్తువులకి మూడు ప్రయాణాలు. ~~ Your mother says “salt” and you run to the shop. You come back, and she says “dal”, and then “oil”. Three items, three trips.",
      art: [
        ["icon", "person", 80, 110, 110], ["icon", "shop", 510, 110, 110],
        ["arrow", 150, 70, 440, 70, { c: "r" }], ["text", 295, 47, "ఉప్పు ~~ salt", { c: "r", size: 22 }],
        ["arrow", 150, 118, 440, 118, { c: "r" }], ["text", 295, 95, "పప్పు ~~ dal", { c: "r", size: 22 }],
        ["arrow", 150, 166, 440, 166, { c: "r" }], ["text", 295, 143, "నూనె ~~ oil", { c: "r", size: 22 }]
      ]
    },
    {
      say: "తెలివైనవాడు ఒక్క నిమిషం ఆగుతాడు. ఇంకేమీ చెప్పట్లేదని తెలిశాక list మొత్తంతో ఒక్కసారే వెళ్తాడు. ఆ “ఆగి చూడటమే” **debounce**. ~~ The smart one waits a minute. When nothing more is being added, he goes once with the whole list. That “wait and see” is **debounce**.",
      art: [
        ["line", 26, 206, 574, 206, { c: "m", dash: 1 }],
        ["icon", "person", 80, 310, 110], ["icon", "hourglass", 170, 310, 54, { c: "o" }],
        ["arrow", 214, 318, 440, 318, { c: "g" }], ["text", 327, 295, "ఉప్పు, పప్పు, నూనె ~~ salt, dal, oil", { c: "g", size: 22 }],
        ["icon", "shop", 510, 310, 110],
        ["text", 326, 356, "ఒకటే ప్రయాణం ~~ one trip", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "Search box లో “dosa” type చేశారు. ప్రతి అక్షరానికి `input` event. నేరుగా fetch చేస్తే “d”, “do”, “dos” కి కూడా requests: ఆ జవాబులు ఎవరికీ అక్కర్లేదు. ~~ You type “dosa” in a search box. Every letter fires an `input` event. Fetch directly and you also send requests for “d”, “do” and “dos”, whose answers nobody wants.",
      art: [
        ["arrow", 70, 42, 570, 42, { c: "m" }], ["icon", "clock", 40, 42, 40, { c: "m" }],
        ["box", 70, 80, 40, 40, "d"], ["box", 140, 130, 40, 40, "o"], ["box", 210, 180, 40, 40, "s"], ["box", 280, 230, 40, 40, "a"],
        ["arrow", 116, 98, 486, 214, { c: "r", id: "all" }], ["arrow", 186, 150, 484, 232, { c: "r", id: "all" }],
        ["arrow", 256, 201, 484, 246, { c: "r", id: "all" }], ["arrow", 326, 250, 484, 260, { c: "r", id: "all" }],
        ["icon", "server", 530, 246, 80],
        ["text", 300, 346, "4 requests, కావాల్సింది 1 ~~ 4 requests, only 1 needed", { c: "r", id: "all", size: 30 }]
      ]
    },
    {
      rub: ["all"],
      say: "ఇప్పుడు ప్రతి key ఒక 300 ms timer మొదలుపెడుతుంది. అది అయ్యేలోపు ఇంకో key వస్తే పాత timer రద్దు, కొత్తది మొదలు. చివరి “a” తర్వాతే timer పూర్తవుతుంది. ~~ Now each key starts a 300 ms timer. If another key comes before it ends, the old timer is cancelled and a new one starts. Only the timer after the last “a” gets to finish.",
      art: [
        ["bar", 114, 94, 32, 12, { c: "r" }], ["cross", 162, 100, 24],
        ["bar", 184, 144, 32, 12, { c: "r" }], ["cross", 232, 150, 24],
        ["bar", 254, 194, 32, 12, { c: "r" }], ["cross", 302, 200, 24],
        ["text", 190, 98, "timer మళ్ళీ మొదటి నుండి ~~ the timer starts again", { at: "left", c: "r" }],
        ["bar", 324, 244, 124, 12, { c: "g" }], ["text", 388, 222, "300 ms", { c: "g" }],
        ["arrow", 452, 250, 484, 250, { c: "g" }],
        ["text", 530, 308, "1 request", { c: "g" }]
      ]
    },
    {
      say: "Code లో ఇది రెండే పనులు: పాత timer ని `clearTimeout`, కొత్తది `setTimeout`. పాత timer id గుర్తుండాలి కదా? దాన్ని **closure** దాచుకుంటుంది. ~~ In code this is just two actions: `clearTimeout` for the old timer and `setTimeout` for the new one. Something has to remember the old timer's id, and a **closure** does that.",
      art: [
        ["text", 26, 312, "ప్రతి key కి: ~~ On every key:", { at: "left" }],
        ["box", 26, 336, 236, 54, "clearTimeout(id)", { c: "r", fill: 1 }],
        ["arrow", 270, 363, 312, 363],
        ["box", 320, 336, 254, 54, "id = setTimeout(…)", { c: "g", fill: 1 }]
      ]
    },
    {
      clear: true,
      say: "ఎప్పుడు run చేయాలి? **Trailing**: నిశ్శబ్దం తర్వాత; search కి ఇదే. **Leading**: మొదటి నొక్కుకే run, మిగతావి వదిలేయడం; వెంటనే స్పందించాల్సిన button కి ఇది. ~~ When should it run? **Trailing** runs after the quiet gap, which suits search. **Leading** runs on the first call and ignores the rest, which suits a button that must respond at once.",
      art: [
        ["line", 26, 132, 574, 132],
        ["text", 26, 154, "browser", { at: "left", c: "b" }],
        ["bar", 40, 98, 12, 32, { c: "b" }], ["bar", 60, 98, 12, 32, { c: "b" }], ["bar", 80, 98, 12, 32, { c: "b" }],
        ["box", 98, 100, 78, 26, "300", { c: "m", dash: 1 }],
        ["text", 26, 44, "leading", { at: "left", c: "o" }], ["arrow", 46, 60, 46, 92, { c: "o" }],
        ["text", 150, 44, "trailing", { at: "left", c: "g" }], ["arrow", 184, 60, 184, 126, { c: "g" }],
        ["icon", "bell", 330, 40, 38, { c: "o", id: "use" }], ["text", 360, 40, "leading: button", { at: "left", c: "o", id: "use" }],
        ["icon", "search", 330, 84, 38, { c: "g", id: "use" }], ["text", 360, 84, "trailing: search", { at: "left", c: "g", id: "use" }]
      ]
    },
    {
      rub: ["use"],
      say: "ఒక చిక్కు మిగిలింది. “dos” వెళ్ళాక user “a” కొట్టాడు. పాత జవాబు ఆలస్యంగా వచ్చి, కొత్తదాన్ని తుడిచేయగలదు. అందుకే కొత్త request కి ముందు పాతదాన్ని **abort** చేయండి. ~~ One problem is left. “dos” has gone out, and then the user adds “a”. The old answer can arrive late and wipe out the new one. So **abort** the old request before you send the new one.",
      art: [
        ["line", 26, 336, 574, 336],
        ["text", 26, 312, "server", { at: "left", c: "b" }],
        ["arrow", 188, 138, 214, 330, { c: "m" }], ["text", 190, 220, "“dos”", { at: "right", c: "m" }],
        ["bar", 232, 98, 12, 32, { c: "b" }], ["box", 250, 100, 78, 26, "300", { c: "m", dash: 1 }],
        ["arrow", 336, 138, 362, 330, { c: "g" }], ["text", 336, 200, "“dosa”", { at: "right", c: "g" }],
        ["arrow", 372, 330, 416, 138, { c: "g" }], ["tick", 416, 108, 28], ["text", 440, 106, "కొత్త జవాబు ~~ new answer", { at: "left", c: "g" }],
        ["arrow", 224, 330, 540, 150, { c: "r", dash: 1 }],
        ["cross", 498, 174, 44], ["text", 528, 218, "abort", { c: "r" }],
        ["text", 300, 376, "debounce: తక్కువ requests · abort: పాత జవాబు రాదు ~~ debounce: fewer requests · abort: no old answers", { size: 24 }]
      ]
    }
  ],
  pts: [
    "**ఎంత సేపు?** 300 ms తో మొదలుపెట్టి మీ users తో చూడండి. తక్కువైతే requests ఎక్కువ; ఎక్కువైతే app నెమ్మదిగా అనిపిస్తుంది. ~~ **How long?** Start at 300 ms and test with your users. Too short means more requests; too long makes the app feel slow.",
    "**Trailing** చివరి విలువని పట్టుకుంటుంది: search, autosave. **Leading** వెంటనే స్పందిస్తుంది, కానీ తర్వాతి మార్పులు పోతాయి. ~~ **Trailing** keeps the last value: search, autosave. **Leading** responds at once, but later changes are lost.",
    "Page మూస్తున్నప్పుడు timer లో ఉన్న autosave పోవచ్చు. Libraries లో దీనికి `flush()` (ఇప్పుడే చెయ్యి), `cancel()` (వద్దు) ఉంటాయి. ~~ An autosave still waiting in the timer can be lost when the page closes. Libraries give you `flush()` (do it now) and `cancel()` (drop it) for this.",
    "Scroll లాంటి ఆగని events కి debounce పెడితే, ఆగేవరకు ఏమీ జరగదు. అక్కడ throttle. ~~ For events that don't pause, such as scroll, debounce does nothing until they stop. Use throttle there."
  ],
  code: "function debounce(fn, ms) {\n  let id;\n  return (...args) => {\n    clearTimeout(id);\n    id = setTimeout(() => fn(...args), ms);\n  };\n}\nlet ctrl;\nconst search = debounce(text => {\n  ctrl?.abort();\n  ctrl = new AbortController();\n  getJSON(`/api/dishes?q=${encodeURIComponent(text)}`,\n    ctrl.signal).then(show, ignoreAbort);\n}, 300);",
  trap: "“Debounce పెడితే తప్పు results రావు” అనకండి. అది requests ని **తగ్గిస్తుంది**, వాటి వరుసకి హామీ ఇవ్వదు. పాత జవాబు చివర్లో వస్తే తెర తప్పే చూపిస్తుంది; `abort` కావాలి. ~~ Don't say “debounce stops wrong results”. It makes **fewer** requests; it promises nothing about their order. If an old answer lands last, the screen is still wrong, so you need `abort`.",
  more: [
    ["Why does my debounce stop working inside a React component?", "ప్రతి render లో `debounce(...)` కొత్త function ని తయారుచేస్తుంది; దానికి సొంత timer id. పాత timer ని ఎవరూ రద్దు చేయరు. ఆ function ని renders మధ్య ఒకటే ఉంచండి, unmount లో `cancel` చేయండి. ~~ Each render calls `debounce(...)` again and makes a new function with its own timer id, so nobody cancels the old timer. Keep one function across renders, and `cancel` it on unmount."],
    ["Can debounce stop a double payment on a Pay button?", "దాని మీద ఆధారపడకండి. Network retry, రెండో tab, script ఏదీ మీ timer ని చూడదు. Button ని disable చేయండి; అసలు రక్షణ server లో **idempotency key**: అదే key మళ్ళీ వస్తే రెండోసారి డబ్బు తీసుకోదు. ~~ Don't rely on it. A network retry, a second tab or a script never sees your timer. Disable the button, and put the real protection on the server: an **idempotency key**, so the same key never charges twice."]
  ]
});

TJS.board({
  id: "websocket", group: "concept", lv: "mid",
  q: "What is a WebSocket and when do you need one?",
  te: "WebSocket అంటే ఏమిటి? అది నిజంగా ఎప్పుడు కావాలి?",
  lessons: ["realtime"],
  short: "**WebSocket** అంటే browser, server మధ్య తెరిచే ఉండే ఒక్క connection; ఇద్దరూ ఎప్పుడైనా పంపవచ్చు. Chat, multiplayer game, live location లాంటి **రెండు వైపులా** తరచూ మాట్లాడే పనులకి ఇది కావాలి. Server నుండి మాత్రమే updates అయితే **SSE**, అరుదైన మార్పులకి **polling** చాలు. ~~ A **WebSocket** is one connection between browser and server that stays open, and either side can send at any time. You need it when **both sides** talk often: chat, multiplayer games, live location. If only the server sends updates, **SSE** is enough; for rare changes, **polling** is enough.",
  steps: [
    {
      say: "Parcel వచ్చిందా అని security guard ని ప్రతి ఐదు నిమిషాలకి phone చేసి అడగడం: “లేదు”, “లేదు”, “లేదు”. HTTP **polling** ఇదే: browser అడగకపోతే server చెప్పలేదు. ~~ You ring the security guard every five minutes: has my parcel come? “No”, “no”, “no”. That is HTTP **polling**: the server can't speak unless the browser asks.",
      art: [
        ["icon", "browser", 90, 60, 80], ["icon", "server", 510, 60, 80],
        ["line", 90, 108, 90, 400, { c: "m", dash: 1 }], ["line", 510, 108, 510, 400, { c: "m", dash: 1 }],
        ["arrow", 98, 142, 502, 142, { c: "b" }], ["text", 300, 119, "కొత్తవి ఉన్నాయా? ~~ anything new?", { c: "b", size: 22 }], ["arrow", 502, 188, 98, 188, { c: "m" }], ["text", 300, 165, "లేదు ~~ no", { c: "m", size: 22 }],
        ["arrow", 98, 246, 502, 246, { c: "b" }], ["text", 300, 223, "కొత్తవి ఉన్నాయా? ~~ anything new?", { c: "b", size: 22 }], ["arrow", 502, 292, 98, 292, { c: "m" }], ["text", 300, 269, "లేదు ~~ no", { c: "m", size: 22 }],
        ["arrow", 98, 350, 502, 350, { c: "b" }], ["text", 300, 327, "కొత్తవి ఉన్నాయా? ~~ anything new?", { c: "b", size: 22 }], ["arrow", 502, 394, 98, 394, { c: "m" }], ["text", 300, 371, "లేదు ~~ no", { c: "m", size: 22 }]
      ]
    },
    {
      clear: true,
      say: "WebSocket అంటే call పెట్టేయకుండా line లోనే ఉండటం. మొదలు ఒక మామూలు HTTP request: “ఈ connection ని WebSocket గా మార్చు”. Server “101” అని ఒప్పుకుంటే line తెరిచే ఉంటుంది. ~~ A WebSocket is a phone call where nobody hangs up. It starts as a normal HTTP request: “switch this connection to a WebSocket”. If the server agrees with “101”, the line stays open.",
      art: [
        ["icon", "browser", 74, 90, 96], ["icon", "server", 526, 90, 96],
        ["arrow", 138, 66, 460, 66, "GET /chat · Upgrade: websocket", { c: "b" }],
        ["arrow", 460, 116, 138, 116, "101 Switching Protocols", { c: "g" }],
        ["box", 40, 190, 520, 116, { c: "b" }],
        ["text", 300, 170, "తెరిచే ఉండే line ~~ a line that stays open", { c: "b" }]
      ]
    },
    {
      say: "ఇప్పుడు ఇద్దరిలో ఎవరైనా, ఎప్పుడైనా పంపవచ్చు. మీరు “typing…” పంపుతుండగానే సీత message వస్తుంది. ప్రతి message కి కొత్త request, headers అక్కర్లేదు. ~~ Now either side can send at any moment. While your “typing…” goes out, Sita's message comes in. No message needs a new request with all its headers.",
      art: [
        ["arrow", 60, 230, 330, 230, "typing…", { c: "b", id: "m" }],
        ["arrow", 540, 284, 270, 284, "Sita: hi!", { c: "g", id: "m" }],
        ["send", 60, 250, 540, 250, "✓✓", { c: "b" }], ["send", 540, 262, 60, 262, "hi", { c: "g" }],
        ["text", 300, 346, "రెండు వైపులా, ఒకేసారి ~~ both ways, at the same time", { c: "g", size: 30, id: "m" }]
      ]
    },
    {
      rub: ["m"],
      say: "Lift లోకి వెళ్తే call తెగుతుంది. WebSocket తనంతట తాను తిరిగి కలవదు; ఆ code మనమే రాయాలి. వరుసగా ఎక్కువసేపు ఆగుతూ ప్రయత్నించి, కలిశాక పోయిన messages అడగాలి. ~~ Walk into a lift and the call drops. A WebSocket doesn't reconnect by itself; we write that code. Retry with longer and longer waits, and once connected, ask for the messages you missed.",
      art: [
        ["cross", 300, 248, 84],
        ["bar", 40, 344, 60, 40, "1 s", { c: "o" }], ["cross", 122, 364, 26],
        ["bar", 144, 344, 110, 40, "2 s", { c: "o" }], ["cross", 276, 364, 26],
        ["bar", 298, 344, 210, 40, "4 s", { c: "o" }], ["tick", 540, 362, 36]
      ]
    },
    {
      clear: true,
      say: "ప్రతి “live” పనికి ఇది అక్కర్లేదు. Weather లాంటిదానికి నిమిషానికోసారి **polling** చాలు. Score, AI జవాబు లాంటి ఒకవైపు ప్రవాహానికి **SSE**: radio లా server చెబుతుంది, మనం వింటాం. ~~ Not every “live” feature needs this. For weather, **polling** once a minute is enough. For a one-way stream, such as a score or an AI answer, use **SSE**: like a radio, the server talks and we listen.",
      art: [
        ["text", 26, 76, "Polling", { at: "left", c: "m", size: 28 }],
        ["icon", "browser", 196, 76, 64], ["icon", "server", 420, 76, 64],
        ["arrow", 240, 60, 376, 60, "?", { c: "m" }], ["arrow", 376, 92, 240, 92, { c: "m" }],
        ["icon", "cloud", 530, 64, 60, "weather"],
        ["line", 26, 142, 574, 142, { c: "m", dash: 1 }],
        ["text", 26, 210, "SSE", { at: "left", c: "o", size: 28 }],
        ["icon", "browser", 196, 210, 64], ["icon", "server", 420, 210, 64],
        ["box", 238, 180, 140, 60, { c: "o" }],
        ["arrow", 368, 198, 250, 198, { c: "o" }], ["arrow", 368, 222, 250, 222, { c: "o" }],
        ["icon", "chart", 530, 198, 60, "score, AI"]
      ]
    },
    {
      say: "రెండు వైపులా తరచూ, వెంటనే మాట్లాడాలంటేనే **WebSocket**: chat, game, అందరూ కలిసి రాసే document. ముందు చిన్నదాన్ని ఎంచుకోండి; అది చాలకపోతేనే దీనికి రండి. ~~ Use a **WebSocket** when both sides must talk often and at once: chat, games, a document people edit together. Pick the simplest option first, and move to this only when that isn't enough.",
      art: [
        ["line", 26, 274, 574, 274, { c: "m", dash: 1 }],
        ["text", 26, 342, "Web\nSocket", { at: "left", c: "g", size: 28 }],
        ["icon", "browser", 196, 342, 64], ["icon", "server", 420, 342, 64],
        ["box", 238, 308, 140, 68, { c: "g", fill: 1 }],
        ["arrow", 250, 330, 366, 330, { c: "b" }], ["arrow", 366, 354, 250, 354, { c: "g" }],
        ["icon", "chat", 530, 330, 64, "chat, game"]
      ]
    }
  ],
  pts: [
    "**SSE vs WebSocket**: SSE మామూలు HTTP, `EventSource` తనంతట తాను reconnect అవుతుంది, text మాత్రమే, ఒకవైపు. WebSocket రెండు వైపులా, binary కూడా; కానీ reconnect మన పని. ~~ **SSE vs WebSocket**: SSE is plain HTTP, text only and one way, and `EventSource` reconnects by itself. WebSocket goes both ways and carries binary too, but reconnecting is our job.",
    "**Scaling కష్టం**: ప్రతి user ఒక server కి అతుక్కుని ఉంటాడు. వేరే server మీద ఉన్న సీతకి message చేరాలంటే మధ్యలో Redis లాంటి Pub/Sub కావాలి. ~~ **Scaling is harder**: each user stays tied to one server. To reach Sita on another server, you need a Pub/Sub such as Redis in between.",
    "**Security**: `wss://` వాడండి. Same-origin policy దీన్ని ఆపదు కాబట్టి server లో `Origin` చూడాలి, ప్రతి message కి permission కూడా. ~~ **Security**: use `wss://`. The same-origin policy doesn't stop it, so the server must check `Origin`, and check permission for every message.",
    "Line చచ్చిపోయినా వెంటనే తెలియదు. అందుకే అప్పుడప్పుడు ping (**heartbeat**); జవాబు రాకపోతే మూసి మళ్ళీ కలపండి. ~~ A dead line isn't noticed at once. So send a ping now and then (a **heartbeat**), and if no answer comes, close and reconnect."
  ],
  code: "let ws, tries = 0, lastId = 0;\nfunction connect() {\n  ws = new WebSocket('wss://chat.example.com');\n  ws.onopen = () => ws.send(JSON.stringify({ lastId }));\n  ws.onmessage = e => {\n    tries = 0;\n    const msg = JSON.parse(e.data);\n    lastId = msg.id;\n    show(msg);\n  };\n  ws.onclose = () => setTimeout(connect,\n    Math.min(30_000, 1000 * 2 ** tries++) * Math.random());\n}\nconnect();",
  trap: "“Real-time అంటే WebSocket” అని వెంటనే అనకండి. Notification count కి ప్రతి user తో ఒక connection తెరిచి ఉంచడం అనవసరం. ఎవరు పంపుతారు, ఎంత తరచుగా అని ముందు అడగండి. ~~ Don't answer “real-time means WebSocket” straight away. Holding a connection open for every user just to show a notification count is wasteful. First ask who sends, and how often.",
  more: [
    ["How do you authenticate a WebSocket in the browser?", "Browser `WebSocket` కి `Authorization` header పెట్టలేం. అదే site అయితే session cookie handshake తో వెళ్తుంది; server `Origin` కూడా చూడాలి. లేదా ముందు HTTP తో కొన్ని సెకన్లే పనిచేసే ఒక్కసారి ticket తీసుకుని దానితో కలపండి. ~~ The browser's `WebSocket` can't set an `Authorization` header. On the same site the session cookie goes with the handshake, and the server should check `Origin` too. Or first fetch a one-time ticket over HTTP that lives a few seconds, and connect with it."],
    ["The server restarts and every client reconnects at once. What do you do?", "అందరూ ఒకే సెకనులో వస్తే server మళ్ళీ పడిపోతుంది. ఆగే సమయం ప్రతిసారీ రెట్టింపు (**backoff**), దానికి కొంచెం random (**jitter**) కలపండి; అప్పుడు వాళ్ళు వేర్వేరు సమయాల్లో వస్తారు. ~~ If they all arrive in the same second, the server falls over again. Double the wait each time (**backoff**) and add some randomness (**jitter**), so the clients come back at different moments."]
  ]
});

TJS.board({
  id: "rest-vs-graphql", group: "concept", lv: "mid",
  q: "REST vs GraphQL APIs?",
  te: "REST, GraphQL API ల మధ్య తేడా ఏమిటి? ఏది ఎంచుకోవాలి?",
  lessons: ["fetch"],
  short: "**REST** లో ఒక్కో వస్తువుకి ఒక్కో URL, ఏం రావాలో server నిర్ణయిస్తుంది. **GraphQL** లో ఒకే URL, కావాల్సిన fields ని client రాసి అడుగుతుంది. REST సులభం, cache చేయడం తేలిక. రకరకాల screens, data చాలా చోట్ల నుండి కలపాలంటే GraphQL ఉపయోగం; కానీ caching, N+1, భద్రత మన పని అవుతాయి. ~~ In **REST**, each resource has its own URL and the server decides what comes back. In **GraphQL** there is one URL and the client writes the fields it wants. REST is simple and easy to cache. GraphQL helps when many different screens combine data from many places, but then caching, N+1 queries and query limits become your work.",
  steps: [
    {
      say: "Food court లో dosa ఒక counter, juice ఇంకోటి, biryani మూడోది. మీరే మూడు చోట్లకి తిరగాలి. **REST** ఇలా ఉంటుంది: ఒక్కో వస్తువుకి ఒక్కో URL. ~~ In a food court, dosa is at one counter, juice at another and biryani at a third. You walk to all three. **REST** is like this: each kind of thing has its own URL.",
      art: [
        ["icon", "person", 60, 205, 110],
        ["icon", "shop", 236, 70, 76, "dosa"], ["icon", "shop", 236, 200, 76, "juice"], ["icon", "shop", 236, 330, 76, "biryani"],
        ["arrow", 104, 172, 186, 84, { c: "b" }], ["arrow", 110, 205, 186, 203, { c: "b" }], ["arrow", 104, 240, 186, 322, { c: "b" }]
      ]
    },
    {
      say: "ఇంకో పద్ధతి: ఒకే చీటీ మీద మొత్తం రాసి waiter కి ఇవ్వడం. తిరిగేది ఆయన, మీకు ఒకే tray వస్తుంది. **GraphQL** ఇదే: కావాల్సింది రాసి ఒకే చోట అడగడం. ~~ The other way: write everything on one slip and give it to a waiter. He does the walking and you get one tray. That is **GraphQL**: write down what you want and ask in one place.",
      art: [
        ["line", 300, 24, 300, 396, { c: "m", dash: 1 }],
        ["icon", "person", 344, 205, 100],
        ["icon", "memo", 408, 140, 48, { c: "o" }], ["arrow", 380, 205, 432, 205, { c: "o" }],
        ["icon", "person", 466, 205, 100, "waiter", { c: "g" }],
        ["icon", "shop", 554, 70, 54], ["icon", "shop", 554, 205, 54], ["icon", "shop", 554, 330, 54],
        ["arrow", 492, 168, 530, 100, { c: "g" }], ["arrow", 498, 205, 522, 205, { c: "g" }], ["arrow", 504, 234, 532, 300, { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "Home screen కి user పేరు, చివరి order, ఈరోజు menu కావాలి. REST లో సాధారణంగా మూడు URLs, మూడు requests. ఒకటి అయ్యాకే ఇంకోటి అడగాలంటే ఇంకా ఆలస్యం. ~~ The home screen needs the user's name, the last order and today's menu. In REST that is usually three URLs and three requests. If one has to wait for another, it takes even longer.",
      art: [
        ["text", 146, 36, "REST", { c: "b", size: 32 }],
        ["icon", "phone", 146, 98, 84],
        ["arrow", 124, 146, 66, 192, { c: "b" }], ["arrow", 146, 148, 146, 192, { c: "b" }], ["arrow", 168, 146, 226, 192, { c: "b" }],
        ["box", 18, 200, 80, 48, "/user", { size: 22 }], ["box", 106, 200, 80, 48, "/orders", { size: 22 }], ["box", 194, 200, 80, 48, "/menu", { size: 22 }]
      ]
    },
    {
      say: "ఇంకో సమస్య: మీకు పేరు ఒక్కటే కావాలి, `/user` మాత్రం address, phone అన్నీ పంపుతుంది. దీన్నే **over-fetching** అంటారు. బూడిద రంగు అంతా ఎవరూ వాడనిది. ~~ Another problem: you want only the name, but `/user` also sends the address, the phone number and the rest. That is **over-fetching**. Everything in grey here goes unused.",
      art: [
        ["box", 18, 262, 80, 98, { c: "m" }], ["bar", 28, 272, 60, 14, { c: "g" }], ["squiggle", 30, 302, 56, 4, { c: "m" }],
        ["box", 106, 262, 80, 98, { c: "m" }], ["bar", 116, 272, 60, 14, { c: "g" }], ["squiggle", 118, 302, 56, 4, { c: "m" }],
        ["box", 194, 262, 80, 98, { c: "m" }], ["bar", 204, 272, 60, 14, { c: "g" }], ["squiggle", 206, 302, 56, 4, { c: "m" }],
        ["text", 146, 384, "3 requests + అదనపు data ~~ 3 requests + extra data", { c: "r", size: 24 }]
      ]
    },
    {
      say: "GraphQL లో ఒకే URL. “పేరు, order total, menu పేర్లు” అని రాసి పంపితే సరిగ్గా అవే వస్తాయి. Screen మారితే query మారుతుంది; కొత్త endpoint కోసం backend ని అడగక్కర్లేదు. ~~ GraphQL has one URL. Write “name, order total, menu titles” and exactly those come back. When the screen changes, the query changes, and you don't wait for a new backend endpoint.",
      art: [
        ["line", 298, 24, 298, 396, { c: "m", dash: 1 }],
        ["text", 444, 36, "GraphQL", { c: "g", size: 32 }],
        ["icon", "phone", 444, 98, 84],
        ["arrow", 444, 148, 444, 192, { c: "g" }],
        ["box", 374, 200, 140, 48, "/graphql", { c: "g", fill: 1 }],
        ["box", 384, 262, 120, 98, { c: "g" }],
        ["bar", 398, 276, 92, 16, { c: "g" }], ["bar", 398, 303, 92, 16, { c: "g" }], ["bar", 398, 330, 92, 16, { c: "g" }],
        ["text", 444, 384, "1 request, అడిగినంతే ~~ 1 request, just enough", { c: "g", size: 24 }]
      ]
    },
    {
      clear: true,
      say: "కానీ ఉచితం కాదు. REST లో అదే URL అయితే CDN నుండే అందరికీ. GraphQL లో ఒక్క query వెనక database కి 1 + 20 ప్రశ్నలు పడవచ్చు (**N+1**); DataLoader తో కలిపి అడగాలి. ~~ It isn't free. In REST the CDN can serve the same URL to everyone. In GraphQL, one query can turn into 1 + 20 database queries behind the scenes (**N+1**), so batch them with DataLoader.",
      art: [
        ["text", 146, 36, "REST", { c: "b", size: 32 }],
        ["icon", "phone", 50, 100, 74], ["icon", "phone", 50, 205, 74], ["icon", "phone", 50, 310, 74],
        ["icon", "cloud", 220, 200, 110, "CDN"],
        ["arrow", 82, 112, 160, 172, { c: "g" }], ["arrow", 82, 205, 156, 205, { c: "g" }], ["arrow", 82, 298, 160, 236, { c: "g" }],
        ["tick", 220, 118, 42],
        ["text", 146, 384, "URL తో cache తేలిక ~~ easy to cache by URL", { c: "g" }],
        ["line", 298, 24, 298, 396, { c: "m", dash: 1 }],
        ["text", 444, 36, "GraphQL", { c: "g", size: 32 }],
        ["icon", "phone", 340, 205, 74], ["arrow", 366, 205, 398, 205, { c: "g" }],
        ["icon", "server", 432, 205, 62],
        ["icon", "db", 548, 205, 104],
        ["arrow", 466, 169, 508, 169, { c: "r" }], ["arrow", 466, 187, 508, 187, { c: "r" }], ["arrow", 466, 205, 508, 205, { c: "r" }], ["arrow", 466, 223, 508, 223, { c: "r" }], ["arrow", 466, 241, 508, 241, { c: "r" }],
        ["text", 470, 300, "1 + 20 queries", { c: "r", size: 30 }],
        ["text", 444, 384, "DataLoader తో సరిచేయాలి ~~ fix it with DataLoader", { c: "o", size: 24 }]
      ]
    }
  ],
  pts: [
    "**Caching**: REST GET ని browser, CDN URL చూసి దాచుకుంటాయి. GraphQL సాధారణంగా POST; client cache లేదా persisted queries కావాలి. ~~ **Caching**: browsers and CDNs store REST GETs by URL. GraphQL usually uses POST, so you need a client cache or persisted queries.",
    "**భద్రత**: client ఎంత లోతైన query అయినా రాయగలడు. Depth, cost limits పెట్టండి; permission ని ప్రతి field దగ్గర చూడండి. ~~ **Safety**: a client can write a very deep query. Set depth and cost limits, and check permission at every field.",
    "**Errors**: REST లో status codes స్పష్టం. GraphQL లో కొంత data వచ్చి కొంత fail కావచ్చు; `200` వచ్చినా `errors` చూడాలి. ~~ **Errors**: REST status codes are clear. In GraphQL part of the data can fail, so check `errors` even when the status is `200`.",
    "**ఎంపిక**: చిన్న team, సాధారణ CRUD, public API అయితే REST. ఎన్నో clients, కలిసిపోయిన data అయితే GraphQL ఆలోచించండి. ~~ **Choosing**: REST for a small team, plain CRUD or a public API. Consider GraphQL for many clients and closely connected data."
  ],
  code: "// REST: three requests, fixed shapes\nconst [user, orders, menu] = await Promise.all([\n  getJSON('/api/user'),\n  getJSON('/api/orders?limit=1'),\n  getJSON('/api/menu')\n]);\n\n// GraphQL: one POST to /graphql, only these fields\nquery Home {\n  me { name }\n  orders(limit: 1) { id total }\n  menu { title price }\n}",
  trap: "“GraphQL వేగం” అనకండి. Requests తగ్గుతాయి, కానీ server పని అంతే ఉంటుంది, ఒక్కోసారి ఎక్కువ. REST లో కూడా `?fields=name` లేదా ఆ screen కోసమే ఒక endpoint (**BFF**) తో ఇదే లాభం వస్తుంది. ~~ Don't say “GraphQL is faster”. There are fewer requests, but the server does the same work and sometimes more. REST can gain the same with `?fields=name`, or with one endpoint made for that screen (a **BFF**).",
  more: [
    ["What exactly is the N+1 problem?", "20 orders తెచ్చే query ఒకటి; ప్రతి order కి customer ని తెచ్చే resolver విడిగా run అయితే ఇంకో 20. **DataLoader** ఆ 20 ids ని కలిపి ఒక్క `WHERE id IN (...)` query చేస్తుంది. ~~ One query fetches 20 orders; then the customer resolver runs once per order and makes 20 more. **DataLoader** collects those 20 ids and makes a single `WHERE id IN (...)` query."],
    ["How does an API change over time without breaking old apps?", "రెండిటిలోనూ కొత్త fields చేర్చడం సురక్షితం. తీసేయాలంటే REST లో `/v2` లాంటి కొత్త version; GraphQL లో field ని `@deprecated` అని గుర్తించి, ఎవరూ వాడట్లేదని చూశాకే తీసేస్తారు. ~~ Adding fields is safe in both. To remove one, REST usually brings out a new version such as `/v2`; in GraphQL you mark the field `@deprecated` and remove it only when nobody uses it."]
  ]
});

TJS.board({
  id: "storage-vs-cookies", group: "concept", lv: "basic",
  q: "Local Storage vs Cookies?",
  te: "Local Storage, cookies మధ్య తేడా ఏమిటి? దేనిలో ఏం పెట్టాలి?",
  lessons: ["storage", "auth-csrf", "xss"],
  short: "**Cookie** చిన్నది (~4 KB), server కి **ప్రతి request తో తానే వెళ్తుంది**; login session కి ఇదే. **localStorage** పెద్దది (~5 MB), browser లోనే ఉంటుంది, మన JavaScript తో మాత్రమే చదవాలి; theme, language లాంటి వాటికి ఇది. Session token ని `HttpOnly` cookie లో పెట్టండి, localStorage లో కాదు. ~~ A **cookie** is small (~4 KB) and **travels to the server with every request**, so it suits the login session. **localStorage** is bigger (~5 MB), stays in the browser and is read only by our JavaScript, so it suits things like theme and language. Keep session tokens in an `HttpOnly` cookie, not in localStorage.",
  steps: [
    {
      say: "ఇంట్లో almirah, జేబులో ID card. Almirah పెద్దది, కానీ బయటికి రాదు. **localStorage** అలాంటిది, సుమారు 5 MB. **Cookie** చిన్న ID card, సుమారు 4 KB. ~~ You have an almirah at home and an ID card in your pocket. The almirah is big but never leaves the house: that is **localStorage**, about 5 MB. A **cookie** is the small ID card, about 4 KB.",
      art: [
        ["box", 20, 24, 340, 350, { c: "b" }], ["text", 190, 48, "browser", { c: "b" }],
        ["box", 44, 78, 180, 270], ["line", 134, 152, 134, 346, { c: "m", id: "door" }],
        ["text", 134, 102, "localStorage"], ["text", 134, 128, "~5 MB", { c: "m", size: 22 }],
        ["icon", "cookie", 292, 124, 66, "~4 KB", { c: "o" }],
        ["icon", "server", 510, 170, 110, "server"]
      ]
    },
    {
      rub: ["door"],
      say: "బయటికి వెళ్తే ID card మీతోనే వస్తుంది. Page, image, API: ఆ site కి వెళ్ళే ప్రతి request తో browser cookie ని తానే పంపుతుంది. localStorage ని ఎప్పుడూ పంపదు. ~~ When you go out, the ID card goes with you. Page, image, API: the browser attaches the cookie to every request to that site by itself. It never sends localStorage.",
      art: [
        ["arrow", 334, 100, 446, 124, { c: "o" }], ["arrow", 338, 130, 446, 164, { c: "o" }], ["arrow", 334, 158, 446, 204, { c: "o" }],
        ["text", 410, 84, "page", { c: "o" }], ["text", 414, 216, "API", { c: "o" }],
        ["send", 334, 100, 446, 124, "id", { c: "o" }], ["send", 334, 158, 446, 204, "id", { c: "o" }],
        ["text", 134, 324, "ఇక్కడే ఉంటుంది ~~ stays here", { c: "b" }]
      ]
    },
    {
      say: "Page లోకి చెడ్డ script దూరితే (**XSS**) localStorage లోని token ని ఒక్క line తో చదివి పంపేస్తుంది. `HttpOnly` cookie కి తాళం ఉంటుంది: JavaScript దాన్ని చదవలేదు. ~~ If a bad script gets into the page (**XSS**), it reads a token from localStorage in one line and sends it away. An `HttpOnly` cookie is locked: JavaScript can't read it.",
      art: [
        ["box", 66, 180, 136, 48, "token", { c: "r", fill: 1 }],
        ["icon", "lock", 292, 206, 40, "HttpOnly", { c: "g" }],
        ["icon", "bug", 292, 298, 60, "XSS script", { c: "r" }],
        ["arrow", 254, 284, 196, 236, { c: "r" }],
        ["arrow", 328, 300, 452, 330, { c: "r" }], ["text", 510, 334, "evil.com", { c: "r" }]
      ]
    },
    {
      clear: true,
      say: "ఎంతకాలం ఉంటాయి? `sessionStorage` tab మూసేవరకు. తేదీ పెట్టని cookie browser మూసేవరకు; `Max-Age` ఉంటే ఆ సమయం వరకు. localStorage మీరు తీసేవరకు, కానీ Safari ముందే తీసేయవచ్చు. ~~ How long do they last? `sessionStorage` until the tab closes. A cookie with no date until the browser closes, or until its `Max-Age`. localStorage until you clear it, though Safari may remove it earlier.",
      art: [
        ["text", 276, 46, "tab\nమూస్తే ~~ tab\ncloses", { size: 22, c: "m" }], ["text", 368, 46, "browser\nమూస్తే ~~ browser\ncloses", { size: 22, c: "m" }],
        ["text", 460, 46, "గడువు\nతేదీ ~~ expiry\ndate", { size: 22, c: "m" }], ["text", 546, 46, "మీరు\nతీస్తే ~~ you\nclear it", { size: 22, c: "m" }],
        ["line", 276, 76, 276, 334, { c: "m", dash: 1 }], ["line", 368, 76, 368, 334, { c: "m", dash: 1 }], ["line", 460, 76, 460, 334, { c: "m", dash: 1 }],
        ["text", 26, 108, "sessionStorage", { at: "left", size: 22 }], ["bar", 176, 90, 100, 36, { c: "m" }],
        ["text", 26, 172, "cookie", { at: "left", size: 22, c: "o" }], ["bar", 176, 154, 192, 36, { c: "o" }],
        ["text", 26, 236, "+ Max-Age", { at: "left", size: 22, c: "o" }], ["bar", 176, 218, 284, 36, { c: "o" }],
        ["text", 26, 300, "localStorage", { at: "left", size: 22, c: "b" }], ["bar", 176, 282, 396, 36, { c: "b" }],
        ["icon", "warn", 46, 370, 40, { c: "r" }],
        ["text", 78, 370, "Safari: 7 రోజులు వాడకపోతే పోవచ్చు ~~ Safari: may go after 7 days of no use", { at: "left", c: "r", size: 24 }]
      ]
    },
    {
      clear: true,
      say: "కాబట్టి almirah లో పోయినా, ఎవరైనా చూసినా పర్వాలేనివే: theme, language, login కి ముందు cart. Login token, Aadhaar number లాంటివి అక్కడ వద్దు. ~~ So the almirah gets only things that are fine to lose or to be seen: theme, language, the cart before login. No login tokens and no Aadhaar numbers there.",
      art: [
        ["box", 26, 24, 220, 370, { c: "b" }], ["text", 136, 50, "localStorage", { c: "b" }],
        ["box", 50, 78, 172, 50, "theme", { c: "g", fill: 1 }], ["box", 50, 146, 172, 50, "language", { c: "g", fill: 1 }], ["box", 50, 214, 172, 50, "guest cart", { c: "g", fill: 1 }],
        ["box", 50, 306, 172, 50, "login token", { c: "r", dash: 1 }], ["cross", 136, 331, 60]
      ]
    },
    {
      say: "Session id cookie లో, మూడు కవచాలతో. **HttpOnly**: script చదవలేదు. **Secure**: HTTPS లో మాత్రమే వెళ్తుంది. **SameSite**: వేరే site నుండి వచ్చే form తో వెళ్ళదు. ~~ The session id goes in a cookie with three shields. **HttpOnly**: scripts can't read it. **Secure**: it travels only over HTTPS. **SameSite**: it doesn't go along with a form sent from another site.",
      art: [
        ["icon", "cookie", 312, 205, 80, "session id", { c: "o" }],
        ["box", 376, 50, 106, 60, "HttpOnly", { c: "g", fill: 1 }], ["icon", "bug", 550, 74, 58, "XSS", { c: "r" }], ["arrow", 520, 80, 488, 80, { c: "r" }],
        ["box", 376, 175, 106, 60, "Secure", { c: "g", fill: 1 }], ["icon", "eye", 550, 199, 58, "http", { c: "r" }], ["arrow", 520, 205, 488, 205, { c: "r" }],
        ["box", 376, 300, 106, 60, "SameSite", { c: "g", fill: 1 }], ["icon", "browser", 550, 324, 58, "CSRF", { c: "r" }], ["arrow", 520, 330, 488, 330, { c: "r" }]
      ]
    }
  ],
  pts: [
    "Cookie ప్రతి request తో వెళ్తుంది కాబట్టి **చిన్నగా ఉంచండి**. 3 KB cookie అంటే ప్రతి image request కి 3 KB అదనం. ~~ A cookie rides on every request, so **keep it small**. A 3 KB cookie adds 3 KB to every image request.",
    "`HttpOnly` token దొంగతనాన్ని ఆపుతుంది, XSS ని కాదు. Script ఆ page నుండే user పేరుతో requests పంపగలదు; XSS ని విడిగా ఆపాలి. ~~ `HttpOnly` stops the token from being stolen, but not XSS itself. The script can still send requests as the user from that page, so XSS must be prevented separately.",
    "localStorage **synchronous**, strings మాత్రమే. పెద్ద data ని అందులో రాస్తే page ఆగుతుంది; పెద్దవాటికి **IndexedDB**. ~~ localStorage is **synchronous** and stores only strings. Writing large data there freezes the page; use **IndexedDB** for big things.",
    "Cookie దానంతట అదే వెళ్తుంది కాబట్టి **CSRF** ప్రమాదం. `SameSite=Lax` చాలావరకు ఆపుతుంది; డబ్బు లాంటి పనులకి CSRF token కూడా. ~~ Because a cookie is sent automatically, **CSRF** is a risk. `SameSite=Lax` blocks most of it; add a CSRF token for things like payments."
  ],
  code: "// Browser: small preferences, always strings\nconst prefs = { theme: 'dark', lang: 'te' };\nlocalStorage.setItem('prefs', JSON.stringify(prefs));\nJSON.parse(localStorage.getItem('prefs') ?? '{}');\n\n// Server response: the session cookie\nSet-Cookie: __Host-sid=8f3a9c; Path=/; HttpOnly; Secure;\n            SameSite=Lax; Max-Age=604800",
  trap: "Size పట్టిక (4 KB, 5 MB) చెప్పి ఆపేయకండి. అసలు తేడా: cookie **తానే server కి వెళ్తుంది**, దాన్ని JavaScript నుండి దాచవచ్చు. Token ఎక్కడ, ఎందుకు అనేదే వాళ్ళు వినాలనుకునేది. ~~ Don't stop at the size table (4 KB, 5 MB). The real difference is that a cookie **goes to the server by itself** and can be hidden from JavaScript. What they want to hear is where the token goes, and why.",
  more: [
    ["Then where do you keep a JWT in a single-page app?", "వీలైతే `HttpOnly` cookie లోనే. Access token తప్పనిసరిగా JavaScript కి కావాలంటే, తక్కువ సమయం ఉండేదాన్ని memory లో (ఒక variable లో) ఉంచి, refresh token ని `HttpOnly` cookie లో పెట్టండి. ~~ In an `HttpOnly` cookie if you can. If JavaScript really needs the access token, keep a short-lived one in memory (a variable) and put the refresh token in an `HttpOnly` cookie."],
    ["How do two open tabs learn that the user changed the theme?", "ఒక tab localStorage మారిస్తే, అదే site ఉన్న **మిగతా** tabs లో `storage` event వస్తుంది; మార్చిన tab లో రాదు. `BroadcastChannel` తో కూడా చెప్పవచ్చు. Logout ని అన్ని tabs కి చెప్పడానికీ ఇదే దారి. ~~ When one tab changes localStorage, a `storage` event fires in the **other** tabs of that site, not in the tab that made the change. `BroadcastChannel` works too. The same way, you can tell every tab about a logout."]
  ]
});

TJS.board({
  id: "authn-vs-authz", group: "concept", lv: "basic",
  q: "Authentication vs Authorization?",
  te: "Authentication, Authorization మధ్య తేడా ఏమిటి?",
  lessons: ["auth-csrf", "server-security"],
  short: "**Authentication**: “నువ్వు ఎవరు?” Password, OTP, passkey తో నిరూపించడం; తప్పితే `401`. **Authorization**: “నీకు ఇది చేసే అనుమతి ఉందా?”; లేకపోతే `403`. మొదటిది login లో ఒకసారి; రెండోది **ప్రతి request కి, server లో**, ఆ వస్తువు ఎవరిదో చూసి. ~~ **Authentication** asks “who are you?”. You prove it with a password, an OTP or a passkey; if that fails, `401`. **Authorization** asks “may you do this?”; if not, `403`. The first happens once, at login. The second happens **on every request, on the server**, by checking whose data it is.",
  steps: [
    {
      say: "Hotel కి వెళ్ళగానే reception లో Aadhaar అడుగుతారు. Photo, పేరు చూసి “అవును, ఈయన రవినే” అని నిర్ధారిస్తారు. ఇది **authentication**: మీరెవరో నిరూపించడం. ~~ When you reach a hotel, the reception asks for your Aadhaar. They check the photo and the name and agree: “yes, this is Ravi”. That is **authentication**: proving who you are.",
      art: [
        ["text", 412, 40, "మీరు ఎవరు? ~~ Who are you?", { c: "b", size: 30 }],
        ["icon", "person", 70, 120, 120],
        ["box", 136, 76, 122, 88, { c: "b" }], ["icon", "person", 164, 118, 44, { c: "b" }], ["squiggle", 192, 102, 54, 3, { c: "b" }],
        ["arrow", 268, 120, 330, 120, { c: "b" }],
        ["box", 340, 72, 144, 96, "Reception"], ["tick", 536, 116, 52]
      ]
    },
    {
      say: "తర్వాత ఒక key card ఇస్తారు. అది 204 గదినే తెరుస్తుంది; 203, 205 తెరవదు. మీరెవరో అందరికీ తెలుసు, అయినా అన్ని గదులూ మీవి కావు. ఇది **authorization**. ~~ Then they give you a key card. It opens room 204, but not 203 or 205. Everyone knows who you are, and still not every room is yours. That is **authorization**.",
      art: [
        ["text", 370, 214, "ఏ గది తెరవవచ్చు? ~~ Which room may you open?", { c: "g", size: 30 }],
        ["icon", "key", 74, 312, 84, "key card", { c: "g" }],
        ["box", 176, 250, 108, 144, "203", { at: "top", c: "m" }], ["cross", 230, 338, 40],
        ["box", 316, 250, 108, 144, "204", { at: "top", c: "g", fill: 1 }], ["tick", 370, 338, 48],
        ["box", 456, 250, 108, 144, "205", { at: "top", c: "m" }], ["cross", 510, 338, 40]
      ]
    },
    {
      clear: true,
      say: "App లో కూడా ఇదే వరుస. రవి OTP లేదా passkey తో login అవుతాడు. Server నమ్మి ఒక session cookie ఇస్తుంది. ఇకపై ప్రతి request “నేను రవి” అని చెబుతుంది. ~~ An app follows the same order. Ravi logs in with an OTP or a passkey. The server believes him and gives him a session cookie. From now on, every request says “I am Ravi”.",
      art: [
        ["icon", "person", 60, 92, 100, "Ravi"],
        ["arrow", 108, 92, 246, 92, { c: "b" }], ["text", 175, 68, "OTP / passkey", { c: "b", size: 22 }],
        ["box", 256, 48, 130, 88, "Server", { c: "b", fill: 1 }],
        ["arrow", 394, 92, 470, 92, { c: "g" }],
        ["icon", "cookie", 520, 86, 78, "session", { c: "g" }]
      ]
    },
    {
      say: "ఇప్పుడు రవి URL లో 70 ని 71 గా మారుస్తాడు. అది సీత order. “Login అయ్యాడుగా” అని ఇచ్చేస్తే data లీకే. ఆ order **ఎవరిది** అని server చూడాలి. ~~ Now Ravi changes 70 to 71 in the URL. That order is Sita's. If the server thinks “he's logged in, fine” and sends it, that is a data leak. It must check **whose** order it is.",
      art: [
        ["box", 26, 186, 200, 54, "/orders/70", { c: "g" }], ["arrow", 234, 213, 306, 213, { c: "g" }],
        ["box", 316, 186, 170, 54, "రవి order ~~ Ravi's order", { c: "g", fill: 1 }], ["tick", 536, 211, 40],
        ["box", 26, 272, 200, 54, "/orders/71", { c: "r" }], ["arrow", 234, 299, 306, 299, { c: "r" }],
        ["box", 316, 272, 170, 54, "సీత order ~~ Sita's order", { c: "r", fill: 1 }], ["cross", 536, 299, 40],
        ["text", 300, 372, "Login అయ్యాడు, కానీ ఇది అతనిది కాదు ~~ He is logged in, but this isn't his", { c: "r", size: 28 }]
      ]
    },
    {
      clear: true,
      say: "Server లో ప్రతి request కి రెండు గేట్లు. మొదటి గేటు: session సరైనదేనా? కాకపోతే **401**: “ముందు login అవ్వండి”. పేరు Unauthorized అయినా, దాని అర్థం “మీరెవరో తెలియదు”. ~~ On the server every request meets two gates. The first: is the session valid? If not, **401**, “please log in first”. The status is named Unauthorized, but it means “I don't know who you are”.",
      art: [
        ["text", 200, 40, "Authentication", { c: "b", size: 28 }],
        ["arrow", 24, 160, 132, 160, "request"],
        ["box", 142, 66, 116, 188, "ఎవరు? ~~ Who?", { c: "b", fill: 1, size: 28 }],
        ["arrow", 200, 262, 200, 316, { c: "r" }],
        ["text", 200, 342, "401", { c: "r", size: 38 }], ["text", 200, 382, "ముందు login ~~ log in first", { c: "r", size: 24 }]
      ]
    },
    {
      say: "రెండో గేటు: ఈ user ఈ పని చేయవచ్చా? లేకపోతే **403**. మళ్ళీ login అయినా ఫలితం మారదు. రెండూ దాటితేనే data. Button దాచడం అలంకారం; కాపలా server దే. ~~ The second gate: may this user do this? If not, **403**, and logging in again won't change it. Only past both gates is the data. Hiding a button is decoration; the server is the guard.",
      art: [
        ["text", 412, 40, "Authorization", { c: "o", size: 28 }],
        ["arrow", 266, 160, 344, 160, { c: "g" }],
        ["box", 354, 66, 116, 188, "అనుమతి\nఉందా? ~~ Allowed?", { c: "o", fill: 1 }],
        ["arrow", 412, 262, 412, 316, { c: "r" }],
        ["text", 412, 342, "403", { c: "r", size: 38 }], ["text", 412, 382, "అనుమతి లేదు ~~ not allowed", { c: "r", size: 24 }],
        ["arrow", 478, 160, 512, 160, { c: "g" }], ["icon", "db", 548, 160, 72, "data", { c: "g" }]
      ]
    }
  ],
  pts: [
    "**401**: ఎవరో తెలియదు, login page కి పంపండి. **403**: ఎవరో తెలుసు, అనుమతి లేదు; login కి పంపితే user చుట్టూ తిరుగుతూనే ఉంటాడు. ~~ **401**: we don't know who it is, so send them to login. **403**: we know them, but they aren't allowed; sending them to login just puts them in a loop.",
    "**RBAC** (role చూసి: admin, staff) సులభం, కానీ “తన order మాత్రమే” అని చెప్పలేదు. దానికి **ownership** తనిఖీ విడిగా కావాలి. ~~ **RBAC** (by role: admin, staff) is simple, but it can't say “only their own order”. For that you need a separate **ownership** check.",
    "Frontend లో role చూసి button దాచడం UX కోసం. DevTools, curl తో ఎవరైనా API ని నేరుగా పిలవగలరు. ~~ Hiding a button by role in the frontend is for UX. Anyone can call the API directly with DevTools or curl.",
    "Default “వద్దు” గా ఉంచండి: కొత్త route కి rule రాయడం మర్చిపోతే అది మూసి ఉండాలి, తెరిచి కాదు. ~~ Make “no” the default: if someone forgets to write a rule for a new route, it should stay closed, not open."
  ],
  code: "app.get('/api/orders/:id', async (req, res) => {\n  const user = await getSessionUser(req);\n  if (!user) return res.status(401).end();\n\n  const order = await db.orders.find(req.params.id);\n  if (!order) return res.status(404).end();\n\n  const allowed = order.userId === user.id\n    || user.role === 'support';\n  if (!allowed) return res.status(403).end();\n\n  res.json(order);\n});",
  trap: "“Login ఉంటే చాలు” లేదా “admin button దాచేశాం” అనడం. Data లీక్ అయ్యేది సాధారణంగా login అయిన user వేరేవాళ్ళ id పెట్టినప్పుడే (**broken access control**). ప్రతి API లో ownership చూడండి. ~~ Saying “they are logged in, so it's fine” or “we hid the admin button”. Leaks often come from a logged-in user typing someone else's id (**broken access control**). Check ownership in every API.",
  more: [
    ["Is OAuth authentication or authorization?", "OAuth 2.0 **authorization**: “ఈ app నా calendar చూడవచ్చు” అని అనుమతి ఇవ్వడం. “Google తో login” కి దాని పైన **OpenID Connect** ఉంటుంది; అది user ఎవరో చెప్పే ID token ఇస్తుంది. ~~ OAuth 2.0 is **authorization**: giving an app permission to, say, read my calendar. “Sign in with Google” adds **OpenID Connect** on top, which gives an ID token saying who the user is."],
    ["The role is inside the JWT. The admin is removed today. What happens?", "Token గడువు ముగిసేవరకు పాత role పనిచేస్తూనే ఉంటుంది. అందుకే access token సమయం తక్కువ ఉంచండి, ముఖ్యమైన పనులకి role ని database లో చూడండి, లేదా server లో రద్దు చేయగల session వాడండి. ~~ The old role keeps working until the token expires. So keep access tokens short-lived, check the role in the database for sensitive actions, or use server sessions that you can cancel."]
  ]
});

TJS.board({
  id: "bundle-size", group: "concept", lv: "mid",
  q: "How do you reduce bundle size?",
  te: "Bundle size ని ఎలా తగ్గిస్తారు?",
  lessons: ["modules", "load-performance"],
  short: "ముందు **కొలవండి**: bundle analyzer లో ఏది పెద్దదో చూడండి. తర్వాత వరుసగా: వాడనిది తీసేయడం (చిన్న library, named import, tree shaking), అన్ని pages కి అక్కర్లేనిది విడగొట్టడం (**code splitting**), మిగిలినదాన్ని Brotli తో పంపడం. చివరగా CI లో **budget** పెట్టండి; లేకపోతే మళ్ళీ పెరుగుతుంది. ~~ **Measure** first: a bundle analyzer shows what is big. Then, in order: remove what you don't use (smaller libraries, named imports, tree shaking), split off what most pages don't need (**code splitting**), and send the rest with Brotli. Last, put a **budget** in CI, or it will grow back.",
  steps: [
    {
      say: "రెండు రోజుల ఊరికి mixer, TV, దుప్పట్లు కూడా సర్దుకుని బయల్దేరితే ఎలా ఉంటుంది? మనం వాడేది బట్టలే. చాలా JavaScript bundles ఇలాగే ఉంటాయి. ~~ Imagine a two-day trip with the mixer, the TV and all the blankets packed in. All you will use is the clothes. Many JavaScript bundles look just like that.",
      art: [
        ["icon", "person", 80, 200, 130],
        ["box", 268, 36, 86, 34], ["box", 170, 70, 282, 240],
        ["box", 186, 86, 118, 60, "mixer", { c: "r" }], ["box", 318, 86, 118, 60, "TV", { c: "r" }],
        ["box", 186, 158, 250, 60, "దుప్పట్లు ~~ blankets", { c: "r" }],
        ["box", 186, 232, 250, 60, "బట్టలు ~~ clothes", { c: "g", fill: 1 }],
        ["icon", "train", 522, 200, 110],
        ["text", 300, 356, "2 రోజుల ఊరికి ఇంత బరువా? ~~ All this for a 2-day trip?", { c: "r", size: 30 }]
      ]
    },
    {
      clear: true,
      say: "మొదటి పని ఊహించడం కాదు, **చూడటం**. Bundle analyzer ఇలాంటి పటం ఇస్తుంది: పెద్ద box అంటే ఎక్కువ బరువు. ఈ ఉదాహరణలో మన సొంత code చిన్న ముక్కే. ~~ The first job is to **look**, not to guess. A bundle analyzer draws a map like this: the bigger the box, the more it weighs. In this example our own code is a small part.",
      art: [
        ["text", 26, 34, "main.js · 900 KB", { at: "left", c: "r", size: 28, id: "big" }],
        ["box", 26, 56, 237, 241, "editor\n320 KB", { c: "r", fill: 1, id: "big" }],
        ["box", 26, 303, 237, 53, "lodash · 70 KB", { c: "o", fill: 1, id: "lo" }],
        ["box", 269, 56, 207, 185, "charts\n220 KB", { c: "r", fill: 1, id: "big" }],
        ["box", 269, 247, 207, 109, "framework\n130 KB", { c: "m" }],
        ["box", 482, 56, 94, 300, "మన\ncode\n160 ~~ our\ncode\n160", { c: "b", fill: 1 }],
        ["icon", "search", 548, 384, 34, { c: "b" }], ["text", 524, 384, "పెద్ద box = పెద్ద బరువు ~~ bigger box = more weight", { at: "right", c: "b" }]
      ]
    },
    {
      rub: ["lo"],
      say: "`debounce` ఒక్కటి కోసం lodash మొత్తం వచ్చింది. `lodash-es` నుండి పేరుతో import చేస్తే, వాడనిదాన్ని bundler వదిలేస్తుంది: ఇదే **tree shaking**. అది ES modules తోనే బాగా పనిచేస్తుంది. ~~ All of lodash came along for one `debounce`. Import it by name from `lodash-es` and the bundler leaves out the rest: that is **tree shaking**. It works well only with ES modules.",
      art: [
        ["box", 26, 303, 237, 53, { c: "m", dash: 1 }],
        ["bar", 34, 312, 18, 36, { c: "g" }], ["text", 62, 330, "debounce మాత్రమే ~~ only debounce", { at: "left", c: "g" }]
      ]
    },
    {
      rub: ["big"],
      say: "Editor, charts అవసరమే, కానీ అందరికీ కాదు. `import()` తో విడగొట్టండి: Edit నొక్కినప్పుడే editor, Reports page కి వెళ్తేనే charts. ఇది **code splitting**. ~~ The editor and the charts are needed, but not by everyone. Split them off with `import()`: load the editor when Edit is clicked, and the charts when someone opens Reports. That is **code splitting**.",
      art: [
        ["text", 26, 34, "main.js · 290 KB", { at: "left", c: "g", size: 28 }],
        ["box", 26, 56, 237, 241, { c: "g", dash: 1 }], ["icon", "file", 144, 130, 70, "editor.js", { c: "g" }],
        ["text", 144, 240, "Edit నొక్కితే ~~ on Edit click", { c: "g" }],
        ["box", 269, 56, 207, 185, { c: "g", dash: 1 }], ["icon", "file", 372, 112, 62, "charts.js", { c: "g" }],
        ["text", 372, 206, "Reports లోనే ~~ Reports only", { c: "g" }]
      ]
    },
    {
      clear: true,
      say: "900 KB కాస్తా 290 KB అయింది. Brotli తో network మీద వెళ్ళేది ఇంకా తక్కువ. కానీ phone విప్పి, చదివి, నడపాల్సింది 290 KB నే. అందుకే code తగ్గించడమే ముఖ్యం. ~~ 900 KB is now 290 KB. With Brotli even less travels over the network. But the phone still has to unpack, parse and run all 290 KB, so cutting code matters most.",
      art: [
        ["text", 26, 36, "ముందు ~~ before", { at: "left", c: "r" }], ["bar", 26, 54, 540, 42, "900 KB", { c: "r" }],
        ["text", 26, 120, "తర్వాత ~~ after", { at: "left", c: "g" }], ["bar", 26, 142, 174, 42, "290 KB", { c: "g" }],
        ["icon", "phone", 250, 163, 48], ["text", 280, 163, "ఇదంతా నడపాలి ~~ has to run all of it", { at: "left" }],
        ["text", 26, 212, "network మీద (Brotli) ~~ on the network (Brotli)", { at: "left", c: "b" }], ["bar", 26, 230, 54, 42, { c: "b" }], ["text", 92, 251, "~90 KB", { at: "left", c: "b" }]
      ]
    },
    {
      say: "ఆర్నెల్ల తర్వాత మళ్ళీ 900 అవ్వకుండా ఎలా? CI లో **budget** పెట్టండి: 300 KB దాటితే merge ఆగుతుంది. పెంచాలంటే team లో ఎవరో కారణం చెప్పాల్సిందే. ~~ How do you stop it from reaching 900 again in six months? Put a **budget** in CI: above 300 KB, the merge stops. To raise it, someone on the team has to give a reason.",
      art: [
        ["line", 26, 290, 574, 290, { c: "m", dash: 1 }],
        ["box", 26, 320, 146, 64, "PR\n+200 KB", { c: "r" }],
        ["arrow", 180, 352, 224, 352],
        ["box", 232, 320, 160, 64, "CI budget\n300 KB", { c: "o", fill: 1 }],
        ["arrow", 400, 352, 438, 352, { c: "r" }], ["cross", 462, 352, 34],
        ["text", 534, 352, "merge\nఆగింది ~~ merge\nblocked", { c: "r", size: 24 }]
      ]
    }
  ],
  pts: [
    "**కొలవడం**: `rollup-plugin-visualizer`, `webpack-bundle-analyzer`. DevTools **Coverage** tab మొదటి page లో వాడని code ఎంతో చూపిస్తుంది. ~~ **Measure**: `rollup-plugin-visualizer`, `webpack-bundle-analyzer`. The **Coverage** tab in DevTools shows how much code the first page doesn't use.",
    "**Splitting ఎక్కువైతే నష్టం**: ఒక chunk ఇంకోదాన్ని, అది మరోదాన్ని పిలిస్తే వరుస ఆలస్యం. Route వారీగా మొదలుపెట్టండి, దగ్గర్లో అవసరమయ్యేవి ముందే `preload` చేయండి. ~~ **Too much splitting hurts**: when one chunk asks for another and that one for a third, the delays add up. Start by route, and preload what will be needed soon.",
    "Library కి ముందు platform ని చూడండి: dates కి `Intl`, copy కి `structuredClone`, HTTP కి `fetch`. ~~ Look at the platform before a library: `Intl` for dates, `structuredClone` for copies, `fetch` for HTTP.",
    "Libraries ని విడి chunk గా, పేరులో hash తో ఉంచండి. మన code మారినా వాటిని browser మళ్ళీ download చేయదు. ~~ Keep libraries in a separate chunk with a hash in its name. When our code changes, the browser doesn't download them again."
  ],
  code: "// Before: all of lodash, the editor for everyone\nimport _ from 'lodash';\nimport { openEditor } from './editor.js';\n\n// After: one function, the editor on demand\nimport { debounce } from 'lodash-es';\n\neditBtn.addEventListener('click', async () => {\n  const { openEditor } = await import('./editor.js');\n  openEditor(post);\n});",
  trap: "“Minify, gzip చేస్తాం” అని ఆపేయకండి. Build tools అవి ఎలాగూ చేస్తాయి; అనవసరమైన code అలాగే ఉంటుంది, phone దాన్ని నడపాల్సిందే. కొలిచి, తీసేసి, విడగొట్టి, budget పెట్టాం అని చెప్పండి. ~~ Don't stop at “we minify and gzip”. The build and the server usually do that anyway; the unneeded code is still there and the phone still runs it. Say that you measure, remove, split and set a budget.",
  more: [
    ["You used a named import but the library didn't get smaller. Why?", "ఆ library **CommonJS** అయి ఉండవచ్చు; `require` ఏది వాడుతుందో build ముందే చెప్పలేదు. లేదా దాని files import అవగానే పని చేస్తాయి (side effects), కాబట్టి bundler భయపడి ఉంచేస్తుంది. ESM version వెతకండి; మన package అయితే `sideEffects: false` నిజమైతేనే పెట్టండి. ~~ It may be **CommonJS**, where `require` doesn't tell the build ahead of time what is used. Or its files do work on import (side effects), so the bundler keeps them to be safe. Look for an ESM version; in your own package, set `sideEffects: false` only if it is true."],
    ["After a deploy, some users see “failed to fetch dynamically imported module”. Why?", "వాళ్ళ tab లో పాత page ఉంది; అది అడిగే పాత hash పేరున్న chunk server లో ఇప్పుడు లేదు. పాత files ని కొన్ని రోజులు ఉంచండి, ఆ error వస్తే page ని ఒకసారి reload చేయమనండి. ~~ Their tab still has the old page, and the chunk it asks for, with the old hash, is gone from the server. Keep old files for some days, and on that error offer to reload the page once."]
  ]
});
