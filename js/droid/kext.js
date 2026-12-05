/* ===== KapiDroid: dodatkowe API Androida dla kursu =====
   - obrót ekranu jak w Androidzie: aktywność jest niszczona i tworzona od nowa, onSaveInstanceState(Bundle) i
     onCreate(savedInstanceState), automatyczne przywracanie stanu widoków z id (EditText, CheckBox, Switch, SeekBar…),
     ViewModel przetrwa obrót (ale nie ponowne uruchomienie aplikacji),
   - kwalifikatory zasobów: layout-land, layout-sw600dp(-land), values-land, values-sw600dp,
   - menu opcji: onCreateOptionsMenu / menuInflater.inflate(R.menu.…) / menu.add / onOptionsItemSelected. */
(function () {
'use strict';
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype, E = CC.emulator;
const MAIN = 'app/src/main';

/* ---------- Bundle ---------- */
function bundle(init) {
  const m = new Map(init || []);
  const b = {
    kType: 'Bundle', isBundle: true, map: m,
    kGet(n) { if (n === 'size') return m.size; if (n === 'isEmpty') return m.size === 0; if (n === 'keySet') return new Set(m.keys()); return NF; },
    kSet() { return NF; },
    kCall(n, a) {
      const k = a && a.length ? K.kStr(a[0]) : null;
      if (/^put/.test(n)) { m.set(k, a[1]); return undefined; }
      if (n === 'containsKey') return m.has(k);
      if (n === 'remove') { m.delete(k); return undefined; }
      if (n === 'clear') { m.clear(); return undefined; }
      if (/^get/.test(n)) {
        if (m.has(k)) return m.get(k);
        if (a.length > 1) return a[1];
        if (/^get(Int|Long|Short|Byte)$/.test(n)) return 0;
        if (/^get(Double|Float)$/.test(n)) return new K.KFloat(0);
        if (n === 'getBoolean') return false;
        return null;
      }
      return NF;
    },
    kToString() { return 'Bundle[' + [...m].map(([k, v]) => k + '=' + K.kStr(v)).join(', ') + ']'; },
  };
  return b;
}
const _bc = RP.builtinCall;
RP.builtinCall = function (name, args, interp, line, targs) {
  if (name === 'Bundle') return bundle();
  return _bc.call(this, name, args, interp, line, targs);
};

/* ---------- stan widoków z id (zapisywany automatycznie przy obrocie) ---------- */
function viewStates(act) {
  const out = {};
  if (!act || !act.screen) return out;
  act.screen.querySelectorAll('[data-id]').forEach(el => {
    const id = el.dataset.id, cc = el.cc || {};
    const inp = el.querySelector('input:not([type=range]):not([type=checkbox]), textarea');
    if (inp && /w-edit|edit|input/.test(el.className)) out[id] = { t: inp.value };
    else if (cc.isChecked) out[id] = { c: !!cc.isChecked() };
    else if (cc.getProgress && el.querySelector('input[type=range]')) out[id] = { p: cc.getProgress() };
  });
  return out;
}
function restoreStates(act, st) {
  if (!act || !act.screen) return;
  for (const [id, v] of Object.entries(st)) {
    const el = act.screen.querySelector(`[data-id="${CSS.escape(id)}"]`); if (!el) continue;
    const cc = el.cc || {};
    if (v.t !== undefined) { const inp = el.querySelector('input,textarea'); if (inp) inp.value = v.t; if (cc.setText) try { cc.setText(v.t); } catch (e) { } }
    if (v.c !== undefined && cc.isChecked && cc.setChecked && !!cc.isChecked() !== v.c) { try { cc.setChecked(v.c); } catch (e) { } }
    if (v.p !== undefined && cc.setProgress) { try { cc.setProgress(v.p); } catch (e) { } }
  }
}
/* odtworzenie aktywności na szczycie stosu (zmiana konfiguracji: obrót, tryb nocny, język) */
RP.recreateTop = function () {
  const act = this.top(); if (!act || !this.running) return false;
  const b = bundle();
  const states = viewStates(act);
  this.lifecycle(act, ['onPause', 'onStop']);
  if (this.interp.findFun(act.cls, 'onSaveInstanceState', 1)) this.guard(() => this.interp.callMethod(act.obj, 'onSaveInstanceState', [b]));
  this.lifecycle(act, ['onDestroy']);
  if (!this.running) return true;
  const i = this.stack.indexOf(act); this.stack.splice(i, 1); act.screen.remove();
  this.__restore = { name: act.name, bundle: b, states, intent: act.intent };
  this.launchActivity(act.name, act.intent);
  return true;
};
// onCreate(savedInstanceState) z zapisanym Bundle przy odtwarzaniu
const _lc = RP.lifecycle;
RP.lifecycle = function (act, names) {
  const r = this.__restore;
  if (r && act && act.name === r.name && Array.isArray(names) && Array.isArray(names[0]) && names[0][0] === 'onCreate') {
    this.__restore = null;
    names = names.slice(); names[0] = ['onCreate', [r.bundle]];
    const rest = names.slice(1);
    _lc.call(this, act, [names[0], ...rest.filter(n => n === 'onStart')]);
    restoreStates(act, r.states);
    if (this.interp.findFun(act.cls, 'onRestoreInstanceState', 1)) this.guard(() => this.interp.callMethod(act.obj, 'onRestoreInstanceState', [r.bundle]));
    return _lc.call(this, act, rest.filter(n => n !== 'onStart'));
  }
  return _lc.call(this, act, names);
};

/* ---------- kwalifikatory zasobów ---------- */
function qualDirs(base) {
  const land = !!E.landscape; const sz = E.size ? E.size() : { w: 400, h: 800 };
  const sw = Math.min(sz.w, sz.h);
  const out = [];
  if (sw >= 600 && land) out.push(base + '-sw600dp-land');
  if (sw >= 600) out.push(base + '-sw600dp');
  if (land) out.push(base + '-land');
  out.push(base);
  return out;
}
KD_qualDirs = qualDirs;
const P = CC.project;
P.layoutPath = function (name) {
  for (const d of qualDirs('layout')) { const p = `${MAIN}/res/${d}/${name}.xml`; if (P.files[p] !== undefined) return p; }
  return `${MAIN}/res/layout/${name}.xml`;
};
const _values = P.values;
P.values = function (locale, night) {
  const v = _values.call(P, locale, night);
  // values-land / values-sw600dp (nadpisują wartości domyślne)
  for (const d of qualDirs('values').reverse().filter(x => x !== 'values')) {
    for (const p of Object.keys(P.files)) {
      if (!p.startsWith(`${MAIN}/res/${d}/`)) continue;
      const doc = new DOMParser().parseFromString(P.files[p], 'application/xml');
      doc.querySelectorAll('resources > *').forEach(el => { const n = el.getAttribute('name'); if (!n) return; const tag = el.tagName; const map = { string: 'string', color: 'color', dimen: 'dimen', bool: 'bool', integer: 'integer' }[tag]; if (map && v[map]) v[map][n] = el.textContent.trim(); });
    }
  }
  return v;
};

/* ---------- menu opcji ---------- */
function parseMenu(name) {
  const p = `${MAIN}/res/menu/${name}.xml`; const txt = P.files[p];
  if (txt == null) throw new K.KException('Resources.NotFoundException', `Menu resource R.menu.${name} not found`);
  const doc = new DOMParser().parseFromString(txt, 'application/xml');
  return [...doc.querySelectorAll('item')].map(it => ({ id: (it.getAttribute('android:id') || '').replace(/^@\+?id\//, ''), title: it.getAttribute('android:title') || '' }));
}
function menuObj(rt, act) {
  const items = [];
  const item = (o) => ({ kType: 'MenuItem', o, kGet(n) { if (n === 'itemId') return new K.RRef('id', o.id); if (n === 'title') return o.title; return NF; }, kSet() { return NF; }, kCall(n) { if (n === 'getItemId') return new K.RRef('id', o.id); if (n === 'getTitle') return o.title; if (n === 'setShowAsAction' || n === 'setIcon') return this; return NF; }, kToString() { return o.title; } });
  const m = {
    kType: 'Menu', items,
    kGet(n) { if (n === 'size') return items.length; return NF; }, kSet() { return NF; },
    kCall(n, a) {
      if (n === 'add') { const title = a.length >= 4 ? a[3] : a[0]; const t = title instanceof K.RRef ? rt.getString(title) : K.kStr(title); const id = a.length >= 4 ? (a[1] instanceof K.RRef ? a[1].name : 'item' + K.num(a[1])) : 'item' + items.length; const it = item({ id, title: t, num: a.length >= 4 ? K.num(a[1]) : items.length }); items.push(it); return it; }
      if (n === 'clear') { items.length = 0; return undefined; }
      if (n === 'size') return items.length;
      if (n === 'getItem') return items[K.num(a[0])];
      if (n === 'findItem') return items.find(i => i.o.id === (a[0] instanceof K.RRef ? a[0].name : K.kStr(a[0]))) || null;
      return NF;
    },
  };
  m.inflate = (name) => { for (const o of parseMenu(name)) { o.title = rt.res ? CC.renderer.resolveText(act.Rres, o.title) : o.title; items.push(item(o)); } };
  return m;
}
function showMenu(rt, act) {
  const ab = act.screen.querySelector('.emu-actionbar'); if (!ab) return;
  let btn = ab.querySelector('.kd-menu'); if (btn) btn.remove();
  if (!act.menu || !act.menu.items.length) return;
  btn = document.createElement('button'); btn.className = 'kd-menu'; btn.textContent = '⋮'; btn.title = 'Menu';
  btn.style.cssText = 'margin-left:auto;background:none;border:0;font-size:22px;line-height:1;color:inherit;cursor:pointer;padding:0 6px';
  btn.onclick = () => openMenu(rt, act);
  ab.appendChild(btn);
}
function openMenu(rt, act) {
  const ov = E.overlays; const old = ov.querySelector('.kd-popup'); if (old) { old.remove(); return; }
  const pop = document.createElement('div'); pop.className = 'kd-popup emu-scrim';
  pop.style.cssText = 'background:transparent';
  const box = document.createElement('div');
  box.style.cssText = 'position:absolute;right:8px;top:36px;background:var(--md-surfaceContainer,#f3edf7);color:var(--md-onSurface,#1d1b20);border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.3);min-width:150px;padding:6px 0;z-index:5';
  act.menu.items.forEach(it => { const r = document.createElement('div'); r.className = 'kd-menu-item'; r.dataset.id = it.o.id; r.textContent = it.o.title; r.style.cssText = 'padding:10px 16px;cursor:pointer;font-size:14px'; r.onclick = () => { pop.remove(); rt.guard(() => rt.interp.callMethod(act.obj, 'onOptionsItemSelected', [it])); }; box.appendChild(r); });
  pop.appendChild(box); pop.addEventListener('click', e => { if (e.target === pop) pop.remove(); });
  ov.appendChild(pop);
}
KD_openMenu = () => { const rt = E.rt; const act = rt && rt.top(); if (act) openMenu(rt, act); };
function setupMenu(rt, act) {
  if (!act || !act.obj || !rt.interp.findFun(act.cls, 'onCreateOptionsMenu', 1)) return;
  const m = menuObj(rt, act); act.menu = m;
  let r; rt.guard(() => { r = rt.interp.callMethod(act.obj, 'onCreateOptionsMenu', [m]); });
  if (r === false) act.menu = null;
  showMenu(rt, act);
}
// menuInflater / getMenuInflater() w aktywności
function patchHost(h) {
  const P2 = Object.getPrototypeOf(h); if (P2.__kdMenu) return; P2.__kdMenu = true;
  const _kg = P2.kGet, _kc = P2.kCall;
  const inflater = (rt, act) => ({ kType: 'MenuInflater', kGet() { return NF; }, kSet() { return NF; }, kCall(n, a) { if (n === 'inflate') { const ref = a[0]; const menu = a[1]; if (menu && menu.inflate) menu.inflate(ref instanceof K.RRef ? ref.name : K.kStr(ref)); return undefined; } return NF; } });
  P2.kGet = function (n) { if (n === 'menuInflater') return inflater(this.rt, this.act); return _kg.call(this, n); };
  P2.kCall = function (n, a, interp, targs, isSuper) {
    if (n === 'getMenuInflater') return inflater(this.rt, this.act);
    if (n === 'invalidateOptionsMenu') { setupMenu(this.rt, this.act); return undefined; }
    if (n === 'recreate') { const rt = this.rt; rt.timeout(() => rt.recreateTop(), 0); return undefined; }
    if (isSuper && (n === 'onCreateOptionsMenu' || n === 'onOptionsItemSelected')) return n === 'onCreateOptionsMenu';
    return _kc.call(this, n, a, interp, targs, isSuper);
  };
}
const _la = RP.launchActivity;
RP.launchActivity = function (name, intent) {
  const r = _la.call(this, name, intent);
  const act = this.top();
  if (act && act.name === name && act.host) { patchHost(act.host); setupMenu(this, act); }
  return r;
};

/* ---------- ponowne uruchomienie i obrót z emulatora ---------- */
// ViewModel przetrwa obrót, ale nie zabicie procesu (nowe uruchomienie aplikacji)
const _start = RP.start;
RP.start = function () { this.viewModels = null; return _start.call(this); };
KD_rotate = function () {
  E.landscape = !E.landscape; E.applyDevice();
  if (E.rt && E.rt.running && E.rt.top()) E.rt.recreateTop();
};
})();
var KD_qualDirs, KD_openMenu, KD_rotate;
/* przyciski emulatora (obrót, tryb nocny, język) odtwarzają aktywność jak prawdziwy Android, zamiast restartować aplikację */
(function () {
  const E = window.CC.emulator; const _re = E.restart;
  E.restart = function () { if (E.rt && E.rt.running && E.rt.top && E.rt.top() && E.rt.recreateTop) { E.rt.recreateTop(); return; } return _re.call(E); };
  E.processRestart = function () { E.stop(true); E.run(); };
})();

/* wagi w LinearLayout: przy 0dp wolne miejsce dzielone dokładnie w proporcji wag (padding wewnątrz, jak w Androidzie) */
(function () {
  if (typeof document === 'undefined') return;
  const st = document.createElement('style');
  st.textContent = '.kd-emu .v[style*=" 1 0px"]{padding-left:0!important;padding-right:0!important}'
    + '.kd-emu .w-image[style*="height"]{position:relative}.kd-emu .w-image[style*="height"]>img{position:absolute;inset:0;width:100%;height:100%}'
    + '.kd-emu .kd-notifs{pointer-events:none}';
  (document.head || document.documentElement).appendChild(st);
})();

/* stałe android.content.res.Configuration */
(function () {
  const RP = CC.AndroidRuntime.prototype, NF = CC.kotlin.NF;
  const CONF = { ORIENTATION_PORTRAIT: 1, ORIENTATION_LANDSCAPE: 2, ORIENTATION_UNDEFINED: 0, UI_MODE_NIGHT_MASK: 0x30, UI_MODE_NIGHT_YES: 0x20, UI_MODE_NIGHT_NO: 0x10, SCREENLAYOUT_SIZE_MASK: 0x0f, SCREENLAYOUT_SIZE_LARGE: 3, SCREENLAYOUT_SIZE_XLARGE: 4 };
  const _b = RP.builtin;
  RP.builtin = function (name, interp) {
    if (name === 'Configuration') return { kType: 'Configuration', kGet: n => (n in CONF ? CONF[n] : NF), kCall: () => NF };
    return _b.call(this, name, interp);
  };
})();

/* Locale.getDefault() – język emulatora (Ustawienia → Język), a nie język interfejsu studia */
(function () {
  const RP = CC.AndroidRuntime.prototype, NF = CC.kotlin.NF;
  const _mg = RP.makeGlobals;
  RP.makeGlobals = function () {
    const g = _mg.call(this);
    const L = g.Locale; if (!L) return g;
    const E = CC.emulator;
    const lang = () => (E.locale || 'pl').split('-')[0];
    const country = () => { const m = /-r([A-Z]{2})$/.exec(E.locale || ''); return m ? m[1] : ({ pl: 'PL', en: 'US', de: 'DE', fr: 'FR', es: 'ES', uk: 'UA' })[lang()] || ''; };
    const def = () => ({ kType: 'Locale', kToString: () => lang() + '_' + country(), kGet: n => (n === 'language' ? lang() : n === 'country' ? country() : n === 'displayLanguage' ? ({ pl: 'polski', en: 'English', de: 'Deutsch' })[lang()] || lang() : NF), kCall: n => (n === 'getLanguage' ? lang() : n === 'getCountry' ? country() : n === 'toString' ? lang() + '_' + country() : NF) });
    const _kc = L.kCall;
    L.kCall = function (n, a, interp) { if (n === 'getDefault') return def(); return _kc.call(this, n, a, interp); };
    const _kg = L.kGet;
    L.kGet = function (n) { if (n === 'default') return def(); return _kg.call(this, n); };
    return g;
  };
})();

/* RadioGroup android:checkedButton="@id/…" – zaznaczenie startowe (bez wywoływania słuchaczy, jak przy inflacji w Androidzie) */
(function () {
  const d = CC.views && CC.views.defs && CC.views.defs.RadioGroup; if (!d || d.__kdChecked) return;
  d.__kdChecked = true; const r0 = d.render;
  d.render = function (R, node) {
    const out = r0.apply(this, arguments);
    const want = (node.attrs['android:checkedButton'] || '').replace(/^@\+?id\//, '');
    if (want && out && out.el) {
      const el = out.el;
      const apply = () => { const c = el.querySelector(`[data-id="${want}"]`); if (c && !el.querySelector('.w-radio.checked')) c.classList.add('checked'); };
      Promise.resolve().then(apply);
    }
    return out;
  };
})();

/* BuildConfig z app/build.gradle(.kts): VERSION_NAME, VERSION_CODE, APPLICATION_ID, DEBUG, BUILD_TYPE */
(function () {
  const RP = CC.AndroidRuntime.prototype, NF = CC.kotlin.NF;
  const _b = RP.builtin;
  RP.builtin = function (name, interp) {
    if (name === 'BuildConfig') {
      const f = CC.project.files || {}; const g = f['app/build.gradle.kts'] || f['app/build.gradle'] || '';
      const m = (re, d) => { const x = re.exec(g); return x ? x[1] : d; };
      const rt = this;
      const vals = { VERSION_NAME: m(/versionName\s*=?\s*"([^"]*)"/, '1.0'), VERSION_CODE: +m(/versionCode\s*=?\s*(\d+)/, '1'), APPLICATION_ID: m(/applicationId\s*=?\s*"([^"]*)"/, rt.pkg), DEBUG: true, BUILD_TYPE: 'debug' };
      return { kType: 'BuildConfig', kGet: n => (n in vals ? vals[n] : NF), kCall: () => NF };
    }
    return _b.call(this, name, interp);
  };
})();

/* ImageView.setImageResource: nowy obraz zachowuje scaleType (domyślnie fitCenter) */
(function () {
  const d = CC.views && CC.views.defs && CC.views.defs.ImageView; if (!d || d.__kdFit) return;
  d.__kdFit = true; const r0 = d.render;
  d.render = function (R, node) {
    const out = r0.apply(this, arguments); const el = out && out.el;
    if (el && el.cc && el.cc.setImage) {
      const st = node.attrs['android:scaleType'] || 'fitCenter';
      const fit = { centerCrop: 'cover', fitXY: 'fill', center: 'none', centerInside: 'scale-down' }[st] || 'contain';
      const s0 = el.cc.setImage;
      el.cc.setImage = function (ref) { const r = s0.apply(this, arguments); const img = el.querySelector('img'); if (img) img.style.objectFit = fit; return r; };
    }
    return out;
  };
})();
