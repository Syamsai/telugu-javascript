// Content checks: node tools/check.mjs              (everything, in Telugu and English)
//                 node tools/check.mjs 02-functions     (only the lessons of js/lessons/02-functions.js)
// Runs every runnable example and compares its real output with what the lesson shows.
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { load, checkEnglish } from "./i18n.mjs";
import { checkBoards, checkUi } from "./boards.mjs";

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

const { T, missing, files } = load();
missing.forEach(src => fail("index.html", `missing ${src}`));

const planned = T.phases.flatMap(p => p.lessons);
planned.forEach(id => T.lessons[id] || fail("roadmap", `no lesson "${id}"`));
checkEnglish(T, fail);
checkBoards(T, fail);
checkUi(T, path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), fail);
Object.keys(T.lessons).forEach(id => planned.includes(id) || fail(id, "not in roadmap"));
T.glossary.forEach(g => T.lessons[g[2]] || fail("glossary", `${g[0]} links to unknown lesson ${g[2]}`));

const only = process.argv.slice(2).flatMap(f => files[f]);
const chosen = id => !only.length || only.includes(id);
let seen = new Map(), runs = [];
const example = (at, code, out) => { if (!known.has(code + out)) { known.add(code + out); runs.push([at, code, out]); } };
const clean = s => s.replace(/^[!+]/, "");
const known = new Set();
for (const lang of ["te", "en"]) {
T.lang = lang;
seen = new Map();
for (const l of T.order().filter(l => chosen(l.id))) {
  if (!l.min || !l.t || !l.te) fail(l.id, "missing min / t / te");
  if (!l.steps.some(s => s.viz || s.lab)) fail(l.id, "has no visual");
  if (!l.steps.some(s => s.real)) fail(l.id, "has no real-world example");
  if (!l.quiz?.length) fail(l.id, "has no quiz");
  l.steps.forEach((s, i) => {
    const at = `${l.id} step ${i + 1}${lang === "en" ? " (English)" : ""}`;
    if (!s.t) fail(at, "no title");
    if (s.lab && !T.labs[s.lab]) fail(at, `unknown lab ${s.lab}`);
    if (s.code && s.out && !s.nv) example(at, s.code, s.out);
    const v = s.viz;
    if (!v) return;
    const ids = new Set((v.nodes || v.panels).map(x => x[0]));
    (v.links || []).forEach(x => x.length === 2 && x.every(id => ids.has(id)) || fail(at, `bad link ${x}`));
    v.f.forEach((f, k) => {
      if (f.length !== 3 || !f[2]) fail(`${at} frame ${k + 1}`, "needs [line/move, state, note]");
      Object.keys(f[1] || {}).forEach(id => ids.has(id) || fail(`${at} frame ${k + 1}`, `unknown id ${id}`));
      if (v.nodes) {
        let m; try { m = T.parseMove(f[0]); } catch { fail(`${at} frame ${k + 1}`, `bad move ${f[0]}`); return; }
        m.on.forEach(id => ids.has(id) || fail(`${at} frame ${k + 1}`, `unknown node ${id}`));
      } else if (v.code) {
        const n = v.code.split("\n").length;
        [].concat(f[0] || []).forEach(x => (x >= 1 && x <= n) || fail(`${at} frame ${k + 1}`, `line ${x} outside 1..${n}`));
      }
    });
    const out = v.code && !v.nv && v.panels.find(p => p[2] === "out");
    if (out) example(at + " (trace)", v.code, T.panelsAt(v, v.f.length - 1)[out[0]].map(clean).join("\n"));
  });
  (l.quiz || []).forEach((q, i) => {
    if (q.length < 4 || !(q[2] >= 0 && q[2] < q[1].length)) fail(`${l.id} quiz ${i + 1}`, "bad shape");
  });
  (l.qa || []).forEach(q => {
    if (q.length !== 3) fail(`${l.id} qa ${q[0]}`, "bad shape");
    if (seen.has(q[0])) fail(l.id, `question ${q[0]} already in ${seen.get(q[0])}`);
    seen.set(q[0], l.id);
  });
}
}
for (let n = 1; n <= 193; n++) if (!only.length && !seen.has(n)) fail("questions", `${n} is not covered`);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tjs-"));
const run = ([at, code, want], i) => new Promise(done => {
  const file = path.join(tmp, i + ".cjs");
  // Browsers print strings bare and never wrap long objects; make Node do the same.
  fs.writeFileSync(file, `require("util").inspect.defaultOptions.breakLength=Infinity;process.on("uncaughtException",e=>console.log("Uncaught "+e));\n(0,eval)(${JSON.stringify(code)});`);
  const p = spawn(process.execPath, [file], { timeout: 9000 });
  let got = "";
  p.stdout.on("data", d => got += d); p.stderr.on("data", d => got += d);
  p.on("close", () => {
    const n = s => s.replace(/\r/g, "").trim().split("\n").map(x => x.trim()).join("\n");
    if (n(got) !== n(want)) fail(at, `output differs\n--- lesson\n${n(want)}\n--- real\n${n(got)}\n`);
    done();
  });
});
for (let i = 0; i < runs.length; i += 8) await Promise.all(runs.slice(i, i + 8).map((r, k) => run(r, i + k)));
fs.rmSync(tmp, { recursive: true, force: true });

const qn = T.questions().length;
console.log(`${T.order().length} lessons, ${qn} questions, ${T.boardList.length} boards, ${runs.length} examples run`);
const shown = errors.filter(m => !only.length || only.some(id => m.startsWith(id + " ") || m.startsWith(id + ":")));
if (shown.length) { console.error("\n" + shown.join("\n")); process.exit(1); }
console.log("All checks passed");
