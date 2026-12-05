#!/usr/bin/env node
/* ===== KapiPasta - Android: budowanie kursu =====
   1) wczytuje content/_common.js i content/NN_*.js (vm),
   2) tworzy 4 warianty: Kotlin/Java × PL/EN (teksty T(), «pl|en», słownik DICT, fragmenty ⟦…⟧ i luki __{…}__),
   3) sprawdza wszystko w prawdziwym emulatorze (tools/verify.py → Chrome bez okna → tools/verify.html):
      przykłady działają, odpowiedź „Co pokaże ekran?” jest liczona z uruchomienia, rozwiązania przechodzą testy,
      kod startowy i wersje z błędem – nie,
   4) zapisuje js/data/course.js (odpowiedzi jako skróty i zaplombowane teksty – js/seal.js).
   Opcje: --only=NN (tylko działy o numerze NN), --fast (tylko PL), --nocheck (bez emulatora), --check (bez zapisu) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const Seal = require('../js/seal.js');
const ROOT = path.join(__dirname, '..');
const ARGS = process.argv.slice(2);
const opt = k => { const a = ARGS.find(x => x === '--' + k || x.startsWith('--' + k + '=')); return a ? (a.includes('=') ? a.split('=')[1] : true) : null; };
const ONLY = opt('only'), FAST = !!opt('fast'), NOCHECK = !!opt('nocheck'), CHECKONLY = !!opt('check');
const CIDS = ['kt', 'java'], LGS = FAST ? ['pl'] : ['pl', 'en'];
const problems = [];
const P = (w, m) => problems.push(`${w}: ${m}`);

/* ---------- wczytanie treści ---------- */
const ctx = vm.createContext({ console });
const files = fs.readdirSync(path.join(ROOT, 'content')).filter(f => /^\d+.*\.js$/.test(f)).sort();
vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', '_common.js'), 'utf8'), ctx, { filename: '_common.js' });
for (const f of files) {
  if (ONLY && !ONLY.split(',').some(n => f.startsWith(n.padStart(2, '0')))) { vm.runInContext(`CUR=${JSON.stringify(f)};`, ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', f), 'utf8'), ctx, { filename: f }); ctx.COURSE[ctx.COURSE.length - 1].__skip = true; continue; }
  vm.runInContext(`CUR=${JSON.stringify(f)};`, ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', f), 'utf8'), ctx, { filename: f });
}
const COURSE = ctx.COURSE, DICT = ctx.DICT, SN = ctx.SN, KT_TXT = ctx.KT_TXT;

/* ---------- tłumaczenie tekstów i kodu ---------- */
const pickT = (x, lg) => (x && typeof x === 'object' && !Array.isArray(x) && ('pl' in x) ? x[lg] : x);
const DKEYS = () => Object.keys(DICT).sort((a, b) => b.length - a.length);
let DRE = null;
function tx(s, lg) {
  if (s == null) return s;
  s = String(s).replace(/«([^«»|]*)\|([^«»]*)»/g, (m, a, b) => (lg === 'en' ? b : a));
  if (lg === 'en' && Object.keys(DICT).length) {
    if (!DRE) DRE = new RegExp('\\b(' + DKEYS().map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'g');
    s = s.replace(DRE, m => DICT[m]);
  }
  return s;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function resolveHtml(html, cid, lg) {
  return String(html || '').replace(/@@S(\d+)@@/g, (m, n) => { const s = SN[+n]; const code = tx(s[cid], lg); const lang = s.lang || cid; return `<pre class="snip" data-lang="${lang}"${s.title ? ` data-title="${esc(tx(pickT(s.title, lg), lg))}"` : ''}>${esc(code.replace(/^\n+|\s+$/g, ''))}</pre>`; })
    .replace(/@@K(\d+)@@/g, (m, n) => tx(KT_TXT[+n][cid], lg));
}
const T = (x, cid, lg) => resolveHtml(tx(pickT(x, lg), lg), cid, lg);
/* pliki aplikacji dla kursu: tłumaczenie + usunięcie znaczników */
const MARK_RE = /⟦([\s\S]*?)⟧/g;
function appFiles(app, cid, lg) {
  const src = app && app[cid]; if (!src) return null;
  const o = {}; for (const [k, v] of Object.entries(src)) o[tx(k, lg)] = tx(v, lg); return o;
}
const solOf = files => map(files, v => v.replace(MARK_RE, '$1').replace(/__\{([^}]*)\}__/g, (m, a) => a.split('|||')[0]));
function startOf(files) { return map(files, (v, k) => v.replace(MARK_RE, (m, inner) => { const xml = /\.xml$/.test(k); const indent = (/^\n?([ \t]*)/.exec(inner) || [])[1] || ''; const first = inner.replace(/^\n/, ''); const lead = /^\n/.test(inner); return (lead ? '\n' : '') + (xml ? indent + '<!-- TODO -->' : (first.match(/^[ \t]*/)[0]) + '// TODO'); })); }
const map = (o, f) => { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = f(v, k); return r; };
const hasMark = files => Object.values(files).some(v => MARK_RE.test(v) && (MARK_RE.lastIndex = 0, true));
function shuffleSeeded(a, seed) { let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } const r = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }; const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
const stepsTx = (steps, lg) => JSON.parse(tx(JSON.stringify(steps || []), lg));
const norm = s => String(s == null ? '' : s).replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').trim();

/* ---------- zadania do sprawdzenia w emulatorze ---------- */
const JOBS = [];
const job = (o) => { o.n = JOBS.length; JOBS.push(o); return o.n; };

/* ---------- budowa ---------- */
const OUT = {}; CIDS.forEach(c => { OUT[c] = {}; });
const PENDING = []; // funkcje uzupełniane po weryfikacji
let ntask = 0, nex = 0;
COURSE.forEach((ch, ci) => {
  const chNum = ci + 1;
  if (!ch.id) P('ch' + chNum, 'no id');
  for (const cid of CIDS) for (const lg of LGS) {
    const lessons = [];
    const CH = { id: ch.id, icon: ch.icon, name: map(ch.name, v => tx(pickT(v, lg), lg)), topic: tx(pickT(ch.topic, lg), lg), ek: ch.ek || [], lessons };
    (OUT[cid][lg] = OUT[cid][lg] || []).push(CH);
    if (ch.__skip) { CH.__skip = true; continue; }
    ch.lessons.forEach((L, li) => {
      const LL = { id: L.id, title: tx(pickT(L.title, lg), lg), theory: T(L.theory, cid, lg), ex: [], tasks: [] };
      if (L.more) LL.more = T(L.more, cid, lg);
      lessons.push(LL);
      (L.ex || []).forEach((ex, k) => {
        const w = `${ch.id}/${L.id}/ex${k}/${cid}/${lg}`;
        const f = appFiles(ex.app, cid, lg); if (!f) { P(w, 'no app for ' + cid); return; }
        const E = { title: tx(pickT(ex.title, lg), lg), files: solOf(f), main: ex.main || (cid === 'kt' ? 'MainActivity.kt' : 'MainActivity.java') };
        if (ex.cap) E.cap = T(ex.cap, cid, lg);
        if (ex.steps) E.steps = stepsTx(ex.steps, lg);
        if (ex.opts) E.opts = ex.opts;
        LL.ex.push(E); nex++;
        job({ w, kind: 'ex', cid, lg, files: E.files, steps: E.steps || [], opts: ex.opts });
      });
      L.tasks.forEach((t, k) => {
        const id = `${L.id}.${k + 1}`;
        const w = `${ch.id}/${id}/${cid}/${lg}`;
        const tid = cid + ':' + id;
        if (![1, 2, 3].includes(t.l)) P(w, 'bad level ' + t.l);
        const o = { id, t: t.t, l: t.l };
        if (t.kind) o.kind = t.kind;
        o.q = T(t.q, cid, lg);
        const sec = {};
        if (t.why) sec.why = T(t.why, cid, lg); else if (t.t !== 'code') P(w, 'missing why');
        if (t.hint) o.hint = T(t.hint, cid, lg);
        if (cid === CIDS[0] && lg === LGS[0]) ntask++;
        switch (t.t) {
          case 'quiz': {
            if (t.kind === 'out') {
              const f = appFiles(t.app, cid, lg); if (!f) { P(w, 'no app'); break; }
              o.files = solOf(f); o.steps = stepsTx(t.steps, lg); o.read = tx(t.read, lg); o.main = t.main || (cid === 'kt' ? 'MainActivity.kt' : 'MainActivity.java');
              const wrong = (t.wrong || []).map(x => norm(tx(pickT(x, lg), lg)));
              const n = job({ w, kind: 'out', cid, lg, files: o.files, steps: o.steps, read: o.read, opts: t.opts });
              PENDING.push(R => {
                const r = R[n]; if (!r || !r.ok) { P(w, 'out: run failed ' + JSON.stringify(r && r.err || r)); return; }
                const shown = norm(r.val);
                if (!shown) P(w, 'out: empty value');
                const opts = [shown].concat(wrong);
                if (new Set(opts).size !== opts.length) P(w, 'out: a wrong option equals the right one / duplicates: ' + JSON.stringify(opts));
                o.opts = shuffleSeeded(opts, id); o.ah = Seal.h(tid, shown);
                o.x = Seal.seal(tid + '/' + lg, sec);
              });
              return lessons.length && LL.tasks.push(o);
            }
            const opts = t.opts.map(x => tx(pickT(x, lg), lg));
            if (new Set(opts).size !== opts.length) P(w, 'duplicate opts');
            if (t.app) { const f = appFiles(t.app, cid, lg); if (f) { o.files = solOf(f); o.main = t.main; } }
            if (t.code) o.code = SNIPinline(t.code, cid, lg);
            o.opts = shuffleSeeded(opts, id); o.ah = Seal.h(tid, opts[0]);
            break;
          }
          case 'fill': {
            const f = appFiles(t.app, cid, lg); if (!f) { P(w, 'no app'); break; }
            const file = t.file || Object.keys(f).find(k => /__\{/.test(f[k]));
            if (!file || !/__\{/.test(f[file] || '')) { P(w, 'fill: no blanks'); break; }
            const blanks = []; const shown = f[file].replace(/__\{([^}]*)\}__/g, (m, a) => { blanks.push(a.split('|||')); return '___'; });
            o.files = Object.assign(solOf(f), { [file]: shown }); o.file = file; o.n = blanks.length;
            o.ansh = blanks.map((alts, i) => alts.map(x => Seal.h(tid + '#' + i, Seal.nrm(x))));
            sec.sol = blanks.map(a => a[0]);
            o.steps = t.steps ? stepsTx(t.steps, lg) : null;
            job({ w, kind: 'sol', cid, lg, files: solOf(f), steps: o.steps || [] });
            break;
          }
          case 'bug': {
            const f = appFiles(t.app, cid, lg); if (!f) { P(w, 'no app'); break; }
            const fixed = solOf(f);
            const spec = t.bug[cid]; if (!spec) { P(w, 'bug: no spec for ' + cid); break; }
            const [good, bad] = spec.map(x => tx(x, lg));
            const file = t.file || Object.keys(fixed).find(k => fixed[k].includes(good));
            if (!file) { P(w, 'bug: fragment not found: ' + good); break; }
            const lines = fixed[file].split('\n'); const ln = lines.findIndex(l => l.includes(good));
            if (lines.filter(l => l.includes(good)).length !== 1) P(w, 'bug: fragment not unique: ' + good);
            if (good === bad) P(w, 'bug: good == bad');
            const buggy = lines.slice(); buggy[ln] = buggy[ln].replace(good, bad);
            o.files = Object.assign({}, fixed, { [file]: buggy.join('\n') }); o.file = file;
            o.lh = Seal.h(tid, ln + 1);
            sec.fix = lines[ln].trim(); sec.line = ln + 1;
            o.steps = t.steps ? stepsTx(t.steps, lg) : null;
            job({ w, kind: 'sol', cid, lg, files: fixed, steps: o.steps || [] });
            job({ w: w + '/buggy', kind: 'bad', cid, lg, files: o.files, steps: o.steps || [], cause: t.cause });
            break;
          }
          case 'code': {
            const f = appFiles(t.app, cid, lg); if (!f) { P(w, 'no app'); break; }
            if (!hasMark(f) && !t.start) { P(w, 'code: no ⟦…⟧ region'); }
            const sol = solOf(f), start = t.start ? solOf(appFiles(t.start, cid, lg)) : startOf(f);
            o.start = start; o.steps = stepsTx(t.steps, lg);
            o.file = t.file && t.file !== 'activity_main.xml' ? tx(t.file, lg).replace(/\.kt$|\.java$/, cid === 'kt' ? '.kt' : '.java') : (t.file || Object.keys(f).find(k => MARK_RE.test(f[k]) && (MARK_RE.lastIndex = 0, true)) || Object.keys(f)[0]);
            if (t.kind === 'layout') o.file = 'activity_main.xml';
            sec.sol = sol;
            job({ w, kind: 'sol', cid, lg, files: sol, steps: o.steps });
            job({ w: w + '/start', kind: 'start', cid, lg, files: start, steps: o.steps });
            break;
          }
          default: P(w, 'unknown type ' + t.t);
        }
        o.x = Seal.seal(tid + '/' + lg, sec);
        LL.tasks.push(o);
      });
    });
  }
});
function SNIPinline(code, cid, lg) { const c = typeof code === 'object' ? code[cid] : code; return tx(c, lg); }

/* ---------- weryfikacja w emulatorze ---------- */
let RES = [];
if (!NOCHECK && JOBS.length) {
  const tmp = path.join(ROOT, 'tools', '.jobs.json'); const out = path.join(ROOT, 'tools', '.results.json');
  fs.writeFileSync(tmp, JSON.stringify(JOBS));
  const t0 = Date.now();
  const r = cp.spawnSync(process.env.PYTHON || 'python3', [path.join(__dirname, 'verify.py'), tmp, out], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) { console.error('verify.py failed'); process.exit(2); }
  RES = JSON.parse(fs.readFileSync(out, 'utf8'));
  for (const j of JOBS) {
    const res = RES[j.n];
    if (!res) { P(j.w, 'no result'); continue; }
    const e = res.err ? `${res.err.kind} ${res.err.file}:${res.err.line} ${res.err.msg}` : '';
    if (j.kind === 'ex' && !res.ok) P(j.w, 'example fails: ' + e + ' ' + JSON.stringify(res.results || []).slice(0, 300));
    if (j.kind === 'sol' && !res.ok) P(j.w, 'solution fails: ' + e + ' ' + JSON.stringify((res.results || []).filter(x => !x.ok)).slice(0, 300));
    if (j.kind === 'start' && res.ok) P(j.w, 'starter passes the test');
    if (j.kind === 'bad' && res.ok) P(j.w, 'buggy version passes the test');
    if (j.kind === 'bad' && j.cause && !(res.err && res.err.kind === j.cause)) P(j.w, `buggy version should end with ${j.cause}, got ${res.err ? res.err.kind : 'test fail'}`);
  }
  console.log(`emulator: ${JOBS.length} runs · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
PENDING.forEach(f => f(RES));
// zgodność odpowiedzi „Co pokaże ekran?” w Kotlinie i Javie
for (const lg of LGS) OUT.kt[lg] && OUT.kt[lg].forEach((ch, ci) => ch.lessons.forEach((L, li) => L.tasks.forEach((t, k) => {
  const j = OUT.java[lg][ci].lessons[li].tasks[k];
  if (t.kind === 'out' && j && t.opts && j.opts && JSON.stringify([...t.opts].sort()) !== JSON.stringify([...j.opts].sort())) P(`${ch.id}/${t.id}/${lg}`, 'out: Kotlin and Java answers differ ' + JSON.stringify(t.opts) + ' / ' + JSON.stringify(j.opts));
})));
// liczba zadań w działach
COURSE.forEach((ch, ci) => { if (ch.__skip) return; const n = ch.lessons.reduce((a, L) => a + L.tasks.length, 0); const lv = [1, 2, 3].map(l => ch.lessons.reduce((a, L) => a + L.tasks.filter(t => t.l === l).length, 0)); console.log(`${String(ci + 1).padStart(2)} ${ch.id.padEnd(14)} ${String(n).padStart(3)} zadań (poziomy ${lv.join('/')})`); if (n < 30) P(ch.id, `only ${n} tasks (< 30)`); });

console.log(`${COURSE.length} działów · ${ntask} zadań · ${nex / CIDS.length / LGS.length} przykładów`);
if (problems.length) { console.log('\nPROBLEMY (' + problems.length + '):'); problems.slice(0, 120).forEach(p => console.log(' - ' + p)); if (!opt('force')) process.exit(1); }
if (CHECKONLY || ONLY) { console.log('OK (nothing written)'); process.exit(0); }
if (FAST) { console.log('OK (--fast: nothing written)'); process.exit(0); }
const data = { kt: OUT.kt, java: OUT.java };
fs.mkdirSync(path.join(ROOT, 'js', 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'js', 'data', 'course.js'), '/* Wygenerowane przez tools/build.js – nie edytuj ręcznie */\nwindow.COURSE = ' + JSON.stringify(data) + ';\n');
console.log('written js/data/course.js ' + Math.round(fs.statSync(path.join(ROOT, 'js', 'data', 'course.js')).size / 1024) + ' KB');
