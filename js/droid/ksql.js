/* ===== KapiDroid: SQLite dla emulatora =====
   SQLiteOpenHelper (onCreate / onUpgrade), SQLiteDatabase (execSQL, rawQuery, insert, update, delete, query),
   ContentValues i Cursor. Mały silnik SQL: CREATE/DROP TABLE, INSERT, SELECT (WHERE, ORDER BY, LIMIT, GROUP BY,
   funkcje agregujące), UPDATE, DELETE. Dane trwałe w localStorage (cc.db.<pakiet>.<nazwa>) – przetrwają restart aplikacji. */
(function () {
'use strict';
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype;
const KFloat = K.KFloat, kStr = K.kStr;
class SqlErr extends Error { }
const exc = (msg) => new K.KException('SQLiteException', msg);

/* ---------- lekser ---------- */
function lex(sql) {
  const t = []; let i = 0;
  while (i < sql.length) {
    const c = sql[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '-' && sql[i + 1] === '-') { while (i < sql.length && sql[i] !== '\n') i++; continue; }
    if (c === "'") { let s = ''; i++; while (i < sql.length) { if (sql[i] === "'" && sql[i + 1] === "'") { s += "'"; i += 2; } else if (sql[i] === "'") break; else s += sql[i++]; } if (i >= sql.length) throw exc('unrecognized token: "\'' + s + '"'); i++; t.push({ k: 'str', v: s }); continue; }
    if (c === '"' || c === '`' || c === '[') { const end = c === '[' ? ']' : c; let s = ''; i++; while (i < sql.length && sql[i] !== end) s += sql[i++]; i++; t.push({ k: 'id', v: s }); continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(sql[i + 1]))) { let s = ''; while (i < sql.length && /[0-9.eE]/.test(sql[i])) s += sql[i++]; t.push({ k: 'num', v: parseFloat(s), real: /[.eE]/.test(s) }); continue; }
    if (/[A-Za-z_\u00C0-\u017F]/.test(c)) { let s = ''; while (i < sql.length && /[A-Za-z0-9_\u00C0-\u017F]/.test(sql[i])) s += sql[i++]; t.push({ k: 'id', v: s, u: s.toUpperCase() }); continue; }
    const two = sql.substr(i, 2);
    if (['<=', '>=', '!=', '<>', '==', '||'].includes(two)) { t.push({ k: 'op', v: two }); i += 2; continue; }
    if ('(),;*=<>+-/%?.'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
    throw exc(`unrecognized token: "${c}"`);
  }
  return t;
}
const KW = new Set('SELECT FROM WHERE AND OR NOT ORDER BY ASC DESC LIMIT OFFSET INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP IF EXISTS PRIMARY KEY AUTOINCREMENT NULL IS LIKE IN BETWEEN AS GROUP HAVING DISTINCT DEFAULT UNIQUE CHECK REFERENCES FOREIGN'.split(' '));

/* ---------- parser ---------- */
function parse(sql) {
  const T = lex(sql); let p = 0, qn = 0;
  const pk = () => T[p], nx = () => T[p++];
  const isK = (w) => T[p] && T[p].k === 'id' && T[p].u === w;
  const isO = (o) => T[p] && T[p].k === 'op' && T[p].v === o;
  const optK = (w) => (isK(w) ? (p++, true) : false), optO = (o) => (isO(o) ? (p++, true) : false);
  const near = () => (T[p] ? (T[p].k === 'str' ? "'" + T[p].v + "'" : String(T[p].v)) : 'end of input');
  const eatK = (w) => { if (!optK(w)) throw exc(`near "${near()}": syntax error`); };
  const eatO = (o) => { if (!optO(o)) throw exc(`near "${near()}": syntax error`); };
  const name = () => { const t = nx(); if (!t || t.k !== 'id') throw exc(`near "${t ? t.v : 'end'}": syntax error`); return t.v; };
  function expr() { return or(); }
  function or() { let a = and(); while (optK('OR')) a = { k: 'or', a, b: and() }; return a; }
  function and() { let a = not(); while (optK('AND')) a = { k: 'and', a, b: not() }; return a; }
  function not() { if (optK('NOT')) return { k: 'not', a: not() }; return cmp(); }
  function cmp() {
    let a = add();
    for (;;) {
      if (isO('=') || isO('==') || isO('!=') || isO('<>') || isO('<') || isO('>') || isO('<=') || isO('>=')) { const op = nx().v; a = { k: 'cmp', op, a, b: add() }; continue; }
      if (isK('IS')) { p++; const neg = optK('NOT'); eatK('NULL'); a = { k: 'isnull', a, neg }; continue; }
      const neg = isK('NOT') && T[p + 1] && T[p + 1].k === 'id' && ['LIKE', 'IN', 'BETWEEN'].includes(T[p + 1].u) ? (p++, true) : false;
      if (optK('LIKE')) { a = { k: 'like', a, b: add(), neg }; continue; }
      if (optK('IN')) { eatO('('); const l = []; if (!isO(')')) do l.push(expr()); while (optO(',')); eatO(')'); a = { k: 'in', a, l, neg }; continue; }
      if (optK('BETWEEN')) { const lo = add(); eatK('AND'); const hi = add(); a = { k: 'between', a, lo, hi, neg }; continue; }
      return a;
    }
  }
  function add() { let a = mul(); while (isO('+') || isO('-') || isO('||')) { const op = nx().v; a = { k: 'bin', op, a, b: mul() }; } return a; }
  function mul() { let a = un(); while (isO('*') || isO('/') || isO('%')) { const op = nx().v; a = { k: 'bin', op, a, b: un() }; } return a; }
  function un() { if (optO('-')) return { k: 'neg', a: un() }; if (optO('+')) return un(); return prim(); }
  function prim() {
    const t = pk();
    if (!t) throw exc('incomplete input');
    if (t.k === 'num') { p++; return { k: 'lit', v: t.v, real: t.real }; }
    if (t.k === 'str') { p++; return { k: 'lit', v: t.v }; }
    if (t.k === 'op' && t.v === '?') { p++; return { k: 'param', i: qn++ }; }
    if (t.k === 'op' && t.v === '(') { p++; const e = expr(); eatO(')'); return e; }
    if (t.k === 'op' && t.v === '*') { p++; return { k: 'star' }; }
    if (t.k === 'id') {
      if (t.u === 'NULL') { p++; return { k: 'lit', v: null }; }
      p++;
      if (isO('(')) {
        p++; const fn = t.u; let args = [], distinct = false;
        if (optO('*')) args = [{ k: 'star' }]; else if (!isO(')')) { distinct = optK('DISTINCT'); do args.push(expr()); while (optO(',')); }
        eatO(')');
        return { k: 'fn', fn, args, distinct, src: t.v + '(' + (args[0] && args[0].k === 'star' ? '*' : args.map(srcOf).join(', ')) + ')' };
      }
      if (optO('.')) return { k: 'col', n: name(), t: t.v };
      return { k: 'col', n: t.v };
    }
    throw exc(`near "${t.v}": syntax error`);
  }
  function srcOf(e) { return e.k === 'col' ? e.n : e.k === 'lit' ? String(e.v) : e.src || '?'; }
  let st;
  if (optK('CREATE')) {
    eatK('TABLE'); let ine = false; if (optK('IF')) { eatK('NOT'); eatK('EXISTS'); ine = true; }
    const tn = name(); eatO('('); const cols = [];
    do {
      if (isK('PRIMARY') || isK('FOREIGN') || isK('UNIQUE') || isK('CHECK')) { let d = 0; while (p < T.length && !(d === 0 && (isO(',') || isO(')')))) { if (isO('(')) d++; if (isO(')')) d--; p++; } continue; }
      const c = { name: name(), type: '' };
      while (p < T.length && !isO(',') && !isO(')')) {
        if (optK('PRIMARY')) { eatK('KEY'); c.pk = true; optK('ASC'); optK('DESC'); continue; }
        if (optK('AUTOINCREMENT')) { c.auto = true; continue; }
        if (optK('NOT')) { eatK('NULL'); c.notNull = true; continue; }
        if (optK('DEFAULT')) { const v = prim(); c.def = v.k === 'lit' ? v.v : v.k === 'neg' ? -v.a.v : null; continue; }
        if (optK('UNIQUE')) { c.unique = true; continue; }
        if (isO('(')) { let d = 0; do { if (isO('(')) d++; if (isO(')')) d--; p++; } while (d > 0 && p < T.length); continue; }
        const w = nx(); if (w.k === 'id' && !KW.has(w.u)) c.type += (c.type ? ' ' : '') + w.u;
      }
      cols.push(c);
    } while (optO(','));
    eatO(')');
    st = { k: 'create', t: tn, cols, ine };
  } else if (optK('DROP')) { eatK('TABLE'); let ie = false; if (optK('IF')) { eatK('EXISTS'); ie = true; } st = { k: 'drop', t: name(), ie }; }
  else if (optK('INSERT')) {
    if (optK('OR')) nx();
    eatK('INTO'); const tn = name(); let cols = null;
    if (optO('(')) { cols = []; do cols.push(name()); while (optO(',')); eatO(')'); }
    eatK('VALUES'); const rows = [];
    do { eatO('('); const r = []; do r.push(expr()); while (optO(',')); eatO(')'); rows.push(r); } while (optO(','));
    st = { k: 'insert', t: tn, cols, rows };
  } else if (optK('UPDATE')) {
    const tn = name(); eatK('SET'); const sets = [];
    do { const c = name(); eatO('='); sets.push([c, expr()]); } while (optO(','));
    st = { k: 'update', t: tn, sets, where: optK('WHERE') ? expr() : null };
  } else if (optK('DELETE')) { eatK('FROM'); const tn = name(); st = { k: 'delete', t: tn, where: optK('WHERE') ? expr() : null }; }
  else if (optK('SELECT')) {
    const distinct = optK('DISTINCT'); const items = [];
    do { const e = expr(); let as = null; if (optK('AS')) as = name(); else if (pk() && pk().k === 'id' && !KW.has(pk().u)) as = name(); items.push({ e, as, label: as || (e.k === 'star' ? '*' : srcOf(e)) }); } while (optO(','));
    let tn = null; if (optK('FROM')) tn = name();
    if (tn && pk() && pk().k === 'id' && !KW.has(pk().u)) p++; // alias tabeli
    const where = optK('WHERE') ? expr() : null;
    let group = null; if (optK('GROUP')) { eatK('BY'); group = []; do group.push(expr()); while (optO(',')); }
    const having = optK('HAVING') ? expr() : null;
    let order = null; if (optK('ORDER')) { eatK('BY'); order = []; do { const e = expr(); let desc = false; if (optK('DESC')) desc = true; else optK('ASC'); order.push({ e, desc }); } while (optO(',')); }
    let limit = null, offset = 0; if (optK('LIMIT')) { limit = expr(); if (optK('OFFSET')) offset = expr(); else if (optO(',')) { offset = limit; limit = expr(); } }
    st = { k: 'select', distinct, items, t: tn, where, group, having, order, limit, offset };
  } else throw exc(`near "${near()}": syntax error`);
  optO(';');
  if (p < T.length) throw exc(`near "${near()}": syntax error`);
  st.nParams = qn;
  return st;
}

/* ---------- wykonanie ---------- */
const AGG = new Set(['COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'TOTAL', 'GROUP_CONCAT']);
const hasAgg = (e) => !!e && typeof e === 'object' && ((e.k === 'fn' && AGG.has(e.fn)) || ['a', 'b', 'lo', 'hi'].some(k => hasAgg(e[k])) || (e.l || []).some(hasAgg) || (e.k === 'fn' && e.args.some(hasAgg)));
const cmpv = (x, y) => { if (x === null || y === null) return x === null ? (y === null ? 0 : -1) : 1; if (typeof x === 'number' && typeof y === 'number') return x - y; const nx = +x, ny = +y; if (typeof x === 'number' && !isNaN(ny) && y !== '') return x - ny; if (typeof y === 'number' && !isNaN(nx) && x !== '') return nx - y; return String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0; };
function likeRe(pat) { return new RegExp('^' + String(pat).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '[\\s\\S]*').replace(/_/g, '.') + '$', 'i'); }
function ev(e, row, P, grp) {
  switch (e.k) {
    case 'lit': return e.v;
    case 'param': { if (e.i >= P.length) throw exc('bind or column index out of range'); return P[e.i]; }
    case 'col': { if (!(e.n in row) && !Object.keys(row).some(k => k.toLowerCase() === e.n.toLowerCase())) throw exc('no such column: ' + e.n); const key = e.n in row ? e.n : Object.keys(row).find(k => k.toLowerCase() === e.n.toLowerCase()); return row[key]; }
    case 'neg': { const v = ev(e.a, row, P, grp); return v === null ? null : -v; }
    case 'not': { const v = ev(e.a, row, P, grp); return v === null ? null : (v ? 0 : 1); }
    case 'and': { const a = ev(e.a, row, P, grp), b = ev(e.b, row, P, grp); return (a && b) ? 1 : 0; }
    case 'or': { const a = ev(e.a, row, P, grp), b = ev(e.b, row, P, grp); return (a || b) ? 1 : 0; }
    case 'cmp': { const a = ev(e.a, row, P, grp), b = ev(e.b, row, P, grp); if (a === null || b === null) return null; const c = cmpv(a, b); return ({ '=': c === 0, '==': c === 0, '!=': c !== 0, '<>': c !== 0, '<': c < 0, '>': c > 0, '<=': c <= 0, '>=': c >= 0 })[e.op] ? 1 : 0; }
    case 'isnull': { const v = ev(e.a, row, P, grp); return ((v === null || v === undefined) !== e.neg) ? 1 : 0; }
    case 'like': { const a = ev(e.a, row, P, grp), b = ev(e.b, row, P, grp); if (a === null || b === null) return null; return (likeRe(b).test(String(a)) !== e.neg) ? 1 : 0; }
    case 'in': { const a = ev(e.a, row, P, grp); return (e.l.some(x => cmpv(a, ev(x, row, P, grp)) === 0) !== e.neg) ? 1 : 0; }
    case 'between': { const a = ev(e.a, row, P, grp); return ((cmpv(a, ev(e.lo, row, P, grp)) >= 0 && cmpv(a, ev(e.hi, row, P, grp)) <= 0) !== e.neg) ? 1 : 0; }
    case 'bin': {
      const a = ev(e.a, row, P, grp), b = ev(e.b, row, P, grp);
      if (e.op === '||') return a === null || b === null ? null : String(a) + String(b);
      if (a === null || b === null) return null;
      const x = +a, y = +b;
      switch (e.op) { case '+': return x + y; case '-': return x - y; case '*': return x * y; case '/': return y === 0 ? null : (Number.isInteger(x) && Number.isInteger(y) ? Math.trunc(x / y) : x / y); case '%': return y === 0 ? null : x % y; }
      return null;
    }
    case 'fn': {
      if (AGG.has(e.fn)) {
        const rows = grp || [row];
        if (e.fn === 'COUNT' && e.args[0] && e.args[0].k === 'star') return rows.length;
        let vals = rows.map(r => ev(e.args[0], r, P)).filter(v => v !== null && v !== undefined);
        if (e.distinct) vals = [...new Set(vals)];
        switch (e.fn) {
          case 'COUNT': return vals.length;
          case 'SUM': return vals.length ? vals.reduce((s, v) => s + +v, 0) : null;
          case 'TOTAL': return vals.reduce((s, v) => s + +v, 0);
          case 'AVG': return vals.length ? vals.reduce((s, v) => s + +v, 0) / vals.length : null;
          case 'MIN': return vals.length ? vals.reduce((m, v) => (cmpv(v, m) < 0 ? v : m)) : null;
          case 'MAX': return vals.length ? vals.reduce((m, v) => (cmpv(v, m) > 0 ? v : m)) : null;
          case 'GROUP_CONCAT': return vals.join(',');
        }
      }
      const a = e.args.map(x => ev(x, row, P, grp));
      switch (e.fn) {
        case 'UPPER': return a[0] === null ? null : String(a[0]).toUpperCase();
        case 'LOWER': return a[0] === null ? null : String(a[0]).toLowerCase();
        case 'LENGTH': return a[0] === null ? null : String(a[0]).length;
        case 'ABS': return a[0] === null ? null : Math.abs(a[0]);
        case 'ROUND': { if (a[0] === null) return null; const d = a[1] || 0; return Math.round(a[0] * 10 ** d) / 10 ** d; }
        case 'IFNULL': case 'COALESCE': return a.find(v => v !== null && v !== undefined) ?? null;
        case 'SUBSTR': { const s = String(a[0]); const st = (a[1] || 1) - 1; return a[2] === undefined ? s.substr(st) : s.substr(st, a[2]); }
        case 'TRIM': return a[0] === null ? null : String(a[0]).trim();
      }
      throw exc('no such function: ' + e.fn);
    }
    case 'star': return null;
  }
  throw exc('bad expression');
}
const truthy = (v) => v !== null && v !== undefined && v !== 0 && v !== '0' && v !== false;

class Store {
  constructor(key) { this.key = key; this.load(); }
  load() { let d = null; try { d = JSON.parse(localStorage.getItem(this.key)); } catch (e) { } this.d = d && d.tables ? d : { version: 0, tables: {} }; }
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.d)); } catch (e) { } }
  table(n, must = true) { const k = Object.keys(this.d.tables).find(x => x.toLowerCase() === String(n).toLowerCase()); if (!k && must) throw exc('no such table: ' + n); return k ? this.d.tables[k] : null; }
  run(sql, P) {
    const st = typeof sql === 'string' ? parse(sql) : sql; P = P || [];
    switch (st.k) {
      case 'create': {
        if (this.table(st.t, false)) { if (st.ine) return { changes: 0 }; throw exc(`table ${st.t} already exists`); }
        this.d.tables[st.t] = { cols: st.cols, rows: [], seq: 0 }; this.save(); return { changes: 0 };
      }
      case 'drop': { const t = this.table(st.t, !st.ie); if (t) { delete this.d.tables[Object.keys(this.d.tables).find(x => x.toLowerCase() === st.t.toLowerCase())]; this.save(); } return { changes: 0 }; }
      case 'insert': {
        const t = this.table(st.t); let id = -1;
        for (const r of st.rows) {
          const names = st.cols || t.cols.map(c => c.name);
          if (names.length !== r.length) throw exc(`table ${st.t} has ${t.cols.length} columns but ${r.length} values were supplied`);
          const vals = {}; names.forEach((n, i) => { const c = t.cols.find(c => c.name.toLowerCase() === n.toLowerCase()); if (!c) throw exc(`table ${st.t} has no column named ${n}`); vals[c.name] = ev(r[i], {}, P); });
          id = this.insertRow(t, st.t, vals);
        }
        this.save(); return { changes: st.rows.length, id };
      }
      case 'update': {
        const t = this.table(st.t); let n = 0;
        for (const row of t.rows) if (!st.where || truthy(ev(st.where, row, P))) { const nv = {}; for (const [c, e] of st.sets) { const col = t.cols.find(x => x.name.toLowerCase() === c.toLowerCase()); if (!col) throw exc('no such column: ' + c); nv[col.name] = conv(col, ev(e, row, P)); } Object.assign(row, nv); n++; }
        this.save(); return { changes: n };
      }
      case 'delete': {
        const t = this.table(st.t); const before = t.rows.length;
        t.rows = t.rows.filter(row => !(!st.where || truthy(ev(st.where, row, P))));
        this.save(); return { changes: before - t.rows.length };
      }
      case 'select': return this.select(st, P);
    }
  }
  insertRow(t, tn, vals) {
    const row = {};
    for (const c of t.cols) {
      let v = c.name in vals ? conv(c, vals[c.name]) : (c.def !== undefined ? c.def : null);
      if (c.pk && /INT/.test(c.type) && (v === null || v === undefined)) v = ++t.seq;
      if (c.pk && /INT/.test(c.type) && v > t.seq) t.seq = v;
      if (c.notNull && v === null) throw exc(`NOT NULL constraint failed: ${tn}.${c.name}`);
      if ((c.pk || c.unique) && v !== null && t.rows.some(r => r[c.name] === v)) throw exc(`UNIQUE constraint failed: ${tn}.${c.name}`);
      row[c.name] = v;
    }
    t.rows.push(row);
    const pk = t.cols.find(c => c.pk && /INT/.test(c.type));
    return pk ? row[pk.name] : t.rows.length;
  }
  select(st, P) {
    let rows = st.t ? this.table(st.t).rows.slice() : [{}];
    const t = st.t ? this.table(st.t) : { cols: [] };
    if (st.where) rows = rows.filter(r => truthy(ev(st.where, r, P)));
    let cols = [];
    for (const it of st.items) { if (it.e.k === 'star') t.cols.forEach(c => cols.push({ label: c.name, e: { k: 'col', n: c.name }, col: c })); else cols.push({ label: it.label, e: it.e, col: it.e.k === 'col' ? t.cols.find(c => c.name.toLowerCase() === it.e.n.toLowerCase()) : null }); }
    const aggregate = st.group || cols.some(c => hasAgg(c.e));
    let out;
    if (aggregate) {
      const groups = new Map();
      if (st.group) for (const r of rows) { const k = JSON.stringify(st.group.map(g => ev(g, r, P))); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); }
      else groups.set('', rows);
      out = [];
      for (const g of groups.values()) {
        const rep = g[0] || {};
        if (st.having && !truthy(ev(st.having, rep, P, g))) continue;
        out.push({ vals: cols.map(c => ev(c.e, rep, P, g)), src: rep, grp: g });
      }
    } else out = rows.map(r => ({ vals: cols.map(c => ev(c.e, r, P)), src: r }));
    if (st.distinct) { const seen = new Set(); out = out.filter(o => { const k = JSON.stringify(o.vals); if (seen.has(k)) return false; seen.add(k); return true; }); }
    if (st.order) {
      const keyOf = (o, e) => { if (e.k === 'col') { const i = cols.findIndex(c => c.label.toLowerCase() === e.n.toLowerCase()); if (i >= 0 && !(e.n in o.src)) return o.vals[i]; } if (e.k === 'lit' && typeof e.v === 'number') return o.vals[e.v - 1]; return ev(e, Object.assign({}, o.src, Object.fromEntries(cols.map((c, i) => [c.label, o.vals[i]]))), P, o.grp); };
      out.sort((x, y) => { for (const o of st.order) { const c = cmpv(keyOf(x, o.e), keyOf(y, o.e)); if (c) return o.desc ? -c : c; } return 0; });
    }
    const off = st.offset ? +ev(st.offset, {}, P) : 0; const lim = st.limit ? +ev(st.limit, {}, P) : Infinity;
    out = out.slice(off, lim === Infinity ? undefined : off + lim);
    return { cols: cols.map(c => c.label), types: cols.map(c => (c.col ? c.col.type : '')), rows: out.map(o => o.vals) };
  }
}
function conv(c, v) {
  if (v === null || v === undefined) return null;
  if (v instanceof KFloat) v = v.v;
  if (v && typeof v === 'object' && 'v' in v) v = v.v;
  if (typeof v === 'boolean') v = v ? 1 : 0;
  if (/INT/.test(c.type) && v !== '' && !isNaN(+v) && Number.isInteger(+v)) return +v;
  if (/REAL|FLOA|DOUB|NUM/.test(c.type) && v !== '' && !isNaN(+v)) return +v;
  if (/CHAR|TEXT|CLOB/.test(c.type)) return String(v);
  return v;
}
const jsv = (v) => (v instanceof KFloat ? v.v : v && typeof v === 'object' && 'v' in v ? v.v : typeof v === 'boolean' ? (v ? 1 : 0) : v);
const argList = (a) => (a == null ? [] : Array.isArray(a) ? a.map(jsv) : [jsv(a)]);

/* ---------- obiekty dla interpretera ---------- */
function cursor(res) {
  let pos = -1; const n = res.rows.length;
  const idx = (name) => res.cols.findIndex(c => c.toLowerCase() === String(name).toLowerCase());
  const cell = (i) => { if (pos < 0 || pos >= n) throw new K.KException('CursorIndexOutOfBoundsException', `Index ${pos} requested, with a size of ${n}`); if (i < 0 || i >= res.cols.length) throw new K.KException('IllegalStateException', `Couldn't read row ${pos}, col ${i} from CursorWindow.`); return res.rows[pos][i]; };
  const c = {
    kType: 'Cursor',
    kGet(p) { switch (p) { case 'count': return n; case 'position': return pos; case 'isAfterLast': return pos >= n; case 'isBeforeFirst': return pos < 0; case 'columnCount': return res.cols.length; case 'columnNames': return res.cols.slice(); case 'isClosed': return !!c.closed; } return NF; },
    kSet() { return NF; },
    kCall(m, a, interp) {
      switch (m) {
        case 'moveToNext': if (pos < n) pos++; return pos < n;
        case 'moveToFirst': pos = 0; return n > 0;
        case 'moveToLast': pos = n - 1; return n > 0;
        case 'moveToPrevious': if (pos >= 0) pos--; return pos >= 0;
        case 'moveToPosition': pos = K.num(a[0]); return pos >= 0 && pos < n;
        case 'getCount': return n;
        case 'getPosition': return pos;
        case 'isAfterLast': return pos >= n;
        case 'isFirst': return pos === 0;
        case 'isLast': return pos === n - 1;
        case 'getColumnIndex': return idx(kStr(a[0]));
        case 'getColumnIndexOrThrow': { const i = idx(kStr(a[0])); if (i < 0) throw new K.KException('IllegalArgumentException', `column '${kStr(a[0])}' does not exist. Available columns: [${res.cols.join(', ')}]`); return i; }
        case 'getColumnName': return res.cols[K.num(a[0])];
        case 'getString': { const v = cell(K.num(a[0])); return v === null ? null : (typeof v === 'number' && !Number.isInteger(v) ? String(v) : String(v)); }
        case 'getInt': case 'getShort': { const v = cell(K.num(a[0])); return v === null ? 0 : Math.trunc(+v) || 0; }
        case 'getLong': { const v = cell(K.num(a[0])); return v === null ? 0 : Math.trunc(+v) || 0; }
        case 'getDouble': case 'getFloat': { const v = cell(K.num(a[0])); return new KFloat(v === null ? 0 : +v || 0); }
        case 'isNull': return cell(K.num(a[0])) === null;
        case 'close': c.closed = true; return undefined;
        case 'use': { const r = interp.callFn(a[0], [c]); c.closed = true; return r; }
      }
      return NF;
    },
    kToString: () => 'SQLiteCursor',
  };
  return c;
}
function contentValues() {
  const m = new Map();
  const cv = { kType: 'ContentValues', map: m, kGet: p => (p === 'size' ? m.size : NF), kSet: () => NF,
    kCall(n, a) { switch (n) { case 'put': m.set(kStr(a[0]), jsv(a[1])); return undefined; case 'clear': m.clear(); return undefined; case 'remove': m.delete(kStr(a[0])); return undefined; case 'containsKey': return m.has(kStr(a[0])); case 'get': return m.get(kStr(a[0])) ?? null; case 'size': return m.size; } return NF; },
    kToString: () => [...m].map(([k, v]) => k + '=' + v).join(' ') };
  return cv;
}
const quoteId = (s) => '"' + String(s).replace(/"/g, '""') + '"';
function database(rt, store, name) {
  const run = (sql, P) => store.run(kStr(sql), argList(P));
  const db = {
    kType: 'SQLiteDatabase', store,
    kGet(p) { if (p === 'path') return '/data/data/' + rt.pkg + '/databases/' + name; if (p === 'version') return store.d.version; if (p === 'isOpen') return true; return NF; },
    kSet() { return NF; },
    kCall(m, a) {
      switch (m) {
        case 'execSQL': { const st = parse(kStr(a[0])); if (st.k === 'select') throw exc('Queries can be performed using SQLiteDatabase query or rawQuery methods only.'); run(a[0], a[1]); return undefined; }
        case 'rawQuery': { const st = parse(kStr(a[0])); if (st.k !== 'select') { run(a[0], a[1]); return cursor({ cols: [], rows: [] }); } return cursor(run(a[0], a[1])); }
        case 'insert': case 'insertOrThrow': {
          const t = kStr(a[0]); const cv = a[2]; const ks = [...cv.map.keys()];
          try { const r = store.run({ k: 'insert', t, cols: ks, rows: [ks.map((k, i) => ({ k: 'param', i }))], nParams: ks.length }, ks.map(k => cv.map.get(k))); return r.id; }
          catch (e) { if (m === 'insertOrThrow') throw e; rt.log('E', 'SQLiteLog', String(e.message || e)); return -1; }
        }
        case 'update': {
          const t = kStr(a[0]); const cv = a[1]; const ks = [...cv.map.keys()];
          const sql = `UPDATE ${quoteId(t)} SET ${ks.map(k => quoteId(k) + ' = ?').join(', ')}` + (a[2] != null ? ' WHERE ' + kStr(a[2]) : '');
          return run(sql, ks.map(k => cv.map.get(k)).concat(argList(a[3]))).changes;
        }
        case 'delete': return run(`DELETE FROM ${quoteId(kStr(a[0]))}` + (a[1] != null ? ' WHERE ' + kStr(a[1]) : ''), a[2]).changes;
        case 'query': {
          // query(table, columns, selection, selectionArgs, groupBy, having, orderBy[, limit])
          const cols = a[1] == null ? '*' : (Array.isArray(a[1]) ? a[1] : [a[1]]).map(kStr).join(', ');
          let sql = `SELECT ${cols} FROM ${quoteId(kStr(a[0]))}`;
          if (a[2] != null) sql += ' WHERE ' + kStr(a[2]);
          if (a[4] != null) sql += ' GROUP BY ' + kStr(a[4]);
          if (a[5] != null) sql += ' HAVING ' + kStr(a[5]);
          if (a[6] != null) sql += ' ORDER BY ' + kStr(a[6]);
          if (a[7] != null) sql += ' LIMIT ' + kStr(a[7]);
          return cursor(run(sql, a[3]));
        }
        case 'close': return undefined;
        case 'beginTransaction': case 'setTransactionSuccessful': case 'endTransaction': return undefined;
        case 'getVersion': return store.d.version;
        case 'getPath': return db.kGet('path');
      }
      return NF;
    },
    kToString: () => 'SQLiteDatabase: ' + name,
  };
  return db;
}
function helperHost(rt, cls, obj, interp) {
  let opened = null;
  const conf = () => {
    const sc = obj.ctorScope;
    const a = (cls.superArgs || []).map(x => interp.eval(x.value, sc));
    return { name: a[1] == null ? null : kStr(a[1]), version: K.num(a[3] != null ? a[3] : 1) };
  };
  const open = () => {
    if (opened) return opened;
    const { name, version } = conf();
    const store = new Store(`cc.db.${rt.pkg}.${name || ':memory:'}`);
    if (!name) store.d = { version: 0, tables: {} };
    const db = database(rt, store, name || ':memory:');
    const old = store.d.version || 0;
    opened = db;
    if (old === 0) { interp.callMethod(obj, 'onCreate', [db]); store.d.version = version; store.save(); }
    else if (old < version) { interp.callMethod(obj, 'onUpgrade', [db, old, version]); store.d.version = version; store.save(); }
    else if (old > version) { const f = interp.findFun && interp.findFun(cls, 'onDowngrade', 3); if (f) interp.callMethod(obj, 'onDowngrade', [db, old, version]); else throw new K.KException('SQLiteException', `Can't downgrade database from version ${old} to ${version}`); store.d.version = version; store.save(); }
    return db;
  };
  return {
    kGet(n) { if (n === 'writableDatabase' || n === 'readableDatabase') return open(); if (n === 'databaseName') return conf().name; return NF; },
    kSet() { return NF; },
    kCall(n) { if (n === 'getWritableDatabase' || n === 'getReadableDatabase') return open(); if (n === 'close') { opened = null; return undefined; } if (n === 'getDatabaseName') return conf().name; return NF; },
  };
}

const _ch = RP.classHost;
RP.classHost = function (cls, args, obj, interp) {
  const sup = (cls.superName || '') + ' ' + (cls.supers || []).join(' ');
  if (/SQLiteOpenHelper/.test(sup)) return helperHost(this, cls, obj, interp);
  return _ch.call(this, cls, args, obj, interp);
};
const _bc = RP.builtinCall;
RP.builtinCall = function (name, args, interp, line, targs) {
  if (name === 'ContentValues') return contentValues();
  if (name === 'contentValuesOf') { const cv = contentValues(); for (const p of args) { const pr = p && (p.first !== undefined ? p : p.kGet ? { first: p.kGet('first'), second: p.kGet('second') } : null); if (pr) cv.map.set(kStr(pr.first), jsv(pr.second)); } return cv; }
  return _bc.call(this, name, args, interp, line, targs);
};
const _bg = RP.builtin;
RP.builtin = function (name, interp) {
  if (name === 'SQLiteDatabase') return { kGet: n => (n === 'CONFLICT_REPLACE' ? 5 : n === 'CONFLICT_IGNORE' ? 4 : NF), kCall: () => NF };
  return _bg.call(this, name, interp);
};
window.KD = window.KD || {};
window.KD.sql = { parse, Store };
})();
