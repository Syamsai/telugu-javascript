/*
  Three language modes: "te", "en" and "both".

  Telugu is the source text everywhere. English comes from js/en/*.js:
    TJS.en(id, { path: "English" })   lessons, roadmap, glossary. path is the position of the
                                      Telugu string: "t", "s0.b.1", "s2.viz.f.3.2", "quiz.0.1.2".
                                      Code and console output go line by line: "s1.code#4" is line 4.
    TJS.ui({ "Telugu": "English" })   buttons, headings and messages in the scripts.

  In "both" mode prose carries the two languages in one string as START te SEP en END. T.fmt shows
  both, T.esc and T.one keep the Telugu. Labels inside diagrams, code and buttons stay in Telugu
  there, because two languages do not fit.
*/
(function () {
  var T = window.TJS, TE = /[\u0C00-\u0C7F]/, PAIR = /\u0002([^\u0001]*)\u0001([^\u0003]*)\u0003/g, dict = {}, words = {}, cache = {};

  T.LANGS = ["te", "en", "both"];
  T.setLang = function (l) {
    var h = document.documentElement;
    T.lang = l;
    if (!h || !h.dataset) return;
    h.dataset.lang = l;
    h.lang = l === "en" ? "en" : "te";
  };

  T.en = function (id, map) { dict[id] = Object.assign(dict[id] || {}, map); };
  T.ui = function (map) { Object.assign(words, map); };
  T.enDict = dict;
  T.uiDict = words;

  function pair(te, en) { return "\u0002" + te + "\u0001" + en + "\u0003"; }
  T.one = function (s) { return String(s == null ? "" : s).replace(PAIR, "$1"); };
  T.two = function (s) { return String(s).replace(PAIR, "$2"); };

  // Interface text: T.s gives one language, T.p gives prose that T.fmt can show in both.
  T.s = function (te) { return T.lang === "en" ? words[te] || te : te; };
  T.p = function (te) { return T.lang === "en" ? words[te] || te : T.lang === "both" && words[te] ? pair(te, words[te]) : te; };
  T.code = function (code) {
    return code.replace(/^( *)(.*[\u0C00-\u0C7F].*)$/gm, function (m, pad, l) { return pad + T.s(l); });
  };

  function lines(p) { return /(^|\.)(code|out)$|^quiz\.\d+\.4$/.test(p); }
  T.kind = function (p) {
    if (p.indexOf("#") > 0) return "code";
    if (/\.(act|see|warnOut)(\.|$)/.test(p)) return "test";
    return /viz\.(nodes|panels)\.|viz\.f\.\d+\.[01](\.|$)|(^|\.)art\./.test(p) ? "label" : "prose";
  };

  // Copies a content tree, passing every Telugu string through fn(path, text).
  T.walk = function walk(node, fn, path) {
    path = path || "";
    if (typeof node === "string") {
      if (!TE.test(node)) return node;
      if (!lines(path)) return fn(path, node);
      return node.split("\n").map(function (l, i) { return TE.test(l) ? fn(path + "#" + (i + 1), l) : l; }).join("\n");
    }
    if (Array.isArray(node)) return node.map(function (x, i) { return walk(x, fn, path + (path === "s" ? "" : path ? "." : "") + i); });
    if (node && typeof node === "object") {
      var o = {};
      Object.keys(node).forEach(function (k) {
        o[k] = walk(node[k], fn, (path ? path + "." : "") + (k === "steps" ? "s" : k));
      });
      return o;
    }
    return node;
  };

  T.local = function (id, root) {
    if (T.lang === "te") return root;
    var key = T.lang + " " + id, d = dict[id] || {};
    return cache[key] || (cache[key] = T.walk(root, function (p, te) {
      var en = d[p];
      if (en == null) return te;
      return T.lang === "en" ? en : T.kind(p) === "prose" ? pair(te, en) : te;
    }));
  };

  T.lang = T.load("lang", "te");
  if (T.LANGS.indexOf(T.lang) < 0) T.lang = "te";
  T.setLang(T.lang);
})();
