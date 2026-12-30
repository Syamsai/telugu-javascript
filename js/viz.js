/*
  Visual player. Two kinds of picture:

  trace  { code, panels: [[id, label, kind]], f: [[line, { panelId: [items] }, note]] }
         line: 1-based, 0 for none, or an array. Panel contents carry over to later frames.
         kind: "stack" | "queue" | "out" | "" (memory)

  flow   { nodes: [[id, label, "emoji caption", x, y]], links: [[a, b]], f: [[move, { nodeId: badge }, note]] }
         move: "a>b:label" sends a packet, "@a,b" lights nodes up, "" does nothing.
         A badge, label or panel item starting with "!" is bad, "+" is good; null clears a badge.
*/
(function () {
  var T = window.TJS, _ = T.s, P = T.p, MOVE_MS = 1000;

  function tone(s) {
    s = String(s);
    return s[0] === "!" ? ["bad", s.slice(1)] : s[0] === "+" ? ["good", s.slice(1)] : ["", s];
  }

  T.panelsAt = function (viz, i) {
    var s = {};
    viz.panels.forEach(function (p) { s[p[0]] = []; });
    for (var k = 0; k <= i; k++) Object.assign(s, viz.f[k][1] || {});
    return s;
  };
  T.parseMove = function (m) {
    if (!m) return { on: [] };
    if (m[0] === "@") return { on: m.slice(1).split(",") };
    var r = /^(\w+)>(\w+)(?::([\s\S]*))?$/.exec(m);
    return { from: r[1], to: r[2], label: r[3] || "", on: [r[1], r[2]] };
  };

  function trace(stage, viz) {
    var codeEl;
    if (viz.code) {
      stage.insertAdjacentHTML("beforeend", T.codeHtml(viz.code));
      codeEl = stage.querySelector(".code");
    }
    var grid = T.el("div", "panels"), els = {};
    grid.style.setProperty("--cols", viz.cols || Math.min(viz.panels.length, 3));
    viz.panels.forEach(function (p) {
      var e = T.el("section", "panel " + (p[2] || "mem"), "<h4>" + T.fmt(p[1]) + '</h4><div class="items"></div>');
      grid.appendChild(e); els[p[0]] = e;
    });
    stage.appendChild(grid);
    return {
      show: function (i, animate) {
        var cur = T.panelsAt(viz, i), prev = i ? T.panelsAt(viz, i - 1) : {};
        var lines = [].concat(viz.f[i][0] || []);
        if (codeEl) {
          var all = codeEl.querySelectorAll(".ln");
          all.forEach(function (l, n) { l.classList.toggle("on", lines.indexOf(n + 1) >= 0); });
          var first = all[lines[0] - 1];
          if (first && codeEl.scrollHeight > codeEl.clientHeight) codeEl.scrollTop = first.offsetTop - codeEl.clientHeight / 2;
        }
        viz.panels.forEach(function (p) {
          var now = cur[p[0]] || [], was = (prev[p[0]] || []).slice();
          els[p[0]].classList.toggle("changed", JSON.stringify(now) !== JSON.stringify(prev[p[0]] || []));
          els[p[0]].querySelector(".items").innerHTML = now.map(function (t) {
            var at = was.indexOf(t), fresh = at < 0, k = tone(t);
            if (!fresh) was.splice(at, 1);
            return '<div class="item ' + k[0] + (fresh && animate ? " new" : "") + '">' + T.esc(k[1]) + "</div>";
          }).join("") || '<div class="empty">' + (p[2] === "out" ? "›" : _("ఖాళీ")) + "</div>";
        });
      },
      stop: function () {}
    };
  }

  function flow(stage, viz) {
    var pos = {}, els = {}, timer;
    var box = T.el("div", "flow");
    if (viz.tall) box.classList.add("tall");
    viz.nodes.forEach(function (n) { pos[n[0]] = [n[3], n[4] == null ? 50 : n[4]]; });
    var links = viz.links || viz.nodes.slice(1).map(function (n, i) { return [viz.nodes[i][0], n[0]]; });
    box.innerHTML = '<svg aria-hidden="true">' + links.map(function (l) {
      var a = pos[l[0]], b = pos[l[1]];
      return '<line x1="' + a[0] + '%" y1="' + a[1] + '%" x2="' + b[0] + '%" y2="' + b[1] + '%"/>';
    }).join("") + "</svg>";
    viz.nodes.forEach(function (n) {
      var cap = /^((?:\p{Extended_Pictographic}[\u200d\ufe0f]?)*)\s*(.*)$/u.exec(n[2] || "");
      var e = T.el("div", "node", (cap[1] ? '<span class="ico" aria-hidden="true">' + cap[1] + "</span>" : "") + "<b>" + T.esc(n[1]) + "</b>" +
        (cap[2] ? "<small>" + T.esc(cap[2]) + "</small>" : "") + '<em class="badge" hidden></em>');
      e.style.left = pos[n[0]][0] + "%"; e.style.top = pos[n[0]][1] + "%";
      box.appendChild(e); els[n[0]] = e;
    });
    var pk = T.el("div", "packet"); box.appendChild(pk);
    stage.appendChild(box);
    // Labels grow and shrink with badges and screen size, so keep every node inside the frame.
    function fit() {
      var W = box.clientWidth, H = box.clientHeight;
      if (!W) return;
      Object.keys(els).forEach(function (id) {
        var e = els[id], w = e.offsetWidth / 2 + 5, h = e.offsetHeight / 2 + 5;
        e.style.left = Math.max(w, Math.min(W - w, pos[id][0] / 100 * W)) + "px";
        e.style.top = Math.max(h, Math.min(H - h, pos[id][1] / 100 * H)) + "px";
      });
    }
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    return {
      show: function (i, animate) {
        clearTimeout(timer);
        var badges = {};
        for (var k = 0; k <= i; k++) Object.assign(badges, viz.f[k][1] || {});
        var mv = T.parseMove(viz.f[i][0]);
        Object.keys(els).forEach(function (id) {
          els[id].classList.toggle("on", mv.on.indexOf(id) >= 0);
          var b = els[id].querySelector(".badge"), v = badges[id];
          b.hidden = v == null || v === "";
          if (!b.hidden) { var t = tone(v); b.textContent = t[1]; b.className = "badge " + t[0]; }
        });
        fit();
        if (!mv.from) { pk.style.opacity = 0; return; }
        var a = pos[mv.from], z = pos[mv.to], lb = tone(mv.label);
        pk.className = "packet " + lb[0];
        pk.textContent = lb[1];
        pk.style.transition = "none"; pk.style.opacity = 1;
        if (!animate || T.reduced()) {
          pk.style.left = (a[0] + z[0]) / 2 + "%"; pk.style.top = (a[1] + z[1]) / 2 + "%";
          return;
        }
        pk.style.left = a[0] + "%"; pk.style.top = a[1] + "%";
        void pk.offsetWidth;
        pk.style.transition = "left " + MOVE_MS + "ms ease-in-out, top " + MOVE_MS + "ms ease-in-out";
        pk.style.left = (a[0] + z[0]) / 2 + "%"; pk.style.top = (a[1] + z[1]) / 2 + "%";
        timer = setTimeout(function () {
          pk.style.transition = "left .7s ease-in, top .7s ease-in, opacity .25s .5s";
          pk.style.left = z[0] + "%"; pk.style.top = z[1] + "%"; pk.style.opacity = 0;
        }, MOVE_MS + 900);
      },
      stop: function () { clearTimeout(timer); window.removeEventListener("resize", fit); }
    };
  }

  T.mountViz = function (host, viz) {
    var idx = 0, timer, playing = false, speed = T.load("speed", 1), last = viz.f.length - 1;
    host.innerHTML =
      '<div class="viz"><div class="viz-ctl" role="group" aria-label="Animation controls">' +
      '<button data-a="play" class="btn sm"></button>' +
      '<button data-a="prev" class="btn sm ghost" aria-label="' + _("ముందు frame") + '">‹</button>' +
      '<button data-a="next" class="btn sm ghost" aria-label="' + _("తరువాత frame") + '">›</button>' +
      '<span class="count"></span>' +
      '<label class="spd"><span class="vh">' + _("వేగం") + '</span><select data-a="speed">' +
      [0.5, 1, 1.5, 2].map(function (s) { return '<option value="' + s + '"' + (s === speed ? " selected" : "") + ">" + s + "×</option>"; }).join("") +
      "</select></label></div>" +
      '<div class="stage"></div><div class="bar"><i></i></div><p class="note" aria-live="polite"></p></div>';
    var $ = function (s) { return host.querySelector(s); };
    var r = viz.nodes ? flow($(".stage"), viz) : trace($(".stage"), viz);

    function show(i, animate) {
      idx = Math.max(0, Math.min(last, i));
      r.show(idx, animate);
      $(".note").innerHTML = T.fmt(viz.f[idx][2]);
      $(".count").textContent = idx + 1 + " / " + (last + 1);
      $(".bar i").style.width = ((idx + 1) / (last + 1)) * 100 + "%";
      $("[data-a=prev]").disabled = idx === 0;
      $("[data-a=next]").disabled = idx === last;
      label();
    }
    function label() {
      $("[data-a=play]").textContent = playing ? _("❚❚ ఆపండి") : idx === last ? _("↻ మళ్ళీ") : _("▶ ప్లే");
    }
    function tick() {
      clearTimeout(timer);
      if (!playing) return;
      if (idx === last) { playing = false; label(); return; }
      timer = setTimeout(function () { show(idx + 1, true); tick(); }, (2400 + viz.f[idx][2].length * 28) / speed);
    }
    function play(on) {
      if (on && idx === last) show(0, true);
      playing = on; label(); tick();
    }
    function step(d) { playing = false; clearTimeout(timer); show(idx + d, d > 0); }

    host.querySelector(".viz-ctl").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.a === "play") play(!playing);
      if (b.dataset.a === "prev") step(-1);
      if (b.dataset.a === "next") step(1);
    });
    $("[data-a=speed]").addEventListener("change", function (e) { speed = +e.target.value; T.save("speed", speed); tick(); });

    show(0, true);
    play(!T.reduced());
    return { toggle: function () { play(!playing); }, stop: function () { playing = false; clearTimeout(timer); r.stop(); } };
  };
})();
