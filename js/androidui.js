/* ===== KapiPasta - Android: lekcje, zadania, plac zabaw, emulator (Running Devices) i CappyCoder Android =====
   Nadpisuje ogólne widoki z js/app.js. Aplikacje uruchamia KapiDroid (js/droid/*.js) – ten sam silnik, którym
   tools/build.js sprawdził treść kursu. */
const mainFile = () => (S.course === 'kt' ? 'MainActivity.kt' : 'MainActivity.java');
const langOfFile = f => (/\.xml$/.test(f) ? 'xml' : /\.kts?$/.test(f) ? 'kt' : /\.java$/.test(f) ? 'java' : 'text');
// kolejność plików: kod aktywności, układy, zasoby, reszta
function fileRank(f) { if (/MainActivity\.(kt|java)$/.test(f)) return 0; if (/\.(kt|java)$/.test(f)) return 1; if (/^activity_main\.xml$/.test(f)) return 2; if (/^[\w]+\.xml$/.test(f) && !/strings|colors|themes|dimens|arrays/.test(f)) return 3; if (/AndroidManifest/.test(f)) return 6; return 4; }
const fileOrderA = files => Object.keys(files).sort((a, b) => fileRank(a) - fileRank(b) || a.localeCompare(b));
const unesc = s => String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
// fragmenty kodu w teorii: <pre class="snip" data-lang="kt|java|xml"> -> blok kodu z podświetlaniem
function snips(html) {
  return String(html || '').replace(/<pre class="snip" data-lang="(\w+)"(?: data-title="([^"]*)")?>([\s\S]*?)<\/pre>/g, (m, lg, title, code) => {
    const t = title ? unesc(title) : lg === 'xml' ? 'activity_main.xml' : mainFile();
    return codeBlock(unesc(code), { title: t, lang: lg === 'kotlin' ? 'kt' : lg });
  });
}
/* ---------- Running Devices (emulator) ---------- */
V.dev = V.dev || false; V.devMsg = null;
function devPanel() {
  const m = V.devMsg;
  return `<div class="pane-title dev-title"><span>📱 Running Devices</span><span class="sp"></span><button class="tb-btn" data-act="devrerun" title="${tr('devRerun')}">⟳</button><button class="tb-btn" data-act="devstop" title="${tr('devStop')}">■</button><button class="tb-btn" data-act="devclose" title="${tr('close')}">✕</button></div>
${m ? `<div class="devmsg ${m.kind}">${m.html}</div>` : ''}<div id="devslot" class="devslot"></div>`;
}
function devMount() {
  const box = document.getElementById('devices'); if (!box) return;
  box.classList.toggle('show', !!V.dev);
  if (!V.dev) return;
  if (!box.querySelector('#devslot')) box.innerHTML = devPanel();
  const slot = box.querySelector('#devslot'); if (slot) KD.mount(slot);
  setTimeout(() => CC.emulator && CC.emulator.fit && CC.emulator.fit(), 30);
}
function devMsg(m) { V.devMsg = m; const box = document.getElementById('devices'); if (box) { const old = box.querySelector('.devmsg'); if (old) old.remove(); if (m) box.querySelector('.dev-title').insertAdjacentHTML('afterend', `<div class="devmsg ${m.kind}">${m.html}</div>`); } }
function errHtml(err) {
  if (!err) return '';
  const where = err.file ? `<code>${esc(err.file)}${err.line ? ':' + err.line : ''}</code> ` : '';
  if (err.kind === 'compile') return `🛑 <b>${tr('compileErr')}</b><br>${where}<pre class="errpre">${esc(err.msg)}</pre>`;
  return `💥 <b>${tr('crashErr')}</b> ${where}<pre class="errpre">${esc((err.full || err.type || '') + ': ' + err.msg)}</pre>`;
}
let LAST_RUN = null;
async function runApp(files, o = {}) {
  V.dev = true; if (!document.querySelector('#devices.show')) { const box = document.getElementById('devices'); if (box) { box.innerHTML = devPanel(); } }
  devMount();
  LAST_RUN = { files, o };
  devMsg(null);
  S.codeRuns = (S.codeRuns || 0) + 1; saveSoon();
  let r;
  if (o.steps) r = await KD.check(files, S.course, o.steps, { uiLang: S.lang, slow: o.slow }); else r = await KD.run(files, S.course, { uiLang: S.lang });
  if (r.err) devMsg({ kind: 'bad', html: errHtml(r.err) });
  return r;
}
/* ---------- lekcja ---------- */
function lessonView() {
  const C = course(), ch = C[V.ci], L = ch && ch.lessons[V.li]; if (!L) { V.view = 'welcome'; return welcomeView(); }
  const ts = stageTasks(L), lp = lessonProg(L);
  const head = `<div class="crumb">// ${esc(chName(ch))} › ${esc(fname(V.ci, V.li, L))}</div><h1>${chIcon(ch)} ${W().les} ${V.ci + 1}.${V.li + 1}: ${esc(L.title)}</h1>
<div class="lesson-nav"><button class="${V.phase === 'theory' ? 'on' : ''}" data-act="phase" data-a="theory">📖 ${tr('theory')}</button><button class="${V.phase !== 'theory' ? 'on' : ''}" data-act="phase" data-a="tasks">🧩 ${tr('tasks')} (${lp.d}/${lp.n})</button></div>`;
  if (V.phase === 'theory') {
    let h = `<div class="readme">${snips(L.theory)}</div>`;
    if (L.more) h += S.stage >= 2 ? `<div class="readme more"><b>${tr('more')}</b>${snips(L.more)}</div>` : `<details class="readme more"><summary>${tr('more')}</summary>${snips(L.more)}</details>`;
    (L.ex || []).forEach((ex, i) => {
      h += `<h3>📱 ${tr('exTitle')} ${i + 1}${ex.title ? ': ' + esc(ex.title) : ''}</h3>`;
      if (ex.cap) h += `<div class="excap">${capy({ size: 54 })}<div class="bubble">${ex.cap}</div></div>`;
      h += filesBlockA('ex' + i, ex.files, { main: ex.main, code: { right: `<button class="btn sm ghost" data-act="studio" data-a="ex${i}" title="${tr('studioOpen')}">🎨</button><button class="btn sm ghost" data-act="tryex" data-a="${i}" title="${tr('tryIt')}">✏️</button>${ex.steps && ex.steps.length ? `<button class="btn sm ghost" data-act="demoex" data-a="${i}" title="${tr('demo')}">🎬</button>` : ''}<button class="btn sm" data-act="runex" data-a="${i}" style="color:var(--ok)">▶ ${S.lang === 'pl' ? 'Uruchom' : 'Run'}</button>` } });
      if (ex.steps && ex.steps.length) h += `<div class="steps-note">🎬 ${tr('demoSteps')}: ${ex.steps.map(s => `<code>${esc(KD.describe(s))}</code>`).join(' → ')}</div>`;
    });
    h += `<div class="row-btns"><button class="btn pri" data-act="phase" data-a="tasks">${tr('toTasks', { n: ts.length })}</button></div>`;
    return `<div class="doc">${head}${h}</div>`;
  }
  if (V.phase === 'done') return `<div class="doc">${head}${doneView(L)}</div>`;
  if (!ts.length) return `<div class="doc">${head}<p class="muted">—</p></div>`;
  if (V.ti >= ts.length || V.ti < 0) V.ti = 0;
  const t = ts[V.ti];
  const dots = ts.map((x, i) => { const d = S.done[x.id]; return `<i class="${d && d.ok ? 'ok' : d && d.tries ? 'fail' : ''} ${i === V.ti ? 'cur' : ''}" data-act="gotask" data-a="${i}" title="${i + 1}"></i>`; }).join('');
  return `<div class="doc">${head}<div class="tprog">${dots}</div>${taskView(t, ts)}</div>`;
}
function filesBlockA(key, files, o = {}) {
  const names = fileOrderA(files); const cur = V.ftab[key] && files[V.ftab[key]] !== undefined ? V.ftab[key] : (o.main && files[o.main] !== undefined ? o.main : names[0]);
  const blk = codeBlock(files[cur], Object.assign({ title: cur, lang: langOfFile(cur) }, o.code || {}));
  if (names.length === 1) return blk;
  return `<div class="code-files">${fileTabs(key, names, cur)}${blk}</div>`;
}
const TICO2 = t => ({ quiz: t.kind === 'out' ? '📱' : '❓', fill: '✍️', bug: '🐞', code: t.kind === 'layout' ? '📐' : '🛠️' }[t.t]);
function typeChip(t) { const k = t.t === 'quiz' ? (t.kind === 'out' ? 't_out' : 't_quiz') : t.t === 'code' ? (t.kind === 'layout' ? 't_layout' : 't_code') : 't_' + t.t; return `<span class="chip acc">${TICO2(t)} ${tr(k)}</span>`; }
function stepsList(steps, res) {
  if (!steps || !steps.length) return '';
  return `<ol class="tsteps">${steps.map((s, i) => { const r = res && res[i]; return `<li class="${r ? (r.ok ? 'okt' : 'badt') : ''}">${r ? (r.ok ? '✅ ' : '❌ ') : ''}<code>${esc(KD.describe(s))}</code>${r && !r.ok && r.msg ? `<div class="tmsg">${esc(r.msg)}</div>` : ''}</li>`; }).join('')}</ol>`;
}
// pliki zadania „napisz kod” (szkic ucznia)
function draftFiles(t) { const d = S.drafts[t.id]; const base = Object.assign({}, t.start); if (d && typeof d === 'object') Object.assign(base, d); return base; }
function curSrc(t) { return draftFiles(t); }
function taskView(t, ts) {
  const A = V.ans[t.id] || (V.ans[t.id] = {});
  const done = S.done[t.id] && S.done[t.id].ok;
  let h = `<div class="task"><div class="qh">${typeChip(t)}<span class="chip">${tr('q', { i: V.ti + 1, n: ts.length })}</span><span class="chip">${'●'.repeat(t.l)}${'○'.repeat(3 - t.l)}</span>${done ? `<span class="chip" style="color:var(--ok)">✔</span>${taskSec(t.id) ? `<span class="chip" title="${esc(tr('timeSpent'))}">⏱ ${fmtDur(taskSec(t.id))}</span>` : ''}` : `<span class="chip ttimer" id="ttimer" title="${esc(tr('timeSpent'))}">⏱ ${fmtDur(liveSec(t.id))}</span>`}</div>`;
  h += `<div class="qtext">${t.q}</div>`;
  const lock = A.right;
  if (t.t === 'quiz') {
    if (t.code) h += codeBlock(t.code, { title: /^\s*</.test(t.code) ? 'activity_main.xml' : mainFile(), lang: /^\s*</.test(t.code) ? 'xml' : S.course });
    if (t.files) h += filesBlockA('t' + t.id, t.files, { main: t.main });
    if (t.kind === 'out' && t.steps && t.steps.length) h += `<div class="steps-note">👆 ${tr('outSteps')}: ${t.steps.map(s => `<code>${esc(KD.describe(s))}</code>`).join(' → ')}</div>`;
    const rnd = seeded(t.id), order = t.opts.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const multi = t.opts.some(o => String(o).includes('\n'));
    h += `<div class="opts ${multi || t.kind === 'out' ? 'mono' : ''}">${order.map((oi, k) => { const cls = (A.right || done) && isRightOpt(t, oi) ? 'right' : (A.wrong || []).includes(oi) ? 'wrong' : '';
      return `<button class="opt ${cls}" data-act="quiz" data-a="${oi}" ${lock ? 'disabled' : ''}><span class="lt">${'ABCDEF'[k]}</span><span class="ot">${t.kind === 'out' || multi ? `<code>${esc(t.opts[oi])}</code>` : esc(t.opts[oi])}</span></button>`; }).join('')}</div>`;
    if (t.kind === 'out' && (A.right || done)) h += `<div class="row-btns"><button class="btn" style="color:var(--ok)" data-act="runout">▶ ${tr('runApp')}</button></div>`;
  } else if (t.t === 'fill') {
    const others = Object.keys(t.files).filter(f => f !== t.file);
    const src = t.files[t.file]; const parts = src.split('___'); let html = '';
    parts.forEach((part, i) => { html += hl(part, langOfFile(t.file)); if (i < parts.length - 1) { const v = A.vals ? A.vals[i] : ''; html += `<input class="blank ${A.res ? (A.res[i] ? 'okb' : 'badb') : ''}" data-blank="${i}" style="width:${Math.max(4, (v || '').length + 2)}ch" value="${esc(v || '')}" autocapitalize="off" autocomplete="off" spellcheck="false" ${A.right ? 'disabled' : ''}>`; } });
    const lines = html.split('\n');
    h += `<div class="code"><div class="code-head">${fileIco(t.file)} <span>${esc(t.file)}</span></div><div class="code-body"><div class="gutter">${lines.map((_, i) => `<div>${i + 1}</div>`).join('')}</div><div class="lines">${lines.map(l => `<div class="ln">${l || ' '}</div>`).join('')}</div></div></div>`;
    if (others.length) h += `<details class="more-files"><summary>📂 ${tr('otherFiles')} (${others.length})</summary>${filesBlockA('fo' + t.id, Object.fromEntries(others.map(f => [f, t.files[f]])))}</details>`;
    if (!A.right) h += `<div class="row-btns"><button class="btn pri" data-act="checkfill">${tr('check')}</button>${(S.done[t.id] && S.done[t.id].tries >= 2) ? `<button class="btn ghost" data-act="revealfill">${tr('showAns')}</button>` : ''}</div>`;
    else h += `<div class="row-btns"><button class="btn" style="color:var(--ok)" data-act="runfill">▶ ${tr('runApp')}</button></div>`;
  } else if (t.t === 'bug') {
    const others = Object.keys(t.files).filter(f => f !== t.file);
    h += `<div class="muted" style="font-size:13px;margin-top:4px">${tr('clickLine', { f: esc(t.file) })}</div>`;
    if (t.steps && t.steps.length) h += `<div class="steps-note">🧪 ${tr('bugTest')}: ${t.steps.map(s => `<code>${esc(KD.describe(s))}</code>`).join(' → ')}</div>`;
    h += codeBlock(t.files[t.file], { title: t.file, lang: langOfFile(t.file), cls: 'bug' }).replace(/<div class="ln" data-ln="(\d+)">/g, (m, n) => { const ln = +n + 1; const right = (A.right || done) && Seal.h(t.id, ln) === t.lh; return `<div class="ln ${right ? 'right' : (A.wrong || []).includes(ln) ? 'wrong' : ''}" data-ln="${n}" data-act="${A.right ? '' : 'bugline'}" data-a="${ln}">`; });
    if (others.length) h += `<details class="more-files"><summary>📂 ${tr('otherFiles')} (${others.length})</summary>${filesBlockA('bo' + t.id, Object.fromEntries(others.map(f => [f, t.files[f]])))}</details>`;
    h += `<div class="row-btns"><button class="btn" style="color:var(--ok)" data-act="runbug">▶ ${tr('runBuggy')}</button></div>`;
  } else if (t.t === 'code') {
    const files = draftFiles(t); const names = fileOrderA(files);
    const cur = A.ftab && files[A.ftab] !== undefined ? A.ftab : t.file && files[t.file] !== undefined ? t.file : names[0]; A.ftab = cur;
    h += `<div class="cases"><b>🧪 ${tr('testSteps')}</b>${stepsList(t.steps, A.chk && A.chk.results)}</div>`;
    h += `<div class="code"><div class="ftabs">${names.map(f => `<button class="ftab ${f === cur ? 'on' : ''}" data-act="cftab" data-a="${esc(f)}">${fileIco(f)} ${esc(f)}${f === t.file ? ' ✏️' : ''}</button>`).join('')}</div><div class="code-head">${fileIco(cur)} <span>${esc(cur)}</span>${cur === t.file ? `<span class="chip acc">✏️ ${tr('yourFile')}</span>` : ''}<span class="sp"></span><button class="btn sm ghost" data-act="studio" data-a="task" title="${tr('studioOpen')}">🎨</button><button class="btn sm ghost" data-act="resetcode">${tr('reset')}</button></div>${editorHtml('ed', files[cur], 12, langOfFile(cur))}</div>`;
    h += `<div class="row-btns"><button class="btn" data-act="runcode" style="color:var(--ok)" ${A.busy ? 'disabled' : ''}>▶ ${tr('runApp')}</button><button class="btn pri" data-act="checkcode" ${A.busy ? 'disabled' : ''}>${A.busy ? '⏳ ' + tr('checking') : tr('check')}</button>${t.hint ? `<button class="btn ghost" data-act="hint">${tr('hint')}</button>` : ''}${((S.done[t.id] && S.done[t.id].tries >= 2) || done) ? `<button class="btn ghost" data-act="showsol">${tr('showSol')}</button>` : ''}</div>`;
    if (A.hint) h += `<div class="pybox l">💡 ${t.hint}</div>`;
    if (A.chk) h += resultView(t, A.chk);
    if (A.sol) { const sol = sec(t).sol || {}; h += `<h3>${tr('solution')}</h3>` + filesBlockA('sol' + t.id, sol, { main: t.file }); }
  }
  if (A.right || (done && A.showDone)) h += feedback(t, A);
  else if (A.badMsg) h += `<div class="fb badf"><div class="big">🙈 ${A.badMsg}</div>${tr('retry')}</div>`;
  if (done && !A.right) h += `<div class="row-btns"><button class="btn pri" data-act="nexttask">${V.ti === ts.length - 1 ? tr('finish') : tr('next')}</button></div>`;
  return h + '</div>';
}
function resultView(t, chk) {
  let h = '<div class="tests">';
  if (chk.err) h += `<div class="trow badt">${errHtml(chk.err)}</div>`;
  else if (chk.pass) h += `<div class="trow okt">✅ ${tr('allOk')}</div>`;
  else { const f = (chk.results || []).find(r => !r.ok); if (f) h += `<div class="trow badt">❌ ${esc(f.msg || f.step)}</div>`; }
  return h + '</div>';
}
/* ---------- akcje: uruchamianie, sprawdzanie ---------- */
async function codeRun() { const t = curTask(); if (!t || t.t !== 'code') return; syncEditor(); await runApp(draftFiles(t)); }
async function codeCheck() {
  const t = curTask(); if (!t) return; const A = V.ans[t.id];
  syncEditor(); const files = draftFiles(t);
  A.busy = true; A.chk = null; renderMain();
  let chk;
  try { chk = await runApp(files, { steps: t.steps }); } catch (e) { chk = { pass: false, err: { kind: 'crash', msg: String(e && e.message || e) } }; }
  A.busy = false; A.chk = chk;
  if (chk.pass) { A.badMsg = null; S.proofs = S.proofs || {}; S.proofs[t.id] = files; good(t, A); A.praise = tr('allOk') + ' ' + A.praise; }
  else bad(t, A, chk.err ? (chk.err.kind === 'compile' ? tr('compileErr') : tr('crashErr')) : ((chk.results || []).find(r => !r.ok) || {}).msg);
  renderMain();
}
function syncEditor() {
  const ed = document.getElementById('ed'); if (!ed) return;
  if (V.view === 'sandbox') { const f = sbFiles(); if (SB.ftab) f[SB.ftab] = ed.value; return; }
  const t = curTask(); if (!t || t.t !== 'code') return; const A = V.ans[t.id] || {};
  const d = (S.drafts[t.id] && typeof S.drafts[t.id] === 'object') ? S.drafts[t.id] : (S.drafts[t.id] = {});
  const f = A.ftab || t.file; if (f) d[f] = ed.value; saveSoon();
}
/* ---------- plac zabaw ---------- */

function sbDefault() {
  const kt = `package com.example.kapi

import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    private var licznik = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        val tvTekst = findViewById<TextView>(R.id.tvTekst)
        findViewById<Button>(R.id.btnKlik).setOnClickListener {
            licznik++
            tvTekst.text = "${S.lang === 'en' ? 'Clicks' : 'Kliknięcia'}: $licznik"
            Toast.makeText(this, "${S.lang === 'en' ? 'Hello from Kapi!' : 'Cześć od Kapi!'}", Toast.LENGTH_SHORT).show()
        }
    }
}
`;
  const java = `package com.example.kapi;

import android.os.Bundle;
import android.widget.Button;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    private int licznik = 0;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        TextView tvTekst = findViewById(R.id.tvTekst);
        Button btnKlik = findViewById(R.id.btnKlik);
        btnKlik.setOnClickListener(v -> {
            licznik++;
            tvTekst.setText("${S.lang === 'en' ? 'Clicks' : 'Kliknięcia'}: " + licznik);
            Toast.makeText(this, "${S.lang === 'en' ? 'Hello from Kapi!' : 'Cześć od Kapi!'}", Toast.LENGTH_SHORT).show();
        });
    }
}
`;
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:gravity="center"
    android:padding="24dp">

    <TextView
        android:id="@+id/tvTekst"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="${S.lang === 'en' ? 'Hello, Android!' : 'Witaj, Androidzie!'}"
        android:textSize="24sp" />

    <Button
        android:id="@+id/btnKlik"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="16dp"
        android:text="${S.lang === 'en' ? 'Click me' : 'Kliknij mnie'}" />
</LinearLayout>
`;
  return { [mainFile()]: S.course === 'kt' ? kt : java, 'activity_main.xml': xml, 'strings.xml': `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="app_name">${S.lang === 'en' ? 'My app' : 'Moja aplikacja'}</string>\n</resources>\n` };
}
function sbFiles() { if (!SB.files || SB.cid !== S.course) { SB.files = sbDefault(); SB.cid = S.course; SB.ftab = null; } return SB.files; }
function sandboxView() {
  const files = sbFiles(); const names = fileOrderA(files); const cur = SB.ftab && files[SB.ftab] !== undefined ? SB.ftab : names[0]; SB.ftab = cur;
  return `<div class="doc"><h1>🏖️ ${tr('sandbox')}</h1><p class="muted">${tr('sbDescA')}</p>
<div class="code"><div class="ftabs">${names.map(f => `<button class="ftab ${f === cur ? 'on' : ''}" data-act="sbftab" data-a="${esc(f)}">${fileIco(f)} ${esc(f)}</button>`).join('')}<button class="ftab" data-act="sbnewfile" title="${tr('sbNewFile')}">＋</button></div><div class="code-head">${fileIco(cur)} <span>${esc(cur)}</span><span class="sp"></span>${names.length > 1 && cur !== mainFile() ? `<button class="btn sm ghost" data-act="sbdelfile" data-a="${esc(cur)}">🗑️</button>` : ''}</div>${editorHtml('ed', files[cur], 16, langOfFile(cur))}</div>
<div class="row-btns"><button class="btn pri" data-act="sbrun">▶ ${tr('runApp')}</button><button class="btn" data-act="studio" data-a="sb">🎨 ${tr('studioOpen')}</button><button class="btn ghost" data-act="sbnew">📄 ${tr('sbNew')}</button></div>
${S.course === 'java' ? `<p class="muted" style="font-size:12.5px">ℹ️ ${tr('studioJava')}</p>` : ''}</div>`;
}
async function sbRun() { syncEditor(); S.sbRuns = (S.sbRuns || 0) + 1; checkBadges(); save(); await runApp(Object.assign({}, sbFiles())); }
/* ---------- CappyCoder Android (studio/index.html) ---------- */
// Projekt trafia do projektanta przez jego API (ta sama domena: iframe.contentWindow.CC), a wraca jako pliki.
let STUDIO_TASK = null, STUDIO_FROM = null;
function openStudio(files, from) {
  closeStudio();
  STUDIO_FROM = from;
  const d = document.createElement('div'); d.className = 'studio-ov'; d.id = 'studio';
  d.innerHTML = `<div class="studio-bar"><span class="lg">${logoSvg()}</span><b>CappyCoder Android</b><span class="muted">(${tr('studioD')})</span><span class="sp"></span>
${STUDIO_TASK ? `<button class="btn sm pri" data-act="studiotask">⬇ ${tr('studioTask')}</button>` : ''}<button class="btn sm ${STUDIO_TASK ? '' : 'pri'}" data-act="studioback">⬇ ${tr('studioBack')}</button><button class="btn sm ghost" data-act="studioclose" aria-label="${tr('close')}">✕</button></div>
<iframe src="studio/index.html?v=2" title="CappyCoder Android"></iframe>`;
  // ustawienia CappyCoder (ta sama domena = wspólny localStorage): język, motyw, bez ekranu powitalnego
  try { localStorage.setItem('cc.lang', JSON.stringify(S.lang)); localStorage.setItem('cc.theme', JSON.stringify(S.mode === 'dark' ? 'dark' : 'light')); localStorage.setItem('cc.onboarded', 'true'); } catch (e) { }
  document.body.appendChild(d); S.studioRuns = (S.studioRuns || 0) + 1; checkBadges(); save();
  const fr = d.querySelector('iframe');
  // projekt w Kotlinie: kod z kursu Javy zastępuje pusta aktywność w Kotlinie (CappyCoder edytuje Kotlina i układy XML)
  const src = Object.assign({}, files);
  if (S.course === 'java') { for (const k of Object.keys(src)) if (/\.java$/.test(k)) delete src[k]; src['MainActivity.kt'] = `package ${KD.PKG}\n\nimport android.os.Bundle\nimport androidx.appcompat.app.AppCompatActivity\n\nclass MainActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContentView(R.layout.activity_main)\n    }\n}\n`; }
  const { data } = KD.makeProject(src, 'kt', { appName: 'KapiPasta' });
  data.id = 'kapipasta'; data.name = 'KapiPasta';
  let tries = 0;
  const push = () => {
    tries++;
    let w = null; try { w = fr.contentWindow; } catch (e) { }
    if (w && w.CC && w.CC.project && w.CC.project.data && w.CC.project.replace) {
      try { w.CC.project.replace(JSON.parse(JSON.stringify(data))); } catch (e) { console.error(e); }
      try { clipHookFrame(fr); } catch (e) { }
      return;
    }
    if (tries < 100) setTimeout(push, 150);
  };
  fr.addEventListener('load', () => setTimeout(push, 100));
}
function studioRead() {
  let files = null;
  try { const w = document.querySelector('#studio iframe').contentWindow; files = w.CC.project.files; } catch (e) { files = null; }
  if (!files) return null;
  const out = {};
  for (const [p, v] of Object.entries(files)) {
    let m;
    if ((m = /app\/src\/main\/java\/.*\/(\w+\.kt)$/.exec(p))) { if (S.course === 'kt') out[m[1]] = v; continue; }
    if ((m = /app\/src\/main\/res\/layout\/([\w]+\.xml)$/.exec(p))) { out[m[1]] = v; continue; }
    if ((m = /app\/src\/main\/res\/values\/(strings|colors|dimens|arrays)\.xml$/.exec(p))) { out[m[1] + '.xml'] = v; continue; }
    if ((m = /app\/src\/main\/res\/(values-[\w-]+|layout-[\w-]+)\/([\w]+\.xml)$/.exec(p))) { out[m[1] + '/' + m[2]] = v; continue; }
  }
  return out;
}
function studioToTask() {
  const got = studioRead(); const t = curTask();
  if (!got || !t || t.id !== STUDIO_TASK) { toast('⚠️ ' + tr('studioNo')); return; }
  const d = (S.drafts[t.id] && typeof S.drafts[t.id] === 'object') ? S.drafts[t.id] : (S.drafts[t.id] = {});
  for (const [k, v] of Object.entries(got)) if (t.start[k] !== undefined || /\.xml$/.test(k)) d[k] = v;
  save(); const A = V.ans[t.id] || (V.ans[t.id] = {}); A.chk = null;
  closeStudio(); renderMain(); toast('🧩 ' + tr('studioTaskGot'));
}
function closeStudio() { const d = document.getElementById('studio'); if (d) d.remove(); }
function studioBack() {
  const got = studioRead(); if (!got) { toast('⚠️ ' + tr('studioNo')); return; }
  const f = Object.assign({}, sbFiles(), got); if (S.course === 'java') delete f['MainActivity.kt'];
  SB.files = f; SB.cid = S.course; SB.ftab = mainFile();
  closeStudio(); go('sandbox'); toast('🏖️ ' + tr('studioGot'));
}
/* ---------- zdarzenia (przed ogólną obsługą z app.js) ---------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, a = el.dataset.a;
  const own = ['runex', 'runcur', 'demoex', 'tryex', 'studio', 'studiotask', 'studioback', 'studioclose', 'devstop', 'devclose', 'devrerun', 'runout', 'runfill', 'runbug', 'cftab', 'sbftab', 'sbnew', 'sbnewfile', 'sbdelfile', 'resetcode', 'revealfill'];
  if (!own.includes(act)) return;
  e.stopImmediatePropagation();
  const C = course();
  const L = V.view === 'lesson' && C[V.ci] ? C[V.ci].lessons[V.li] : null;
  switch (act) {
    case 'runcur':
      if (V.view === 'sandbox') return sbRun();
      if (V.view === 'lesson' && V.phase === 'tasks') { const t = curTask(); if (t && t.t === 'code') return codeRun(); if (t && t.files) return runApp(t.files); return; }
      if (V.view === 'lesson' && L && L.ex && L.ex[0]) return runApp(L.ex[0].files);
      go('sandbox'); return;
    case 'runex': { const ex = L && L.ex[+a]; if (ex) await runApp(ex.files); return; }
    case 'demoex': { const ex = L && L.ex[+a]; if (ex) { const r = await runApp(ex.files, { steps: ex.steps, slow: 650 }); if (r.pass) devMsg({ kind: 'ok', html: '✅ ' + tr('demoOk') }); } return; }
    case 'tryex': { const ex = L && L.ex[+a]; if (!ex) return; SB.files = Object.assign({}, ex.files); SB.cid = S.course; SB.ftab = ex.main || mainFile(); go('sandbox'); return; }
    case 'studio': {
      syncEditor(); STUDIO_TASK = null; let files = null;
      if (a === 'sb') files = sbFiles();
      else if (a === 'task') { const t = curTask(); if (t) { files = draftFiles(t); STUDIO_TASK = t.id; } }
      else if (/^ex\d+$/.test(a)) { const ex = L && L.ex[+a.slice(2)]; if (ex) files = ex.files; }
      openStudio(files || sbFiles(), a); return;
    }
    case 'studiotask': studioToTask(); return;
    case 'studioback': studioBack(); return;
    case 'studioclose': closeStudio(); return;
    case 'devstop': KD.stop(); return;
    case 'devclose': KD.stop(); V.dev = false; devMount(); return;
    case 'devrerun': if (LAST_RUN) runApp(LAST_RUN.files, LAST_RUN.o.steps ? {} : {}); return;
    case 'runout': { const t = curTask(); if (t && t.files) await runApp(t.files, t.steps && t.steps.length ? { steps: t.steps, slow: 500 } : {}); return; }
    case 'runfill': { const t = curTask(); if (!t) return; const sol = sec(t).sol || []; let i = 0; const f = Object.assign({}, t.files, { [t.file]: t.files[t.file].replace(/___/g, () => sol[i++] || '') }); await runApp(f, t.steps ? { steps: t.steps, slow: 400 } : {}); return; }
    case 'runbug': { const t = curTask(); if (t) await runApp(t.files, t.steps && t.steps.length ? { steps: t.steps, slow: 400 } : {}); return; }
    case 'cftab': { syncEditor(); const t = curTask(); if (t) { V.ans[t.id].ftab = a; renderMain(); } return; }
    case 'sbftab': syncEditor(); SB.ftab = a; renderMain(); return;
    case 'sbnew': SB.files = sbDefault(); SB.cid = S.course; SB.ftab = mainFile(); renderMain(); return;
    case 'sbnewfile': { syncEditor(); const n = prompt(tr('sbNewFileQ'), 'activity_druga.xml'); if (!n || !/^[\w/-]+\.(xml|kt|java)$/.test(n)) return; const f = sbFiles(); if (f[n] === undefined) f[n] = /\.xml$/.test(n) ? (/strings|values/.test(n) ? '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n</resources>\n' : '<?xml version="1.0" encoding="utf-8"?>\n<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"\n    android:layout_width="match_parent"\n    android:layout_height="match_parent"\n    android:orientation="vertical">\n\n</LinearLayout>\n') : (S.course === 'kt' ? `package ${KD.PKG}\n\n` : `package ${KD.PKG};\n\n`); SB.ftab = n; renderMain(); return; }
    case 'sbdelfile': { const f = sbFiles(); delete f[a]; SB.ftab = mainFile(); renderMain(); return; }
    case 'resetcode': { const t = curTask(); if (!t) return; delete S.drafts[t.id]; const A = V.ans[t.id]; if (A) A.chk = null; save(); renderMain(); return; }
    case 'revealfill': { const t = curTask(); reveal(t); const A = V.ans[t.id]; A.vals = (sec(t).sol || []).slice(); A.res = null; renderMain(); return; }
  }
}, true);
/* ---------- po wyrenderowaniu ---------- */
const _afterRender = afterRender;
afterRender = function () {
  _afterRender();
  const box = document.getElementById('devices');
  if (box && V.dev && !box.querySelector('#devslot')) box.innerHTML = devPanel();
  devMount();
};
/* status silnika na pasku stanu */
window.ENG = { kt: { label: 'KapiDroid · Kotlin', state: 'ready', onState() { return () => {}; } }, java: { label: 'KapiDroid · Java → Kotlin', state: 'ready', onState() { return () => {}; } } };
