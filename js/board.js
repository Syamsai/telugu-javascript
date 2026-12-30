/*
  Whiteboard: draws an answer stroke by stroke, like a teacher at a board.

  TJS.board({
    id, group, lv, q: "English question", te: "Telugu wording", lessons: ["lesson-id"],
    short: "30-second answer",
    steps: [{ say: "narration", clear: true, rub: ["id"], art: [ shapes ] }],
    pts: ["key point"], code: "optional code", trap: "common mistake", more: [["follow-up question", "answer"]]
  })
  Any text may be "Telugu ~~ English". The board is 600 wide and 420 high.

  Shapes. The last item may be options { c: colour, id, fill, dash, bend, size, at, w }:
    ["box", x, y, w, h, "label"]        ["oval", cx, cy, rx, ry, "label"]
    ["arrow", x1, y1, x2, y2, "label"]  ["line", x1, y1, x2, y2]
    ["text", x, y, "words"]             ["icon", name, cx, cy, size, "label below"]
    ["send", x1, y1, x2, y2, "label"]   a note that travels and disappears
    ["bar", x, y, w, h, "label"]        filled block
    ["mark", x, y, w, h]                highlighter
    ["wave", x1, y, x2]                 wavy underline
    ["squiggle", x, y, w, rows]         lines that stand for text
    ["cross", cx, cy, size]             ["tick", cx, cy, size]
  Colours: k ink, b blue, r red, g green, o orange, m muted.

  Everything is a function of one clock, so pause, speed, back and forward need no special cases.
*/
(function () {
  var T = window.TJS, _ = T.s, W = 600, H = 420, NS = "http://www.w3.org/2000/svg";
  var SPEED = 620, all = [], byId = {}, cache = {};

  T.board = function (b) { all.push(b); byId[b.id] = b; };
  T.boards = function () {
    if (cache[T.lang]) return cache[T.lang];
    return cache[T.lang] = all.map(function (b, i) {
      var o = T.walk(b, function (p, s) { return s; }), art = false;
      (function each(x) {
        Object.keys(x).forEach(function (k) {
          var was = art;
          if (k === "art") art = true;
          if (typeof x[k] === "string") x[k] = pick(x[k], art);
          else if (x[k] && typeof x[k] === "object") each(x[k]);
          art = was;
        });
      })(o);
      o.n = i + 1;
      return o;
    });
  };
  T.boardList = all;
  function pick(s, label) {
    var p = s.split(" ~~ ");
    if (p[0] === p[1]) return p[0];
    if (p.length < 2) return s;
    return T.lang === "en" ? p[1] : T.lang === "both" && !label ? "\u0002" + p[0] + "\u0001" + p[1] + "\u0003" : p[0];
  }

  // ---------- doodles, drawn on a 100 x 100 grid ----------
  var ICONS = T.boardIcons = {
    person: "M50 12a17 17 0 1 0 1 0M50 47v28M50 54L26 68M50 54L74 68M50 75L33 97M50 75L67 97",
    phone: "M30 6h40q6 0 6 6v76q0 6-6 6H30q-6 0-6-6V12q0-6 6-6M42 15h16M47 84h6",
    laptop: "M20 20h60v46H20zM8 80l12-14h60l12 14zM42 74h16",
    browser: "M8 16h84v68H8zM8 34h84M16 25h1M25 25h1M34 25h1",
    server: "M18 10h64v24H18zM18 38h64v24H18zM18 66h64v24H18zM28 22h3M28 50h3M28 78h3M46 22h26M46 50h26M46 78h26",
    db: "M18 22a32 12 0 1 0 64 0a32 12 0 1 0-64 0v56a32 12 0 0 0 64 0V22M18 50a32 12 0 0 0 64 0",
    cloud: "M28 76q-20 0-20-18t20-18q3-22 25-22t24 22q17 0 17 18t-18 18z",
    file: "M22 6h38l20 20v68H22zM60 6v20h20M34 44h34M34 58h34M34 72h22",
    code: "M22 6h38l20 20v68H22zM60 6v20h20M42 46L32 58l10 12M60 46l10 12-10 12",
    lock: "M22 46h56v44H22zM34 46V30q0-18 16-18t16 18v16M50 62v12",
    unlock: "M22 46h56v44H22zM34 46V28q0-16 15-16t16 12M50 62v12",
    key: "M30 32a20 20 0 1 0 1 0M50 52h44M80 52v16M92 52v12",
    clock: "M50 10a40 40 0 1 0 1 0M50 26v26l18 10",
    timer: "M50 20a36 36 0 1 0 1 0M50 56L64 40M42 8h16M50 8v12",
    cart: "M6 16h14l12 48h46l12-36H24M40 76a7 7 0 1 0 1 0M70 76a7 7 0 1 0 1 0",
    bug: "M50 32q22 0 22 28T50 90 28 60t22-28M50 34v54M36 32q0-14 14-14t14 14M28 50L10 40M28 62H8M30 76L14 88M72 50l18-10M72 62h20M70 76l16 12M42 18L34 6M58 18L66 6",
    fire: "M50 8q8 20 20 32t10 28q0 26-30 26T20 68q0-14 12-26 2 12 10 14Q38 30 50 8M50 62q12 12 8 28",
    bulb: "M38 70Q36 60 30 54 20 44 22 30 28 8 50 8t28 22q2 14-8 24-6 6-8 16zM38 78h24M42 88h16M50 70V46l-8-8M50 46l8-8",
    star: "M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3z",
    gear: "M50 34a16 16 0 1 0 1 0M50 8v16M50 76v16M8 50h16M76 50h16M20 20l12 12M68 68l12 12M80 20L68 32M32 68L20 80M50 24a26 26 0 1 0 1 0",
    pack: "M12 30l38-18 38 18v42L50 90 12 72zM12 30l38 18 38-18M50 48v42M31 21l38 18",
    truck: "M6 24h54v48H6zM60 40h18l16 18v14H60zM24 66a9 9 0 1 0 1 0M76 66a9 9 0 1 0 1 0",
    tree: "M50 6a10 10 0 1 0 1 0M50 26v12M22 38h56M22 38v14M78 38v14M22 52a10 10 0 1 0 1 0M78 52a10 10 0 1 0 1 0M50 38v14M50 52a10 10 0 1 0 1 0",
    search: "M42 12a30 30 0 1 0 1 0M64 64l28 28",
    eye: "M6 50q44-56 88 0-44 56-88 0M50 34a16 16 0 1 0 1 0M50 46a4 4 0 1 0 1 0",
    chat: "M10 14h80v52H46L26 88V66H10zM26 32h46M26 46h32",
    warn: "M50 10l44 78H6zM50 38v24M50 74v2",
    heart: "M50 88Q8 58 8 34 8 14 28 14q16 0 22 16 6-16 22-16 20 0 20 20 0 24-42 54z",
    bell: "M20 74q10-8 10-34 0-22 20-22t20 22q0 26 10 34zM42 82q8 10 16 0M50 18V8",
    globe: "M50 8a42 42 0 1 0 1 0M8 50h84M50 8q-36 42 0 84M50 8q36 42 0 84",
    group: "M50 22a11 11 0 1 0 1 0M28 78q0-28 22-28t22 28zM20 34a8 8 0 1 0 1 0M6 72q0-18 14-18M80 34a8 8 0 1 0 1 0M94 72q0-18-14-18",
    shield: "M50 6l36 14v28q0 30-36 46-36-16-36-46V20zM34 50l12 12 22-24",
    cookie: "M50 10a40 40 0 1 0 38 30q-12 2-14-10-14 2-12-14-6-6-12-6M36 40h2M58 52h2M40 66h2M62 72h2M26 54h2",
    image: "M8 16h84v68H8zM8 70l26-26 20 20 14-12 24 22M68 28a7 7 0 1 0 1 0",
    trash: "M22 28h56l-6 64H28zM12 28h76M38 28V14h24v14M40 42l2 36M60 42l-2 36",
    list: "M12 22h6M12 50h6M12 78h6M32 22h56M32 50h56M32 78h40",
    chart: "M12 8v80h80M24 70l18-22 16 12 28-40",
    hourglass: "M22 8h56M22 92h56M28 8q0 26 22 42-22 16-22 42M72 8q0 26-22 42 22 16 22 42M40 84q10-14 20 0",
    train: "M22 12h56q6 0 6 8v48q0 8-8 8H24q-8 0-8-8V20q0-8 6-8M16 46h68M50 12v34M32 62h2M66 62h2M30 76L18 94M70 76l12 18",
    shop: "M12 40v50h76V40M6 40l10-26h68l10 26q-11 12-22 0-11 12-22 0-11 12-22 0-11 12-22 0M56 90V62h20v28",
    pipe: "M6 34h88M6 66h88M20 42l12 8-12 8M46 42l12 8-12 8M72 42l12 8-12 8",
    puzzle: "M12 30h26q-6-20 12-20t12 20h26v24q-18-6-18 10t18 10v18H12z",
    robot: "M20 34h60v44H20zM50 34V16M50 8a4 4 0 1 0 1 0M36 50a5 5 0 1 0 1 0M64 50a5 5 0 1 0 1 0M38 68h24M20 50H8v14M80 50h12v14",
    sync: "M82 40Q74 14 48 14 22 16 16 42M6 30l10 14 14-10M18 60q8 26 34 26 26-2 32-28M94 70L84 56 70 66",
    bolt: "M56 6L20 56h26l-8 38 42-54H52z",
    memo: "M14 14h72v52L66 86H14zM86 66H66v20M26 32h46M26 48h40M26 64h22",
    react: "M50 44a6 6 0 1 0 1 0M8 50q0-16 42-16t42 16-42 16T8 50M29 14q14-8 35 28t7 44-35-28T29 14M71 14q-14-8-35 28t-7 44 35-28 7-44"
  };

  // ---------- hand-drawn geometry ----------
  function wobble(seed) {
    return function (k) { seed = (seed * 16807) % 2147483647; return (seed / 2147483647 - 0.5) * 2 * k; };
  }
  function n(v) { return Math.round(v * 10) / 10; }
  function stroke(r, x1, y1, x2, y2, first) {
    var len = Math.hypot(x2 - x1, y2 - y1), k = Math.min(3, len / 45 + 0.5), dx = x2 - x1, dy = y2 - y1;
    return (first ? "M" + n(x1 + r(1)) + " " + n(y1 + r(1)) : "L" + n(x1 + r(1.2)) + " " + n(y1 + r(1.2))) +
      "C" + n(x1 + dx * 0.3 + r(k)) + " " + n(y1 + dy * 0.3 + r(k)) + " " + n(x1 + dx * 0.7 + r(k)) + " " + n(y1 + dy * 0.7 + r(k)) + " " + n(x2 + r(1.4)) + " " + n(y2 + r(1.4));
  }
  function rect(r, x, y, w, h) {
    return stroke(r, x, y, x + w, y, 1) + stroke(r, x + w, y, x + w, y + h) + stroke(r, x + w, y + h, x, y + h) + stroke(r, x, y + h, x, y - 3);
  }
  function oval(r, cx, cy, rx, ry) {
    var d = "", a0 = -2.2, N = 8, step = Math.PI * 2 / N, k = 4 / 3 * Math.tan(step / 4);
    for (var i = 0; i < N + 0.5; i++) {
      var a = a0 + i * step, b = a + step, g = 1 + r(0.018) + i * 0.004;
      var p = [cx + rx * g * Math.cos(a), cy + ry * g * Math.sin(a)], q = [cx + rx * g * Math.cos(b), cy + ry * g * Math.sin(b)];
      if (!i) d = "M" + n(p[0]) + " " + n(p[1]);
      d += "C" + n(p[0] - rx * k * Math.sin(a)) + " " + n(p[1] + ry * k * Math.cos(a)) + " " + n(q[0] + rx * k * Math.sin(b)) + " " + n(q[1] - ry * k * Math.cos(b)) + " " + n(q[0]) + " " + n(q[1]);
    }
    return d;
  }
  function el(tag, at, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(at || {}).forEach(function (k) { if (at[k] != null) e.setAttribute(k, at[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }

  // Turns the shapes of a board into SVG nodes plus the list of strokes to animate.
  function build(svg, board) {
    var seed = 7, items = [], uid = "wb" + Math.random().toString(36).slice(2, 8), clips = 0;
    var defs = el("defs", {}, svg);
    board.steps.forEach(function (st, si) {
      if (st.clear) items.forEach(function (x) { if (x.gone == null) x.gone = si; });
      (st.rub || []).forEach(function (id) { items.forEach(function (x) { if (x.id === id && x.gone == null) x.gone = si; }); });
      (st.art || []).forEach(function (sh) {
        var a = sh.slice(1), o = typeof a[a.length - 1] === "object" ? a.pop() : {}, r = wobble(seed += 131), kind = sh[0];
        var g = el("g", { "class": "ink " + (o.c || (kind === "mark" ? "o" : "k")) }, svg), it = { g: g, step: si, id: o.id, parts: [] };
        g.shape = sh;
        items.push(it);
        function path(d, cls, extra) {
          var p = el("path", Object.assign({ d: d, "class": cls || "" }, extra), g);
          it.parts.push({ kind: "path", el: p, dash: o.dash });
          return p;
        }
        function fade(node, ms) { it.parts.push({ kind: "fade", el: node, ms: ms || 250 }); }
        function words(x, y, s, size, anchor, max) {
          var rows = String(s).split("\n"), lh = size * 1.12, top = y - (rows.length - 1) * lh / 2;
          rows.forEach(function (row, i) {
            var t = el("text", { x: x, y: n(top + i * lh), "text-anchor": anchor || "middle", "dominant-baseline": "central", "font-size": size }, g);
            t.textContent = row;
            var cid = uid + clips++, c = el("clipPath", { id: cid }, defs), box = el("rect", { x: 0, y: 0, width: W, height: H }, c);
            t.setAttribute("clip-path", "url(#" + cid + ")");
            it.parts.push({ kind: "text", el: t, clip: box, size: size, max: max, chars: row.length });
          });
        }
        if (kind === "box") {
          if (o.fill) fade(el("path", { d: "M" + a[0] + " " + a[1] + "h" + a[2] + "v" + a[3] + "h" + -a[2] + "z", "class": "tint" }, g), 200);
          path(rect(r, a[0], a[1], a[2], a[3]));
          if (a[4]) words(a[0] + a[2] / 2, o.at === "top" ? a[1] + 19 : a[1] + a[3] / 2, a[4], o.size || 25, "middle", a[2] - 10);
        } else if (kind === "oval") {
          if (o.fill) fade(el("ellipse", { cx: a[0], cy: a[1], rx: a[2], ry: a[3], "class": "tint" }, g), 200);
          path(oval(r, a[0], a[1], a[2], a[3]));
          if (a[4]) words(a[0], a[1], a[4], o.size || 25, "middle", a[2] * 1.7);
        } else if (kind === "line") path(stroke(r, a[0], a[1], a[2], a[3], 1));
        else if (kind === "arrow") {
          var x1 = a[0], y1 = a[1], x2 = a[2], y2 = a[3], b = o.bend || 0, L = Math.hypot(x2 - x1, y2 - y1) || 1;
          var mx = (x1 + x2) / 2 - (y2 - y1) / L * b, my = (y1 + y2) / 2 + (x2 - x1) / L * b, ang = Math.atan2(y2 - my, x2 - mx), hd = 12;
          path(b ? "M" + x1 + " " + y1 + "Q" + n(mx + r(2)) + " " + n(my + r(2)) + " " + x2 + " " + y2 : stroke(r, x1, y1, x2, y2, 1).replace(/[^ ]+ [^ ]+$/, x2 + " " + y2));
          path("M" + n(x2 - hd * Math.cos(ang - 0.5)) + " " + n(y2 - hd * Math.sin(ang - 0.5)) + "L" + x2 + " " + y2 + "L" + n(x2 - hd * Math.cos(ang + 0.5)) + " " + n(y2 - hd * Math.sin(ang + 0.5)), "solid");
          if (a[4]) {
            var up = Math.abs(x2 - x1) > Math.abs(y2 - y1), qx = (x1 + x2) / 4 + mx / 2, qy = (y1 + y2) / 4 + my / 2;
            words(up ? qx : qx + (o.at === "left" ? -9 : 9), up ? qy + (o.at === "below" ? 17 : -16) : qy, a[4], o.size || 22, up ? "middle" : o.at === "left" ? "end" : "start", o.w);
          }
        } else if (kind === "text") words(a[0], a[1], a[2], o.size || 26, o.at === "left" ? "start" : o.at === "right" ? "end" : "middle", o.w);
        else if (kind === "icon") {
          var s = a[3] / 100;
          path(ICONS[a[0]], "", { transform: "translate(" + n(a[1] - a[3] / 2) + " " + n(a[2] - a[3] / 2) + ") scale(" + s + ")", "vector-effect": "non-scaling-stroke" });
          it.parts[it.parts.length - 1].scale = s;
          if (a[4]) words(a[1], a[2] + a[3] / 2 + 16, a[4], o.size || 23, "middle", o.w || 150);
        } else if (kind === "bar") {
          var bar = el("path", { d: rect(r, a[0], a[1], a[2], a[3]) + "z", "class": "solidfill" }, g), bid = uid + clips++, bc = el("clipPath", { id: bid }, defs);
          it.parts.push({ kind: "wipe", el: bar, clip: el("rect", { x: a[0] - 4, y: 0, width: 0, height: H }, bc), w: a[2] + 8, x: a[0], y: a[1] + a[3] / 2 });
          bar.setAttribute("clip-path", "url(#" + bid + ")");
          if (a[4]) words(a[0] + a[2] / 2, a[1] + a[3] / 2, a[4], o.size || 22, "middle", a[2] - 6);
          it.parts.forEach(function (p) { if (p.kind === "text") p.el.setAttribute("class", "onbar"); });
        } else if (kind === "mark") path(stroke(r, a[0], a[1] + a[3] / 2, a[0] + a[2], a[1] + a[3] / 2, 1), "marker", { style: "stroke-width:" + a[3] });
        else if (kind === "wave") {
          var d = "M" + a[0] + " " + a[1], up2 = 1;
          for (var x = a[0]; x < a[2]; x += 12) { d += "q6 " + (up2 ? -6 : 6) + " 12 0"; up2 = !up2; }
          path(d);
        } else if (kind === "squiggle") {
          for (var row = 0; row < (a[3] || 1); row++) path(stroke(r, a[0], a[1] + row * 13, a[0] + a[2] * (row === a[3] - 1 && row ? 0.6 : 1), a[1] + row * 13, 1), "thin");
        } else if (kind === "cross") {
          var c = a[2] / 2;
          path(stroke(r, a[0] - c, a[1] - c, a[0] + c, a[1] + c, 1), "thick"); path(stroke(r, a[0] + c, a[1] - c, a[0] - c, a[1] + c, 1), "thick");
          if (!o.c) g.setAttribute("class", "ink r");
        } else if (kind === "tick") {
          var q = a[2] / 2;
          path("M" + (a[0] - q) + " " + a[1] + "L" + (a[0] - q * 0.3) + " " + (a[1] + q * 0.8) + "L" + (a[0] + q) + " " + (a[1] - q), "thick");
          if (!o.c) g.setAttribute("class", "ink g");
        } else if (kind === "send") {
          var tx = el("text", { x: 0, y: 0, "text-anchor": "middle", "dominant-baseline": "central", "font-size": o.size || 22 });
          tx.textContent = a[4] || "";
          var pill = el("rect", { "class": "pill", rx: 14, y: -17, height: 34 }, g);
          g.appendChild(tx);
          g.setAttribute("class", "slip " + (o.c || "b"));
          it.parts.push({ kind: "send", el: g, a: a, pill: pill, text: tx });
        }
      });
    });
    return items;
  }

  // Measures text once fonts are ready and gives every stroke its start time.
  function schedule(items, board) {
    var plan = [];
    board.steps.forEach(function (st, si) {
      var t = si && (st.clear || st.rub) ? 450 : 150;
      items.forEach(function (it) {
        if (it.step !== si) return;
        it.start = t;
        it.parts.forEach(function (p) {
          p.start = t;
          if (p.kind === "path") {
            p.len = p.el.getTotalLength() * (p.scale || 1);
            p.dur = Math.max(130, Math.min(1500, p.len / SPEED * 1000));
            if (p.scale) p.dur = Math.max(450, Math.min(1100, p.len / 620 * 1000));
          } else if (p.kind === "text") {
            p.el.setAttribute("font-size", p.size);
            var w = p.el.getComputedTextLength();
            if (p.max && w > p.max) { p.el.setAttribute("font-size", n(Math.max(14, p.size * p.max / w))); }
            p.box = p.el.getBBox();
            p.clip.setAttribute("x", p.box.x - 4); p.clip.setAttribute("y", p.box.y - 6);
            p.clip.setAttribute("height", p.box.height + 12);
            p.dur = Math.max(180, Math.min(1100, p.chars * 38));
          } else if (p.kind === "send") {
            var tw = p.text.getComputedTextLength() + 18;
            p.pill.setAttribute("width", tw); p.pill.setAttribute("x", -tw / 2);
            p.dur = 1300;
          } else p.dur = p.ms || Math.max(250, Math.min(900, p.w / SPEED * 1300));
          t += p.dur + (p.kind === "fade" ? 0 : 60);
        });
        t += 70;
      });
      plan.push(t);
    });
    return plan;
  }

  // Shows the board as it is `ms` into step `si`. Returns where the pen tip is, or null.
  function paint(items, si, ms) {
    var pen = null;
    items.forEach(function (it) {
      var out = it.step > si || (it.gone != null && it.gone < si), op = 1;
      if (it.gone === si) op = Math.max(0, 1 - ms / 380);
      if (it.step === si && ms < it.start) out = true;
      it.g.style.display = out || op === 0 ? "none" : "";
      it.g.style.opacity = op;
      if (out) return;
      it.parts.forEach(function (p) {
        var k = it.step < si ? 1 : Math.max(0, Math.min(1, (ms - p.start) / p.dur)), live = k > 0 && k < 1;
        if (p.kind === "path") {
          var full = p.len / (p.scale || 1);
          p.el.style.visibility = k ? "" : "hidden";
          p.el.style.strokeDasharray = k === 1 ? (p.dash && !p.el.classList.contains("solid") ? "7 7" : "none") : full + " " + full;
          p.el.style.strokeDashoffset = k === 1 ? 0 : full * (1 - k);
          if (live) {
            var q = p.el.getPointAtLength(full * k);
            pen = p.scale ? (function (m) { return [m.e + q.x * m.a, m.f + q.y * m.d]; })(p.el.transform.baseVal.consolidate().matrix) : [q.x, q.y];
          }
        } else if (p.kind === "text") {
          p.clip.setAttribute("width", k === 1 ? W : (p.box.width + 8) * k);
          if (live) pen = [p.box.x + p.box.width * k, p.box.y + p.box.height * (0.6 + 0.12 * Math.sin(ms / 38))];
        } else if (p.kind === "wipe") {
          p.clip.setAttribute("width", p.w * k);
          if (live) pen = [p.x + p.w * k, p.y];
        } else if (p.kind === "fade") p.el.style.opacity = k;
        else if (p.kind === "send") {
          var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          it.g.style.display = live ? "" : "none";
          it.g.setAttribute("transform", "translate(" + n(p.a[0] + (p.a[2] - p.a[0]) * e) + " " + n(p.a[1] + (p.a[3] - p.a[1]) * e) + ")");
          it.g.style.opacity = k < 0.1 ? k * 10 : k > 0.88 ? (1 - k) / 0.12 : 1;
        }
      });
    });
    return pen;
  }

  function svgFor(board, cls) {
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, "class": "wb " + (cls || ""), role: "img", "aria-label": T.one(board.q) });
    return svg;
  }
  // A still picture of the finished board, for cards.
  T.boardThumb = function (host, board) {
    var svg = svgFor(board);
    svg.setAttribute("aria-hidden", "true"); svg.removeAttribute("role");
    host.appendChild(svg);
    var items = build(svg, board);
    schedule(items, board);
    paint(items, board.steps.length - 1, 1e9);
  };

  T.mountBoard = function (host, board) {
    var si = 0, ms = 0, playing = false, raf, prev, dead = false, speed = T.load("speed", 1), last = board.steps.length - 1;
    host.innerHTML = '<div class="board"><div class="viz-ctl" role="group" aria-label="Whiteboard controls">' +
      '<button data-a="play" class="btn sm"></button><button data-a="prev" class="btn sm ghost" aria-label="' + _("ముందు అడుగు") + '">‹</button>' +
      '<button data-a="next" class="btn sm ghost" aria-label="' + _("తరువాత అడుగు") + '">›</button><span class="count"></span>' +
      '<label class="spd"><span class="vh">' + _("వేగం") + '</span><select data-a="speed">' + [0.5, 1, 1.5, 2].map(function (s) { return '<option value="' + s + '"' + (s === speed ? " selected" : "") + ">" + s + "×</option>"; }).join("") +
      '</select></label></div><div class="sheet"></div><div class="segs">' + board.steps.map(function (s, i) { return '<button data-s="' + i + '" aria-label="' + _("అడుగు ") + (i + 1) + '"><i></i></button>'; }).join("") +
      '</div><p class="caption" aria-live="polite"></p></div>';
    var $ = function (s) { return host.querySelector(s); };
    var svg = svgFor(board), items = build(svg, board), pen, plan;
    $(".sheet").appendChild(svg);
    pen = el("g", { "class": "pen" }, svg);
    pen.innerHTML = '<path class="pen-body" d="M8-12L52-66q7-7 14-1t1 14L22 1z"/><path class="pen-tip" d="M0 0L8-12 22 1z"/><path class="pen-band" d="M43-55L58-42"/>';
    plan = schedule(items, board);

    // Drawing time or reading time, whichever is longer.
    function hold(i) {
      var words = T.one(board.steps[i].say).length + (T.lang === "both" ? T.two(board.steps[i].say).length : 0);
      return Math.max(plan[i] + 900, 900 + words * (T.lang === "te" ? 62 : 52));
    }
    function draw() {
      var p = paint(items, si, ms);
      pen.style.display = p && playing ? "" : "none";
      if (p) pen.setAttribute("transform", "translate(" + n(p[0]) + " " + n(p[1]) + ")");
      host.querySelectorAll(".segs i").forEach(function (x, i) { x.style.width = (i < si ? 100 : i > si ? 0 : Math.min(100, ms / hold(si) * 100)) + "%"; });
    }
    function label() {
      $("[data-a=play]").textContent = playing ? _("❚❚ ఆపండి") : si === last && ms >= plan[last] ? _("↻ మళ్ళీ") : _("▶ ప్లే");
      $("[data-a=prev]").disabled = si === 0;
      $("[data-a=next]").disabled = si === last && ms >= plan[last];
      $(".count").textContent = si + 1 + " / " + (last + 1);
    }
    function go(i, at) {
      si = Math.max(0, Math.min(last, i)); ms = at;
      $(".caption").innerHTML = T.fmt(board.steps[si].say);
      host.querySelectorAll(".segs button").forEach(function (b, k) { if (k === si) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      draw(); label();
    }
    function frame(now) {
      if (!playing || dead) return;
      ms += Math.min(100, now - (prev || now)) * speed; prev = now;
      if (ms >= hold(si)) {
        if (si === last) { ms = Math.max(ms, plan[last]); playing = false; draw(); label(); return; }
        go(si + 1, 0);
      } else draw();
      raf = requestAnimationFrame(frame);
    }
    function play(on) {
      if (on && si === last && ms >= plan[last]) go(0, 0);
      playing = on; prev = 0; cancelAnimationFrame(raf); label(); draw();
      if (on) raf = requestAnimationFrame(frame);
    }
    // The first press on "next" finishes the current drawing, the second one moves on.
    function next() {
      if (ms < plan[si]) go(si, plan[si]);
      else if (si < last) { go(si + 1, T.reduced() ? plan[si + 1] : 0); if (!T.reduced()) play(true); }
    }
    host.querySelector(".board").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.s) { play(false); go(+b.dataset.s, plan[+b.dataset.s]); }
      if (b.dataset.a === "play") play(!playing);
      if (b.dataset.a === "prev") { play(false); go(si - 1, plan[si - 1]); }
      if (b.dataset.a === "next") next();
    });
    $("[data-a=speed]").addEventListener("change", function (e) { speed = +e.target.value; T.save("speed", speed); });
    // Text widths change when the handwriting fonts arrive.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!dead) { plan = schedule(items, board); draw(); } });
    if (T.reduced()) go(0, plan[0]); else { go(0, 0); play(true); }
    return {
      toggle: function () { play(!playing); },
      next: next,
      prev: function () { play(false); go(si - 1, plan[Math.max(0, si - 1)]); },
      show: function (i) { play(false); go(i, plan[i]); },
      stop: function () { dead = true; cancelAnimationFrame(raf); }
    };
  };
})();
