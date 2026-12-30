// English text: node tools/i18n.mjs            lists what is missing or wrong
//               node tools/i18n.mjs 02-state   prints the Telugu strings of js/lessons/02-state.js that still need English
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const TE = /[\u0C00-\u0C7F]/;

export function load(lang = "te") {
  const sandbox = { document: { documentElement: {} }, matchMedia: () => ({ matches: false }), localStorage: {}, console, URL };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8"), missing = [], files = {};
  for (const [, src] of html.matchAll(/<script src="([^"]+)"/g)) {
    const file = path.join(root, src);
    if (!fs.existsSync(file)) { missing.push(src); continue; }
    if (src.endsWith("views.js")) { new vm.Script(fs.readFileSync(file, "utf8"), { filename: src }); continue; }
    const before = Object.keys(sandbox.TJS?.lessons || {});
    vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: src });
    if (src.includes("lessons/")) files[path.basename(src, ".js")] = Object.keys(sandbox.TJS.lessons).filter(k => !before.includes(k));
  }
  sandbox.TJS.lang = lang;
  return { T: sandbox.TJS, sandbox, missing, files };
}

export function roots(T) {
  return { "@phases": T.phases, "@glossary": T.glossary, ...T.lessons };
}

const count = (s, re) => (s.match(re) || []).length;
export function checkEnglish(T, fail) {
  for (const [id, tree] of Object.entries(roots(T))) {
    const d = T.enDict[id] || {}, used = new Set();
    T.walk(tree, (p, te) => {
      used.add(p);
      const en = d[p], at = `${id} ${p}`, kind = T.kind(p);
      if (en == null || en === "") { fail(at, `no English for: ${te.slice(0, 70)}`); return te; }
      // Telugu may stay inside `code` or “quotes” when the lesson is about the Telugu text itself.
      if (kind === "prose" && TE.test(en.replace(/`[^`]*`|“[^”]*”/g, ""))) fail(at, `Telugu left in English: ${en.slice(0, 70)}`);
      if (kind === "prose" && count(en, /`/g) !== count(te, /`/g)) fail(at, `different number of \`code\` marks: ${en.slice(0, 70)}`);
      if (kind !== "code" && count(en, /\*\*/g) % 2) fail(at, "unbalanced **");
      if (kind === "label" && /^[!+]/.test(te) && te[0] !== en[0]) fail(at, `must start with ${te[0]}`);
      const move = /^\w+>\w+:[!+]?/.exec(te);
      if (kind === "label" && move && !en.startsWith(move[0])) fail(at, `must start with ${move[0]}`);
      return te;
    });
    Object.keys(d).forEach(p => used.has(p) || fail(`${id} ${p}`, "English for text that does not exist"));
  }
  Object.keys(T.enDict).forEach(id => roots(T)[id] || fail(id, "English for an unknown lesson"));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { T, files } = load(), only = process.argv[2];
  if (only) {
    const ids = files[only] || [only], out = {};
    for (const id of ids) {
      if (!roots(T)[id]) throw new Error(`unknown file or lesson: ${id}`);
      T.walk(roots(T)[id], (p, te) => { if (T.enDict[id]?.[p] == null) (out[id] ||= {})[p] = te; return te; });
    }
    console.log(JSON.stringify(out, null, 1));
  } else {
    const errors = [];
    checkEnglish(T, (at, m) => errors.push(`${at}: ${m}`));
    console.log(errors.length ? errors.join("\n") + `\n${errors.length} problems` : "English is complete");
    process.exitCode = errors.length ? 1 : 0;
  }
}
