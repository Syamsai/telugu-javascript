// Checks for the whiteboard and the interface text. Used by check.mjs.
import fs from "node:fs";
import path from "node:path";

const TE = /[\u0C00-\u0C7F]/;
const SHAPES = "box oval arrow line text icon send bar mark wave squiggle cross tick".split(" ");
const FIELDS = "id group lv star q te lessons short steps pts code trap more".split(" ");

export function checkBoards(T, fail) {
  const seen = new Set();
  for (const b of T.boardList) {
    const at = `board ${b.id}`;
    const need = (ok, msg) => ok || fail(at, msg);
    // Telugu text needs its English after " ~~ ".
    const two = (s, where) => {
      if (typeof s !== "string" || !s) return fail(at, `${where} is empty`);
      if (!TE.test(s)) return need(!s.includes("~~") || s.split(" ~~ ").length === 2, `${where}: bad ~~ in ${s.slice(0, 50)}`);
      const p = s.split(" ~~ ");
      need(p.length === 2 && TE.test(p[0]) && !TE.test(p[1]), `${where} needs "Telugu ~~ English": ${s.slice(0, 50)}`);
      p.forEach(x => need((x.match(/\*\*/g) || []).length % 2 === 0 && (x.match(/`/g) || []).length % 2 === 0, `${where}: unbalanced ** or \`: ${x.slice(0, 50)}`));
    };
    need(!seen.has(b.id), "id is used twice"); seen.add(b.id);
    Object.keys(b).forEach(k => need(FIELDS.includes(k), `unknown field ${k}`));
    need(["tricky", "concept", "scenario"].includes(b.group), `unknown group ${b.group}`);
    need(T.levels[b.lv], `unknown level ${b.lv}`);
    need(b.q && !TE.test(b.q), "q must be English");
    need(b.te && TE.test(b.te), "te must be Telugu");
    need(b.lessons?.length, "links to no lesson");
    b.lessons.forEach(l => need(T.lessons[l], `unknown lesson ${l}`));
    need(!b.code || !TE.test(b.code), "code must be English");
    two(b.short, "short"); two(b.trap, "trap");
    b.pts.forEach(x => two(x, "pts"));
    b.more.forEach(m => { need(!TE.test(m[0]), "a follow-up question must be English"); two(m[1], "more"); });
    const ids = new Set();
    b.steps.forEach((s, i) => {
      two(s.say, `step ${i + 1}`);
      need(TE.test(s.say), `step ${i + 1} has no Telugu`);
      need(s.art?.length, `step ${i + 1} draws nothing`);
      (s.rub || []).forEach(x => need(ids.has(x), `step ${i + 1} rubs out unknown id ${x}`));
      (s.art || []).forEach(a => {
        need(SHAPES.includes(a[0]), `step ${i + 1}: unknown shape ${a[0]}`);
        need(a[0] !== "icon" || T.boardIcons[a[1]], `step ${i + 1}: unknown icon ${a[1]}`);
        a.slice(1).forEach(x => {
          // A bar may stay unlabelled.
          if (typeof x === "string" && a[0] !== "icon" && (x || a[0] !== "bar")) two(x, `label in step ${i + 1}`);
          if (x?.id) ids.add(x.id);
        });
        if (a[0] === "icon" && typeof a[5] === "string") two(a[5], `label in step ${i + 1}`);
      });
    });
  }
  const stars = T.boardList.filter(b => b.star).length;
  if (stars !== 3) fail("boards", `${stars} boards have star: true, the home page shows 3`);
}

// Every Telugu string inside _("…") or P("…") needs an entry in js/en/ui.js.
export function checkUi(T, root, fail) {
  for (const f of fs.readdirSync(path.join(root, "js")).filter(f => f.endsWith(".js"))) {
    const js = fs.readFileSync(path.join(root, "js", f), "utf8");
    const keys = [...js.matchAll(/\b[_P]\("((?:\\.|[^"\\])*)"/g)].map(m => JSON.parse(`"${m[1]}"`));
    for (const m of js.matchAll(/^ {4}\["(?:tricky|concept|scenario)", "(.*?)", "(.*?)"\]/gm)) keys.push(m[1], m[2]);
    for (const k of keys) if (TE.test(k) && !T.uiDict[k]) fail(`js/${f}`, `no English in js/en/ui.js for: ${k.slice(0, 70)}`);
  }
}
