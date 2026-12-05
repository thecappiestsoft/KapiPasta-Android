/* ===== KapiDroid: uruchamianie i sprawdzanie aplikacji na Androida w KapiPaście =====
   Silnik: emulator i interpreter Kotlina z CappyCoder Android (studio/js/…), poprawki w kfix.js, Java przez j2k.js.
   KD.mount(el)                 – emulator (Running Devices) w podanym elemencie (jeden na stronę, przenoszony między widokami)
   KD.run(files, lang, opts)    – buduje projekt i uruchamia aplikację; Promise<{ ok, err }>
   KD.check(files, lang, steps) – uruchamia aplikację, wykonuje kroki testu i zwraca { pass, results, err, log }
   files = { 'MainActivity.kt' | 'MainActivity.java': kod, 'activity_main.xml': układ, 'strings.xml': zasoby,
             'values-en/strings.xml', 'layout-land/activity_main.xml', 'AndroidManifest.xml', 'raw/…' … } */
(function (G) {
'use strict';
const KD = G.KD = G.KD || {};
const CC = G.CC;
const E = CC.emulator;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PKG = 'com.example.kapi';
const MAIN = 'app/src/main';
KD.PKG = PKG;

/* ---------- komunikaty ---------- */
const L = () => (KD.lang || 'pl');
const M = {
  pl: { noView: id => `Na ekranie nie ma widoku o id „${id}”`, expText: (id, e, g) => `${id}: oczekiwano „${e}”, jest „${g}”`, hasText: (id, e, g) => `${id}: tekst powinien zawierać „${e}”, jest „${g}”`,
    toast: (e, g) => `Oczekiwano komunikatu Toast „${e}”` + (g.length ? `, pokazano: ${g.map(x => '„' + x + '”').join(', ')}` : ', nie pokazano żadnego'), noToast: g => `Nie powinno być komunikatu Toast, a pokazano „${g}”`,
    vis: (id, e) => `${id} powinien być ${e ? 'widoczny' : 'niewidoczny'}`, en: (id, e) => `${id} powinien być ${e ? 'aktywny' : 'nieaktywny (enabled = false)'}`, chk: (id, e) => `${id} powinien być ${e ? 'zaznaczony' : 'niezaznaczony'}`,
    count: (id, e, g) => `${id}: lista powinna mieć ${e} elementów, ma ${g}`, act: (e, g) => `Na ekranie powinna być aktywność ${e}, jest ${g || 'brak'}`, log: e => `W Logcat brak wpisu z „${e}”`, pos: (a, r, b) => `${a} powinien być ${({ below: 'pod', above: 'nad', rightOf: 'na prawo od', leftOf: 'na lewo od' })[r]} ${b}`, ratio: (a, b, r, g, d) => `${d === 'h' ? 'Wysokość' : 'Szerokość'} ${a} powinna być ${r}× ${b}, jest ${g}×`, logIs: (e, g) => `Logcat powinien zawierać dokładnie:\n${e}\nzawiera:\n${g}`,
    type: (id, e, g) => `${id} powinien być typu ${e}, jest ${g}`, attr: (id, a, e, g) => `${id}: atrybut ${a} powinien mieć wartość „${e}”, jest „${g === null ? 'brak' : g}”`, dlg: e => `Powinno być okno dialogowe` + (e ? ` z tekstem „${e}”` : ''),
    noDlg: 'Nie ma okna dialogowego do kliknięcia', crash: (t, m) => `Aplikacja uległa awarii: ${t}: ${m}`, compile: 'Błąd kompilacji', notRunning: 'Aplikacja nie działa', noItem: (id, n) => `${id}: brak elementu listy nr ${n}`,
    prog: (id, e, g) => `${id}: wartość suwaka/paska powinna wynosić ${e}, jest ${g}`, val: (w, e, g) => `${w}: oczekiwano ${e}, jest ${g}`, layout: (a, b) => `${a} powinien być ${b}`, ok: 'OK' },
  en: { noView: id => `There is no view with id “${id}” on the screen`, expText: (id, e, g) => `${id}: expected “${e}”, got “${g}”`, hasText: (id, e, g) => `${id}: text should contain “${e}”, got “${g}”`,
    toast: (e, g) => `Expected the Toast “${e}”` + (g.length ? `, shown: ${g.map(x => '“' + x + '”').join(', ')}` : ', none was shown'), noToast: g => `No Toast expected, but “${g}” was shown`,
    vis: (id, e) => `${id} should be ${e ? 'visible' : 'hidden'}`, en: (id, e) => `${id} should be ${e ? 'enabled' : 'disabled (enabled = false)'}`, chk: (id, e) => `${id} should be ${e ? 'checked' : 'unchecked'}`,
    count: (id, e, g) => `${id}: the list should have ${e} items, it has ${g}`, act: (e, g) => `Activity ${e} should be on screen, it is ${g || 'none'}`, log: e => `No Logcat entry with “${e}”`, pos: (a, r, b) => `${a} should be ${({ below: 'below', above: 'above', rightOf: 'to the right of', leftOf: 'to the left of' })[r]} ${b}`, ratio: (a, b, r, g, d) => `The ${d === 'h' ? 'height' : 'width'} of ${a} should be ${r}× ${b}, it is ${g}×`, logIs: (e, g) => `Logcat should contain exactly:\n${e}\nit contains:\n${g}`,
    type: (id, e, g) => `${id} should be a ${e}, it is ${g}`, attr: (id, a, e, g) => `${id}: attribute ${a} should be “${e}”, it is “${g === null ? 'missing' : g}”`, dlg: e => `A dialog should be shown` + (e ? ` with the text “${e}”` : ''),
    noDlg: 'There is no dialog to click', crash: (t, m) => `The app crashed: ${t}: ${m}`, compile: 'Compilation error', notRunning: 'The app is not running', noItem: (id, n) => `${id}: there is no list item ${n}`,
    prog: (id, e, g) => `${id}: the slider/bar value should be ${e}, it is ${g}`, val: (w, e, g) => `${w}: expected ${e}, got ${g}`, layout: (a, b) => `${a} should be ${b}`, ok: 'OK' }
};
const KD_RANDOM = Math.random;
const SYS_TAG = /^(ActivityManager|ActivityTaskManager|Zygote|Toast|AndroidRuntime|Choreographer|MediaPlayer|ToneGenerator)$/;
const msg = (k, ...a) => { const f = (M[L()] || M.pl)[k]; return typeof f === 'function' ? f(...a) : f; };

/* ---------- projekt ---------- */
let BASE = null;
function baseFiles() {
  if (BASE) return BASE;
  const d = CC.templates.create({ template: 'empty', pkg: PKG, name: 'KapiPasta', lang: 'pl' });
  const f = {};
  for (const [p, v] of Object.entries(d.files)) { if (/\.(kt|java)$/.test(p) || /layout\/activity_main\.xml$/.test(p) || /values\/strings\.xml$/.test(p) || /AndroidManifest\.xml$/.test(p)) continue; f[p] = v; }
  BASE = { data: d, files: f };
  return BASE;
}
const pkgDir = () => `${MAIN}/java/${PKG.replace(/\./g, '/')}`;
// ścieżka w projekcie dla krótkiej nazwy pliku z zadania
function pathOf(name, text) {
  if (name === 'AndroidManifest.xml') return `${MAIN}/AndroidManifest.xml`;
  if (/^(build\.gradle(\.kts)?|proguard-rules\.pro)$/.test(name)) return `app/${name}`;
  if (/\.(kt|java)$/.test(name)) return `${pkgDir()}/${name.replace(/^.*\//, '')}`;
  if (name.includes('/')) return `${MAIN}/res/${name}`;
  if (/^\s*(<\?xml[^>]*>\s*)?<resources[\s>]/.test(text || '')) return `${MAIN}/res/values/${name}`;
  return `${MAIN}/res/layout/${name}`;
}
KD.pathOf = pathOf;
const javaMaps = {}; // ścieżka .kt -> { java: nazwa, map }
function activitiesOf(srcs) {
  const acts = [];
  for (const s of srcs) { const re = /class\s+(\w+)\s*(?:\([^)]*\))?\s*(?::|extends)\s*(AppCompatActivity|Activity|ComponentActivity|FragmentActivity)\b/g; let m; while ((m = re.exec(s))) acts.push(m[1]); }
  return acts;
}
function manifest(acts, perms, appName) {
  const main = acts.includes('MainActivity') ? 'MainActivity' : acts[0] || 'MainActivity';
  return `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
${perms.map(p => `    <uses-permission android:name="${p}" />\n`).join('')}    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.KapiPasta">
${acts.map(a => a === main ? `        <activity
            android:name=".${a}"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>\n` : `        <activity android:name=".${a}" android:exported="false" />\n`).join('')}    </application>
</manifest>`;
}
/* Buduje projekt CappyCoder z plików zadania. Zwraca { data, errors } – errors: błędy tłumaczenia Javy (javac). */
KD.makeProject = function (files, lang, opts) {
  opts = opts || {};
  const B = baseFiles();
  const out = Object.assign({}, B.files);
  const errors = [];
  for (const k in javaMaps) delete javaMaps[k];
  const srcs = [];
  for (const [name, text] of Object.entries(files || {})) {
    if (text == null) continue;
    const p = pathOf(name, text);
    if (/\.java$/.test(name)) {
      try {
        const r = KD.j2k(text, { pkg: PKG });
        const kp = p.replace(/\.java$/, '.kt');
        out[kp] = r.kt; javaMaps[kp] = { java: name, map: r.map };
        srcs.push(text);
      } catch (e) { if (e && e.java) errors.push({ file: name, line: e.line, col: e.col, msg: e.message }); else errors.push({ file: name, line: 1, col: 1, msg: 'KapiDroid: ' + (e && e.message || e) }); }
      continue;
    }
    out[p] = text;
    if (/\.kt$/.test(name)) srcs.push(text);
  }
  if (!out[`${MAIN}/res/values/strings.xml`]) out[`${MAIN}/res/values/strings.xml`] = `<resources>\n    <string name="app_name">${opts.appName || 'KapiPasta'}</string>\n</resources>`;
  else if (!/name="app_name"/.test(out[`${MAIN}/res/values/strings.xml`] || '')) out[`${MAIN}/res/values/strings.xml`] = (out[`${MAIN}/res/values/strings.xml`] || '<resources>\n</resources>').replace(/<resources([^>]*)>/, `<resources$1>\n    <string name="app_name">${opts.appName || 'KapiPasta'}</string>`);
  if (!files['AndroidManifest.xml']) {
    const perms = [];
    const all = Object.values(files).join('\n');
    if (/ACCESS_FINE_LOCATION|LocationManager|requestLocationUpdates|getLastKnownLocation|FusedLocation/.test(all)) perms.push('android.permission.ACCESS_FINE_LOCATION');
    if (/INTERNET|URL\(|HttpURLConnection|readText\(\)/.test(all)) perms.push('android.permission.INTERNET');
    if (/CAMERA/.test(all)) perms.push('android.permission.CAMERA');
    if (/POST_NOTIFICATIONS|NotificationCompat/.test(all)) perms.push('android.permission.POST_NOTIFICATIONS');
    out[`${MAIN}/AndroidManifest.xml`] = manifest(activitiesOf(srcs).length ? activitiesOf(srcs) : ['MainActivity'], perms, opts.appName);
  }
  // motyw aplikacji
  if (!Object.keys(out).some(p => /values\/themes\.xml$/.test(p))) out[`${MAIN}/res/values/themes.xml`] = '<resources>\n    <style name="Theme.KapiPasta" parent="Theme.Material3.DayNight.NoActionBar" />\n</resources>';
  const data = Object.assign({}, B.data, { id: 'kapipasta-run', name: opts.appName || 'KapiPasta', pkg: PKG, files: out });
  return { data, errors };
};

/* mapowanie błędów: ścieżka .kt (z Javy) i linia -> plik .java i linia */
function mapErr(path, line) {
  const p = (path || '').replace(/^file:\/\/\//, '');
  const jm = Object.entries(javaMaps).find(([k]) => p.endsWith(k) || k.endsWith(p) || p.split('/').pop() === k.split('/').pop());
  if (jm) { const [, v] = jm; return { file: v.java, line: v.map[(+line || 1) - 1] || +line || 1 }; }
  return { file: p.split('/').pop() || 'MainActivity.kt', line: +line || 1 };
}
KD.mapErr = mapErr;
// komunikaty Kotlina w kursie Javy w stylu javac
function javaMsg(m) {
  let r = /^Unresolved reference: (\w+)(?:\(\))?(?: \(on (\w+)\))?(?: on (\w+))?/.exec(m);
  if (r) return `cannot find symbol\n  symbol:   ${/\(\)/.test(m) ? 'method ' + r[1] + '()' : 'variable ' + r[1]}` + (r[2] || r[3] ? `\n  location: class ${r[2] || r[3]}` : '');
  r = /^Type mismatch: inferred type is (\w+) but (\w+) was expected/.exec(m);
  if (r) return `incompatible types: ${r[1]} cannot be converted to ${r[2]}`;
  return m;
}

/* ---------- emulator ---------- */
let mounted = null, inited = false;
const LOG = []; let STATE = { compile: null, crash: null };
KD.log = LOG;
KD.mount = function (el) {
  if (!inited) {
    const host = document.createElement('div'); host.className = 'kd-emu';
    el.appendChild(host);
    E.init(host);
    inited = true; mounted = host;
    CC.bus.on('logcat', e => { LOG.push(e); if (LOG.length > 20000) LOG.splice(0, LOG.length - 20000); if (KD.onLog) KD.onLog(e); });
    CC.bus.on('build:failed', errs => { STATE.compile = errs; });
    const _sc = E.showCrash;
    E.showCrash = function (app, info) { STATE.crash = STATE.crash || {}; STATE.crash.info = info; return _sc.call(E, app, info); };
    return host;
  }
  if (mounted.parentNode !== el) el.appendChild(mounted);
  E.fit && E.fit();
  return mounted;
};
KD.isMounted = () => inited;
KD.stop = () => { if (E.rt && E.rt.running) E.stop(true); };
// ostatnia awaria z Logcat: typ i komunikat
function crashFromLog(from) {
  for (let i = from; i < LOG.length; i++) {
    const e = LOG[i];
    if (e.tag === 'AndroidRuntime' && /^[\w.]+(Exception|Error): /.test(e.msg)) { const m = /^([\w.]+): ([\s\S]*)$/.exec(e.msg); return { type: m[1].split('.').pop(), full: m[1], message: m[2] }; }
  }
  return null;
}
/* Uruchamia aplikację. lang: 'kt' | 'java'. Zwraca { ok, err: { kind: 'compile'|'crash', file, line, msg } } */
KD.run = async function (files, lang, opts) {
  KD.curLang = lang;
  opts = opts || {};
  KD.lang = opts.uiLang || KD.lang || 'pl';
  if (!inited) { const h = document.createElement('div'); h.style.cssText = 'position:fixed;left:-5000px;top:0;width:420px;height:860px'; document.body.appendChild(h); KD.mount(h); }
  const { data, errors } = KD.makeProject(files, lang, opts);
  if (E.rt && E.rt.running) E.stop(true);
  STATE = { compile: null, crash: null };
  Math.random = KD_RANDOM;
  KD.media = {};
  if (KD.netReset) KD.netReset();
  if (KD.sysReset) KD.sysReset();
  if (LOG.length > 600) LOG.length = 0;
  const from = LOG.length; KD.runFrom = from;
  if (errors.length) {
    const e = errors[0];
    E.buildFailed && E.buildFailed(errors.map(x => ({ path: x.file, line: x.line, message: x.msg })));
    return { ok: false, err: { kind: 'compile', file: e.file, line: e.line, col: e.col, msg: e.msg } };
  }
  CC.project.data = data;
  if (opts.night !== undefined) E.night = !!opts.night;
  if (opts.landscape !== undefined) { E.landscape = !!opts.landscape; }
  if (opts.device) E.device = opts.device;
  if (opts.locale !== undefined) E.locale = opts.locale;
  E.applyDevice && E.applyDevice();
  if (opts.fresh !== false) clearPrefs();
  E.run();
  await sleep(opts.wait || 60);
  return status(from, lang);
};
function status(from, lang) {
  if (STATE.compile && STATE.compile.length) {
    const e = STATE.compile[0]; const m = mapErr(e.path, e.line);
    return { ok: false, err: { kind: 'compile', file: m.file, line: m.line, msg: lang === 'java' ? javaMsg(e.message) : e.message } };
  }
  const c = crashFromLog(from);
  if (c) {
    const info = (STATE.crash && STATE.crash.info) || {};
    const m = mapErr(info.file, info.line);
    const compile = c.type === 'CompileError';
    return { ok: false, err: { kind: compile ? 'compile' : 'crash', type: c.type, file: m.file, line: m.line, msg: compile ? (lang === 'java' ? javaMsg(c.message) : c.message) : c.message, full: c.full } };
  }
  return { ok: true };
}
KD.status = () => status(KD.runFrom || 0, KD.curLang);
function clearPrefs() { try { const rt = E.rt; if (rt && rt.prefStore) rt.prefStore = {}; } catch (e) { } try { Object.keys(localStorage).filter(k => /^cc\.prefs|^cc\.sp\.|^cc\.db\./.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) { } }

/* ---------- sterowanie (kroki testu) ---------- */
const screenEl = () => { const act = E.rt && E.rt.top && E.rt.top(); return act && act.screen ? act.screen : E.apps; };
function view(id) {
  const sc = screenEl(); if (!sc) return null;
  let el = sc.querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (!el) { const d = E.overlays.querySelector(`.emu-dialog [data-id="${CSS.escape(id)}"]`); if (d) el = d; }
  return el;
}
KD.view = view;
function need(id) { const el = view(id); if (!el) throw new StepErr(msg('noView', id)); return el; }
class StepErr extends Error { }
const norm = s => String(s == null ? '' : s).replace(/ /g, ' ').replace(/[ \t]+\n/g, '\n').trim();
function imgOf(id) {
  const el = need(id); let g = el.dataset.kdSrc;
  if (!g) { const act = E.rt && E.rt.top && E.rt.top(); const lp = CC.project.layoutPath((act && act.layout) || 'activity_main'); const doc = new DOMParser().parseFromString(CC.project.files[lp] || '', 'application/xml'); const x = [...doc.getElementsByTagName('*')].find(n => (n.getAttribute('android:id') || '').replace(/^@\+?id\//, '') === id); g = x ? (x.getAttribute('android:src') || x.getAttribute('app:srcCompat') || '').replace(/^@drawable\//, '') : ''; }
  return g || '';
}
function textOf(el) {
  if (!el) return '';
  const sel = el.querySelector && el.classList && /Spinner/.test(el.className) && el.querySelector('select');
  if (sel) return sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '';
  if (el.cc && el.cc.getText) return String(el.cc.getText());
  const inp = el.querySelector && el.querySelector(':scope > input, :scope > textarea, input, textarea');
  if (inp && /w-edit|w-input|edit/.test(el.className)) return inp.value;
  return el.innerText !== undefined ? el.innerText : el.textContent;
}
KD.textOf = id => textOf(view(id));
function visible(el) { if (!el) return false; for (let x = el; x && x !== E.screen; x = x.parentElement) { const st = getComputedStyle(x); if (st.display === 'none' || st.visibility === 'hidden' || x.classList.contains('hidden')) return false; } return true; }
function setInput(el, text) {
  const inp = el.matches('input,textarea') ? el : el.querySelector('input,textarea');
  if (!inp) { if (el.cc && el.cc.setText) el.cc.setText(text); return; }
  inp.focus && inp.focus();
  inp.value = text; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
}
function toasts() { return LOG.slice(KD.stepFrom || 0).filter(e => e.tag === 'Toast').map(e => { const m = /Show toast: "([\s\S]*)"$/.exec(e.msg); return m ? m[1] : e.msg; }); }
KD.toasts = () => LOG.slice(KD.runFrom || 0).filter(e => e.tag === 'Toast').map(e => { const m = /Show toast: "([\s\S]*)"$/.exec(e.msg); return m ? m[1] : e.msg; });
function dialogEl() { const d = [...E.overlays.querySelectorAll('.emu-dialog')]; return d[d.length - 1] || null; }
async function settle(ms) { await sleep(ms === undefined ? 30 : ms); await new Promise(r => requestAnimationFrame(() => r())); }
const ACT = {
  async click(id) { const el = need(id); el.click(); await settle(); },
  async longClick(id) { const el = need(id); el.dispatchEvent(new Event('contextmenu', { bubbles: true })); el.dispatchEvent(new CustomEvent('cc-longclick', { bubbles: true })); await settle(); },
  async type(id, text) { setInput(need(id), text); await settle(); },
  async check(id, v) { const el = need(id); const cur = el.cc && el.cc.isChecked ? el.cc.isChecked() : el.classList.contains('checked'); if (v === undefined || !!v !== cur) el.click(); await settle(); },
  async seek(id, v) { const el = need(id); const r = el.querySelector('input[type=range]'); if (r) { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); } else if (el.cc && el.cc.setProgress) el.cc.setProgress(v); else if (el.cc && el.cc.setRating) el.cc.setRating(v); await settle(); },
  async select(id, i) { const el = need(id); const s = el.querySelector('select'); if (s) { s.value = String(i); s.dispatchEvent(new Event('change', { bubbles: true })); } else if (el.cc && el.cc.setSelection) el.cc.setSelection(i); await settle(); },
  async item(id, i) { const el = need(id); const rows = [...el.querySelectorAll('.w-list-row, .rv-item')]; const r = rows[i]; if (!r) throw new StepErr(msg('noItem', id, i)); r.click(); await settle(); },
  async itemClick(id, i, inner) { const el = need(id); const rows = [...el.querySelectorAll('.rv-item, .w-list-row')]; const r = rows[i]; if (!r) throw new StepErr(msg('noItem', id, i)); const t = inner ? r.querySelector(`[data-id="${CSS.escape(inner)}"]`) : r; (t || r).click(); await settle(); },
  async radio(id) { const el = need(id); el.click(); await settle(); },
  async back() { E.back(); await settle(60); },
  async rotate() { KD_rotate(); await settle(120); },
  async restart() { E.processRestart(); await settle(120); },
  async home() { E.goHome && E.goHome(); await settle(60); },
  async resume() { E.resumeUserApp && E.resumeUserApp(); await settle(60); },
  async clock(iso) { KD.clockAt = { t: new Date(iso).getTime(), p: performance.now() }; },
  async pickDate(y, m, d) { const p = (KD.pickers || []).filter(x => x.kType === 'DatePickerDialog').pop(); if (!p) throw new StepErr(msg('dlg', '')); document.querySelectorAll('.kd-emu .emu-scrim').forEach(x => x.remove()); p.pick(y, m - 1, d); await settle(); },
  async pickTime(h, mi) { const p = (KD.pickers || []).filter(x => x.kType === 'TimePickerDialog').pop(); if (!p) throw new StepErr(msg('dlg', '')); document.querySelectorAll('.kd-emu .emu-scrim').forEach(x => x.remove()); p.pick(h, mi); await settle(); },
  async seed(n) { let t = (n >>> 0) || 1; Math.random = () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), t | 1); r ^= r + Math.imul(r ^ (r >>> 7), r | 61); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; },
  async wait(ms) { await settle(ms); },
  async dialog(which) { const d = dialogEl(); if (!d) throw new StepErr(msg('noDlg')); const b = d.querySelector(`.dlg-buttons button.${which || 'positive'}`) || [...d.querySelectorAll('.dlg-buttons button')].find(x => x.textContent.trim() === which); if (!b) throw new StepErr(msg('noDlg')); b.click(); await settle(60); },
  async dialogItem(i) { const d = dialogEl(); if (!d) throw new StepErr(msg('noDlg')); const r = d.querySelectorAll('.dlg-item')[i]; if (!r) throw new StepErr(msg('noDlg')); r.click(); await settle(60); },
  async dialogType(text) { const d = dialogEl(); const inp = d && d.querySelector('input,textarea'); if (!inp) throw new StepErr(msg('noDlg')); inp.value = text; inp.dispatchEvent(new Event('input', { bubbles: true })); await settle(); },
  async sensor(kind, v) { const st = E.state; if (kind === 'accel') st.accel = v.slice(); else if (kind === 'gyro') st.gyro = v.slice(); else if (kind === 'light') st.light = v; else if (kind === 'proximity') st.proximity = v; E.pumpSensors && E.pumpSensors(); await settle(250); },
  async shake() { E.shake && E.shake(); await settle(400); },
  async location(lat, lng) { E.state.location = { lat, lng }; E.rt && E.rt.dispatchLocation && E.rt.dispatchLocation(E.state.location); await settle(80); },
  async night(v) { E.night = !!v; E.applyDevice(); if (E.rt && E.rt.running) E.restart(); await settle(120); },
  async locale(code) { E.locale = code; E.applyDevice(); if (E.rt && E.rt.running) E.restart(); await settle(120); },
  async device(id) { E.device = id; E.applyDevice(); if (E.rt && E.rt.running) E.restart(); await settle(120); },
  async menu(id) { KD_openMenu(); await settle(30); const it = E.overlays.querySelector(`.kd-menu-item[data-id="${CSS.escape(id)}"]`); if (!it) throw new StepErr(msg('noView', id)); it.click(); await settle(60); },
  async net(url, body) { if (KD.net) KD.net.set(url, body); },
};
const EXPECT = {
  text(id, exp) { const g = norm(textOf(need(id))); if (g !== norm(exp)) throw new StepErr(msg('expText', id, exp, g)); },
  textHas(id, exp) { const g = norm(textOf(need(id))); if (!g.toLowerCase().includes(String(exp).toLowerCase())) throw new StepErr(msg('hasText', id, exp, g)); },
  textNot(id, exp) { const g = norm(textOf(need(id))); if (g === norm(exp)) throw new StepErr(msg('expText', id, '≠ ' + exp, g)); },
  textMatch(id, re) { const g = norm(textOf(need(id))); if (!new RegExp(re).test(g)) throw new StepErr(msg('expText', id, re, g)); },
  toast(exp) { const t = toasts(); if (!t.some(x => norm(x) === norm(exp))) throw new StepErr(msg('toast', exp, t)); },
  toastHas(exp) { const t = toasts(); if (!t.some(x => x.toLowerCase().includes(String(exp).toLowerCase()))) throw new StepErr(msg('toast', exp, t)); },
  noToast() { const t = toasts(); if (t.length) throw new StepErr(msg('noToast', t[0])); },
  visible(id, v) { const el = view(id); const g = visible(el); if (g !== (v !== false)) throw new StepErr(msg('vis', id, v !== false)); },
  enabled(id, v) { const el = need(id); const g = !el.classList.contains('disabled') && !el.hasAttribute('disabled') && !(el.querySelector('button,input') || {}).disabled; if (g !== (v !== false)) throw new StepErr(msg('en', id, v !== false)); },
  checked(id, v) { const el = need(id); const g = el.cc && el.cc.isChecked ? !!el.cc.isChecked() : el.classList.contains('checked'); if (g !== (v !== false)) throw new StepErr(msg('chk', id, v !== false)); },
  progress(id, v) { const el = need(id); const g = el.cc && el.cc.getProgress ? el.cc.getProgress() : el.cc && el.cc.getRating ? el.cc.getRating() : null; if (+g !== +v) throw new StepErr(msg('prog', id, v, g)); },
  count(id, n) { const el = need(id); const g = el.querySelectorAll('.rv-item, .w-list-row').length; if (g !== n) throw new StepErr(msg('count', id, n, g)); },
  itemText(id, i, exp) { const el = need(id); const r = el.querySelectorAll('.rv-item, .w-list-row')[i]; if (!r) throw new StepErr(msg('noItem', id, i)); const g = norm(r.innerText); if (!g.includes(norm(exp))) throw new StepErr(msg('hasText', id + '[' + i + ']', exp, g)); },
  activity(name) { const act = E.rt && E.rt.top && E.rt.top(); const g = act && act.name; if (g !== name) throw new StepErr(msg('act', name, g)); },
  logIs(want) { const g = KD.readOut('log'); if (g.trim() !== String(want).trim()) throw new StepErr(msg('logIs', want, g)); },
  log(sub) { if (!LOG.slice(KD.runFrom || 0).filter(e => !SYS_TAG.test(e.tag)).some(e => (e.tag + ': ' + e.msg).includes(sub))) throw new StepErr(msg('log', sub)); },
  dialog(sub) { const d = dialogEl(); if (!d || (sub && !norm(d.innerText).includes(norm(sub)))) throw new StepErr(msg('dlg', sub)); },
  noDialog() { if (dialogEl()) throw new StepErr(msg('dlg', '').replace(/^Powinno być|^A dialog should be shown/, L() === 'pl' ? 'Nie powinno być okna dialogowego' : 'No dialog expected')); },
  viewType(id, type) { const el = need(id); const g = (el.dataset.tag || el.getAttribute('data-tag') || '').split('.').pop(); if (g && g !== type) throw new StepErr(msg('type', id, type, g)); },
  // pole/zmienna aplikacji (np. ['field', 'licznik', 3]) – odczyt z obiektu aktywności
  field(name, v) { const act = E.rt && E.rt.top && E.rt.top(); const o = act && act.obj; const g = o && o.fields ? o.fields.get(name) : undefined; const gs = CC.kotlin.kStr(g); if (gs !== String(v)) throw new StepErr(msg('val', name, v, gs)); },
  // element w pliku układu: ['xml', 'Button', { id: 'btnOk', text: 'OK' }] – atrybuty bez prefiksu android:, id bez @+id/
  image(id, name) { const g = imgOf(id); if (g !== name) throw new StepErr(msg('val', id, '@drawable/' + name, g ? '@drawable/' + g : '—')); },
  res(type, name, v) { const R = E.rt && E.rt.res ? E.rt.res() : null; const g = R && R.values[type] ? R.values[type][name] : undefined; if (String(g).toLowerCase() !== String(v).toLowerCase()) throw new StepErr(msg('val', '@' + type + '/' + name, v, g === undefined ? '—' : g)); },
  media(name, prop, v) { const st = (KD.media || {})[name]; const g = st ? st[prop] : undefined; if (String(g) !== String(v)) throw new StepErr(msg('val', name + '.' + prop, v, g === undefined ? '—' : g)); },
  notif(sub) { const n = (KD.notifs || []).filter(x => x.active).map(x => x.title + ': ' + x.text); if (!n.some(x => x.includes(sub))) throw new StepErr(msg('val', '🔔', sub, n.join(' | ') || '—')); },
  noNotif() { const n = (KD.notifs || []).filter(x => x.active); if (n.length) throw new StepErr(msg('val', '🔔', '—', n.map(x => x.title).join(' | '))); },
  intent(act, data) { const l = (KD.intents || []).slice(-1)[0]; const g = l ? (l.action + ' ' + l.data + (l.text ? ' ' + l.text : '')) : ''; if (!l || !l.action.includes(act) || (data && !(l.data + ' ' + l.text).includes(data))) throw new StepErr(msg('val', 'Intent', act + (data ? ' ' + data : ''), g || '—')); },
  fileHas(name, sub) { const f = CC.project.files || {}; const pp = pathOf(name, ''); const k = f[pp] !== undefined ? pp : Object.keys(f).find(p => p.endsWith('/' + name)); const n = x => String(x).replace(/\s+/g, ' ').trim(); if (!k || !n(f[k]).includes(n(sub))) throw new StepErr(msg('val', name, sub, k ? '…' : '—')); },
  fileNot(name, sub) { const f = CC.project.files || {}; const pp = pathOf(name, ''); const k = f[pp] !== undefined ? pp : Object.keys(f).find(p => p.endsWith('/' + name)); if (k && String(f[k]).includes(sub)) throw new StepErr(msg('val', name, '≠ ' + sub, sub)); },
  pos(a, rel, b) {
    const ra = need(a).getBoundingClientRect(), rb = need(b).getBoundingClientRect(), t = 2;
    const ok = rel === 'below' ? ra.top >= rb.bottom - t : rel === 'above' ? ra.bottom <= rb.top + t : rel === 'rightOf' ? ra.left >= rb.right - t : rel === 'leftOf' ? ra.right <= rb.left + t : false;
    if (!ok) throw new StepErr(msg('pos', a, rel, b));
  },
  ratio(a, b, r, dim) {
    const k = dim === 'h' ? 'height' : 'width', ga = need(a).getBoundingClientRect()[k], gb = need(b).getBoundingClientRect()[k];
    const g = gb ? ga / gb : 0; if (Math.abs(g - r) > Math.max(0.08, r * 0.1)) throw new StepErr(msg('ratio', a, b, r, Math.round(g * 100) / 100, dim));
  },
  xml(tag, attrs, file) {
    const act = E.rt && E.rt.top && E.rt.top(); const name = file || (act && act.layout) || 'activity_main';
    const p = CC.project.layoutPath(name.replace(/\.xml$/, '')); const txt = CC.project.files[p] || '';
    const doc = new DOMParser().parseFromString(txt, 'application/xml');
    const all = [...doc.getElementsByTagName('*')].filter(el => el.localName === tag || el.tagName.split('.').pop() === tag);
    const want = attrs || {};
    const ok = all.some(el => Object.entries(want).every(([k, v]) => { const a = k === 'id' ? (el.getAttribute('android:id') || '').replace(/^@\+?id\//, '') : el.getAttribute(k.includes(':') ? k : 'android:' + k); return a !== null && String(a) === String(v); }));
    if (!ok) throw new StepErr(L() === 'pl' ? `W układzie ${name}.xml brakuje ${tag}${Object.keys(want).length ? ' z ' + Object.entries(want).map(([k, v]) => k + '="' + v + '"').join(', ') : ''}` : `The layout ${name}.xml has no ${tag}${Object.keys(want).length ? ' with ' + Object.entries(want).map(([k, v]) => k + '="' + v + '"').join(', ') : ''}`);
  },
  pref(key, v) { const g = KD.prefGet ? KD.prefGet(key) : undefined; if (String(g) !== String(v)) throw new StepErr(msg('val', key, v, g)); },
  js(fn, label) { const r = fn({ view, textOf, LOG, E, CC, KD }); if (r !== true) throw new StepErr(typeof r === 'string' ? r : (label || 'test')); },
};
KD.ACT = ACT; KD.EXPECT = EXPECT;
/* opis kroku dla ucznia (PL/EN) */
function describe(s) {
  const pl = L() === 'pl'; const [k, a, b, c] = s;
  const q = x => (pl ? '„' + x + '”' : '“' + x + '”');
  switch (k) {
    case 'click': return pl ? `klik ${a}` : `click ${a}`;
    case 'longClick': return pl ? `długie kliknięcie ${a}` : `long click ${a}`;
    case 'type': return pl ? `wpisz ${q(b)} w ${a}` : `type ${q(b)} into ${a}`;
    case 'check': return pl ? `${b === false ? 'odznacz' : 'zaznacz'} ${a}` : `${b === false ? 'uncheck' : 'check'} ${a}`;
    case 'seek': return pl ? `ustaw ${a} na ${b}` : `set ${a} to ${b}`;
    case 'select': return pl ? `wybierz pozycję ${b} w ${a}` : `select item ${b} in ${a}`;
    case 'item': case 'itemClick': return pl ? `klik element ${b} listy ${a}` : `click item ${b} of ${a}`;
    case 'back': return pl ? 'przycisk Wstecz' : 'Back button';
    case 'rotate': return pl ? 'obrót ekranu' : 'rotate the screen';
    case 'restart': return pl ? 'ponowne uruchomienie aplikacji' : 'restart the app';
    case 'wait': return pl ? `czekaj ${a} ms` : `wait ${a} ms`;
    case 'dialog': return pl ? `okno dialogowe: ${a === 'negative' ? 'Anuluj/Nie' : 'OK/Tak'}` : `dialog: ${a === 'negative' ? 'Cancel/No' : 'OK/Yes'}`;
    case 'sensor': return pl ? `czujnik ${a} = ${JSON.stringify(b)}` : `sensor ${a} = ${JSON.stringify(b)}`;
    case 'location': return pl ? `lokalizacja ${a}, ${b}` : `location ${a}, ${b}`;
    case 'text': return `${a} = ${q(b)}`;
    case 'textHas': return pl ? `${a} zawiera ${q(b)}` : `${a} contains ${q(b)}`;
    case 'toast': return `Toast ${q(a)}`;
    case 'toastHas': return pl ? `Toast z ${q(a)}` : `Toast with ${q(a)}`;
    case 'visible': return pl ? `${a} ${b === false ? 'niewidoczny' : 'widoczny'}` : `${a} ${b === false ? 'hidden' : 'visible'}`;
    case 'enabled': return pl ? `${a} ${b === false ? 'nieaktywny' : 'aktywny'}` : `${a} ${b === false ? 'disabled' : 'enabled'}`;
    case 'checked': return pl ? `${a} ${b === false ? 'niezaznaczony' : 'zaznaczony'}` : `${a} ${b === false ? 'unchecked' : 'checked'}`;
    case 'count': return pl ? `${a}: ${b} elementów` : `${a}: ${b} items`;
    case 'activity': return pl ? `ekran ${a}` : `screen ${a}`;
    case 'log': return `Logcat: ${q(a)}`;
    case 'pos': return pl ? `${a} ${({ below: 'pod', above: 'nad', rightOf: 'na prawo od', leftOf: 'na lewo od' })[b]} ${s[3]}` : `${a} ${({ below: 'below', above: 'above', rightOf: 'right of', leftOf: 'left of' })[b]} ${s[3]}`;
    case 'ratio': return pl ? `${s[4] === 'h' ? 'wysokość' : 'szerokość'} ${a} = ${s[3]}× ${b}` : `${s[4] === 'h' ? 'height' : 'width'} ${a} = ${s[3]}× ${b}`;
    case 'res': return `@${a}/${b} = ${s[3]}`;
    case 'media': return `${a}: ${b} = ${s[3]}`;
    case 'notif': return pl ? `powiadomienie: ${q(a)}` : `notification: ${q(a)}`;
    case 'noNotif': return pl ? 'brak powiadomień' : 'no notifications';
    case 'intent': return `Intent ${a}${b ? ' ' + q(b) : ''}`;
    case 'clock': return pl ? `zegar: ${a}` : `clock: ${a}`;
    case 'pickDate': return pl ? `wybierz datę ${s[3]}.${b}.${a}` : `pick the date ${a}-${b}-${s[3]}`;
    case 'pickTime': return pl ? `wybierz godzinę ${a}:${String(b).padStart(2, '0')}` : `pick the time ${a}:${String(b).padStart(2, '0')}`;
    case 'fileHas': return pl ? `${a} zawiera ${q(b)}` : `${a} contains ${q(b)}`;
    case 'fileNot': return pl ? `${a} nie zawiera ${q(b)}` : `${a} does not contain ${q(b)}`;
    case 'image': return `${a} = @drawable/${b}`;
    case 'seed': return pl ? `(losowanie: ziarno ${a})` : `(random: seed ${a})`;
    case 'logIs': return `Logcat = ${q(a)}`;
    case 'dialog?': return pl ? 'okno dialogowe' : 'dialog';
    case 'xml': return (pl ? 'układ: ' : 'layout: ') + a + (b && Object.keys(b).length ? ' ' + Object.entries(b).map(([k, v]) => k + '=' + q(v)).join(' ') : '');
    case 'menu': return pl ? `menu → ${a}` : `menu → ${a}`;
    case 'restart': return pl ? 'ponowne uruchomienie aplikacji' : 'restart the app';
    default: return k + (a !== undefined ? ' ' + JSON.stringify(a) : '');
  }
}
KD.describe = describe;
/* Uruchamia aplikację i wykonuje kroki. steps: [['type','etA','5'], ['click','btnOk'], ['text','tvWynik','10'], …]
   Zwraca { pass, results: [{ step, ok, msg }], err } */
KD.check = async function (files, lang, steps, opts) {
  opts = opts || {};
  // każde sprawdzenie zaczyna od tego samego urządzenia: telefon, pionowo, tryb jasny, język polski / angielski interfejsu
  if (!inited) { const h = document.createElement('div'); h.style.cssText = 'position:fixed;left:-5000px;top:0;width:420px;height:860px'; document.body.appendChild(h); KD.mount(h); }
  if (E.state) { if (!KD.__state0) KD.__state0 = JSON.parse(JSON.stringify(E.state)); Object.assign(E.state, JSON.parse(JSON.stringify(KD.__state0))); }
  if (E.landscape || E.night || E.device !== 'medium' || E.locale !== (opts.locale || '')) { E.landscape = false; E.night = false; E.device = 'medium'; E.locale = opts.locale || ''; E.applyDevice(); }
  KD.curLang = lang;
  const r0 = await KD.run(files, lang, opts);
  const results = [];
  if (!r0.ok) return { pass: false, results, err: r0.err };
  KD.stepFrom = KD.runFrom;
  for (const s of steps || []) {
    const [k, ...a] = s;
    const exp = EXPECT[k] && !ACT[k];
    if (exp) KD.stepFrom = KD.stepFrom;
    try {
      if (ACT[k]) { if (k !== 'wait' && k !== 'sensor') KD.stepFrom = LOG.length; await ACT[k](...a); }
      else if (EXPECT[k]) EXPECT[k](...a);
      else throw new StepErr('?' + k);
      const st = status(KD.runFrom, lang);
      if (!st.ok) { results.push({ step: describe(s), ok: false, msg: st.err.kind === 'crash' ? msg('crash', st.err.type, st.err.msg) : st.err.msg }); return { pass: false, results, err: st.err }; }
      results.push({ step: describe(s), ok: true });
    } catch (e) {
      const st = status(KD.runFrom, lang);
      if (!st.ok) { results.push({ step: describe(s), ok: false, msg: st.err.kind === 'crash' ? msg('crash', st.err.type, st.err.msg) : st.err.msg }); return { pass: false, results, err: st.err }; }
      if (!(e instanceof StepErr)) { console.error(e); }
      results.push({ step: describe(s), ok: false, msg: e.message });
      return { pass: false, results };
    }
  }
  return { pass: true, results };
};
/* odczyt wartości do pytań „Co pokaże ekran?” */
KD.readOut = function (what) {
  if (!what) return '';
  if (what === 'toast') { const t = KD.toasts(); return t[t.length - 1] || ''; }
  if (what === 'log') { const l = LOG.slice(KD.runFrom || 0).filter(e => !SYS_TAG.test(e.tag)); return l.map(e => e.msg).join('\n'); }
  if (what === 'dialog') { const d = dialogEl(); return d ? norm(d.innerText) : ''; }
  if (what === 'activity') { const act = E.rt && E.rt.top && E.rt.top(); return act ? act.name : ''; }
  if (what === 'notif') { const n = (KD.notifs || []).filter(x => x.active).slice(-1)[0]; return n ? n.title + ': ' + n.text : ''; }
  if (what === 'intent') { const l = (KD.intents || []).slice(-1)[0]; return l ? (l.action.replace('android.intent.action.', '') + ' ' + (l.data || l.text)).trim() : ''; }
  const mm = /^media:(\w+)\.(\w+)$/.exec(what);
  if (mm) { const st = (KD.media || {})[mm[1]]; return st && st[mm[2]] !== undefined ? String(st[mm[2]]) : ''; }
  const mi = /^img:(\w+)$/.exec(what);
  if (mi) return imgOf(mi[1]);
  if (mi) { try { EXPECT.image(mi[1], '\u0000'); } catch (e) { const g = /@drawable\/(\w+)\s*$/.exec(e.message) || /@drawable\/(\w+)[^@]*$/.exec(e.message); return g ? g[1] : ''; } return ''; }
  const m = /^(\w+)#(\d+)(?:\/(\w+))?$/.exec(what);
  if (m) { const el = view(m[1]); const r = el && el.querySelectorAll('.rv-item, .w-list-row')[+m[2]]; const t = r && (m[3] ? r.querySelector(`[data-id="${m[3]}"]`) : r); return t ? norm(t.innerText) : ''; }
  return norm(textOf(view(what)));
};
})(typeof window !== 'undefined' ? window : globalThis);
/* wartość z SharedPreferences (dowolny plik preferencji aplikacji) */
KD.prefGet = function (key) {
  try {
    for (const k of Object.keys(localStorage)) {
      if (!/cc\.prefs\./.test(k)) continue;
      let d; try { d = JSON.parse(localStorage.getItem(k)); } catch (e) { continue; }
      if (d && typeof d === 'object' && key in d) { const v = d[key]; return v && typeof v === 'object' && 'f' in v ? v.f : v; }
    }
  } catch (e) { }
  return undefined;
};
