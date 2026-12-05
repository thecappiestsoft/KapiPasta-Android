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
