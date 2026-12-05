/* ===== KapiDroid: poprawki i uzupełnienia interpretera Kotlina z CappyCoder Android =====
   Pliki w studio/ (CappyCoder Android) zostają nietknięte – tu nadpisujemy wybrane metody prototypów. */
(function () {
'use strict';
const CC = window.CC, K = CC.kotlin;
const NF = K.NF;
const IP = K.Interpreter.prototype;
const RP = CC.AndroidRuntime.prototype;

/* składowe companion object widoczne bez nazwy klasy (TAG, stałe, funkcje pomocnicze) – także z klas bazowych */
const _tryMember = IP.tryMember;
IP.tryMember = function (obj, name) {
  const v = _tryMember.call(this, obj, name);
  if (v !== NF || !(obj instanceof K.KObject) || obj.__compSearch) return v;
  let cls = obj.cls;
  for (let d = 0; cls && d < 10; d++) {
    if (cls.companion) {
      const c = this.ensureCompanion(cls);
      if (c && c !== obj) { c.__compSearch = true; try { const r = _tryMember.call(this, c, name); if (r !== NF) return r; } finally { delete c.__compSearch; } }
    }
    const sn = (cls.superName || '').replace(/<.*$/, '');
    cls = sn && this.classes.get(sn);
  }
  return NF;
};

/* println / print – na Androidzie trafiają do Logcat (tag System.out) */
const _builtin = RP.builtin;
RP.builtin = function (name, interp) {
  if (name === 'println' || name === 'print') {
    const rt = this;
    if (!this.__pl) this.__pl = {};
    if (!this.__pl[name]) this.__pl[name] = (...a) => { rt.log('I', 'System.out', a.length ? K.kStr(a[0]) : ''); return undefined; };
    return this.__pl[name];
  }
  return _builtin.call(this, name, interp);
};
const _bcall = RP.builtinCall;
RP.builtinCall = function (name, args, interp, line, targs) {
  if (name === 'println' || name === 'print') { this.log('I', 'System.out', args.length ? K.kStr(args[0]) : ''); return undefined; }
  return _bcall.call(this, name, args, interp, line, targs);
};
})();

/* data class: copy(...) z argumentami nazwanymi i componentN() */
(function () {
const CC = window.CC, K = CC.kotlin, NF = K.NF, IP = K.Interpreter.prototype;
const _call = IP.callMethod;
IP.callMethod = function (obj, name, args, line, argNodes, targs) {
  if (obj instanceof K.KObject && obj.cls && K.hasMod(obj.cls.mods, 'data') && !this.findFun(obj.cls, name, args.length)) {
    const ps = (obj.cls.ctorParams || []);
    if (name === 'copy') {
      const vals = ps.map(p => obj.fields.get(p.name));
      if (argNodes && argNodes.some(a => a.name)) {
        let pos = 0;
        argNodes.forEach((a, i) => { if (a.name) { const k = ps.findIndex(p => p.name === a.name); if (k >= 0) vals[k] = args[i]; } else vals[pos++] = args[i]; });
      } else args.forEach((v, i) => { vals[i] = v; });
      return this.instantiate(obj.cls, vals, null, line);
    }
    const m = /^component(\d+)$/.exec(name);
    if (m && !args.length) { const p = ps.filter(x => x.isProp)[+m[1] - 1]; if (p) return obj.fields.get(p.name); }
  }
  return _call.call(this, obj, name, args, line, argNodes, targs);
};
})();

/* funkcje z companion object wywoływane bez nazwy klasy: f(4) wewnątrz metody instancji */
(function () {
const CC = window.CC, K = CC.kotlin, IP = K.Interpreter.prototype;
const _find = IP.findFun;
IP.findFun = function (cls, name, n) {
  const f = _find.call(this, cls, name, n);
  if (f || !cls || cls.__inComp) return f;
  let c = cls;
  for (let d = 0; c && d < 10; d++) {
    if (c.companion && c.companion !== cls) { c.companion.__inComp = true; try { const g = _find.call(this, c.companion, name, n); if (g) return g; } finally { delete c.companion.__inComp; } }
    const sn = (c.superName || '').replace(/<.*$/, ''); c = sn && this.classes.get(sn);
  }
  return f;
};
})();

/* inner class: dostęp do pól i metod obiektu zewnętrznego (Java: niestatyczna klasa wewnętrzna) */
(function () {
const CC = window.CC, K = CC.kotlin, IP = K.Interpreter.prototype;
const _callFn = IP.callFn;
IP.callFn = function (fn, args, line) {
  const st = this.__selfStack || (this.__selfStack = []);
  const self = fn instanceof K.KFn ? fn.thisObj : null;
  st.push(self);
  try { return _callFn.call(this, fn, args, line); } finally { st.pop(); }
};
const _inst = IP.instantiate;
IP.instantiate = function (cls, args, host, line, parentScope) {
  if (!parentScope && cls && K.hasMod(cls.mods, 'inner')) {
    const st = this.__selfStack || [];
    for (let i = st.length - 1; i >= 0; i--) if (st[i] instanceof K.KObject) { const Sc = this.globals.constructor; parentScope = new Sc(this.globals, st[i]); break; }
  }
  return _inst.call(this, cls, args, host, line, parentScope);
};
})();

/* tablice: arrayOfNulls, DoubleArray, BooleanArray, CharArray, LongArray, FloatArray z wartościami domyślnymi */
(function () {
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype;
const _bc = RP.builtinCall;
RP.builtinCall = function (name, args, interp, line, targs) {
  const n = args.length ? K.num(args[0]) : 0;
  const init = args[1];
  const fill = d => Array.from({ length: n }, (_, i) => (init ? interp.callFn(init, [i]) : d()));
  switch (name) {
    case 'arrayOfNulls': return Array.from({ length: n }, () => null);
    case 'DoubleArray': case 'FloatArray': return fill(() => new K.KFloat(0));
    case 'BooleanArray': return fill(() => false);
    case 'CharArray': return fill(() => new K.KChar('\u0000'));
    case 'LongArray': return fill(() => new K.KLong(0));
    case 'ArrayList': case 'LinkedList': case 'ArrayDeque': case 'Vector': return Array.isArray(args[0]) ? args[0].slice() : args[0] instanceof Set ? [...args[0]] : [];
    case 'HashMap': case 'LinkedHashMap': case 'TreeMap': case 'Hashtable': return args[0] instanceof Map ? new Map(args[0]) : new Map();
    case 'HashSet': case 'LinkedHashSet': case 'TreeSet': return new Set(Array.isArray(args[0]) || args[0] instanceof Set ? args[0] : []);
  }
  return _bc.call(this, name, args, interp, line, targs);
};
})();

/* styl Javy na widokach i obiektach Androida: getX() / isX() / setX(v) -> właściwości */
(function () {
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype;
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
function patchProto(P) {
  if (!P || P.__kdJava) return; P.__kdJava = true;
  const _kc = P.kCall;
  P.kCall = function (n, a, interp, targs, isSuper) {
    if (n === 'setImageResource' && a && a[0] && a[0].name && this._el && this._el.dataset) this._el.dataset.kdSrc = a[0].name;
    const r = _kc.call(this, n, a, interp, targs, isSuper);
    if (r !== NF) return r;
    if (/^set[A-Z]/.test(n) && a && a.length === 1 && this.kSet) { const ok = this.kSet(lc(n.slice(3)), a[0]); if (ok !== NF && ok !== false) return undefined; }
    if (/^get[A-Z]/.test(n) && (!a || !a.length) && this.kGet) { const v = this.kGet(lc(n.slice(3))); if (v !== NF) return v; }
    if (/^is[A-Z]/.test(n) && (!a || !a.length) && this.kGet) { const v = this.kGet(n); if (v !== NF) return v; }
    return NF;
  };
}
const _pf = RP.proxyFor;
RP.proxyFor = function (el, act) { const p = _pf.call(this, el, act); if (p) patchProto(Object.getPrototypeOf(p)); return p; };
})();

/* Java: list.remove(int) z parametru lambdy o nieznanym typie (np. position w setOnItemClickListener) -> removeAt */
(function () {
const RP = window.CC.AndroidRuntime.prototype;
const _bm = RP.builtinMethod;
RP.builtinMethod = function (obj, name, args, interp, line, implicit) {
  if (name === 'remove' && Array.isArray(obj) && args && args.length === 1 && typeof args[0] === 'number' && Number.isInteger(args[0]) && !obj.some(x => typeof x === 'number') && window.KD && window.KD.curLang === 'java') {
    if (args[0] < 0 || args[0] >= obj.length) return _bm.call(this, obj, 'removeAt', args, interp, line, implicit);
    return obj.splice(args[0], 1)[0];
  }
  return _bm.call(this, obj, name, args, interp, line, implicit);
};
})();

/* globalsCache tworzony leniwie w builtin() – builtinCall (np. new Random() w inicjalizatorze pola) bywa wołany wcześniej */
(function () {
  const RP = window.CC.AndroidRuntime.prototype; const _bc = RP.builtinCall;
  RP.builtinCall = function () { if (!this.globalsCache) this.globalsCache = this.makeGlobals(); return _bc.apply(this, arguments); };
})();
