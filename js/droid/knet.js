/* ===== KapiDroid: komunikacja sieciowa w emulatorze =====
   Symulowany serwer https://api.kapipasta.pl (bez prawdziwego internetu – wyniki są powtarzalne):
     GET  /capybaras           → tablica JSON [{id, name, weight, age}, …]
     GET  /capybaras/{id}      → obiekt JSON albo 404
     GET  /weather?city=X      → {city, temp, wind}
     GET  /hello               → tekst „Hello from KapiAPI”
     POST /capybaras (JSON)    → 201 i obiekt z nadanym id
   API: URL(adres).readText(), openConnection() → HttpURLConnection (requestMethod, setRequestProperty, doOutput,
   outputStream.write, responseCode, inputStream / errorStream), BufferedReader(InputStreamReader(…)).readLine()/readText().
   Wątki: sieć w wątku głównym → NetworkOnMainThreadException; zmiana widoku z wątku tła → CalledFromWrongThreadException.
   Brak uprawnienia INTERNET w manifeście → SecurityException. KD.net = { requests: [...] }. */
(function () {
'use strict';
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype;
const KD = window.KD = window.KD || {};
const kStr = K.kStr;
const HOST = 'api.kapipasta.pl';
const BASE_DATA = () => [
  { id: 1, name: 'Kapi', weight: 50, age: 4 },
  { id: 2, name: 'Bombel', weight: 45, age: 2 },
  { id: 3, name: 'Ruda', weight: 38, age: 1 },
  { id: 4, name: 'Pasta', weight: 52, age: 6 },
];
const WEATHER = { 'Warszawa': [3, 12], 'Kraków': [5, 8], 'Gdańsk': [1, 25], 'Poznań': [4, 10], 'Warsaw': [3, 12] };
KD.net = { requests: [], data: BASE_DATA() };
KD.netReset = () => { KD.net = { requests: [], data: BASE_DATA() }; };
function serve(method, url, body) {
  let u; try { u = new URL(url); } catch (e) { throw new K.KException('MalformedURLException', 'no protocol: ' + url); }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') throw new K.KException('MalformedURLException', 'unknown protocol: ' + u.protocol.replace(':', ''));
  if (u.host !== HOST) throw new K.KException('UnknownHostException', `Unable to resolve host "${u.host}": No address associated with hostname`);
  if (u.protocol === 'http:') throw new K.KException('IOException', `Cleartext HTTP traffic to ${u.host} not permitted`);
  KD.net.requests.push({ method, path: u.pathname + u.search, body });
  const p = u.pathname.replace(/\/+$/, '');
  const json = (code, o) => ({ code, type: 'application/json', text: JSON.stringify(o) });
  if (method === 'GET' && p === '/capybaras') return json(200, KD.net.data);
  let m = /^\/capybaras\/(\d+)$/.exec(p);
  if (method === 'GET' && m) { const k = KD.net.data.find(x => x.id === +m[1]); return k ? json(200, k) : json(404, { error: 'not found' }); }
  if (method === 'GET' && p === '/weather') { const c = u.searchParams.get('city') || ''; const w = WEATHER[c]; return w ? json(200, { city: c, temp: w[0], wind: w[1] }) : json(404, { error: 'unknown city' }); }
  if (method === 'GET' && p === '/hello') return { code: 200, type: 'text/plain', text: 'Hello from KapiAPI' };
  if (method === 'POST' && p === '/capybaras') {
    let o; try { o = JSON.parse(body || ''); } catch (e) { return json(400, { error: 'bad json' }); }
    if (!o || typeof o !== 'object' || !o.name) return json(400, { error: 'name required' });
    const k = Object.assign({ id: KD.net.data.reduce((m, x) => Math.max(m, x.id), 0) + 1 }, o);
    KD.net.data.push(k); return json(201, k);
  }
  return json(404, { error: 'not found' });
}
function checkAccess(rt) {
  const man = (CC.project.files || {})[Object.keys(CC.project.files || {}).find(k => /AndroidManifest\.xml$/.test(k))] || '';
  if (!/android\.permission\.INTERNET/.test(man)) throw new K.KException('SecurityException', 'Permission denied (missing INTERNET permission?)');
  if (!(rt.__bg > 0 || rt.__co > 0)) throw new K.KException('NetworkOnMainThreadException', null);
}
function stream(text) { return { kType: 'InputStream', text, kCall(n) { if (n === 'bufferedReader' || n === 'reader') return reader(text); if (n === 'readBytes') return [...text].map(c => c.charCodeAt(0)); if (n === 'close') return undefined; return NF; }, kGet: () => NF }; }
function reader(text) {
  const lines = text.split('\n'); let i = 0, used = false;
  return { kType: 'BufferedReader', kGet: () => NF, kCall(n, a, interp) {
    switch (n) {
      case 'readLine': return i < lines.length && !(i === lines.length - 1 && lines[i] === '' && i > 0) ? lines[i++] : null;
      case 'readText': used = true; i = lines.length; return text;
      case 'readLines': i = lines.length; return lines.slice();
      case 'lines': return lines.slice();
      case 'close': return undefined;
      case 'use': { const r = interp.callFn(a[0], [this]); return r; }
    }
    return NF;
  } };
}
function connection(rt, url) {
  let method = 'GET', doOut = false, body = '', resp = null; const headers = {};
  const out = { kType: 'OutputStream', kGet: () => NF, kCall(n, a) { if (n === 'write') { const v = a[0]; body += Array.isArray(v) ? new TextDecoder().decode(Uint8Array.from(v.map(x => K.num(x) & 255))) : kStr(v); return undefined; } if (n === 'flush' || n === 'close') return undefined; if (n === 'bufferedWriter' || n === 'writer') return out; if (n === 'use') return a[0] && rt.interp.callFn(a[0], [out]); return NF; } };
  const go = () => { if (!resp) { checkAccess(rt); resp = serve(method, kStr(url), body); } return resp; };
  const c = {
    kType: 'HttpURLConnection',
    kGet(n) {
      switch (n) {
        case 'responseCode': return go().code;
        case 'inputStream': { const r = go(); if (r.code >= 400) throw new K.KException('FileNotFoundException', kStr(url)); return stream(r.text); }
        case 'errorStream': { const r = go(); return r.code >= 400 ? stream(r.text) : null; }
        case 'outputStream': if (!doOut) throw new K.KException('ProtocolException', 'cannot write to a URLConnection if doOutput=false - call setDoOutput(true)'); return out;
        case 'requestMethod': return method;
        case 'doOutput': return doOut;
        case 'contentType': return go().type;
        case 'url': return url;
      }
      return NF;
    },
    kSet(n, v) { if (n === 'requestMethod') { method = kStr(v).toUpperCase(); return true; } if (n === 'doOutput') { doOut = !!v; return true; } if (n === 'connectTimeout' || n === 'readTimeout') return true; return NF; },
    kCall(n, a) {
      switch (n) {
        case 'setRequestMethod': method = kStr(a[0]).toUpperCase(); return undefined;
        case 'setDoOutput': doOut = !!a[0]; return undefined;
        case 'setRequestProperty': headers[kStr(a[0])] = kStr(a[1]); return undefined;
        case 'setConnectTimeout': case 'setReadTimeout': case 'connect': return undefined;
        case 'disconnect': return undefined;
        case 'getResponseCode': return c.kGet('responseCode');
        case 'getInputStream': return c.kGet('inputStream');
        case 'getErrorStream': return c.kGet('errorStream');
        case 'getOutputStream': return c.kGet('outputStream');
        case 'getContentType': return c.kGet('contentType');
      }
      return NF;
    },
    kToString: () => 'HttpURLConnection:' + kStr(url),
  };
  return c;
}
function urlObj(rt, s) {
  return { kType: 'URL', s, kGet: n => (n === 'host' ? (new URL(s).host) : n === 'path' ? new URL(s).pathname : NF),
    kCall(n) { if (n === 'readText') { checkAccess(rt); const r = serve('GET', s, ''); if (r.code >= 400) throw new K.KException('FileNotFoundException', s); return r.text; } if (n === 'openConnection') return connection(rt, s); if (n === 'openStream') { checkAccess(rt); const r = serve('GET', s, ''); if (r.code >= 400) throw new K.KException('FileNotFoundException', s); return stream(r.text); } return NF; },
    kToString: () => s };
}
const _bc = RP.builtinCall;
RP.builtinCall = function (nm, args, interp, line, targs) {
  const rt = this;
  switch (nm) {
    case 'URL': return urlObj(rt, kStr(args[0]));
    case 'InputStreamReader': return args[0];
    case 'BufferedReader': { const s = args[0]; return s && s.text !== undefined ? reader(s.text) : s; }
    case 'OutputStreamWriter': case 'BufferedWriter': return args[0];
    case 'Thread': {
      const fn = args[0];
      return { kType: 'Thread', kGet: () => NF, kCall: n => { if (n === 'start') { rt.timeout(() => { rt.__bg = (rt.__bg || 0) + 1; try { rt.guard(() => interp.callFn(fn, [])); } finally { rt.__bg--; } }, 0); return undefined; } return NF; } };
    }
    case 'thread': { const fn = args[args.length - 1]; rt.timeout(() => { rt.__bg = (rt.__bg || 0) + 1; try { rt.guard(() => interp.callFn(fn, [])); } finally { rt.__bg--; } }, 0); return undefined; }
  }
  return _bc.call(this, nm, args, interp, line, targs);
};
// String.toByteArray() / getBytes()
const _bm = RP.builtinMethod;
RP.builtinMethod = function (obj, name, args, interp, line, implicit) {
  if (typeof obj === 'string' && (name === 'toByteArray' || name === 'getBytes')) return Array.from(new TextEncoder().encode(obj));
  return _bm.call(this, obj, name, args, interp, line, implicit);
};
// Executors.newSingleThreadExecutor().execute { … }
const _bg = RP.builtin;
RP.builtin = function (nm, interp) {
  const rt = this;
  if (nm === 'Executors') return { kGet: () => NF, kCall: () => ({ kType: 'ExecutorService', kGet: () => NF, kCall: (n, a) => { if (n === 'execute' || n === 'submit') { const fn = a[0]; rt.timeout(() => { rt.__bg = (rt.__bg || 0) + 1; try { rt.guard(() => interp.callFn(fn, [])); } finally { rt.__bg--; } }, 0); return undefined; } if (n === 'shutdown') return undefined; return NF; } }) };
  return _bg.call(this, nm, interp);
};
// runOnUiThread / Handler(Looper.getMainLooper()).post / view.post – powrót do wątku głównego
const _uiWrap = (rt, fn) => { const save = rt.__bg; rt.__bg = 0; try { return fn(); } finally { rt.__bg = save; } };
const _lcy = RP.lifecycle;
RP.lifecycle = function (act, names) {
  const h = act && act.host; const rt = this;
  if (h && !h.__kdUi) { h.__kdUi = true; const kc = h.kCall; h.kCall = function (n, args, interp, targs, sup) { if (n === 'runOnUiThread') return _uiWrap(rt, () => interp.callFn(args[0], [])); return kc.call(this, n, args, interp, targs, sup); }; }
  return _lcy.apply(this, arguments);
};
// zmiana widoku z wątku tła
const UI_SET = /^(setText|setVisibility|setImageResource|setEnabled|setChecked|setProgress|setTextColor|setBackgroundColor|setAdapter|text|visibility|isEnabled|isChecked|progress|adapter)$/;
const _pf = RP.proxyFor;
RP.proxyFor = function (el, act) {
  const p = _pf.call(this, el, act); const rt = this;
  if (p && !p.__kdThr) {
    p.__kdThr = true;
    const kc = p.kCall, ks = p.kSet;
    const chk = (n) => { if (rt.__bg > 0 && UI_SET.test(n)) throw new K.KException('CalledFromWrongThreadException', 'Only the original thread that created a view hierarchy can touch its views.'); };
    p.kCall = function (n, a, i, t, s) { chk(n); return kc.call(this, n, a, i, t, s); };
    if (ks) p.kSet = function (n, v) { chk(n); return ks.call(this, n, v); };
  }
  return p;
};
// korutyny: kod w lifecycleScope.launch / withContext traktujemy jak wykonywany poza wątkiem głównym (pobłażliwie)
const P = K.Interpreter.prototype; const _lc = P.launchCoroutine;
P.launchCoroutine = function (fn, owner, parent, deferred) {
  const rt0 = this.rt; if (rt0) rt0.__co = (rt0.__co || 0) + 1;
  let r; try { r = _lc.call(this, fn, owner, parent, deferred); } finally { if (rt0) rt0.__co--; }
  const ex = this.asyncExec;
  if (ex && !ex.__kdNet) {
    ex.__kdNet = true; const orig = ex.callLambdaA; const rt = this.rt;
    ex.callLambdaA = async function (f, args, job, rec) { rt.__co = (rt.__co || 0) + 1; try { return await orig.call(this, f, args, job, rec); } finally { rt.__co--; } };
  }
  return r;
};
})();
