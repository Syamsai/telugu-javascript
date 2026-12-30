(function () {
  var T = (window.TJS = { lessons: {}, labs: {} });

  // github.io origins are shared between repos, so every key is prefixed.
  T.load = function (k, d) {
    try { var v = localStorage.getItem("tjs." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  };
  T.save = function (k, v) {
    try { localStorage.setItem("tjs." + k, JSON.stringify(v)); } catch (e) {}
  };

  T.lesson = function (l) { T.lessons[l.id] = l; };

  // Bilingual strings (see i18n.js) show only their first language where markup is not possible.
  T.esc = function (s) {
    return T.one(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // Lesson text supports `code` and **bold** only; everything else is escaped.
  T.fmt = function (s) {
    var te = T.one(s), en = T.two(s);
    if (te !== en && s != null) return T.fmt(te) + '<span class="en2" lang="en">' + T.fmt(en) + "</span>";
    return String(s == null ? "" : s).split(/(`[^`]+`)/).map(function (part) {
      if (part[0] === "`" && part.length > 2) return '<code lang="en" translate="no">' + T.esc(part.slice(1, -1)) + "</code>";
      return T.esc(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    }).join("");
  };

  var KW = "const let var function return if else for while do of in new class extends super this static get set async await yield try catch finally throw typeof instanceof delete void import export from default switch case break continue true false null undefined";
  var RE = new RegExp(
    "(//.*$|/\\*.*?\\*/|<!--.*?-->)" +
    "|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)" +
    "|\\b(" + KW.split(" ").join("|") + ")\\b" +
    "|\\b(\\d[\\d_.]*n?)\\b" +
    "|([A-Za-z_$][\\w$]*)(?=\\()", "g");
  T.hl = function (line) {
    var out = "", last = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(line))) {
      out += T.esc(line.slice(last, m.index));
      var cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : "f";
      out += '<i class="' + cls + '">' + T.esc(m[0]) + "</i>";
      last = m.index + m[0].length;
    }
    return out + T.esc(line.slice(last));
  };
  T.codeHtml = function (code) {
    return '<pre class="code" lang="en" translate="no" tabindex="0"><code>' +
      code.split("\n").map(function (l) { return '<span class="ln">' + (T.hl(l) || " ") + "</span>"; }).join("") + "</code></pre>";
  };

  T.done = function () { return T.load("done", []); };
  T.isDone = function (id) { return T.done().indexOf(id) >= 0; };
  T.setDone = function (id, on) {
    var d = T.done().filter(function (x) { return x !== id; });
    if (on) d.push(id);
    T.save("done", d);
  };

  // Ordered list of lessons following the roadmap.
  T.order = function () {
    var out = [];
    T.local("@phases", T.phases).forEach(function (p, pi) {
      p.lessons.forEach(function (id) {
        if (T.lessons[id]) out.push(Object.assign({ phase: p, pi: pi, n: out.length + 1 }, T.local(id, T.lessons[id])));
      });
    });
    return out;
  };

  T.questions = function () {
    var out = [];
    T.order().forEach(function (l) {
      (l.qa || []).forEach(function (q) { out.push({ n: q[0], q: q[1], a: q[2], lesson: l }); });
    });
    return out.sort(function (a, b) { return a.n - b.n; });
  };

  T.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  T.reduced = function () { return matchMedia("(prefers-reduced-motion: reduce)").matches; };

  // Runs user code in a throwaway worker so an endless loop can be killed.
  T.run = function (code, onLine, onEnd) {
    var LIMIT = 4000;
    var boot =
      "var __f=function(v,d,seen){d=d||0;seen=seen||[];if(typeof v==='string')return d?JSON.stringify(v):v;" +
      "if(typeof v==='bigint')return v+'n';if(typeof v==='symbol')return v.toString();" +
      "if(typeof v==='function')return (/^class/.test(Function.prototype.toString.call(v))?'[class ':'[Function ')+(v.name||'anonymous')+']';" +
      "if(v===null||typeof v!=='object')return Object.is(v,-0)?'-0':String(v);" +
      "if(v instanceof Error)return v.name+': '+v.message;if(v instanceof Date)return isNaN(v)?'Invalid Date':v.toISOString();if(v instanceof RegExp)return String(v);" +
      "if(seen.indexOf(v)>=0)return '[Circular]';seen=seen.concat([v]);" +
      "if(d>4)return '…';var r=function(x){return __f(x,d+1,seen)};" +
      "if(Array.isArray(v))return v.length?'[ '+Array.from(v,r).join(', ')+' ]':'[]';" +
      "if(v instanceof Map)return 'Map('+v.size+') {'+Array.from(v,function(e){return r(e[0])+' => '+r(e[1])}).join(', ')+'}';" +
      "if(v instanceof Set)return 'Set('+v.size+') {'+Array.from(v,r).join(', ')+'}';" +
      "if(v instanceof Promise)return 'Promise {…}';" +
      "var n=v.constructor&&v.constructor.name;var ks=Object.keys(v);" +
      "return (n&&n!=='Object'?n+' ':'')+(ks.length?'{ '+ks.map(function(k){return k+': '+r(v[k])}).join(', ')+' }':'{}')};" +
      "['log','info','warn','error','table','debug'].forEach(function(m){console[m]=function(){postMessage({t:m,s:Array.prototype.map.call(arguments,function(a){return __f(a)}).join(' ')})}});" +
      "self.addEventListener('unhandledrejection',function(e){e.preventDefault();postMessage({t:'error',s:'Uncaught (in promise) '+__f(e.reason)})});" +
      "onmessage=function(e){try{(0,eval)(e.data)}catch(x){postMessage({t:'error',s:'Uncaught '+__f(x)})}postMessage({t:'sync'})};";
    var url = URL.createObjectURL(new Blob([boot], { type: "text/javascript" }));
    var w = new Worker(url), lines = 0, sync = false, ended = false;
    function end(reason) {
      if (ended) return;
      ended = true; clearTimeout(timer); w.terminate(); URL.revokeObjectURL(url); onEnd(reason);
    }
    var timer = setTimeout(function () { end(sync ? "ok" : "timeout"); }, LIMIT);
    w.onmessage = function (e) {
      if (e.data.t === "sync") { sync = true; return; }
      if (++lines > 300) return end("flood");
      onLine(e.data.t, e.data.s);
    };
    w.onerror = function (e) { e.preventDefault(); onLine("error", e.message); };
    w.postMessage(code);
    return function () { end("stopped"); };
  };
})();
