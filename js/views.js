(function () {
  var T = window.TJS, _ = T.s, P = T.p, view = document.getElementById("view"), mounted = [];
  var KIND, top = document.getElementById("top"), dlg = document.getElementById("search");
  function kinds() {
    return {
    concept: _("భావన"), how: _("ఎలా పనిచేస్తుంది"), example: _("ఉదాహరణ"), real: "Real world",
    trade: _("ఏది ఎప్పుడు"), pitfall: _("జాగ్రత్తలు"), lab: _("Lab · మీరే చేసి చూడండి"),
    quiz: "Quiz", qa: _("Interview ప్రశ్నలు")
    };
  }
  var f = T.fmt, e = T.esc;
  function phases() { return T.local("@phases", T.phases); }
  function lv(l) { return T.levels[l.lv || l.phase.level]; }
  function chip(l) { var x = lv(l); return '<span class="chip ' + x.c + '">' + _(x.te) + "</span>"; }
  function href(l, s) { return "#/lesson/" + l.id + (s ? "/" + (s + 1) : ""); }
  function clear() { mounted.forEach(function (m) { m.stop && m.stop(); }); mounted = []; }

  // ---------- header ----------
  var LANG = [["te", "తెలుగు", "తె"], ["en", "English", "EN"], ["both", "తెలుగు + English", "తె+EN"]];
  function chrome() {
  KIND = kinds();
  top.innerHTML =
    '<div class="bar-in"><a class="brand" href="#/"><span class="logo" aria-hidden="true">JS</span><span>' + _("తెలుగులో") + '</span></a>' +
    '<nav aria-label="' + _("ముఖ్య menu") + '"><a href="#/roadmap" data-n="roadmap">Roadmap</a><a href="#/questions" data-n="questions">' + _("ప్రశ్నలు") + '</a><a href="#/whiteboard" data-n="whiteboard">Whiteboard</a>' +
    '<a href="#/playground" data-n="playground">Playground</a><a href="#/glossary" data-n="glossary">' + _("పదకోశం") + '</a></nav>' +
    '<div class="tools"><button class="btn sm ghost" id="open-search" aria-label="' + _("వెతకండి") + '"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8.5 3a5.5 5.5 0 1 0 .01 0M12.7 12.7L17 17"/></svg><span>' + _("వెతకండి") + ' <kbd>Ctrl K</kbd></span></button>' +
    '<div class="lang" role="group" aria-label="భాష · Language">' + LANG.map(function (l) {
      return '<button data-lang="' + l[0] + '" aria-pressed="' + (T.lang === l[0]) + '" aria-label="' + l[1] + '"><span class="full">' + l[1] + '</span><span class="abbr">' + l[2] + "</span></button>";
    }).join("") + "</div>" +
    '<button class="btn sm ghost" id="theme" aria-label="' + _("Light / dark theme మార్చండి") + '">◐</button></div></div><div class="ikat" aria-hidden="true"></div>';
  document.getElementById("theme").onclick = function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    T.save("theme", root.dataset.theme);
  };
  top.querySelectorAll("[data-lang]").forEach(function (b) {
    b.onclick = function () {
      var y = window.scrollY, l = b.dataset.lang;
      if (l === T.lang) return;
      T.setLang(l); T.save("lang", l);
      chrome(); route(true);
      window.scrollTo(0, y);
      top.querySelector('[data-lang="' + l + '"]').focus();
    };
  });
  document.querySelector(".skip").textContent = _("ముఖ్య విషయానికి వెళ్ళండి");
  document.getElementById("open-search").onclick = openSearch;
  dlg.setAttribute("aria-label", _("వెతకండి"));
  searchBox();
  }

  // ---------- home ----------
  var PUZZLE = {
    code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve()\n  .then(() => console.log('C'));\nconsole.log('D');",
    opts: ["A B C D", "A D B C", "A D C B", "A C D B"], ans: 2
  };
  function home(toRoadmap) {
    var all = T.order(), done = all.filter(function (l) { return T.isDone(l.id); });
    var next = all.filter(function (l) { return !T.isDone(l.id); })[0] || all[0];
    var mins = all.reduce(function (s, l) { return s + l.min; }, 0);
    document.title = _("JavaScript తెలుగులో · బొమ్మలతో, step by step");
    view.innerHTML =
      '<main id="main" class="home"><section class="hero"><div class="hero-text">' +
      '<h1 tabindex="-1">' + _("JavaScript ని బట్టీ పట్టకండి.") + '<br><em>' + _("అర్థం చేసుకోండి.") + '</em></h1>' +
      "<p>" + f(P("AI క్షణాల్లో code రాసి ఇస్తుంది. కానీ ఆ code సరైనదేనా, ఎందుకు పనిచేస్తుంది, ఎప్పుడు పగిలిపోతుంది అనేది మీకే తెలియాలి. ") +
      P("ఇక్కడ ప్రతి concept ని animation తో, మన రోజువారీ apps ఉదాహరణలతో, తెలుగులో నేర్చుకోండి.")) + "</p>" +
      '<div class="row"><a class="btn big" href="' + href(next) + '">' + (done.length ? _("కొనసాగించండి: ") + e(next.t) : _("మొదటి lesson మొదలుపెట్టండి")) + "</a>" +
      '<a class="btn big ghost" href="#/roadmap">' + _("Roadmap చూడండి") + '</a></div></div>' +
      '<div class="puzzle"><h2>' + _("ఈ code ఏ order లో print చేస్తుంది?") + '</h2>' + T.codeHtml(PUZZLE.code) +
      '<div class="opts">' + PUZZLE.opts.map(function (o, i) { return '<button class="opt mono" data-o="' + i + '">' + o + "</button>"; }).join("") +
      '</div><div class="explain" aria-live="polite"></div></div></section>' +
      '<section class="starts" aria-labelledby="st"><h2 id="st">' + _("మీరు ఎక్కడి నుండి మొదలుపెట్టాలి?") + '</h2><div class="start-grid">' +
      startCard(_("JavaScript కొత్త"), P("మొదటి lesson నుండి వరుసగా వెళ్ళండి. రోజుకు 2 lessons చేస్తే సుమారు 4 వారాలు."), "how-js-runs", all) +
      startCard(_("Basics తెలుసు"), P("Hoisting, closures, `this` నుండి మొదలుపెట్టండి. ఇక్కడే నిజమైన తికమక ఉంటుంది."), "hoisting", all) +
      startCard(_("Interview దగ్గర్లో ఉంది"), P("ప్రశ్నల bank లో random ప్రశ్నలు practice చేయండి. తెలియనిది వస్తే, ఆ lesson కి వెళ్ళండి."), null, all) +
      "</div></section>" + teaser() +
      '<section id="roadmap" class="roadmap" aria-labelledby="rm"><div class="rm-head"><div><h2 id="rm" tabindex="-1">' + _("Roadmap: basics నుండి advanced వరకు") + '</h2>' +
      "<p>" + phases().length + _(" దశలు, ") + all.length + " lessons, " + T.questions().length + _(" interview ప్రశ్నలు. మొత్తం సుమారు ") + Math.round(mins / 60) + _(" గంటల చదువు.") + "</p></div>" +
      '<div class="total"><b>' + done.length + " / " + all.length + '</b><span>' + _("పూర్తయ్యాయి") + '</span><div class="bar"><i style="width:' + (done.length / all.length) * 100 + '%"></i></div></div></div>' +
      '<ol class="track">' + phases().map(function (p, pi) {
        var ls = all.filter(function (l) { return l.pi === pi; });
        var d = ls.filter(function (l) { return T.isDone(l.id); }).length;
        return '<li class="phase ' + T.levels[p.level].c + (d === ls.length ? " full" : "") + '"><span class="stop" aria-hidden="true">' + (d === ls.length ? "✓" : pi + 1) + "</span>" +
          '<div class="ph-head"><h3>' + e(p.t) + '</h3><span class="chip ' + T.levels[p.level].c + '">' + _(T.levels[p.level].te) + '</span><span class="muted">' + d + " / " + ls.length + "</span></div>" +
          "<p>" + f(p.d) + '</p><ol class="lrows">' + ls.map(function (l) {
            return '<li><a href="' + href(l) + '" class="' + (T.isDone(l.id) ? "done" : "") + '"><span class="no">' + (T.isDone(l.id) ? "✓" : l.n) + "</span><span><b>" + e(l.t) + "</b><small>" + f(l.te) + "</small></span><span class=\"min\">" + l.min + _(" ని") + "</span></a></li>";
          }).join("") + '</ol><dl class="after"><div><dt>' + _("దీని తర్వాత") + '</dt><dd>' + f(p.can) + "</dd></div><div><dt>" + _("మీ project") + "</dt><dd>" + f(p.project) + "</dd></div></dl></li>";
      }).join("") + "</ol></section>" + footer() + "</main>";

    var box = view.querySelector(".puzzle");
    box.querySelectorAll(".opt").forEach(function (b, i, bs) {
      b.onclick = function () {
        bs.forEach(function (x, j) { x.disabled = true; if (j === PUZZLE.ans) x.classList.add("right"); else if (j === i) x.classList.add("wrong"); });
        box.querySelector(".explain").innerHTML = "<p>" + (i === PUZZLE.ans ? "<strong>" + _("సరైనది.") + "</strong> " : "<strong>" + _("జవాబు A D C B.") + "</strong> ") +
          f(P("`setTimeout` కి 0 ఇచ్చినా అది వరుసలో వేచి ఉండాలి. Promise callback కి ప్రత్యేకమైన VIP వరుస ఉంటుంది.")) + ' <a href="#/lesson/event-loop/2">' + _("ఎందుకో animation లో చూడండి") + '</a></p>';
      };
    });
    if (toRoadmap) {
      var road = document.getElementById("roadmap");
      road.scrollIntoView();
      // Late fonts change the height of everything above the roadmap.
      document.fonts.ready.then(function () { if (road.isConnected) road.scrollIntoView(); });
    }
  }
  function startCard(t, d, id, all) {
    var l = all.filter(function (x) { return x.id === id; })[0];
    return '<a class="start" href="' + (l ? href(l) : "#/questions") + '"><b>' + t + "</b><span>" + f(d) + "</span></a>";
  }
  function footer() {
    return '<footer class="foot"><p>' + f(P("Topics list: NamasteDev “JavaScript Interview Questions Guide”. వివరణలు, ఉదాహరణలు, animations అన్నీ ఈ course కోసం కొత్తగా రాసినవి. ") +
      P("App పేర్లు అర్థం కావడానికి ఇచ్చిన ఉదాహరణలు మాత్రమే; ఆ companies లోపలి code గురించి కాదు. మీ progress మీ browser లోనే save అవుతుంది.")) + "</p></footer>";
  }

  // ---------- lesson ----------
  var cur = null, step = 0, answers = {};
  function pages(l) {
    return l.steps.concat(l.quiz ? [{ k: "quiz", t: P("మీకు ఎంత అర్థమైంది?") }] : [], l.qa ? [{ k: "qa", t: P("Interview లో ఇలా అడుగుతారు") }] : []);
  }
  function lesson(id, s) {
    var all = T.order(), l = all.filter(function (x) { return x.id === id; })[0];
    if (!l) return missing();
    if (!cur || cur.id !== id) answers = {};
    cur = l;
    var ps = pages(l);
    step = Math.max(0, Math.min(ps.length - 1, (s || 1) - 1));
    var p = ps[step], last = step === ps.length - 1, nxt = all[l.n], prv = all[l.n - 2];
    T.save("last", id);
    document.title = T.one(l.t) + _(" · JavaScript తెలుగులో");
    var media = p.viz || p.lab;
    view.innerHTML =
      '<div class="shell' + (T.load("side", true) ? "" : " wide") + '"><aside class="side" id="side" aria-label="Lessons">' + sidebar(all, l) + "</aside>" +
      '<main id="main" class="lesson"><div class="l-head"><div><p class="crumb"><button class="btn sm ghost" id="menu" aria-controls="side">☰ Lessons</button>' +
      '<a href="#/roadmap">' + _("దశ ") + (l.pi + 1) + ": " + e(l.phase.t) + "</a><span>Lesson " + l.n + " / " + all.length + "</span>" + chip(l) + "<span>" + l.min + _(" నిమిషాలు") + "</span></p>" +
      "<h1>" + f(l.t) + '</h1><p class="tag">' + f(l.te) + "</p></div></div>" +
      '<nav class="steps" aria-label="Lesson steps"><ol>' + ps.map(function (x, i) {
        return '<li><a href="' + href(l, i) + '"' + (i === step ? ' aria-current="step"' : "") + '><span>' + (i + 1) + "</span>" + (x.k === "quiz" || x.k === "qa" || x.k === "lab" ? KIND[x.k].split(" ·")[0] : f(T.one(x.t))) + "</a></li>";
      }).join("") + "</ol></nav>" +
      '<article class="page' + (media ? " two" : "") + '"><div class="text"><p class="kind">' + KIND[p.k || "concept"] + '</p><h2 tabindex="-1">' + f(p.t) + "</h2>" +
      (p.k === "quiz" ? quizHtml(l) : p.k === "qa" ? qaHtml(l) : textHtml(p)) + "</div>" +
      (media ? '<div class="media"><div id="viz"></div></div>' : "") + "</article>" +
      '<div class="pager">' + (step ? '<a class="btn ghost" id="prev" href="' + href(l, step - 1) + '">' + _("‹ వెనుకకు") + '</a>'
        : prv ? '<a class="btn ghost" id="prev" href="' + href(prv) + '">‹ ' + e(prv.t) + "</a>" : "<span></span>") +
      (last ? '<button class="btn" id="finish">' + _("✓ పూర్తి చేసి, ") + (nxt ? _("తరువాత: ") + e(nxt.t) : _("roadmap కి వెళ్ళండి")) + "</button>"
        : '<a class="btn" id="next" href="' + href(l, step + 1) + '">' + _("తరువాత ›") + '</a>') + "</div></main></div>";

    if (p.viz) mounted.push(T.mountViz(document.getElementById("viz"), p.viz));
    if (p.lab) mounted.push(T.labs[p.lab](document.getElementById("viz")) || {});
    if (p.k === "quiz") bindQuiz(l);
    view.querySelectorAll("[data-run]").forEach(function (b) {
      b.onclick = function () { T.save("code", p.code || p.viz.code); location.hash = "#/playground"; };
    });
    var fin = document.getElementById("finish");
    if (fin) fin.onclick = function () { T.setDone(l.id, true); location.hash = nxt ? href(nxt) : "#/roadmap"; };
    document.getElementById("menu").onclick = toggleSide;
    syncSide();
    var tab = view.querySelector(".steps [aria-current]");
    if (tab) { var ol = tab.closest("ol"); ol.scrollLeft = tab.getBoundingClientRect().left - ol.getBoundingClientRect().left - 80; }
  }
  // Wide screens: the list is open until the reader collapses it, and that is remembered.
  // Small screens: it is closed until opened, and closes again on the next page.
  var narrow = matchMedia("(max-width: 900px)");
  function toggleSide() {
    if (narrow.matches) document.getElementById("side").classList.toggle("open");
    else T.save("side", !view.querySelector(".shell").classList.toggle("wide"));
    syncSide();
    window.dispatchEvent(new Event("resize"));
  }
  function syncSide() {
    var side = document.getElementById("side"), menu = document.getElementById("menu");
    if (!side) return;
    var open = narrow.matches ? side.classList.contains("open") : !side.parentNode.classList.contains("wide");
    menu.setAttribute("aria-expanded", open);
    menu.title = open ? _("Lessons జాబితా దాచండి") : _("Lessons జాబితా చూపించండి");
    var on = side.querySelector("[aria-current]");
    if (open && on) side.scrollTop = on.offsetTop - 160;
  }
  narrow.addEventListener("change", syncSide);
  function sidebar(all, l) {
    return phases().map(function (p, pi) {
      var ls = all.filter(function (x) { return x.pi === pi; });
      return '<details class="' + T.levels[p.level].c + '"' + (pi === l.pi ? " open" : "") + "><summary><span>" + (pi + 1) + ". " + e(p.t) + "</span><small>" +
        ls.filter(function (x) { return T.isDone(x.id); }).length + "/" + ls.length + "</small></summary><ol>" +
        ls.map(function (x) {
          return '<li><a href="' + href(x) + '"' + (x.id === l.id ? ' aria-current="page"' : "") + (T.isDone(x.id) ? ' class="done"' : "") + ">" + e(x.t) + "</a></li>";
        }).join("") + "</ol></details>";
    }).join("");
  }
  function textHtml(p) {
    var h = (p.b || []).map(function (x) { return "<p>" + f(x) + "</p>"; }).join("");
    if (p.code) {
      h += '<div class="ex">' + T.codeHtml(p.code) + (p.out ? '<div class="outbox"><span>Output</span><pre lang="en" translate="no">' + e(p.out) + "</pre></div>" : "") +
        (p.out && !p.nv ? '<button class="btn sm ghost" data-run>' + _("Playground లో run చేయండి") + '</button>' : "") + "</div>";
    } else if (p.viz && p.viz.code && !p.viz.nv) h += '<p><button class="btn sm ghost" data-run>' + _("ఈ code ని Playground లో run చేయండి") + '</button></p>';
    if (p.pts) h += '<dl class="pts">' + p.pts.map(function (x) { return "<div><dt>" + f(x[0]) + "</dt><dd>" + f(x[1]) + "</dd></div>"; }).join("") + "</dl>";
    if (p.table) h += '<div class="tbl" tabindex="0"><table><thead><tr>' + p.table[0].map(function (x) { return '<th scope="col">' + f(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      p.table.slice(1).map(function (r) { return "<tr>" + r.map(function (x, i) { return i ? "<td>" + f(x) + "</td>" : '<th scope="row">' + f(x) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    if (p.like) h += note("like", P("ఇలా ఊహించుకోండి"), p.like);
    if (p.real) h += note("real", P("నిజమైన app లో: ") + p.real[0], p.real[1]);
    if (p.warn) h += note("warn", P("జాగ్రత్త"), p.warn);
    if (p.tip) h += note("tip", P("గుర్తుంచుకోండి"), p.tip);
    return h;
  }
  function note(c, t, b) { return '<div class="call ' + c + '"><b>' + f(t) + "</b><p>" + f(b) + "</p></div>"; }
  function quizHtml(l) {
    return l.quiz.map(function (q, i) {
      return '<fieldset class="q" data-q="' + i + '"><legend>' + (i + 1) + ". " + f(q[0]) + "</legend>" + (q[4] ? T.codeHtml(q[4]) : "") +
        '<div class="opts">' + q[1].map(function (o, j) { return '<button class="opt" data-o="' + j + '">' + f(o) + "</button>"; }).join("") + '</div><div class="explain" aria-live="polite"></div></fieldset>';
    }).join("");
  }
  function bindQuiz(l) {
    view.querySelectorAll(".q").forEach(function (el) {
      var i = +el.dataset.q, q = l.quiz[i], bs = el.querySelectorAll(".opt");
      function reveal(c) {
        bs.forEach(function (b, j) { b.disabled = true; if (j === q[2]) b.classList.add("right"); else if (j === c) b.classList.add("wrong"); });
        el.querySelector(".explain").innerHTML = "<p>" + (c === q[2] ? "<strong>" + _("సరైనది.") + "</strong> " : "<strong>" + _("ఇది కాదు.") + "</strong> ") + f(q[3]) + "</p>";
      }
      if (answers[i] != null) reveal(answers[i]);
      bs.forEach(function (b, j) { b.onclick = function () { answers[i] = j; reveal(j); }; });
    });
  }
  function qaItem(q, open, extra) {
    return '<details class="qa" id="q' + q.n + '"' + (open ? " open" : "") + "><summary><span class=\"no\">" + q.n + '</span><span lang="en">' + f(q.q) + '</span></summary><div class="ans"><p>' + f(q.a) + "</p>" + (extra || "") + "</div></details>";
  }
  function qaHtml(l) {
    var bs = T.boards().filter(function (b) { return b.lessons.indexOf(l.id) >= 0; });
    return "<p>" + f(P("ముందు మీరే గట్టిగా జవాబు చెప్పండి, తరువాత తెరిచి పోల్చుకోండి.")) + "</p>" + l.qa.map(function (q) { return qaItem({ n: q[0], q: q[1], a: q[2] }); }).join("") +
      (bs.length ? '<h3 class="wb-more">' + _("Whiteboard మీద చూడండి") + "</h3><ul>" + bs.map(function (b) { return '<li><a href="#/whiteboard/' + b.id + '" lang="en">' + e(b.q) + "</a></li>"; }).join("") + "</ul>" : "");
  }
  function missing() {
    document.title = _("దొరకలేదు · JavaScript తెలుగులో");
    view.innerHTML = '<main id="main" class="plain"><h1 tabindex="-1">' + _("ఈ page దొరకలేదు") + '</h1><p>' + f(P("Link పాతది అయి ఉండవచ్చు. Roadmap నుండి కావలసిన lesson ఎంచుకోండి.")) + '</p><p><a class="btn" href="#/roadmap">' + _("Roadmap కి వెళ్ళండి") + '</a></p></main>';
  }

  // ---------- questions ----------
  function questions(target) {
    var qs = T.questions(), known = T.load("known", []);
    document.title = _("Interview ప్రశ్నలు · JavaScript తెలుగులో");
    view.innerHTML = '<main id="main" class="plain wide"><h1 tabindex="-1">' + qs.length + _(" Interview ప్రశ్నలు") + "</h1>" +
      "<p>" + f(P("ప్రశ్న English లో (interview లో అలాగే అడుగుతారు), జవాబు తెలుగులో. తెలిసిన వాటిని గుర్తు పెట్టుకుంటూ వెళ్ళండి.")) + "</p>" +
      '<div class="filters"><label>' + _("వెతకండి") + '<input type="search" id="q-s" placeholder="' + _("ఉదా: closure") + '"></label>' +
      '<label>' + _("దశ") + '<select id="q-p"><option value="">' + _("అన్నీ") + '</option>' + phases().map(function (p, i) { return i === T.phases.length - 1 ? "" : '<option value="' + i + '">' + (i + 1) + ". " + e(p.t) + "</option>"; }).join("") + "</select></label>" +
      '<label class="check"><input type="checkbox" id="q-u">' + _(" తెలియనివి మాత్రమే") + '</label><button class="btn" id="q-r">' + _("Random ప్రశ్న అడగండి") + '</button></div>' +
      '<p class="muted" id="q-c" aria-live="polite"></p><div id="q-l"></div></main>';
    var $ = function (id) { return document.getElementById(id); };
    function list() {
      var s = $("q-s").value.trim().toLowerCase(), p = $("q-p").value;
      return qs.filter(function (q) {
        return (p === "" || q.lesson.pi === +p) && (!$("q-u").checked || known.indexOf(q.n) < 0) && (!s || (q.q + " " + q.a + " " + q.n).toLowerCase().indexOf(s) >= 0);
      });
    }
    function item(q, open) {
      return qaItem(q, open, '<p class="row"><a href="' + href(q.lesson) + '">Lesson: ' + e(q.lesson.t) + '</a><label class="check"><input type="checkbox" data-k="' + q.n + '"' + (known.indexOf(q.n) >= 0 ? " checked" : "") + ">" + _(" నాకు తెలుసు") + "</label></p>");
    }
    function count(n) { $("q-c").textContent = n + _(" ప్రశ్నలు చూపిస్తున్నాం · ") + known.length + " / " + qs.length + _(" మీకు తెలుసు"); }
    function draw() {
      var l = list(); count(l.length);
      $("q-l").innerHTML = l.map(function (q) { return item(q, false); }).join("") || "<p>" + f(P("ఈ వెతుకులాటకు ప్రశ్నలు దొరకలేదు. వేరే పదం ప్రయత్నించండి, లేదా దశ “అన్నీ” ఎంచుకోండి.")) + "</p>";
    }
    ["q-s", "q-p", "q-u"].forEach(function (id) { $(id).addEventListener("input", draw); });
    $("q-l").addEventListener("change", function (ev) {
      var k = ev.target.dataset.k; if (!k) return;
      known = known.filter(function (x) { return x !== +k; });
      if (ev.target.checked) known.push(+k);
      T.save("known", known); count(list().length);
    });
    $("q-r").onclick = function () {
      var l = list(); if (!l.length) return;
      $("q-l").innerHTML = item(l[Math.floor(Math.random() * l.length)], false) + '<p><button class="btn ghost sm" id="q-all">' + _("అన్ని ప్రశ్నలు చూపించండి") + '</button></p>';
      $("q-c").textContent = _("జవాబు తెరవకముందు, మీరే చెప్పి చూడండి.");
      $("q-all").onclick = draw;
      $("q-l").querySelector("summary").focus();
    };
    draw();
    var t = target && document.getElementById("q" + target);
    if (t) { t.open = true; t.scrollIntoView({ block: "center" }); return true; }
  }

  // ---------- playground ----------
  function samples() {
    var o = [];
    T.order().forEach(function (l) {
      l.steps.forEach(function (s) {
        var c = s.code && s.out && !s.nv ? s.code : !s.code && s.viz && s.viz.code && !s.viz.nv ? s.viz.code : null;
        if (c) o.push([T.one(l.t) + ": " + T.one(s.t).replace(/[`*]/g, ""), c]);
      });
    });
    return o;
  }
  function playground() {
    document.title = _("Playground · JavaScript తెలుగులో");
    var ss = samples(), code = T.load("code", ss[0] ? ss[0][1] : T.code("console.log('నమస్తే!');")), stop = null;
    view.innerHTML = '<main id="main" class="plain wide"><h1 tabindex="-1">Playground</h1><p>' + f(P("Code మార్చండి, run చేయండి, ఏమవుతుందో చూడండి. ఇక్కడ code ఒక Web Worker లో run అవుతుంది, కాబట్టి `document`, `window` ఉండవు; infinite loop రాసినా page ఆగిపోదు.")) + '</p>' +
      '<div class="pg"><div><div class="filters"><label>' + _("ఉదాహరణ") + '<select id="pg-s"><option value="">' + _("Lessons నుండి ఎంచుకోండి…") + '</option>' + ss.map(function (s, i) { return '<option value="' + i + '">' + e(s[0]) + "</option>"; }).join("") + "</select></label></div>" +
      '<textarea id="pg-c" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="JavaScript code" lang="en"></textarea></div>' +
      '<div><div class="filters"><button class="btn" id="pg-r">▶ Run <kbd>Ctrl ↵</kbd></button><button class="btn ghost" id="pg-x">' + _("Console ఖాళీ చేయండి") + '</button></div><div id="pg-o" class="console" role="log" aria-label="Console output" lang="en"></div></div></div></main>';
    var c = document.getElementById("pg-c"), o = document.getElementById("pg-o");
    c.value = code;
    function line(t, s) { o.appendChild(T.el("div", "cl " + t, T.esc(s))); o.scrollTop = o.scrollHeight; }
    function run() {
      if (stop) stop();
      o.innerHTML = "";
      T.save("code", c.value);
      var n = 0;
      stop = T.run(c.value, function (t, s) { n++; line(t, s); }, function (why) {
        stop = null;
        if (why === "timeout") line("sys", _("4 సెకన్లు దాటింది, ఆపేశాం. Infinite loop ఉందేమో చూడండి."));
        if (why === "flood") line("sys", _("300 కంటే ఎక్కువ lines వచ్చాయి, ఆపేశాం."));
        if (why === "ok" && !n) line("sys", _("Output ఏమీ లేదు. console.log వాడండి."));
      });
    }
    document.getElementById("pg-r").onclick = run;
    document.getElementById("pg-x").onclick = function () { o.innerHTML = ""; };
    document.getElementById("pg-s").onchange = function (ev) { if (ev.target.value !== "") { c.value = ss[+ev.target.value][1]; run(); } };
    c.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); run(); } });
    mounted.push({ stop: function () { T.save("code", c.value); if (stop) stop(); } });
  }

  // ---------- glossary ----------
  function glossary() {
    document.title = _("పదకోశం · JavaScript తెలుగులో");
    view.innerHTML = '<main id="main" class="plain wide"><h1 tabindex="-1">' + _("పదకోశం") + '</h1><p>' + f(P("English technical పదాలు, సులభమైన తెలుగు అర్థంతో. Interview లో English పదమే వాడండి; అర్థం మాత్రం తెలుగులో గుర్తుంచుకోండి.")) + '</p><dl class="gloss">' +
      T.local("@glossary", T.glossary).map(function (g) {
        var l = T.lessons[g[2]] && T.local(g[2], T.lessons[g[2]]);
        return '<div><dt lang="en">' + e(g[0]) + "</dt><dd>" + f(g[1]) + (l ? ' <a href="#/lesson/' + l.id + '">' + e(l.t) + "</a>" : "") + "</dd></div>";
      }).join("") + "</dl></main>";
  }

  // ---------- whiteboard ----------
  var board = null;
  var GROUPS = [
    ["tricky", "తికమక పెట్టే interview ప్రశ్నలు", "Interview లో ఎక్కువమంది తడబడేది వీటి దగ్గరే. “ఏమిటి” కాదు, “ఎందుకు” అడుగుతారు."],
    ["concept", "తప్పక తెలియాల్సిన frontend concepts", "ప్రతి frontend developer కి ఇవి ఒక వాక్యంలో చెప్పగలగాలి, ఒక బొమ్మ గీసి వివరించగలగాలి."],
    ["scenario", "నిజమైన సమస్యలు: మీరైతే ఏం చేస్తారు?", "ఒకే సరైన జవాబు ఉండదు. మీరు ఏ వరుసలో ఆలోచిస్తారో చూస్తారు: ముందు కొలత, తర్వాత మార్పు."]
  ];
  function boardCard(b) {
    return '<li><a href="#/whiteboard/' + b.id + '"><span class="thumb sheet" data-b="' + b.id + '"></span><b lang="en">' + e(b.q) + "</b>" + (T.lang === "en" ? "" : "<small>" + e(b.te) + "</small>") + "</a></li>";
  }
  // Thumbnails are drawn only when they come near the screen.
  function thumbs() {
    var all = T.boards(), see = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return;
        see.unobserve(x.target);
        T.boardThumb(x.target, all.filter(function (b) { return b.id === x.target.dataset.b; })[0]);
      });
    }, { rootMargin: "300px" });
    view.querySelectorAll(".thumb").forEach(function (t) { see.observe(t); });
    mounted.push({ stop: function () { see.disconnect(); } });
  }
  function gallery() {
    var all = T.boards();
    document.title = "Whiteboard" + _(" · JavaScript తెలుగులో");
    view.innerHTML = '<main id="main" class="plain wide boards"><h1 tabindex="-1">' + _("Whiteboard మీద interview ప్రశ్నలు") + "</h1><p>" +
      f(P("Interview లో marker చేతికిచ్చి “గీసి చూపించండి” అంటారు. ఇక్కడ ప్రతి ప్రశ్నకి జవాబు గీత గీతగా గీస్తూ చెప్తాం. చూశాక, ఆపేసి, కాగితం మీద మీరే గీయండి.")) + "</p>" +
      GROUPS.map(function (g) {
        var bs = all.filter(function (b) { return b.group === g[0]; });
        return bs.length ? "<section><h2>" + _(g[1]) + ' <small class="muted">' + bs.length + "</small></h2><p>" + f(P(g[2])) + '</p><ul class="wb-grid">' + bs.map(boardCard).join("") + "</ul></section>" : "";
      }).join("") +
      '<p class="muted">' + f(P("React, state, rendering గురించిన మిగతా boards “React తెలుగులో” course లో ఉన్నాయి.")) + "</p></main>";
    thumbs();
  }
  function boardPage(id) {
    var all = T.boards(), i = all.map(function (b) { return b.id; }).indexOf(id), b = all[i];
    if (!b) return missing();
    var prv = all[i - 1], nxt = all[i + 1];
    document.title = b.q + " · Whiteboard";
    view.innerHTML = '<main id="main" class="wb-page"><p class="crumb"><a href="#/whiteboard">‹ Whiteboard</a><span>' + (i + 1) + " / " + all.length + '</span><span class="chip ' + T.levels[b.lv].c + '">' + _(T.levels[b.lv].te) + "</span></p>" +
      '<h1 tabindex="-1" lang="en">' + e(b.q) + "</h1>" + (T.lang === "en" ? "" : '<p class="tag">' + e(b.te) + "</p>") +
      '<div class="wb-cols"><div id="board"></div><div class="wb-side"><section class="call like"><b>' + _("30 సెకన్ల జవాబు") + "</b><p>" + f(b.short) + "</p></section>" +
      "<h2>" + _("ఇవి తప్పక చెప్పండి") + '</h2><ul class="wb-pts">' + b.pts.map(function (p) { return "<li>" + f(p) + "</li>"; }).join("") + "</ul>" +
      '<section class="call warn"><b>' + _("ఇక్కడ పొరబడతారు") + "</b><p>" + f(b.trap) + "</p></section></div></div>" +
      '<div class="wb-under">' + (b.code ? "<section><h2>Code</h2>" + T.codeHtml(b.code) + "</section>" : "") +
      "<section><h2>" + _("తర్వాత ఇలా అడగవచ్చు") + "</h2>" + b.more.map(function (m) {
        return '<details class="qa plainq"><summary><span lang="en">' + f(m[0]) + '</span></summary><div class="ans"><p>' + f(m[1]) + "</p></div></details>";
      }).join("") +
      "<h2>" + _("లోతుగా నేర్చుకోండి") + "</h2><ul>" + b.lessons.map(function (l) { var x = T.local(l, T.lessons[l]); return '<li><a href="#/lesson/' + l + '">' + e(x.t) + "</a></li>"; }).join("") + "</ul></section></div>" +
      '<div class="pager">' + (prv ? '<a class="btn ghost" href="#/whiteboard/' + prv.id + '" lang="en">‹ ' + e(prv.q) + "</a>" : "<span></span>") +
      (nxt ? '<a class="btn" href="#/whiteboard/' + nxt.id + '" lang="en">' + e(nxt.q) + " ›</a>" : '<a class="btn" href="#/whiteboard">' + _("అన్ని boards") + "</a>") + "</div></main>";
    board = T.mountBoard(document.getElementById("board"), b);
    mounted.push(board);
  }
  function teaser() {
    var all = T.boards(), pick = all.filter(function (b) { return b.star; }).slice(0, 3);
    return '<section class="boards" aria-labelledby="wbt"><h2 id="wbt">' + _("Whiteboard మీద interview ప్రశ్నలు") + "</h2><p>" + f(P("జవాబు గీత గీతగా గీస్తూ వివరించే చిన్న animations. చూడండి, ఆపండి, మీరే గీయండి.")) +
      '</p><ul class="wb-grid">' + pick.map(boardCard).join("") + '</ul><p><a class="btn ghost" href="#/whiteboard">' + _("అన్ని boards చూడండి") + " (" + all.length + ")</a></p></section>";
  }

  // ---------- search ----------
  function searchBox() {
  dlg.innerHTML = '<form method="dialog"><input type="search" id="s-i" placeholder="' + _("Lesson లేదా ప్రశ్న వెతకండి: closure, promise, ఉల్లిపాయ…") + '" aria-label="' + _("వెతకండి") + '" autocomplete="off"><button class="btn sm ghost" value="x">' + _("మూసివేయండి") + '</button></form><div id="s-r"></div>';
  document.getElementById("s-i").addEventListener("input", find);
  dlg.querySelector("form").addEventListener("submit", function (ev) {
    if (ev.submitter && document.activeElement.id === "s-i") {
      ev.preventDefault();
      var a = dlg.querySelector("#s-r a");
      if (a) { location.hash = a.getAttribute("href"); dlg.close(); }
    }
  });
  }
  function text(l) {
    return (l.id + " " + l.t + " " + l.te + " " + l.steps.map(function (s) { return [s.t, (s.b || []).join(" "), (s.pts || []).join(" "), s.like, s.real, s.warn, s.tip].join(" "); }).join(" ")).toLowerCase();
  }
  // Both languages are searched whatever the page shows: a Telugu page still finds "stale closure".
  var index;
  function makeIndex() {
    var now = T.lang;
    T.lang = "both";
    index = {
      lessons: T.order().map(function (l) { return [(l.t + " " + l.te).toLowerCase(), text(l)]; }),
      questions: T.questions().map(function (q) { return (q.q + " " + q.a).toLowerCase(); }),
      boards: T.boards().map(function (b) { return [b.q, b.te, b.short, b.pts.join(" ")].join(" ").toLowerCase(); })
    };
    T.lang = now;
  }
  function find() {
    var s = document.getElementById("s-i").value.trim().toLowerCase(), all = T.order();
    if (!index) makeIndex();
    var words = s.split(/\s+/), has = function (t) { return words.every(function (w) { return t.indexOf(w) >= 0; }); };
    var ls = all.map(function (l, i) {
      var x = index.lessons[i];
      return has(x[1]) ? [l, x[0].indexOf(s) >= 0 ? 0 : 1] : null;
    }).filter(Boolean).sort(function (a, b) { return a[1] - b[1]; }).slice(0, s ? 8 : 6);
    var qs = s ? T.questions().filter(function (q, i) { return has(index.questions[i]); }).slice(0, 8) : [];
    var bs = s ? T.boards().filter(function (b, i) { return has(index.boards[i]); }).slice(0, 5) : [];
    document.getElementById("s-r").innerHTML =
      (ls.length ? "<h3>Lessons</h3><ul>" + ls.map(function (x) { return '<li><a href="' + href(x[0]) + '"><b>' + e(x[0].t) + "</b><small>" + f(T.one(x[0].te)) + "</small></a></li>"; }).join("") + "</ul>" : "") +
      (bs.length ? "<h3>Whiteboard</h3><ul>" + bs.map(function (b) { return '<li><a href="#/whiteboard/' + b.id + '"><span lang="en">' + e(b.q) + "</span></a></li>"; }).join("") + "</ul>" : "") +
      (qs.length ? "<h3>" + _("ప్రశ్నలు") + "</h3><ul>" + qs.map(function (q) { return '<li><a href="#/questions/' + q.n + '"><span lang="en">' + q.n + ". " + f(q.q) + "</span></a></li>"; }).join("") + "</ul>" : "") ||
      "<p>“" + e(s) + _("” కి ఏమీ దొరకలేదు. English technical పదం ప్రయత్నించండి.") + "</p>";
  }
  function openSearch() { if (!dlg.open) { dlg.showModal(); document.getElementById("s-i").select(); find(); } }
  dlg.addEventListener("click", function (ev) { if (ev.target === dlg || ev.target.closest("a")) dlg.close(); });

  // ---------- router ----------
  var lastPath = "";
  function route(first) {
    clear();
    var h = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    var kept = false, name = h[0];
    if (!name) home(false);
    else if (name === "roadmap") { home(true); kept = true; }
    else if (name === "lesson") lesson(h[1], +h[2]);
    else if (name === "questions") kept = questions(h[1]);
    else if (name === "playground") playground();
    else if (name === "glossary") glossary();
    else if (name === "whiteboard") h[1] ? boardPage(h[1]) : gallery();
    else missing();
    if (name !== "lesson") cur = null;
    if (name !== "whiteboard") board = null;
    document.querySelectorAll("#top nav a").forEach(function (a) {
      if (a.dataset.n === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (!kept) window.scrollTo(0, 0);
    if (first !== true) {
      var same = name === "lesson" && lastPath === "lesson/" + h[1];
      var t = view.querySelector(same ? "h2[tabindex]" : name === "roadmap" ? "#rm" : "h1[tabindex], h2[tabindex]");
      if (t) t.focus({ preventScroll: true });
    }
    lastPath = name + "/" + (h[1] || "");
  }
  window.addEventListener("hashchange", route);
  document.querySelector(".skip").addEventListener("click", function (ev) {
    ev.preventDefault();
    var t = view.querySelector("h1[tabindex], h2[tabindex]");
    if (t) { t.focus(); t.scrollIntoView(); }
  });
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); openSearch(); return; }
    if (dlg.open || !(cur || board) || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if (ev.target.closest("input, select, textarea, .code, .tbl")) return;
    if (board && ev.key === "ArrowRight") return board.next();
    if (board && ev.key === "ArrowLeft") return board.prev();
    if (ev.key === "ArrowRight") { var n = document.getElementById("next"); if (n) n.click(); }
    if (ev.key === "ArrowLeft") { var p = document.getElementById("prev"); if (p && step) p.click(); }
    if (ev.key === " " && !ev.target.closest("button, a, summary") && mounted[0] && mounted[0].toggle) { ev.preventDefault(); mounted[0].toggle(); }
  });
  chrome();
  route(true);
})();
