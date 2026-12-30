/* Hands-on labs. Each one gets a host element and may return { stop, toggle }. */
(function () {
  var T = window.TJS, _ = T.s, P = T.p, L = T.labs;

  function box(host, html) {
    var el = T.el("div", "lab", html);
    host.innerHTML = ""; host.appendChild(el);
    return function (s, all) { return all ? Array.from(el.querySelectorAll(s)) : el.querySelector(s); };
  }
  function buttons(items, name) {
    return '<div class="ctl" role="group" aria-label="' + T.esc(name) + '">' + items.map(function (t, i) {
      return '<button class="btn sm ghost mono" lang="en" data-i="' + i + '" aria-pressed="false">' + T.esc(t) + "</button>";
    }).join("") + "</div>";
  }
  function choose($, fn, first) {
    var bs = $(".ctl [data-i]", true);
    function pick(i) {
      bs.forEach(function (b, j) { b.setAttribute("aria-pressed", String(i === j)); });
      fn(i);
    }
    bs.forEach(function (b, i) { b.onclick = function () { pick(i); }; });
    if (first != null) pick(first);
  }
  function say(t) { return '<p class="say" aria-live="polite">' + T.fmt(t || "") + "</p>"; }

  L.typeof = function (host) {
    var V = [
      [_("'దోశ'"), "string", P("Quotes లో ఉంటే string.")],
      ["45", "number", P("పూర్ణ సంఖ్య, దశాంశం రెండూ `number` ఏ.")],
      ["'45'", "string", P("అంకెల్లా ఉన్నా quotes ఉన్నాయి. Form నుండి ఇలాగే వస్తుంది!")],
      ["true", "boolean", P("అవును / కాదు.")],
      ["undefined", "undefined", P("విలువ ఇంకా ఇవ్వలేదు.")],
      ["null", "object", P("⚠️ 1995 నాటి పాత bug. నిజానికి ఇది primitive. `x === null` తో చూడండి.")],
      ["NaN", "number", P("⚠️ “Not a Number”, కానీ రకం number! `Number.isNaN(x)` వాడండి.")],
      ["[1, 2]", "object", P("⚠️ Array కూడా object. `Array.isArray(x)` వాడండి.")],
      ["{ a: 1 }", "object", P("మామూలు object.")],
      ["() => 1", "function", P("Function కూడా object ఏ, కానీ `typeof` కి ప్రత్యేక పేరు ఉంది.")],
      ["10n", "bigint", P("చివర `n` ఉంటే చాలా పెద్ద సంఖ్యల రకం.")],
      ["Symbol('id')", "symbol", P("ఎవరితోనూ కలవని గుర్తు.")]
    ];
    var $ = box(host, "<p>" + T.fmt(P("విలువ నొక్కండి. జవాబు ముందే ఊహించండి.")) + "</p>" + buttons(V.map(function (v) { return v[0]; }), _("విలువలు")) + '<div id="o"></div>' + say());
    choose($, function (i) {
      $("#o").innerHTML = T.codeHtml("typeof " + (/^(\{|\()/.test(V[i][0]) ? "(" + V[i][0] + ")" : V[i][0]) + "\n// '" + V[i][1] + "'");
      $(".say").innerHTML = T.fmt(V[i][2]);
    }, 5);
  };

  L.equality = function (host) {
    var V = [["0", 0], ["''", ""], ["'0'", "0"], ["false", false], ["null", null], ["undefined", undefined], ["1", 1], ["'1'", "1"], ["true", true], ["NaN", NaN], ["[]", []]];
    var opts = function (d) { return V.map(function (v, i) { return '<option value="' + i + '"' + (i === d ? " selected" : "") + ">" + T.esc(v[0]) + "</option>"; }).join(""); };
    var $ = box(host, '<div class="ctl"><label class="vh" for="ea">' + _("ఎడమ విలువ") + '</label><select id="ea" class="mono">' + opts(0) + '</select><span class="mono">?</span><label class="vh" for="eb">' + _("కుడి విలువ") + '</label><select id="eb" class="mono">' + opts(1) + "</select></div>" +
      '<table><tbody><tr><th scope="row"><code>==</code></th><td id="l"></td></tr><tr><th scope="row"><code>===</code></th><td id="s"></td></tr><tr><th scope="row"><code>Object.is</code></th><td id="o"></td></tr></tbody></table>' + say());
    function yn(b) { return '<span class="' + (b ? "yes" : "nope") + '">' + b + "</span>"; }
    function draw() {
      var ia = +$("#ea").value, ib = +$("#eb").value, a = V[ia][1], b = V[ib][1];
      if (ia === 10 && ib === 10) b = [];
      var l = a == b, s = a === b, m;
      $("#l").innerHTML = yn(l); $("#s").innerHTML = yn(s); $("#o").innerHTML = yn(Object.is(a, b));
      if (ia === 10 && ib === 10) m = P("రెండు వేరువేరు arrays. Objects దగ్గర address పోలుస్తుంది.");
      else if (a !== a || b !== b) m = P("`NaN` ఎవరితోనూ సమానం కాదు, తనతో కూడా! `Number.isNaN()` వాడండి.");
      else if (s) m = P("రకం, విలువ రెండూ ఒకటే.");
      else if (l && a == null) m = P("`null == undefined` true. ఇది ఒక్కటే పనికొచ్చే `==` వాడకం.");
      else if (l) m = P("ఇక్కడే ప్రమాదం: `==` రకాలు మార్చి “సమానం” అంది. `===` నిజం చెప్పింది.");
      else if (a == null || b == null) m = P("`null`, `undefined` ఒకదానికొకటి తప్ప ఇంకెవరితోనూ `==` కావు. `null == 0` కూడా false.");
      else m = P("మార్చి చూసినా విలువలు వేరు.");
      $(".say").innerHTML = T.fmt(m);
    }
    $("#ea").onchange = $("#eb").onchange = draw; draw();
  };

  L.this = function (host) {
    var V = [
      ["obj.f()", "const f = obj.f;\n\nobj.f();", "obj", P("నియమం 4: చుక్కకి ఎడమవైపు `obj` ఉంది.")],
      ["f()", "const f = obj.f;\n\nf();", "undefined", P("నియమం 5: చుక్క లేదు. strict mode లో `undefined`, లేకపోతే `window`.")],
      ["f.call(ravi)", "const f = obj.f;\n\nf.call(ravi);", "ravi", P("నియమం 3: మీరే చెప్పారు.")],
      ["new F()", "function F() { this.x = 1; }\n\nnew F();", _("కొత్త object"), P("నియమం 2: `new` ఒక కొత్త object తయారుచేసింది.")],
      ["arrow", "function outer() {\n  const g = () => this;\n  return g.call(ravi);\n}\nouter.call(obj);", "obj", P("నియమం 1: arrow కి సొంత `this` లేదు. `call(ravi)` కూడా మార్చలేదు; బయటి `outer` లోని `this` వాడింది.")],
      ["obj.a.f()", "obj.a.f();", "obj.a", P("నియమం 4: f కి **వెంటనే** ఎడమవైపు ఉన్నది మాత్రమే లెక్క.")],
      ["setTimeout(obj.f)", "setTimeout(obj.f, 100);", "undefined / window", P("Function ని ఇచ్చారు, `obj` ని కాదు. తర్వాత పిలిచేటప్పుడు చుక్క లేదు. `() => obj.f()` అని చుట్టండి.")],
      ["bind + call", "const g = obj.f.bind(sita);\n\ng.call(ravi);", "sita", P("`bind` ఒకసారి కడితే తర్వాత `call` కూడా మార్చలేదు.")]
    ];
    var $ = box(host, "<p>" + T.fmt(P("ఎలా పిలిచారో ఎంచుకోండి:")) + "</p>" + buttons(V.map(function (v) { return v[0]; }), _("పిలిచే తీరు")) + '<div id="o"></div><p><b>this = </b><code id="r"></code></p>' + say());
    choose($, function (i) { $("#o").innerHTML = T.codeHtml(V[i][1]); $("#r").textContent = V[i][2]; $(".say").innerHTML = T.fmt(V[i][3]); }, 0);
  };

  L.arrays = function (host) {
    var C = [["🥛", _("పాలు"), 60, true], ["🍗", _("చికెన్"), 250, false], ["🍚", _("బియ్యం"), 90, true], ["🥚", _("గుడ్లు"), 80, false], ["🍅", _("టమాట"), 40, true]];
    var card = function (c, cls) { return '<div class="kart ' + (cls || "") + '"><span aria-hidden="true">' + c[0] + "</span><b>" + c[1] + "</b>₹" + c[2] + "</div>"; };
    var veg = function (c) { return c[3]; };
    var V = [
      ["filter", "cart.filter(i => i.veg)", function () { return [C.map(veg), C.filter(veg).map(function (c) { return card(c); }).join(""), P("Condition నిజమైనవి మాత్రమే. 5 → 3. ఎప్పుడూ కొత్త array.")]; }],
      ["map", "cart.map(i => ({ ...i, price: i.price * 0.9 }))", function () { return [C.map(function () { return true; }), C.map(function (c) { return card([c[0], c[1], c[2] * .9]); }).join(""), P("ప్రతి దానికి 10% తగ్గింపు. 5 → 5. సంఖ్య ఎప్పుడూ మారదు.")]; }],
      ["reduce", "cart.reduce((sum, i) => sum + i.price, 0)", function () { var s = 0; return [C.map(function () { return true; }), '<p class="mono">0' + C.map(function (c) { s += c[2]; return " → " + s; }).join("") + "</p>", P("0 తో మొదలై ఒక్కొక్కటి కలుపుతూ. 5 → **ఒక్క విలువ**: ₹") + s + "."]; }],
      ["find", "cart.find(i => i.price < 90)", function () { return [C.map(function (c, i) { return i === 0; }), card(C[0], "hit"), P("మొదట సరిపోయిన **ఒక్కటి**. గుడ్లు, టమాట కూడా సరిపోతాయి, కానీ అక్కడి వరకు వెళ్ళలేదు. దొరకకపోతే `undefined`.")]; }],
      ["some", "cart.some(i => !i.veg)", function () { return [C.map(function (c, i) { return i === 1; }), '<b class="yes">true</b>', P("ఒక్క non-veg దొరకగానే ఆగి `true`.")]; }],
      ["every", "cart.every(i => i.veg)", function () { return [C.map(function (c, i) { return i === 1; }), '<b class="nope">false</b>', P("ఒక్కటి కుదరకపోయినా `false`. చికెన్ దగ్గరే ఆగింది.")]; }],
      ["toSorted", "cart.toSorted((a, b) => a.price - b.price)", function () { return [C.map(function () { return true; }), C.slice().sort(function (a, b) { return a[2] - b[2]; }).map(function (c) { return card(c); }).join(""), P("తక్కువ ధర ముందు. పైన అసలు cart వరుస మారలేదు చూడండి; `sort` అయితే మారేది.")]; }]
    ];
    var $ = box(host, buttons(V.map(function (v) { return v[0]; }), "Array methods") + '<div id="o"></div><p><b>' + _("అసలు cart") + '</b></p><div class="cards" id="a"></div><p><b>' + _("ఫలితం") + '</b></p><div class="cards" id="r"></div>' + say());
    choose($, function (i) {
      var r = V[i][2]();
      $("#o").innerHTML = T.codeHtml(V[i][1]);
      $("#a").innerHTML = C.map(function (c, j) { return card(c, r[0][j] ? "hit" : "off"); }).join("");
      $("#r").innerHTML = r[1]; $(".say").innerHTML = T.fmt(r[2]);
    }, 0);
  };

  L.copy = function (host) {
    var K = [["b = a", function (a) { return a; }], ["{ ...a }", function (a) { return Object.assign({}, a); }], ["structuredClone(a)", function (a) { return JSON.parse(JSON.stringify(a)); }]];
    var a, b, kind;
    var $ = box(host, "<p>" + T.fmt(P("1. Copy పద్ధతి ఎంచుకోండి:")) + "</p>" + buttons(K.map(function (k) { return k[0]; }), _("Copy పద్ధతి")) +
      '<p>' + T.fmt(P("2. **copy ని మాత్రమే** మార్చండి:")) + '</p><div class="ctl"><button class="btn sm mono" id="n">' + _("b.name = 'సీత'") + "</button><button class=\"btn sm mono\" id=\"c\">b.addr.city = 'Pune'</button></div>" +
      '<div class="panels" style="--cols:2"><section class="panel" id="pa"><h4>' + _("a (అసలు)") + '</h4><div class="items"></div></section><section class="panel" id="pb"><h4>b (copy)</h4><div class="items"></div></section></div>' + say());
    function draw() {
      [["#pa", a], ["#pb", b]].forEach(function (x) {
        var orig = x[0] === "#pa", bad = function (v, was) { return v === was ? "" : orig ? "bad" : "good"; };
        $(x[0] + " .items").innerHTML = '<div class="item ' + bad(x[1].name, _("రవి")) + '">name: ' + x[1].name + '</div><div class="item ' + bad(x[1].addr.city, "Vizag") + '">addr.city: ' + x[1].addr.city + "</div>";
      });
      var broke = a.name !== _("రవి") || a.addr.city !== "Vizag", changed = b.name !== _("రవి") || b.addr.city !== "Vizag";
      $(".say").innerHTML = T.fmt(!changed ? (kind === 0 ? P("`b` అనేది `a` కి ఇంకో పేరు మాత్రమే.") : kind === 1 ? P("పై పొర కొత్తది. `addr` మాత్రం ఇద్దరికీ ఒకటే.") : P("అన్ని పొరలూ కొత్తవి."))
        : broke ? P("**అసలు కూడా మారిపోయింది!** ") + (kind === 0 ? P("Copy జరగనే లేదు.") : P("`addr` లోపలి object ని ఇద్దరూ పంచుకుంటున్నారు.")) : P("అసలు క్షేమం. ") + (kind === 1 ? P("కానీ ఇప్పుడు city మార్చి చూడండి.") : P("ఏది మార్చినా ఏమీ కాదు.")));
    }
    choose($, function (i) { kind = i; a = { name: _("రవి"), addr: { city: "Vizag" } }; b = K[i][1](a); draw(); }, 1);
    $("#n").onclick = function () { b.name = _("సీత"); draw(); };
    $("#c").onclick = function () { b.addr.city = "Pune"; draw(); };
  };

  L.proto = function (host) {
    var UP = [["Object.prototype", ["toString", "hasOwnProperty"]], [_("తాత"), [_("ఇల్లు"), _("పొలం")]], [_("నాన్న"), [_("నిచ్చెన"), "scooter"]], [_("రాము"), ["phone", "scooter"]]];
    var Q = ["phone", _("నిచ్చెన"), _("పొలం"), "scooter", "toString", _("రాకెట్")], timer;
    var $ = box(host, "<p>" + T.fmt(P("రాము దగ్గర ఏది అడగాలి?")) + "</p>" + buttons(Q.map(function (q) { return _("రాము.") + q; }), "Property") +
      '<div class="chain">' + UP.map(function (p) { return '<section class="panel"><h4>' + p[0] + '</h4><div class="items" style="flex-flow:row wrap">' + p[1].map(function (x) { return '<div class="item">' + x + "</div>"; }).join("") + "</div></section>"; }).join("") + "</div>" + say());
    choose($, function (i) {
      clearTimeout(timer);
      var ps = $(".chain .panel", true), at = UP.length - 1;
      ps.forEach(function (p) { p.classList.remove("look", "found"); });
      (function look() {
        var name = UP[at][0];
        if (UP[at][1].indexOf(Q[i]) >= 0) {
          ps[at].classList.add("found");
          $(".say").innerHTML = T.fmt("`" + Q[i] + "` **" + name + P("** దగ్గర దొరికింది.") + (Q[i] === "scooter" ? P(" నాన్న దగ్గర కూడా ఉంది, కానీ దగ్గరిది ముందు. దీన్ని **shadowing** అంటారు.") : ""));
          return;
        }
        ps[at].classList.add("look");
        $(".say").innerHTML = T.fmt(name + P(" దగ్గర లేదు. పైన అడుగుదాం…"));
        timer = setTimeout(function () {
          ps[at].classList.remove("look");
          if (at-- === 0) $(".say").innerHTML = T.fmt(P("ఎక్కడా లేదు. పైన `null`. ఫలితం: `undefined` (error కాదు)."));
          else look();
        }, T.reduced() ? 300 : 900);
      })();
    }, 1);
    return { stop: function () { clearTimeout(timer); } };
  };

  L.events = function (host) {
    var timers = [];
    var $ = box(host, '<div class="ctl"><label class="check"><input type="checkbox" id="cap">' + _(" Capturing కూడా చూపు") + '</label><label class="check"><input type="checkbox" id="stp">' + _(" Button లో stopPropagation()") + '</label></div>' +
      '<div class="nest" data-n="' + _("ఇల్లు") + '">' + '<b>' + _("ఇల్లు (div)") + '</b>' + '<div class="nest" data-n="' + _("గది") + '">' + '<b>' + _("గది (section)") + '</b><div style="margin-top:.6rem"><button class="btn nest-b" data-n="button">' + _("🔔 నన్ను నొక్కండి") + '</button></div></div></div><div class="log" aria-live="polite">' + _("Button నొక్కండి. తరువాత ఖాళీ గది మీద కూడా నొక్కి చూడండి.") + '</div>');
    var els = $("[data-n]", true), steps = [];
    function add(el, capture) {
      el.addEventListener("click", function (e) {
        if (!steps.length) setTimeout(play, 0);
        var target = e.target.closest("[data-n]") === el;
        if (capture && !$("#cap").checked) { if (!steps.length) steps.push(null); return; }
        if (target && capture) return;
        steps.push([el, (target ? "🎯 target    " : capture ? "⬇ capturing " : "⬆ bubbling  ") + el.dataset.n]);
        if (!capture && el.dataset.n === "button" && $("#stp").checked) { e.stopPropagation(); steps.push([null, _("✋ stopPropagation: ఇక పైకి వెళ్ళదు")]); }
      }, capture);
    }
    els.forEach(function (el) { add(el, true); add(el, false); });
    function play() {
      var list = steps.filter(Boolean), log = $(".log"); steps = [];
      timers.forEach(clearTimeout); timers = [];
      els.forEach(function (x) { x.classList.remove("flash"); });
      log.textContent = "";
      list.forEach(function (s, i) {
        timers.push(setTimeout(function () {
          els.forEach(function (x) { x.classList.remove("flash"); });
          if (s[0]) s[0].classList.add("flash");
          log.textContent += s[1] + "\n";
        }, i * 650));
      });
      timers.push(setTimeout(function () { els.forEach(function (x) { x.classList.remove("flash"); }); }, list.length * 650));
    }
    return { stop: function () { timers.forEach(clearTimeout); } };
  };

  L.combinators = function (host) {
    var J = [[_("🌸 పూలు"), 1600], [_("🍲 వంట"), 2600], ["🎤 Mike", 900]], raf, run = 0;
    var N = ["all", "allSettled", "race", "any"];
    var $ = box(host, '<div class="ctl"><label class="check"><input type="checkbox" id="bad">' + _(" వంట fail అవ్వాలి") + '</label><label class="check"><input type="checkbox" id="mb">' + _(" Mike fail అవ్వాలి") + '</label></div>' +
      buttons(N.map(function (n) { return "Promise." + n; }), "Combinator") +
      '<div class="tline">' + J.map(function (j) { return "<span>" + j[0] + '</span><div class="lane"><i></i></div><span class="mono st">…</span>'; }).join("") +
      '<b>' + _("ఫలితం") + '</b><div class="lane"><i id="res"></i></div><span class="mono st" id="rs">…</span></div>' + say(P("ఒక పద్ధతి ఎంచుకోండి.")));
    choose($, function (i) {
      cancelAnimationFrame(raf);
      var me = ++run, t0 = performance.now(), bars = $(".lane i", true), sts = $(".st", true), res = null;
      var fails = [false, $("#bad").checked, $("#mb").checked];
      var ps = J.map(function (j, k) {
        return new Promise(function (ok, no) { setTimeout(function () { fails[k] ? no(new Error(j[0])) : ok(j[0]); }, j[1]); });
      });
      Promise[N[i]](ps).then(function (v) { return ["good", N[i] === "allSettled" ? v.map(function (x) { return x.status === "fulfilled" ? "✓" : "✗"; }).join(" ") : [].concat(v).join(", ")]; },
        function (e) { return ["bad", e.errors ? P("అందరూ fail") : e.message + " fail"]; })
        .then(function (r) {
          if (me !== run) return;
          res = [performance.now() - t0, r];
          $(".say").innerHTML = T.fmt("**" + (res[0] / 1000).toFixed(1) + P(" s** కి ") + (r[0] === "good" ? P("పూర్తయింది: ") : P("reject అయింది: ")) + r[1] + ". " + [P("అందరూ గెలవాలి; ఒక్కరు ఓడినా వెంటనే ఆపేస్తుంది."), P("అందరూ ముగిసేవరకు ఆగి, ఎవరి స్థితి వారిది ఇస్తుంది."), P("మొదట ముగిసినవారిదే ఫలితం, గెలిచినా ఓడినా."), P("మొదట **గెలిచినవారిది**. ఓడినవారిని పట్టించుకోదు.")][i]);
        });
      $(".say").innerHTML = T.fmt(P("ముగ్గురూ ఒకేసారి మొదలుపెట్టారు…"));
      bars.forEach(function (b) { b.className = ""; b.style.width = 0; });
      sts.forEach(function (s) { s.textContent = "…"; });
      (function frame() {
        var t = performance.now() - t0, max = 2700;
        J.forEach(function (j, k) {
          bars[k].style.width = Math.min(t, j[1]) / max * 100 + "%";
          if (t >= j[1]) { bars[k].className = fails[k] ? "bad" : "good"; sts[k].textContent = fails[k] ? "✗" : "✓"; }
        });
        bars[3].style.width = Math.min(res ? res[0] : t, max) / max * 100 + "%";
        if (res) { bars[3].className = res[1][0]; sts[3].textContent = res[1][0] === "good" ? "✓" : "✗"; }
        if (t < 2800) raf = requestAnimationFrame(frame);
      })();
    });
    return { stop: function () { run++; cancelAnimationFrame(raf); } };
  };

  L.debounce = function (host) {
    var WIN = 5000, WAIT = 500, ev = [[], [], []], n = [0, 0, 0], raf, dt, last = 0, auto = [], live = false;
    var $ = box(host, '<div class="nest" id="pad" style="text-align:center;padding:1.6rem 1rem;touch-action:none"><b>' + _("ఇక్కడ mouse / వేలు కదపండి") + '</b></div>' +
      '<div class="ctl" style="margin-top:.8rem"><button class="btn sm" id="au">' + _("▶ Auto: type చేసినట్టు") + '</button><button class="btn sm ghost" id="cl">Clear</button></div>' +
      '<div class="lanes">' + ["Events", "Debounce", "Throttle"].map(function (x) { return '<span class="mono">' + x + '</span><div class="lane"></div><b>0</b>'; }).join("") + "</div>" +
      say(P("Debounce, throttle రెండూ ") + WAIT + P(" ms. కుడివైపు: ఎన్నిసార్లు run అయ్యాయి.")));
    var lanes = $(".lane", true), ns = $(".lanes b", true);
    function hit(k) { ev[k].push(performance.now()); n[k]++; ns[k].textContent = n[k]; }
    function fire() {
      hit(0);
      clearTimeout(dt); dt = setTimeout(function () { hit(1); }, WAIT);
      var t = performance.now(); if (t - last >= WAIT) { last = t; hit(2); }
      if (!live) { live = true; frame(); }
    }
    function frame() {
      var now = performance.now(), any = false;
      lanes.forEach(function (l, k) {
        ev[k] = ev[k].filter(function (t) { return now - t < WIN; });
        any = any || ev[k].length;
        l.innerHTML = ev[k].map(function (t) { return '<i style="left:' + (100 - (now - t) / WIN * 100) + '%"></i>'; }).join("");
      });
      if (any) raf = requestAnimationFrame(frame); else live = false;
    }
    $("#pad").addEventListener("pointermove", fire);
    $("#au").onclick = function () {
      auto.forEach(clearTimeout); auto = [];
      [0, 110, 230, 340, 470, 590, 720, 1700, 1810, 1930, 2050].forEach(function (t) { auto.push(setTimeout(fire, t)); });
    };
    $("#cl").onclick = function () { ev = [[], [], []]; n = [0, 0, 0]; ns.forEach(function (x) { x.textContent = 0; }); lanes.forEach(function (l) { l.innerHTML = ""; }); };
    return { stop: function () { cancelAnimationFrame(raf); clearTimeout(dt); auto.forEach(clearTimeout); } };
  };

  L.gc = function (host) {
    var AT = { root: [50, 11, "🌱 Root"], user: [20, 42, "user"], cache: [80, 42, "cache"], order: [20, 80, "orders"], a: [51, 80, "A"], b: [83, 80, "B"] };
    var E, dead;
    var $ = box(host, '<div class="ctl"><button class="btn sm ghost mono" data-c="0">user = null</button><button class="btn sm ghost mono" data-c="1">cache = null</button><button class="btn sm" id="run">' + _("🧹 GC నడుపు") + '</button><button class="btn sm ghost" id="re">' + _("↻ మళ్ళీ") + '</button></div><div class="flow" id="f"></div>' + say());
    function reach() {
      var seen = { root: 1 }, go = ["root"];
      while (go.length) { var x = go.pop(); E.forEach(function (e) { if (e[0] === x && !seen[e[1]]) { seen[e[1]] = 1; go.push(e[1]); } }); }
      return seen;
    }
    function draw(msg) {
      var ok = reach();
      $("#f").innerHTML = "<svg aria-hidden='true'>" + E.filter(function (e) { return !dead[e[0]] && !dead[e[1]]; }).map(function (e) {
        var p = AT[e[0]], q = AT[e[1]];
        return '<line x1="' + p[0] + '%" y1="' + p[1] + '%" x2="' + q[0] + '%" y2="' + q[1] + '%"/>';
      }).join("") + "</svg>" + Object.keys(AT).filter(function (k) { return !dead[k]; }).map(function (k) {
        return '<div class="node" style="left:' + AT[k][0] + "%;top:" + AT[k][1] + '%"><b>' + AT[k][2] + '</b><em class="badge ' + (ok[k] ? "good" : "bad") + '">' + (ok[k] ? _("దారి ఉంది") : _("దారి లేదు")) + "</em></div>";
      }).join("");
      $(".say").innerHTML = T.fmt(msg);
    }
    function reset() { E = [["root", "user"], ["root", "cache"], ["user", "order"], ["cache", "a"], ["a", "b"], ["b", "a"]]; dead = {}; draw(P("A, B ఒకరినొకరు పట్టుకున్నారు. ముందు `cache = null` నొక్కి, తరువాత GC నడపండి.")); }
    $("[data-c]", true).forEach(function (b, i) {
      b.onclick = function () { E = E.filter(function (e) { return !(e[0] === "root" && e[1] === ["user", "cache"][i]); }); draw(P("దారం తెగింది. కానీ memory ఇంకా విడుదల కాలేదు; GC నడిచేవరకు అక్కడే.")); };
    });
    $("#run").onclick = function () {
      var ok = reach(), gone = Object.keys(AT).filter(function (k) { return !ok[k] && !dead[k]; });
      gone.forEach(function (k) { dead[k] = 1; });
      draw(gone.length ? "**" + gone.map(function (k) { return AT[k][2]; }).join(", ") + P("** విడుదల.") + (gone.indexOf("a") >= 0 ? P(" A ⇄ B ఒకరినొకరు పట్టుకున్నా సరే, root నుండి దారి లేదు కాబట్టి.") : "") : P("అన్నింటికీ root నుండి దారి ఉంది. ఏమీ తీయలేదు. వాడకపోయినా పట్టుకుని ఉంటే… అదే **memory leak**."));
    };
    $("#re").onclick = reset; reset();
  };

  L.xss = function (host) {
    var bad = "<img src=x onerror=\"document.body.innerHTML='<h2>" + _("☠️ Page నా చేతిలో!") + "</h2><p>" + _("మీ token దొంగిలించాను") + "</p>';document.body.style.background='#ffd3dc'\">";
    var $ = box(host, '<label for="xt"><b>' + _("Comment రాయండి") + '</b></label><textarea id="xt" spellcheck="false" lang="en"></textarea>' + buttons(["innerHTML", "textContent"], _("పద్ధతి")) + '<iframe title="' + _("Comment కనిపించే page") + '" sandbox="allow-scripts"></iframe>' + say());
    $("#xt").value = bad;
    choose($, function (i) {
      var how = ["innerHTML", "textContent"][i], text = $("#xt").value;
      // srcdoc runs in an opaque origin: scripts work, but nothing on this site is reachable.
      $("iframe").srcdoc = '<!doctype html><meta charset="utf-8"><body style="font:16px system-ui;margin:12px"><b>Comments</b><div id="c"></div><script>document.getElementById("c").' + how + " = " + JSON.stringify(text).replace(/</g, "\\u003c") + ";<\/script>";
      $(".say").innerHTML = T.fmt(i ? P("**అక్షరాలుగా** కనిపించింది. Browser దాన్ని code గా చూడలేదు.") : /onerror|onload|onclick|<iframe|<svg/i.test(text) ? P("**Attacker code run అయింది.** `<script>` tag కూడా అక్కర్లేదు; విరిగిన image చాలు.") : P("HTML గా అర్థం చేసుకుంది. ఇప్పుడు `onerror` ఉన్న image పెట్టి చూడండి."));
    }, 1);
  };

  L.thrash = function (host) {
    var N = 400;
    var $ = box(host, '<div class="ctl"><button class="btn sm" id="go">' + _("⏱ రెండూ కొలవండి") + '</button></div><div class="tline"><span>' + _("చదువు-రాయి మార్చి మార్చి") + '</span><div class="lane"><i class="bad"></i></div><b class="mono">–</b><span>' + _("ముందు చదువు, తర్వాత రాయి") + '</span><div class="lane"><i class="good"></i></div><b class="mono">–</b></div>' +
      '<div id="area" aria-hidden="true" style="height:70px;overflow:hidden;margin-top:.8rem;border-radius:8px;display:flex;flex-wrap:wrap;gap:2px"></div>' + say(N + P(" పెట్టెల వెడల్పు మారుస్తాం. మీ device ని బట్టి సంఖ్యలు మారతాయి.")));
    function fresh() {
      $("#area").innerHTML = Array(N + 1).join('<i style="width:14px;height:9px;background:var(--pasupu)"></i>');
      var bs = Array.from($("#area").children); void bs[0].offsetWidth; return bs;
    }
    $("#go").onclick = function () {
      var b = fresh(), t = performance.now();
      b.forEach(function (x) { x.style.width = x.offsetWidth + 1 + "px"; });
      void b[0].offsetWidth; var bad = performance.now() - t;
      b = fresh(); t = performance.now();
      var w = b.map(function (x) { return x.offsetWidth; });
      b.forEach(function (x, i) { x.style.width = w[i] + 1 + "px"; });
      void b[0].offsetWidth; var good = performance.now() - t, max = Math.max(bad, good, .1);
      [bad, good].forEach(function (v, i) { $(".lane i", true)[i].style.width = Math.max(2, v / max * 100) + "%"; $(".tline b", true)[i].textContent = v.toFixed(1) + " ms"; });
      $(".say").innerHTML = T.fmt("Layout **" + N + P(" సార్లు** vs **ఒక్కసారి**. ") + (good > 0 && bad > good ? P("ఈసారి సుమారు ") + Math.round(bad / Math.max(good, .1)) + P("× తేడా. ") : "") + P("పని అదే, వరుస మాత్రమే మారింది."));
    };
  };
})();
