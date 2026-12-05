/* ===== KapiDroid: tłumacz Java -> Kotlin =====
   Kod aplikacji w Javie jest tłumaczony na Kotlina i uruchamiany tym samym interpreterem co kurs Kotlina (CappyCoder Android).
   Zakres: Java potrzebna w aplikacjach na Androida (klasy, pola, metody, jeden konstruktor, klasy wewnętrzne i anonimowe,
   lambdy, if/switch/pętle, tablice, kolekcje, wyjątki, rzutowania, instanceof, operator warunkowy).
   Wynik: { kt, map } – map[k] = numer linii w pliku .java dla linii k+1 kodu Kotlina (do komunikatów błędów).
   Błędy składni: JErr { message, line, col } w stylu javac („';' expected”, „cannot find symbol”). */
(function (G) {
'use strict';
const KD = G.KD = G.KD || {};

class JErr extends Error { constructor(msg, line, col) { super(msg); this.line = line; this.col = col || 1; this.java = true; } }
KD.JErr = JErr;

/* ---------- lekser ---------- */
const KW = new Set(('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if ' +
  'implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this ' +
  'throw throws transient try void volatile while true false null var').split(' '));
const OPS = ['>>>=', '<<=', '>>=', '...', '->', '::', '++', '--', '&&', '||', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=',
  '+', '-', '*', '/', '%', '=', '<', '>', '!', '~', '?', ':', ';', ',', '.', '(', ')', '[', ']', '{', '}', '&', '|', '^', '@'];
function lex(src) {
  const T = []; let i = 0, line = 1, col = 1; const n = src.length;
  const adv = k => { for (let j = 0; j < k; j++) { if (src[i] === '\n') { line++; col = 1; } else col++; i++; } };
  const push = (t, v, l, c, x) => T.push(Object.assign({ t, v, line: l, col: c }, x || {}));
  while (i < n) {
    const c = src[i];
    if (c === '\n' || c === ' ' || c === '\t' || c === '\r') { adv(1); continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') adv(1); continue; }
    if (c === '/' && src[i + 1] === '*') { const l = line, cc = col; const j = src.indexOf('*/', i + 2); if (j < 0) throw new JErr('unclosed comment', l, cc); adv(j + 2 - i); continue; }
    const l = line, cc = col;
    if (/[A-Za-z_$]/.test(c)) { let s = ''; while (i < n && /[A-Za-z0-9_$]/.test(src[i])) { s += src[i]; adv(1); } push(KW.has(s) ? 'kw' : 'id', s, l, cc); continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let s = '';
      if (c === '0' && /[xX]/.test(src[i + 1] || '')) { s = '0x'; adv(2); while (/[0-9a-fA-F_]/.test(src[i] || '')) { s += src[i]; adv(1); } }
      else { while (/[0-9_.]/.test(src[i] || '') && !(src[i] === '.' && !/[0-9]/.test(src[i + 1] || '') && s.includes('.'))) { if (src[i] === '.' && !/[0-9]/.test(src[i + 1] || '')) { s += '.'; adv(1); break; } s += src[i]; adv(1); }
        if (/[eE]/.test(src[i] || '')) { s += 'e'; adv(1); if (/[+-]/.test(src[i])) { s += src[i]; adv(1); } while (/[0-9]/.test(src[i] || '')) { s += src[i]; adv(1); } } }
      let kind = /[.eE]/.test(s) && !/^0x/.test(s) ? 'double' : 'int';
      if (/[lL]/.test(src[i] || '')) { kind = 'long'; adv(1); } else if (/[fF]/.test(src[i] || '')) { kind = 'float'; adv(1); } else if (/[dD]/.test(src[i] || '')) { kind = 'double'; adv(1); }
      if (/[A-Za-z_]/.test(src[i] || '')) throw new JErr("';' expected", line, col);
      s = s.replace(/_/g, ''); if (s.endsWith('.')) s += '0'; if (s.startsWith('.')) s = '0' + s;
      push('num', s, l, cc, { kind }); continue;
    }
    if (c === '"') {
      if (src.startsWith('"""', i)) { adv(3); while (i < n && src[i] !== '\n') adv(1); adv(1); let s = ''; while (i < n && !src.startsWith('"""', i)) { s += src[i]; adv(1); } adv(3);
        const ls = s.split('\n'); const ind = Math.min(...ls.filter(x => x.trim()).map(x => x.match(/^ */)[0].length)); push('str', ls.map(x => x.slice(ind)).join('\n'), l, cc); continue; }
      adv(1); let s = '';
      while (i < n && src[i] !== '"') { if (src[i] === '\n') throw new JErr('unclosed string literal', l, cc); if (src[i] === '\\') { s += esc(src[i + 1]); adv(2); continue; } s += src[i]; adv(1); }
      if (i >= n) throw new JErr('unclosed string literal', l, cc);
      adv(1); push('str', s, l, cc); continue;
    }
    if (c === "'") {
      adv(1); let s = '';
      if (src[i] === '\\') { if (src[i + 1] === 'u') { s = String.fromCharCode(parseInt(src.substr(i + 2, 4), 16)); adv(6); } else { s = esc(src[i + 1]); adv(2); } } else { s = src[i]; adv(1); }
      if (src[i] !== "'") throw new JErr('unclosed character literal', l, cc);
      adv(1); push('chr', s, l, cc); continue;
    }
    const op = OPS.find(o => src.startsWith(o, i));
    if (!op) throw new JErr(`illegal character: '${c}'`, l, cc);
    adv(op.length); push('op', op, l, cc);
  }
  T.push({ t: 'eof', v: '<EOF>', line, col });
  return T;
}
function esc(c) { return { n: '\n', t: '\t', r: '\r', '0': '\0', '\\': '\\', "'": "'", '"': '"', b: '\b', f: '\f' }[c] ?? c; }

/* ---------- parser ---------- */
const PRIM = new Set(['int', 'long', 'double', 'float', 'boolean', 'char', 'byte', 'short', 'void']);
const MODS = new Set(['public', 'private', 'protected', 'static', 'final', 'abstract', 'synchronized', 'transient', 'volatile', 'native', 'strictfp', 'default']);
function parse(src) {
  const T = lex(src); let i = 0;
  const pk = (k = 0) => T[Math.min(i + k, T.length - 1)];
  const nx = () => T[i++];
  const is = (v, k = 0) => { const t = pk(k); return (t.t === 'op' || t.t === 'kw') && t.v === v; };
  const isId = (k = 0) => pk(k).t === 'id';
  const prevEnd = () => { const p = T[Math.max(0, i - 1)]; return [p.line, p.col + String(p.t === 'str' ? JSON.stringify(p.v) : p.v).length]; };
  function eat(v) {
    if (is(v)) return nx();
    if (v === ';' || v === ')' || v === ']') { const [l, c] = prevEnd(); throw new JErr(`'${v}' expected`, l, c); }
    const t = pk(); throw new JErr(`'${v}' expected`, t.line, t.col);
  }
  const opt = v => (is(v) ? nx() : null);
  function ident() { const t = pk(); if (t.t === 'id') { i++; return t.v; } throw new JErr('<identifier> expected', t.line, t.col); }
  const node = (k, t, o) => Object.assign({ k, line: t.line, col: t.col }, o);
  function annotations() { const out = []; while (is('@') && !is('interface', 1)) { i++; let nm = ident(); while (opt('.')) nm = ident(); if (is('(')) skipBal('(', ')'); out.push(nm); } return out; }
  function skipBal(o, c) { let d = 0; do { if (is(o)) d++; else if (is(c)) d--; i++; } while (d > 0 && pk().t !== 'eof'); }
  function mods() { const m = new Set(); const ann = []; for (;;) { if (is('@') && !is('interface', 1)) { ann.push(...annotations()); continue; } const t = pk(); if (t.t === 'kw' && MODS.has(t.v)) { m.add(t.v); i++; continue; } break; } m.ann = ann; return m; }
  // typ: int, String, List<String>, Map<String, Integer>, int[], View.OnClickListener
  function type(soft) {
    const t = pk(); let ty;
    if (t.t === 'kw' && PRIM.has(t.v)) { i++; ty = { n: t.v }; }
    else if (t.t === 'id' || (t.t === 'kw' && t.v === 'var')) { i++; let n = t.v; let args = null;
      for (;;) {
        if (is('<')) { const s = i; i++; const a = []; let ok = true;
          try { if (!is('>')) { do { if (is('?')) { i++; if (opt('extends') || opt('super')) a.push(type()); else a.push({ n: 'Object' }); } else a.push(type()); } while (opt(',')); }
            if (is('>')) i++; else if (is('>>')) { T[i] = Object.assign({}, T[i], { v: '>' }); } else ok = false; } catch (e) { if (!(e instanceof JErr)) throw e; ok = false; }
          if (!ok) { i = s; if (soft) return null; break; } args = a; }
        if (is('.') && isId(1)) { i++; n += '.' + ident(); continue; }
        break; }
      ty = { n }; if (args) ty.args = args;
    } else { if (soft) return null; throw new JErr('<identifier> expected', t.line, t.col); }
    while (is('[') && is(']', 1)) { i += 2; ty = { n: '[]', el: ty }; }
    if (is('...')) { i++; ty = { n: '[]', el: ty, varargs: true }; }
    return ty;
  }
  function tryType() { const s = i; try { const t = type(true); if (t) return t; } catch (e) { if (!(e instanceof JErr)) throw e; } i = s; return null; }

  function unit() {
    const U = { imports: [], types: [] };
    if (is('package')) { i++; while (!is(';')) i++; eat(';'); }
    while (is('import')) { i++; let st = !!opt('static'); let s = ''; while (!is(';') && pk().t !== 'eof') s += nx().v; eat(';'); U.imports.push({ name: s, st }); }
    while (pk().t !== 'eof') { if (opt(';')) continue; U.types.push(typeDecl()); }
    return U;
  }
  function typeDecl(m0) {
    const m = m0 || mods(); const t = pk();
    if (is('@') && is('interface', 1)) { i += 2; ident(); skipBal('{', '}'); return node('Skip', t, {}); }
    let kind;
    if (opt('class')) kind = 'class'; else if (opt('interface')) kind = 'interface'; else if (opt('enum')) kind = 'enum'; else if (isId() && pk().v === 'record') { i++; kind = 'record'; }
    else throw new JErr('class, interface, enum, or record expected', t.line, t.col);
    const nameT = pk(); const name = ident();
    const D = node('Type', nameT, { kind, name, mods: m, ext: null, impls: [], members: [], consts: [] });
    if (is('<')) skipBal('<', '>');
    if (kind === 'record') { eat('('); D.recParams = []; if (!is(')')) do { const ty = type(); D.recParams.push({ type: ty, name: ident() }); } while (opt(',')); eat(')'); }
    if (opt('extends')) { D.ext = type(); if (kind === 'interface') { D.impls.push(D.ext); D.ext = null; while (opt(',')) D.impls.push(type()); } }
    if (opt('implements')) { do D.impls.push(type()); while (opt(',')); }
    eat('{');
    if (kind === 'enum') {
      while (isId()) { const ct = pk(); const nm = ident(); let args = []; if (is('(')) args = callArgs(); let body = null; if (is('{')) { i++; body = []; while (!is('}')) body.push(member(D)); eat('}'); }
        D.consts.push({ name: nm, args, body, line: ct.line }); if (!opt(',')) break; }
      opt(';');
    }
    while (!is('}')) { if (pk().t === 'eof') { const t2 = pk(); throw new JErr('reached end of file while parsing', t2.line, t2.col); } if (opt(';')) continue; D.members.push(member(D)); }
    eat('}');
    return D;
  }
  function member(D) {
    const t0 = pk(); const m = mods();
    if (is('class') || is('interface') || is('enum') || (is('@') && is('interface', 1)) || (isId() && pk().v === 'record' && isId(1))) { const nd = typeDecl(m); return node('Nested', t0, { decl: nd }); }
    if (is('{')) return node('Init', t0, { st: m.has('static'), body: block() });
    if (is('<')) skipBal('<', '>');
    // konstruktor
    if (isId() && pk().v === D.name && is('(', 1)) { const nt = nx(); const ps = params(); throwsClause(); return node('Ctor', nt, { mods: m, params: ps, body: block() }); }
    const ty = type();
    const nt = pk(); const name = ident();
    if (is('(')) {
      const ps = params(); while (is('[')) { i += 2; } throwsClause();
      let body = null; if (is('{')) body = block(); else eat(';');
      return node('Method', nt, { mods: m, ret: ty, name, params: ps, body });
    }
    const decls = [];
    let nm = name, ntk = nt;
    for (;;) { let t2 = ty; while (is('[') && is(']', 1)) { i += 2; t2 = { n: '[]', el: t2 }; } let init = null; if (opt('=')) init = is('{') ? arrayInit() : expr(); decls.push({ name: nm, type: t2, init, line: ntk.line, col: ntk.col }); if (!opt(',')) break; ntk = pk(); nm = ident(); }
    eat(';');
    return node('Field', t0, { mods: m, type: ty, decls });
  }
  function throwsClause() { if (opt('throws')) { do type(); while (opt(',')); } }
  function params() { eat('('); const ps = []; if (!is(')')) do { const m = mods(); const ty = type(); const t = pk(); const n = ident(); let t2 = ty; while (is('[') && is(']', 1)) { i += 2; t2 = { n: '[]', el: t2 }; } ps.push({ type: t2, name: n, fin: m.has('final'), line: t.line }); } while (opt(',')); eat(')'); return ps; }
  function block() { const t = pk(); eat('{'); const st = []; while (!is('}')) { if (pk().t === 'eof') { const t2 = pk(); throw new JErr('reached end of file while parsing', t2.line, t2.col); } st.push(statement()); } eat('}'); return node('Block', t, { st }); }
  function statement() {
    const t = pk();
    if (t.t === 'op' && t.v === '{') return block();
    if (t.t === 'op' && t.v === ';') { i++; return node('Empty', t); }
    if (isId() && is(':', 1) && !is('::', 1)) { const lab = ident(); i++; return node('Labeled', t, { label: lab, s: statement() }); }
    if (t.t === 'kw') switch (t.v) {
      case 'if': { i++; eat('('); const c = expr(); eat(')'); const a = statement(); let b = null; if (opt('else')) b = statement(); return node('If', t, { c, a, b }); }
      case 'while': { i++; eat('('); const c = expr(); eat(')'); return node('While', t, { c, body: statement() }); }
      case 'do': { i++; const body = statement(); eat('while'); eat('('); const c = expr(); eat(')'); eat(';'); return node('Do', t, { c, body }); }
      case 'for': {
        i++; eat('(');
        const s = i; const m = mods(); const ty = tryType();
        if (ty && isId() && is(':', 1)) { const n = ident(); i++; const e = expr(); eat(')'); return node('ForEach', t, { type: ty, name: n, e, body: statement() }); }
        i = s; const init = [];
        if (!is(';')) { const d = tryLocal(); if (d) init.push(d); else { init.push(node('ExprStmt', pk(), { e: expr() })); while (opt(',')) init.push(node('ExprStmt', pk(), { e: expr() })); } }
        eat(';'); const c = is(';') ? null : expr(); eat(';');
        const up = []; if (!is(')')) { up.push(expr()); while (opt(',')) up.push(expr()); } eat(')');
        return node('For', t, { init, c, up, body: statement() });
      }
      case 'switch': return switchStmt();
      case 'return': { i++; const e = is(';') ? null : expr(); eat(';'); return node('Return', t, { e }); }
      case 'break': { i++; const label = isId() ? ident() : null; eat(';'); return node('Break', t, { label }); }
      case 'continue': { i++; const label = isId() ? ident() : null; eat(';'); return node('Continue', t, { label }); }
      case 'throw': { i++; const e = expr(); eat(';'); return node('Throw', t, { e }); }
      case 'try': {
        i++; let res = null; if (is('(')) { i++; res = []; while (!is(')')) { const d = tryLocal(); res.push(d); opt(';'); } eat(')'); }
        const body = block(); const catches = [];
        while (is('catch')) { const ct = nx(); eat('('); mods(); const types = [type()]; while (opt('|')) types.push(type()); const n = ident(); eat(')'); catches.push({ types, name: n, body: block(), line: ct.line }); }
        let fin = null; if (opt('finally')) fin = block();
        if (!catches.length && !fin && !res) throw new JErr("'catch' or 'finally' expected", pk().line, pk().col);
        return node('Try', t, { res, body, catches, fin });
      }
      case 'synchronized': { i++; eat('('); expr(); eat(')'); return block(); }
      case 'class': case 'interface': case 'enum': case 'abstract': case 'static': { const d = typeDecl(); return node('LocalClass', t, { decl: d }); }
      case 'assert': { i++; expr(); if (opt(':')) expr(); eat(';'); return node('Empty', t); }
      case 'else': throw new JErr("'else' without 'if'", t.line, t.col);
      case 'case': case 'default': throw new JErr("orphaned " + t.v, t.line, t.col);
    }
    const d = tryLocal(); if (d) { eat(';'); return d; }
    const e = expr();
    if (!['Assign', 'Call', 'New', 'PreInc', 'PostInc', 'Lambda'].includes(e.k)) throw new JErr('not a statement', e.line, e.col);
    eat(';');
    return node('ExprStmt', t, { e });
  }
  function tryLocal() {
    const s = i; const t = pk(); const m = mods();
    if (is('class') || is('interface')) { i = s; return null; }
    const ty = tryType();
    if (!ty || !isId() || !(is('=', 1) || is(';', 1) || is(',', 1) || is(':', 1) || is('[', 1))) { i = s; return null; }
    const decls = [];
    do { const nt = pk(); const n = ident(); let t2 = ty; while (is('[') && is(']', 1)) { i += 2; t2 = { n: '[]', el: t2 }; } let init = null; if (opt('=')) init = is('{') ? arrayInit() : expr(); decls.push({ name: n, type: t2, init, line: nt.line, col: nt.col }); } while (opt(','));
    return node('Local', t, { type: ty, decls, fin: m.has('final') });
  }
  function switchStmt() {
    const t = nx(); eat('('); const e = expr(); eat(')'); eat('{'); const groups = [];
    while (!is('}')) {
      const g = { labels: [], st: [], line: pk().line, arrow: false };
      while (is('case') || is('default')) {
        const lt = nx();
        if (lt.v === 'default') g.labels.push('default');
        else { do g.labels.push(ternary()); while (opt(',')); }
        if (opt('->')) { g.arrow = true; break; }
        eat(':');
      }
      if (!g.labels.length) { const t2 = pk(); throw new JErr("case, default, or '}' expected", t2.line, t2.col); }
      if (g.arrow) { if (is('{')) g.st.push(block()); else if (is('throw')) g.st.push(statement()); else { const ex = expr(); eat(';'); g.st.push(node('ExprStmt', ex, { e: ex })); } g.st.push(node('Break', pk(), { label: null, impl: true })); }
      else while (!is('case') && !is('default') && !is('}')) { if (pk().t === 'eof') throw new JErr('reached end of file while parsing', pk().line, pk().col); g.st.push(statement()); }
      groups.push(g);
    }
    eat('}');
    return node('Switch', t, { e, groups });
  }
  function arrayInit() { const t = nx(); const items = []; while (!is('}')) { items.push(is('{') ? arrayInit() : expr()); if (!opt(',')) break; } eat('}'); return node('ArrInit', t, { items }); }
  function callArgs() { eat('('); const a = []; if (!is(')')) do a.push(expr()); while (opt(',')); eat(')'); return a; }

  /* wyrażenia */
  function expr() { return assignment(); }
  function lambdaAhead() {
    if (isId() && is('->', 1)) return true;
    if (!is('(')) return false;
    let d = 0, j = i; do { const tk = T[j]; if (tk.t === 'op' && tk.v === '(') d++; if (tk.t === 'op' && tk.v === ')') d--; j++; } while (d > 0 && j < T.length);
    return T[j] && T[j].t === 'op' && T[j].v === '->';
  }
  function lambda() {
    const t = pk(); const ps = [];
    if (isId()) ps.push({ name: ident() });
    else { eat('('); if (!is(')')) do { mods(); let ty = null; if (!(isId() && (is(',', 1) || is(')', 1)))) ty = type(); ps.push({ name: ident(), type: ty }); } while (opt(',')); eat(')'); }
    eat('->');
    const body = is('{') ? block() : expr();
    return node('Lambda', t, { params: ps, body });
  }
  const ASG = new Set(['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=', '>>>=']);
  function assignment() {
    if (lambdaAhead()) return lambda();
    const t = pk(); const l = ternary();
    if (pk().t === 'op' && ASG.has(pk().v)) { const op = nx().v; if (!['Name', 'Field', 'Index'].includes(l.k)) throw new JErr('unexpected type\n  required: variable\n  found:    value', t.line, t.col); return node('Assign', t, { op, l, r: assignment() }); }
    return l;
  }
  function ternary() { const t = pk(); const c = binary(0); if (is('?')) { i++; const a = is('(') && lambdaAhead() ? lambda() : ternary(); eat(':'); const b = is('(') && lambdaAhead() ? lambda() : ternary(); return node('Cond', t, { c, a, b }); } return c; }
  const PREC = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>=', 'instanceof'], ['<<', '>>', '>>>'], ['+', '-'], ['*', '/', '%']];
  function binary(lv) {
    if (lv >= PREC.length) return unary();
    let l = binary(lv + 1);
    for (;;) {
      const t = pk(); let op = null;
      if ((t.t === 'op' || t.t === 'kw') && PREC[lv].includes(t.v)) op = t.v;
      // >> i >>> jako ciągi '>' (bo '>>' w typach generycznych)
      if (lv === 7 && is('<') && is('<', 1) && T[i + 1].col === t.col + 1) op = '<<';
      if (lv === 7 && is('>') && is('>', 1) && T[i + 1].col === t.col + 1) op = is('>', 2) && T[i + 2].col === t.col + 2 ? '>>>' : '>>';
      if (!op) break;
      if (op === '<<' || op === '>>' || op === '>>>') { if (is('<<') || T[i].v.length > 1) i++; else i += op.length; }
      else i++;
      if (op === 'instanceof') { const ty = type(); let bind = null; if (isId()) bind = ident(); l = node('InstanceOf', t, { e: l, type: ty, bind }); continue; }
      l = node('Bin', t, { op, l, r: binary(lv + 1) });
    }
    return l;
  }
  function unary() {
    const t = pk();
    if (t.t === 'op') {
      if (['-', '+', '!', '~'].includes(t.v)) { i++; return node('Un', t, { op: t.v, e: unary() }); }
      if (t.v === '++' || t.v === '--') { i++; return node('PreInc', t, { op: t.v, e: unary() }); }
      if (t.v === '(') { // rzutowanie
        const s = i; i++;
        const ty = tryType();
        if (ty && is(')')) {
          const nt = pk(1);
          const prim = PRIM.has(ty.n) || (ty.n === '[]');
          const startsOperand = nt.t === 'id' || nt.t === 'num' || nt.t === 'str' || nt.t === 'chr' || (nt.t === 'kw' && ['this', 'new', 'super', 'true', 'false', 'null'].includes(nt.v)) || (nt.t === 'op' && (nt.v === '(' || nt.v === '!' || nt.v === '~'));
          if (startsOperand || (prim && nt.t === 'op' && ['-', '+'].includes(nt.v))) { i++; return node('Cast', t, { type: ty, e: unary() }); }
        }
        i = s;
      }
    }
    return postfix(primary());
  }
  function postfix(e) {
    for (;;) {
      const t = pk();
      if (is('.')) {
        i++;
        if (is('<')) skipBal('<', '>');
        if (opt('new')) { const ty = type(); const a = callArgs(); let body = null; if (is('{')) body = classBody(ty.n); e = node('New', t, { type: ty, args: a, body, outer: e }); continue; }
        if (opt('this')) { e = node('This', t, { qual: e.n || (e.type && e.type.n) }); continue; }
        if (opt('class')) { e = node('ClassLit', t, { type: { n: e.n } }); continue; }
        const nt = pk(); const n = ident();
        if (is('(')) { e = node('Call', nt, { obj: e, n, args: callArgs() }); continue; }
        e = node('Field', nt, { obj: e, n }); continue;
      }
      if (is('::')) { i++; const n = opt('new') ? 'new' : ident(); e = node('MethodRef', t, { obj: e, n }); continue; }
      if (is('[')) { i++; const ix = expr(); eat(']'); e = node('Index', t, { obj: e, ix }); continue; }
      if (is('++') || is('--')) { i++; e = node('PostInc', t, { op: t.v, e }); continue; }
      return e;
    }
  }
  function classBody(name) { eat('{'); const D = { name: '<anon>', kind: 'class', members: [] }; const out = []; while (!is('}')) { if (pk().t === 'eof') throw new JErr('reached end of file while parsing', pk().line, pk().col); if (opt(';')) continue; out.push(member(D)); } eat('}'); return out; }
  function primary() {
    const t = pk();
    switch (t.t) {
      case 'num': i++; return node('Lit', t, { kind: t.kind, v: t.v });
      case 'str': i++; return node('Lit', t, { kind: 'String', v: t.v });
      case 'chr': i++; return node('Lit', t, { kind: 'char', v: t.v });
      case 'id': {
        i++;
        if (is('(')) return node('Call', t, { obj: null, n: t.v, args: callArgs() });
        // Typ[]::new, Typ.class
        if (is('[') && is(']', 1)) { const s = i; let ty = { n: t.v }; while (is('[') && is(']', 1)) { i += 2; ty = { n: '[]', el: ty }; } if (opt('.')) { eat('class'); return node('ClassLit', t, { type: ty }); } i = s; }
        return node('Name', t, { n: t.v });
      }
      case 'kw':
        switch (t.v) {
          case 'true': case 'false': i++; return node('Lit', t, { kind: 'boolean', v: t.v });
          case 'null': i++; return node('Lit', t, { kind: 'null', v: 'null' });
          case 'this': i++; if (is('(')) return node('Call', t, { obj: null, n: 'this', args: callArgs() }); return node('This', t, {});
          case 'super': i++; if (is('(')) return node('Call', t, { obj: null, n: 'super', args: callArgs() }); return node('Super', t, {});
          case 'new': return newExpr();
          case 'int': case 'long': case 'double': case 'float': case 'boolean': case 'char': case 'byte': case 'short': case 'void': {
            i++; let ty = { n: t.v }; while (is('[') && is(']', 1)) { i += 2; ty = { n: '[]', el: ty }; } eat('.'); eat('class'); return node('ClassLit', t, { type: ty }); }
          case 'switch': { const sw = switchStmt(); sw.k = 'SwitchExpr'; return sw; }
        }
        break;
      case 'op':
        if (t.v === '(') { i++; const e = expr(); eat(')'); return node('Paren', t, { e }); }
        break;
    }
    if (t.t === 'eof') throw new JErr('reached end of file while parsing', t.line, t.col);
    throw new JErr('illegal start of expression', t.line, t.col);
  }
  function newExpr() {
    const t = nx();
    const ty0 = pk(); let base;
    if (ty0.t === 'kw' && PRIM.has(ty0.v)) { i++; base = { n: ty0.v }; }
    else { base = { n: ident() }; while (is('.') && isId(1)) { i++; base.n += '.' + ident(); } if (is('<')) { if (is('>', 1)) { i += 2; base.diamond = true; } else { const s = i; i++; const a = []; do a.push(type()); while (opt(',')); if (is('>')) { i++; base.args = a; } else i = s; } } }
    if (is('[')) {
      const dims = []; let extra = 0;
      while (is('[')) { i++; if (is(']')) { i++; extra++; } else { dims.push(expr()); eat(']'); } }
      let init = null; if (is('{')) init = arrayInit();
      if (!dims.length && !init) throw new JErr('array dimension missing', t.line, t.col);
      return node('NewArr', t, { el: base, dims, extra, init });
    }
    const args = callArgs(); let body = null; if (is('{')) body = classBody(base.n);
    return node('New', t, { type: base, args, body });
  }
  return unit();
}
KD.parseJava = parse;

/* ---------- emiter Kotlina ---------- */
const KT_PRIM = { int: 'Int', long: 'Long', double: 'Double', float: 'Float', boolean: 'Boolean', char: 'Char', byte: 'Byte', short: 'Short', void: 'Unit' };
const BOX = { Integer: 'int', Long: 'long', Double: 'double', Float: 'float', Boolean: 'boolean', Character: 'char', Byte: 'byte', Short: 'short' };
const COLL = { List: 'MutableList', Map: 'MutableMap', Set: 'MutableSet', Collection: 'MutableCollection', Iterable: 'Iterable', Object: 'Any', CharSequence: 'CharSequence' };
const ARR = { int: 'IntArray', long: 'LongArray', double: 'DoubleArray', float: 'FloatArray', boolean: 'BooleanArray', char: 'CharArray', byte: 'ByteArray', short: 'ShortArray' };
const NUM = new Set(['int', 'long', 'double', 'float', 'byte', 'short', 'char']);
// interfejsy (obiekt anonimowy bez nawiasów po nazwie)
const IFACE_RE = /(Listener|Callback|Watcher|Runnable|Comparator|Comparable|Handler\.Callback|OnClickListener|Interface|Observer|Callable)$/;
const DEF = { int: '0', long: '0L', double: '0.0', float: '0.0f', boolean: 'false', char: "'\\u0000'", byte: '0', short: '0' };

function kType(t, nullable) {
  if (!t) return 'Any';
  if (t.n === '[]') { const el = t.el; if (ARR[el.n]) return ARR[el.n]; return 'Array<' + kType(el, false) + (PRIM.has(el.n) ? '' : '?') + '>'; }
  if (KT_PRIM[t.n]) return KT_PRIM[t.n];
  let n = t.n;
  if (BOX[n]) n = KT_PRIM[BOX[n]];
  else if (COLL[n]) n = COLL[n];
  else if (n === 'String') n = 'String';
  let s = n + (t.args ? '<' + t.args.map(a => kType(a, false)).join(', ') + '>' : '');
  if (nullable && !KT_PRIM[t.n] && !BOX[t.n]) s += '?';
  return s;
}
const prim = t => t && (PRIM.has(t.n) ? t.n : BOX[t.n] || null);
const tStr = t => (t ? (t.n === '[]' ? tStr(t.el) + '[]' : t.n + (t.args ? '<' + t.args.map(tStr).join(',') + '>' : '')) : '?');

// typy zwracane przez znane metody (do konwersji typów i łączenia napisów)
const RET = { length: 'int', size: 'int', indexOf: 'int', lastIndexOf: 'int', compareTo: 'int', charAt: 'char', getProgress: 'int', getMax: 'int', getId: 'int', getItemCount: 'int', getCount: 'int',
  toString: 'String', substring: 'String', trim: 'String', toUpperCase: 'String', toLowerCase: 'String', replace: 'String', concat: 'String', getString: 'String', format: 'String', repeat: 'String', strip: 'String',
  equals: 'boolean', isEmpty: 'boolean', contains: 'boolean', startsWith: 'boolean', endsWith: 'boolean', isChecked: 'boolean', equalsIgnoreCase: 'boolean', containsKey: 'boolean', matches: 'boolean', isBlank: 'boolean',
  getInt: 'int', getLong: 'long', getFloat: 'float', getBoolean: 'boolean', getDouble: 'double', getRating: 'float', getIntExtra: 'int', getStringExtra: 'String', getBooleanExtra: 'boolean', getDoubleExtra: 'double',
  getLatitude: 'double', getLongitude: 'double', getAccuracy: 'float', getColumnIndex: 'int', getColumnIndexOrThrow: 'int', moveToNext: 'boolean', moveToFirst: 'boolean' };
const STATIC_RET = { 'Integer.parseInt': 'int', 'Integer.valueOf': 'int', 'Double.parseDouble': 'double', 'Double.valueOf': 'double', 'Float.parseFloat': 'float', 'Long.parseLong': 'long',
  'Math.sqrt': 'double', 'Math.pow': 'double', 'Math.random': 'double', 'Math.floor': 'double', 'Math.ceil': 'double', 'Math.sin': 'double', 'Math.cos': 'double', 'Math.round': 'long', 'Math.PI': 'double', 'Math.E': 'double',
  'String.valueOf': 'String', 'String.format': 'String', 'Integer.toString': 'String', 'Double.toString': 'String', 'System.currentTimeMillis': 'long', 'Character.isDigit': 'boolean', 'Character.isLetter': 'boolean',
  'Character.toUpperCase': 'char', 'Character.toLowerCase': 'char', 'Character.getNumericValue': 'int', 'Integer.MAX_VALUE': 'int', 'Integer.MIN_VALUE': 'int', 'Boolean.parseBoolean': 'boolean', 'TextUtils.isEmpty': 'boolean' };

function translate(src, opts) {
  opts = opts || {};
  const U = parse(src);
  const out = []; const map = [];
  let curLine = 1;
  const emit = (s, line) => { const parts = String(s).split('\n'); parts.forEach(p => { out.push(p); map.push(line || curLine); }); };
  // klasy w pliku: pola, metody, rodzaj
  const CLS = new Map();
  (function index(types, outer) { for (const D of types) { if (D.k !== 'Type') continue; const info = { D, fields: new Map(), sfields: new Map(), methods: new Map(), outer, kind: D.kind, inner: false };
    CLS.set(D.name, info);
    for (const m of D.members) {
      if (m.k === 'Field') for (const d of m.decls) (m.mods.has('static') ? info.sfields : info.fields).set(d.name, d.type);
      if (m.k === 'Method') { const a = info.methods.get(m.name) || []; a.push(m); info.methods.set(m.name, a); }
      if (m.k === 'Nested') { index([m.decl], D.name); const ni = CLS.get(m.decl.name); if (ni) ni.inner = !m.decl.mods.has('static') && D.kind === 'class' && m.decl.kind === 'class'; }
    }
    if (D.recParams) D.recParams.forEach(p => info.fields.set(p.name, p.type)); } })(U.types, null);
  KD.lastClasses = CLS;

  /* zakresy zmiennych lokalnych */
  let scopes = [];
  let cls = null; // bieżąca klasa (info)
  let ctorParams = null; // zamiana nazw parametrów konstruktora na p_…
  let lambdaLabel = null; let lamN = 0;
  const pushS = () => scopes.push(new Map());
  const popS = () => scopes.pop();
  const declare = (n, t) => { scopes[scopes.length - 1].set(n, t); };
  function lookupVar(n) { for (let k = scopes.length - 1; k >= 0; k--) if (scopes[k].has(n)) return scopes[k].get(n); return undefined; }
  function fieldType(c, n) { for (let x = c; x; x = x.outer ? CLS.get(x.outer) : null) { if (x.fields.has(n)) return x.fields.get(n); if (x.sfields.has(n)) return x.sfields.get(n); const sup = x.D.ext && CLS.get(x.D.ext.n); if (sup && sup.fields.has(n)) return sup.fields.get(n); } return undefined; }
  function methodOf(c, n) { for (let x = c; x; x = x.outer ? CLS.get(x.outer) : null) { if (x.methods.has(n)) return x.methods.get(n); let sup = x.D.ext && CLS.get(x.D.ext.n); while (sup) { if (sup.methods.has(n)) return sup.methods.get(n); sup = sup.D.ext && CLS.get(sup.D.ext.n); } } return null; }

  /* typ wyrażenia (przybliżony) */
  function typeOf(e) {
    if (!e) return null;
    switch (e.k) {
      case 'Lit': return e.kind === 'null' ? null : { n: e.kind };
      case 'Paren': return typeOf(e.e);
      case 'Name': { const v = lookupVar(e.n); if (v) return v; return fieldType(cls, e.n) || null; }
      case 'Field': { if (e.obj.k === 'This') return fieldType(cls, e.n) || null; if (e.n === 'length') { const ot = typeOf(e.obj); if (ot && ot.n === '[]') return { n: 'int' }; }
        if (e.obj.k === 'Name' && STATIC_RET[e.obj.n + '.' + e.n]) return { n: STATIC_RET[e.obj.n + '.' + e.n] };
        const ot = typeOf(e.obj); if (ot && CLS.has(ot.n)) return fieldType(CLS.get(ot.n), e.n) || null; return null; }
      case 'Index': { const t = typeOf(e.obj); return t && t.n === '[]' ? t.el : (t && t.args && t.args.length === 1 ? t.args[0] : null); }
      case 'Call': {
        if (e.obj && e.obj.k === 'Name' && STATIC_RET[e.obj.n + '.' + e.n]) return { n: STATIC_RET[e.obj.n + '.' + e.n] };
        if (e.obj && e.obj.k === 'Name' && e.obj.n === 'Math' && ['abs', 'max', 'min'].includes(e.n)) { const ts = e.args.map(typeOf); return ts.find(t => t && (t.n === 'double' || t.n === 'float')) || ts[0]; }
        if (!e.obj || e.obj.k === 'This') { const ms = methodOf(cls, e.n); if (ms) return ms[0].ret; }
        else { const ot = typeOf(e.obj); if (ot && CLS.has(ot.n)) { const ms = methodOf(CLS.get(ot.n), e.n); if (ms) return ms[0].ret; } if (ot && ot.args && (e.n === 'get' || e.n === 'remove') && ot.args.length === 1) return ot.args[0]; if (ot && ot.args && e.n === 'get' && ot.args.length === 2) return ot.args[1]; }
        if (RET[e.n]) return { n: RET[e.n] };
        return null;
      }
      case 'New': return e.type;
      case 'NewArr': { let t = e.el; for (let k = 0; k < e.dims.length + e.extra; k++) t = { n: '[]', el: t }; return t; }
      case 'Cast': return e.type;
      case 'Un': return e.op === '!' ? { n: 'boolean' } : typeOf(e.e);
      case 'PreInc': case 'PostInc': return typeOf(e.e);
      case 'Assign': return typeOf(e.l);
      case 'Cond': return typeOf(e.a) || typeOf(e.b);
      case 'InstanceOf': return { n: 'boolean' };
      case 'Bin': {
        if (['==', '!=', '<', '>', '<=', '>=', '&&', '||'].includes(e.op)) return { n: 'boolean' };
        const a = typeOf(e.l), b = typeOf(e.r);
        if (e.op === '+' && ((a && a.n === 'String') || (b && b.n === 'String'))) return { n: 'String' };
        const pa = prim(a), pb = prim(b);
        if (pa === 'boolean' || pb === 'boolean') return { n: 'boolean' };
        if (!pa || !pb) return pa === 'double' || pb === 'double' ? { n: 'double' } : null;
        for (const k of ['double', 'float', 'long']) if (pa === k || pb === k) return { n: k };
        return { n: 'int' };
      }
    }
    return null;
  }
  const isStr = e => { const t = typeOf(e); return t && t.n === 'String'; };
  const pt = e => prim(typeOf(e));

  /* konwersja do typu docelowego (poszerzanie liczb jak w Javie) */
  function conv(code, e, target) {
    const tp = prim(target); if (!tp) { if (target && target.n === 'String' && e && e.k === 'Lit' && e.kind === 'char') return JSON.stringify(e.v); return code; }
    const sp = pt(e);
    if (e && e.k === 'Lit') {
      if (e.kind === 'int' && (tp === 'double')) return /e/i.test(e.v) ? code : code + '.0';
      if (e.kind === 'int' && tp === 'float') return code + 'f';
      if (e.kind === 'int' && tp === 'long') return code + 'L';
      if (e.kind === 'char' && NUM.has(tp) && tp !== 'char') return String(e.v.charCodeAt(0)) + (tp === 'double' ? '.0' : tp === 'long' ? 'L' : '');
      if (e.kind === 'int' && tp === 'char') return `${code}.toChar()`;
      if (e.kind === 'double' && tp === 'float') return code + 'f';
    }
    if (e && e.k === 'Un' && e.op === '-' && e.e.k === 'Lit' && e.e.kind === 'int' && tp === 'double') return code + '.0';
    if (!sp || sp === tp) return code;
    const p = needParen(code);
    if (sp === 'char' && tp !== 'char') { const c = `${p}.code`; return tp === 'int' || tp === 'short' || tp === 'byte' ? c : `${c}.to${KT_PRIM[tp]}()`; }
    if ((tp === 'double' || tp === 'float' || tp === 'long') && sp !== tp && NUM.has(sp)) return `${p}.to${KT_PRIM[tp]}()`;
    return code;
  }
  const needParen = c => (/^[\w.$@]+(\(.*\))?$/.test(c) && !/^-/.test(c) ? c : '(' + c + ')');

  /* --- wyrażenia --- */
  function ex(e) {
    switch (e.k) {
      case 'Lit':
        if (e.kind === 'String') return JSON.stringify(e.v).replace(/\$/g, '\\$');
        if (e.kind === 'char') return "'" + ({ '\n': '\\n', '\t': '\\t', '\r': '\\r', "'": "\\'", '\\': '\\\\', '\0': '\\u0000', '\b': '\\b' }[e.v] || e.v) + "'";
        if (e.kind === 'long') return e.v + 'L';
        if (e.kind === 'float') return (e.v.includes('.') ? e.v : e.v + '.0') + 'f';
        if (e.kind === 'double') return /[.eE]/.test(e.v) ? e.v : e.v + '.0';
        return e.v;
      case 'Paren': return '(' + ex(e.e) + ')';
      case 'Name': {
        if (ctorParams && ctorParams.has(e.n) && !lookupVarLocalOnly(e.n)) return 'p_' + e.n;
        return e.n;
      }
      case 'This': return e.qual ? 'this@' + e.qual.split('.').pop() : 'this';
      case 'Super': return 'super';
      case 'ClassLit': return (e.type.n === '[]' ? 'Array' : e.type.n) + '::class.java';
      case 'Field': {
        if (e.obj.k === 'Name' && e.obj.n === 'System' && (e.n === 'out' || e.n === 'err')) return '__System_' + e.n;
        const o = ex(e.obj);
        if (e.n === 'length') { const t = typeOf(e.obj); if (!t || t.n === '[]') return o + '.size'; }
        if (e.obj.k === 'Name' && e.obj.n === 'Integer' && e.n === 'MAX_VALUE') return 'Int.MAX_VALUE';
        if (e.obj.k === 'Name' && e.obj.n === 'Integer' && e.n === 'MIN_VALUE') return 'Int.MIN_VALUE';
        return o + '.' + e.n;
      }
      case 'Index': return ex(e.obj) + '[' + conv(ex(e.ix), e.ix, { n: 'int' }) + ']';
      case 'Call': return call(e);
      case 'New': return newObj(e);
      case 'NewArr': return newArr(e);
      case 'ArrInit': return arrInit(e, null);
      case 'Cast': {
        const tp = prim(e.type); const inner = ex(e.e); const p = needParen(inner);
        if (tp && tp !== 'boolean') {
          const sp = pt(e.e);
          if (sp === tp) return inner;
          if (sp === 'char') return tp === 'int' ? `${p}.code` : `${p}.code.to${KT_PRIM[tp]}()`;
          if (tp === 'char') return `${p}.toInt().toChar()`;
          return `${p}.to${KT_PRIM[tp]}()`;
        }
        return `(${inner} as ${kType(e.type, false)})`;
      }
      case 'InstanceOf': { const s = `(${ex(e.e)} is ${kType(e.type, false)})`; if (e.bind) declare(e.bind, e.type); return s; }
      case 'Un': {
        if (e.op === '~') return needParen(ex(e.e)) + '.inv()';
        if ((e.op === '-' || e.op === '+') && pt(e.e) === 'char') return e.op + needParen(ex(e.e)) + '.code';
        return e.op + ex(e.e);
      }
      case 'PreInc': return e.op + ex(e.e);
      case 'PostInc': return ex(e.e) + e.op;
      case 'Cond': return `(if (${ex(e.c)}) ${ex(e.a)} else ${ex(e.b)})`;
      case 'Assign': throw new JErr('KapiDroid: przypisanie wewnątrz wyrażenia nie jest obsługiwane – zapisz je w osobnej instrukcji', e.line, e.col);
      case 'Lambda': return lambdaEx(e);
      case 'MethodRef': {
        if (e.n === 'new') return `{ ${ex(e.obj)}(it) }`;
        if (e.obj.k === 'Name' && CLS.has(e.obj.n) === false && /^[A-Z]/.test(e.obj.n)) return `${e.obj.n}::${e.n}`;
        return `${ex(e.obj)}::${e.n}`;
      }
      case 'Bin': return bin(e);
      case 'SwitchExpr': return switchExpr(e);
    }
    throw new JErr('KapiDroid: nieobsługiwane wyrażenie ' + e.k, e.line, e.col);
  }
  function lookupVarLocalOnly(n) { for (let k = scopes.length - 1; k >= 0; k--) { if (scopes[k].__ctorParams) return false; if (scopes[k].has(n)) return true; } return false; }
  function bin(e) {
    const op = e.op;
    if (op === '+' && (isStr(e.l) || isStr(e.r))) {
      // łączenie napisów: lewy argument musi być typu String w Kotlinie
      const L = isStr(e.l) ? ex(e.l) : (e.l.k === 'Bin' && e.l.op === '+' && !isStr(e.l) ? '(' + ex(e.l) + ').toString()' : needParen(ex(e.l)) + '.toString()');
      const R = e.r.k === 'Bin' && !(e.r.op === '+' && isStr(e.r)) && ['+', '-', '*', '/', '%'].includes(e.r.op) ? '(' + ex(e.r) + ')' : ex(e.r);
      return isStr(e.l) || e.l.k === 'Bin' ? L + ' + ' + R : L + ' + ' + R;
    }
    const ta = pt(e.l), tb = pt(e.r);
    if (['+', '-', '*', '/', '%'].includes(op)) {
      let a = ex(e.l), b = ex(e.r);
      if (ta === 'char' && !(tb === 'char' && op === '-')) a = needParen(a) + '.code';
      if (tb === 'char' && !(ta === 'char' && op === '-')) b = needParen(b) + '.code';
      if (e.r.k === 'Bin' && ['+', '-'].includes(e.r.op) && ['-', '*', '/', '%'].includes(op)) b = '(' + b + ')';
      if (e.r.k === 'Bin' && ['*', '/', '%'].includes(e.r.op) && ['/', '%'].includes(op)) b = '(' + b + ')';
      if (e.l.k === 'Bin' && ['+', '-'].includes(e.l.op) && ['*', '/', '%'].includes(op)) a = '(' + a + ')';
      return a + ' ' + op + ' ' + b;
    }
    if (['<', '>', '<=', '>=', '==', '!='].includes(op)) {
      let a = ex(e.l), b = ex(e.r);
      if (ta === 'char' && tb && tb !== 'char' && NUM.has(tb)) a = needParen(a) + '.code';
      if (tb === 'char' && ta && ta !== 'char' && NUM.has(ta)) b = needParen(b) + '.code';
      if (op === '==' || op === '!=') { const lo = e.l.k === 'Lit' && e.l.kind === 'null', ro = e.r.k === 'Lit' && e.r.kind === 'null'; const tl = typeOf(e.l), tr2 = typeOf(e.r); if (!lo && !ro && tl && tr2 && !prim(tl) && !prim(tr2) && !isStr(e.l) && !isStr(e.r)) return a + (op === '==' ? ' === ' : ' !== ') + b; }
      return a + ' ' + op + ' ' + b;
    }
    if (op === '&&' || op === '||') return wrapB(e.l, op) + ' ' + op + ' ' + wrapB(e.r, op);
    const inf = { '&': 'and', '|': 'or', '^': 'xor', '<<': 'shl', '>>': 'shr', '>>>': 'ushr' }[op];
    if (inf) return '(' + ex(e.l) + ' ' + inf + ' ' + ex(e.r) + ')';
    throw new JErr('KapiDroid: operator ' + op, e.line, e.col);
  }
  function wrapB(x, op) { const s = ex(x); return x.k === 'Bin' && (x.op === '||' && op === '&&') ? '(' + s + ')' : s; }
  // getX() -> x (właściwości Androida), isX() -> isX
  const propName = n => n.charAt(3).toLowerCase() + n.slice(4);
  function call(e) {
    const n = e.n;
    const args = e.args;
    if (!e.obj) {
      if (n === 'this' || n === 'super') throw new JErr('call to ' + n + ' must be first statement in constructor', e.line, e.col);
      const ms = methodOf(cls, n);
      if (!ms) {
        if (/^get[A-Z]/.test(n) && !args.length) return propName(n);
      }
      return n + '(' + callArgsK(args, ms) + ')';
    }
    const o = e.obj;
    // System.out.println / print / printf
    if (o.k === 'Field' && o.obj.k === 'Name' && o.obj.n === 'System' && (o.n === 'out' || o.n === 'err')) {
      if (n === 'println' || n === 'print') return n + '(' + args.map(ex).join(', ') + ')';
      if (n === 'printf' || n === 'format') return 'print(String.format(' + args.map(ex).join(', ') + '))';
    }
    if (o.k === 'Name' && !lookupVar(o.n) && !fieldType(cls, o.n)) {
      const q = o.n + '.' + n; const A = args.map(ex); const a0 = A[0] !== undefined ? needParen(A[0]) : '';
      switch (q) {
        case 'Integer.parseInt': case 'Integer.valueOf': if (args.length === 1 && isStr(args[0]) !== false) return `${a0}.toInt()`; break;
        case 'Long.parseLong': return `${a0}.toLong()`;
        case 'Double.parseDouble': case 'Double.valueOf': return `${a0}.toDouble()`;
        case 'Float.parseFloat': return `${a0}.toFloat()`;
        case 'Boolean.parseBoolean': return `${a0}.toBoolean()`;
        case 'String.valueOf': case 'Integer.toString': case 'Double.toString': case 'Long.toString': case 'Character.toString': case 'Boolean.toString': case 'Objects.toString': return args.length === 1 ? `${a0}.toString()` : `${o.n}.${n}(${A.join(', ')})`;
        case 'Character.isDigit': return `${a0}.isDigit()`;
        case 'Character.isLetter': return `${a0}.isLetter()`;
        case 'Character.isLetterOrDigit': return `${a0}.isLetterOrDigit()`;
        case 'Character.isUpperCase': return `${a0}.isUpperCase()`;
        case 'Character.isLowerCase': return `${a0}.isLowerCase()`;
        case 'Character.isWhitespace': return `${a0}.isWhitespace()`;
        case 'Character.toUpperCase': return `${a0}.uppercaseChar()`;
        case 'Character.toLowerCase': return `${a0}.lowercaseChar()`;
        case 'Character.getNumericValue': return `${a0}.digitToInt()`;
        case 'Math.round': return `Math.round(${A[0]})`;
        case 'Arrays.toString': return `${a0}.contentToString()`;
        case 'Arrays.sort': return `${a0}.sort()`;
        case 'Arrays.asList': case 'List.of': return `mutableListOf(${A.join(', ')})`;
        case 'Collections.sort': return `${a0}.sort()`;
        case 'Collections.reverse': return `${a0}.reverse()`;
        case 'Collections.shuffle': return `${a0}.shuffle()`;
        case 'Collections.max': return `${a0}.maxOrNull()!!`;
        case 'Collections.min': return `${a0}.minOrNull()!!`;
        case 'Objects.equals': return `(${A[0]} == ${A[1]})`;
        case 'TextUtils.isEmpty': return `${a0}.isNullOrEmpty()`;
        case 'Thread.sleep': return `Thread.sleep(${A[0]})`;
      }
    }
    let obj = ex(o);
    if (o.k === 'Bin' || o.k === 'Cond' || o.k === 'Cast' || o.k === 'Un') obj = '(' + obj + ')';
    const ot = typeOf(o);
    const userCls = ot && CLS.has(ot.n);
    const A = () => callArgsK(args, userCls ? methodOf(CLS.get(ot.n), n) : null);
    if (!userCls) {
      const isS = ot && ot.n === 'String';
      switch (n) {
        case 'length': if (!args.length) return obj + '.length'; break;
        case 'size': if (!args.length) return obj + '.size'; break;
        case 'charAt': return obj + '[' + ex(args[0]) + ']';
        case 'equals': if (args.length === 1) return '(' + obj + ' == ' + ex(args[0]) + ')'; break;
        case 'equalsIgnoreCase': return obj + '.equals(' + ex(args[0]) + ', true)';
        case 'toUpperCase': return obj + '.uppercase()';
        case 'toLowerCase': return obj + '.lowercase()';
        case 'isEmpty': if (!args.length && isS) return obj + '.isEmpty()'; break;
        case 'keySet': return obj + '.keys';
        case 'values': if (!args.length) return obj + '.values'; break;
        case 'entrySet': return obj + '.entries';
        case 'getKey': if (!args.length) return obj + '.key'; break;
        case 'getValue': if (!args.length) return obj + '.value'; break;
        case 'get': if (args.length === 1 && ot && ot.n !== 'String' && (/List|Map|Array/.test(ot.n))) return obj + '[' + ex(args[0]) + ']'; break;
        case 'remove': if (args.length === 1 && ot && /List/.test(ot.n) && pt(args[0]) === 'int') return obj + '.removeAt(' + ex(args[0]) + ')'; break;
        case 'split': return obj + '.split(' + args.map(ex).join(', ') + ').toTypedArray()';
        case 'toCharArray': return obj + '.toCharArray()';
        case 'getBytes': if (!args.length) return obj + '.toByteArray()'; break;
      }
      if (/^get[A-Z]/.test(n) && !args.length && n !== 'getText' || n === 'getText' && !args.length) return obj + '.' + propName(n);
      if (/^is[A-Z]/.test(n) && !args.length && !['isEmpty', 'isBlank', 'isDigit', 'isLetter'].includes(n)) return obj + '.' + n;
    }
    return obj + '.' + n + '(' + A() + ')';
  }
  function callArgsK(args, ms) {
    const m = ms && ms.find(x => x.params.length === args.length);
    return args.map((a, k) => (m ? conv(ex(a), a, m.params[k].type) : ex(a))).join(', ');
  }
  function newObj(e) {
    const tn = e.type.n;
    let targs = e.type.args ? '<' + e.type.args.map(a => kType(a, false)).join(', ') + '>' : (e.type.diamond && e.__target && e.__target.args ? '<' + e.__target.args.map(a => kType(a, false)).join(', ') + '>' : '');
    const nm = COLL[tn] || (tn === 'StringBuilder' ? 'StringBuilder' : tn);
    const ci = CLS.get(tn);
    const args = e.args.map((a, k) => (ci && ci.ctor && ci.ctor.params[k] ? conv(ex(a), a, ci.ctor.params[k].type) : ex(a))).join(', ');
    if (!e.body) return (e.outer ? ex(e.outer) + '.' : '') + nm + targs + '(' + args + ')';
    // klasa anonimowa -> object : Typ { … }
    const iface = !e.args.length && (IFACE_RE.test(tn) || (ci && ci.kind === 'interface'));
    const head = 'object : ' + nm + targs + (iface ? '' : '(' + args + ')');
    const lines = [head + ' {'];
    const saveCls = cls; const anon = { D: { name: '<anon>', ext: { n: tn }, members: e.body }, fields: new Map(), sfields: new Map(), methods: new Map(), outer: saveCls ? saveCls.D.name : null, kind: 'class' };
    for (const m of e.body) { if (m.k === 'Field') for (const d of m.decls) anon.fields.set(d.name, d.type); if (m.k === 'Method') { const a = anon.methods.get(m.name) || []; a.push(m); anon.methods.set(m.name, a); } }
    cls = Object.assign(anon, { outerInfo: saveCls });
    // metody anonimowe przez zagnieżdżony emiter: zbieramy linie z mapą
    const sub = captureMembers(e.body, true);
    cls = saveCls;
    return { multi: true, head: head + ' {', body: sub, line: e.line };
  }
  function newArr(e) {
    if (e.init) return arrInit(e.init, e.el, e.extra + e.dims.length);
    const el = e.el; const depth = e.dims.length + e.extra;
    const mk = (k) => {
      const d = ex(e.dims[k]);
      if (k === e.dims.length - 1) {
        if (depth - k - 1 === 0) return ARR[el.n] ? `${ARR[el.n]}(${d})` : `arrayOfNulls<${kType(el, false)}>(${d})`;
        return `arrayOfNulls<${kType(nest(el, depth - k - 1), false)}>(${d})`;
      }
      return `Array(${d}) { ${mk(k + 1)} }`;
    };
    return mk(0);
  }
  const nest = (el, k) => { let t = el; for (let j = 0; j < k; j++) t = { n: '[]', el: t }; return t; };
  function arrInit(init, el, depth) {
    el = el || { n: 'Object' }; depth = depth || 1;
    if (depth > 1) return 'arrayOf(' + init.items.map(x => (x.k === 'ArrInit' ? arrInit(x, el, depth - 1) : ex(x))).join(', ') + ')';
    const f = { int: 'intArrayOf', long: 'longArrayOf', double: 'doubleArrayOf', float: 'floatArrayOf', boolean: 'booleanArrayOf', char: 'charArrayOf', byte: 'byteArrayOf', short: 'shortArrayOf' }[el.n] || 'arrayOf';
    return f + '(' + init.items.map(x => conv(ex(x), x, el)).join(', ') + ')';
  }
  function lambdaEx(e) {
    const ps = e.params.map(p => p.name).join(', ');
    pushS(); e.params.forEach(p => declare(p.name, p.type || null));
    let s;
    if (e.body.k === 'Block') {
      const lab = 'l' + (++lamN); const save = lambdaLabel; lambdaLabel = lab;
      const lines = captureBlock(e.body);
      lambdaLabel = save;
      s = { multi: true, head: lab + '@{ ' + (ps ? ps + ' ->' : ''), body: lines, line: e.line, tail: '}' };
    } else s = '{ ' + (ps ? ps + ' -> ' : '') + ex(e.body) + ' }';
    popS();
    return s;
  }

  /* wyrażenia wielolinijkowe (klasy anonimowe, lambdy z blokiem) zwracamy jako {multi, head, body:[[tekst, linia]], tail} */
  function flat(x) { // na potrzeby wyrażeń w jednej linii – rozwijamy w wiele linii
    if (typeof x === 'string') return [[x, curLine]];
    return null;
  }
  // ex() może zwrócić obiekt multi gdzieś w środku – dlatego budujemy tekst z markerami i rozwijamy przy emisji
  let MULTI = [];
  function exS(e) { // ex() z obsługą fragmentów wielolinijkowych
    const r = exM(e); return r;
  }
  function exM(e) {
    const v = exRaw(e);
    return v;
  }
  function exRaw(e) { const r = ex(e); return typeof r === 'string' ? r : marker(r); }
  function marker(m) { MULTI.push(m); return '\u0001' + (MULTI.length - 1) + '\u0002'; }
  // nadpisujemy ex tak, by obiekty multi zamieniać na markery
  const _ex = ex;
  ex = function (e) { const r = _ex(e); return typeof r === 'string' ? r : marker(r); };
  // rozwinięcie tekstu z markerami do listy linii [tekst, linia]
  function expand(text, line) {
    const res = [];
    let cur = '';
    const re = /\u0001(\d+)\u0002/g; let last = 0; let m;
    while ((m = re.exec(text))) {
      cur += text.slice(last, m.index); last = re.lastIndex;
      const mo = MULTI[+m[1]];
      res.push([cur + mo.head, line]);
      for (const [t, l] of mo.body) { const sub = expand(t, l); res.push(...sub.map(([tt, ll]) => ['    ' + tt, ll])); }
      cur = mo.tail || '}';
    }
    cur += text.slice(last);
    res.push([cur, line]);
    return res;
  }

  /* --- instrukcje: zwracają listę [tekst, linia] --- */
  function captureBlock(b) { pushS(); const r = []; for (const s of b.st) r.push(...stmt(s)); popS(); return r; }
  function stmt(s) {
    curLine = s.line;
    const L = (t) => [[t, s.line]];
    switch (s.k) {
      case 'Block': { const r = [['run {', s.line]]; captureBlock(s).forEach(x => r.push(['    ' + x[0], x[1]])); r.push(['}', s.line]); return r; }
      case 'Empty': return [];
      case 'Local': {
        const r = [];
        for (const d of s.decls) {
          const t = d.type.n === 'var' ? (d.init ? typeOf(d.init) : null) : d.type;
          let init = null;
          if (d.init) { if (d.init.k === 'ArrInit') init = arrInit(d.init, d.type.n === '[]' ? baseEl(d.type) : d.type, depthOf(d.type)); else { if (d.init.k === 'New') d.init.__target = d.type; init = conv(ex(d.init), d.init, t); } }
          declare(d.name, t);
          const kw = s.fin ? 'val' : 'var';
          const ty = d.type.n === 'var' ? '' : ': ' + kType(d.type, !prim(d.type) && d.init && d.init.k === 'Lit' && d.init.kind === 'null');
          r.push([`${kw} ${d.name}${ty}${init !== null ? ' = ' + init : ''}`, d.line]);
        }
        return r;
      }
      case 'ExprStmt': {
        const e = s.e;
        if (e.k === 'Assign') return assignStmt(e, s.line);
        if (e.k === 'Call') e.__stmt = true;
        if (e.k === 'Lambda') throw new JErr('not a statement', e.line, e.col);
        return L(ex(e));
      }
      case 'If': {
        const r = [[`if (${ex(s.c)}) {`, s.line]];
        r.push(...indent(body(s.a)));
        if (s.b) {
          if (s.b.k === 'If') { const sub = stmt(s.b); r.push(['} else ' + sub[0][0], sub[0][1]], ...sub.slice(1)); return r; }
          r.push(['} else {', s.b.line]); r.push(...indent(body(s.b)));
        }
        r.push(['}', s.line]); return r;
      }
      case 'While': { const r = [[`while (${ex(s.c)}) {`, s.line]]; r.push(...indent(body(s.body))); r.push(['}', s.line]); return r; }
      case 'Do': { const r = [['do {', s.line]]; r.push(...indent(body(s.body))); r.push([`} while (${ex(s.c)})`, s.line]); return r; }
      case 'ForEach': {
        pushS(); declare(s.name, s.type.n === 'var' ? null : s.type);
        const r = [[`for (${s.name} in ${ex(s.e)}) {`, s.line]]; r.push(...indent(body(s.body))); r.push(['}', s.line]);
        popS(); return r;
      }
      case 'For': return forStmt(s);
      case 'Switch': return switchStmt(s);
      case 'Return': {
        if (lambdaLabel) return L('return@' + lambdaLabel + (s.e ? ' ' + ex(s.e) : ''));
        if (!s.e) return L('return');
        return L('return ' + conv(ex(s.e), s.e, curRet));
      }
      case 'Break': return L(s.label ? 'break@' + s.label : (switchBreak && !loopDepthSinceSwitch ? 'return@' + switchBreak : 'break'));
      case 'Continue': return L(s.label ? 'continue@' + s.label : 'continue');
      case 'Throw': return L('throw ' + ex(s.e));
      case 'Try': {
        const r = [['try {', s.line]];
        if (s.res) s.res.forEach(d => r.push(...indent(stmt(d))));
        r.push(...indent(captureBlock(s.body)));
        for (const c of s.catches) {
          for (const ty of c.types) {
            pushS(); declare(c.name, ty);
            r.push([`} catch (${c.name}: ${kType(ty, false)}) {`, c.line]); r.push(...indent(captureBlock(c.body)));
            popS();
          }
        }
        if (s.fin) { r.push(['} finally {', s.fin.line]); r.push(...indent(captureBlock(s.fin))); }
        r.push(['}', s.line]); return r;
      }
      case 'Labeled': { const sub = stmt(s.s); sub[0] = [s.label + '@ ' + sub[0][0], sub[0][1]]; return sub; }
      case 'LocalClass': return classLines(s.decl, false);
    }
    throw new JErr('KapiDroid: nieobsługiwana instrukcja ' + s.k, s.line, s.col);
  }
  const baseEl = t => (t.n === '[]' ? baseEl(t.el) : t);
  const depthOf = t => (t.n === '[]' ? 1 + depthOf(t.el) : 0);
  function indent(lines) { return lines.map(([t, l]) => ['    ' + t, l]); }
  function body(s) { if (s.k === 'Block') return captureBlock(s); pushS(); const r = stmt(s); popS(); return r; }
  function assignStmt(e, line) {
    const l = ex(e.l);
    const lt = typeOf(e.l);
    if (e.r.k === 'Assign') { const inner = assignStmt(e.r, line); return [...inner, [`${l} ${e.op} ${ex(e.r.l)}`, line]]; }
    if (e.l.k === 'Field' || e.l.k === 'Name') {
      // setX(...) z Javy – zostaje jako wywołanie metody, tu tylko zwykłe pola
    }
    if (e.op === '=') { if (e.r.k === 'New') e.r.__target = lt; const r = e.r.k === 'ArrInit' ? arrInit(e.r, lt && lt.n === '[]' ? baseEl(lt) : null, lt ? depthOf(lt) : 1) : conv(ex(e.r), e.r, lt); return [[`${l} = ${r}`, line]]; }
    const op = e.op;
    const inf = { '&=': 'and', '|=': 'or', '^=': 'xor', '<<=': 'shl', '>>=': 'shr', '>>>=': 'ushr' }[op];
    if (inf) return [[`${l} = ${l} ${inf} ${ex(e.r)}`, line]];
    // x += 1.5 przy int x – w Javie z niejawnym rzutowaniem
    const lp = prim(lt), rp = pt(e.r);
    if (lp && rp && ['int', 'long', 'short', 'byte'].includes(lp) && (rp === 'double' || rp === 'float')) return [[`${l} = (${l} ${op[0]} ${ex(e.r)}).to${KT_PRIM[lp]}()`, line]];
    if (lp === 'char') return [[`${l} = (${l}.code ${op[0]} ${conv(ex(e.r), e.r, { n: 'int' })}).toChar()`, line]];
    if (lp === 'String' || (lt && lt.n === 'String')) return [[`${l} ${op} ${ex(e.r)}`, line]];
    return [[`${l} ${op} ${conv(ex(e.r), e.r, lt)}`, line]];
  }
  let curRet = null;
  let switchBreak = null, loopDepthSinceSwitch = 0, swN = 0;
  function forStmt(s) {
    pushS();
    // for (int i = a; i < b; i++) -> for (i in a until b)
    const simple = (() => {
      if (s.init.length !== 1 || s.init[0].k !== 'Local' || s.init[0].decls.length !== 1 || !s.c || s.up.length !== 1) return null;
      const d = s.init[0].decls[0]; const v = d.name;
      if (!['int', 'long'].includes(d.type.n) || !d.init) return null;
      const c = s.c; if (c.k !== 'Bin' || c.l.k !== 'Name' || c.l.n !== v || !['<', '<=', '>', '>='].includes(c.op)) return null;
      const u = s.up[0]; let step = null;
      if ((u.k === 'PostInc' || u.k === 'PreInc') && u.e.k === 'Name' && u.e.n === v) step = u.op === '++' ? 1 : -1;
      else if (u.k === 'Assign' && u.l.k === 'Name' && u.l.n === v && (u.op === '+=' || u.op === '-=') && u.r.k === 'Lit' && u.r.kind === 'int') step = (u.op === '+=' ? 1 : -1) * +u.r.v;
      if (!step) return null;
      if (assigns(s.body, v)) return null;
      if ((step > 0) !== (c.op === '<' || c.op === '<=')) return null;
      return { v, d, c, step };
    })();
    let r;
    if (simple) {
      const { v, d, c, step } = simple;
      declare(v, d.type);
      const a = ex(d.init), b = ex(c.r);
      const range = step > 0 ? (c.op === '<' ? `${a} until ${b}` : `${a}..${b}`) : (c.op === '>' ? `${a} downTo ${needParen(b)} + 1` : `${a} downTo ${b}`);
      const st = Math.abs(step) !== 1 ? ` step ${Math.abs(step)}` : '';
      r = [[`for (${v} in ${range}${st}) {`, s.line]];
      loopIn(); r.push(...indent(body(s.body))); loopOut();
      r.push(['}', s.line]);
    } else {
      const lab = 'f' + (++swN);
      r = [['run {', s.line]];
      for (const x of s.init) r.push(...indent(stmt(x)));
      r.push([`    ${lab}@ while (${s.c ? ex(s.c) : 'true'}) {`, s.line]);
      const hasCont = containsContinue(s.body);
      loopIn();
      const inner = body(s.body).map(([t, l]) => [t.replace(/^(\s*)continue$/, `$1break@${lab}c`), l]);
      loopOut();
      if (hasCont) { r.push([`        ${lab}c@ do {`, s.line]); r.push(...indent(indent(indent(inner)))); r.push(['        } while (false)', s.line]); }
      else r.push(...indent(indent(inner)));
      for (const u of s.up) { const st = u.k === 'Assign' ? assignStmt(u, s.line) : [[ex(u), s.line]]; r.push(...indent(indent(st))); }
      r.push(['    }', s.line], ['}', s.line]);
      // break wewnątrz pętli bez etykiety działa (zagnieżdżona pętla do-while tylko przy continue)
      if (hasCont) r.forEach((x, k) => { if (/^\s*break$/.test(x[0]) && k > 0) x[0] = x[0].replace('break', `break@${lab}`); });
    }
    popS(); return r;
  }
  function loopIn() { if (switchBreak) loopDepthSinceSwitch++; }
  function loopOut() { if (switchBreak) loopDepthSinceSwitch--; }
  function assigns(n, v) { let f = false; (function walk(x) { if (!x || f || typeof x !== 'object') return; if (Array.isArray(x)) { x.forEach(walk); return; } if ((x.k === 'Assign' && x.l.k === 'Name' && x.l.n === v) || ((x.k === 'PostInc' || x.k === 'PreInc') && x.e.k === 'Name' && x.e.n === v)) { f = true; return; } for (const k in x) if (k !== 'line' && k !== 'col') walk(x[k]); })(n); return f; }
  function containsContinue(n) { let f = false; (function walk(x, d) { if (!x || f || typeof x !== 'object') return; if (Array.isArray(x)) { x.forEach(y => walk(y, d)); return; } if (x.k === 'Continue' && !x.label && d === 0) { f = true; return; } const loop = ['For', 'ForEach', 'While', 'Do'].includes(x.k); for (const k in x) if (k !== 'line' && k !== 'col') walk(x[k], d + (loop && (k === 'body') ? 1 : 0)); })(n, 0); return f; }
  function switchStmt(s) {
    // grupy: etykiety -> instrukcje (bez końcowego break); przejście dalej (fall-through) dokleja kolejne grupy
    const groups = s.groups;
    const ends = st => st.length && ['Break', 'Return', 'Throw', 'Continue'].includes(st[st.length - 1].k);
    const r = [];
    // break w środku grupy (np. w if) -> wyjście z when przez run etykieta@
    const midBreak = groups.some(g => hasInnerBreak(g.st));
    const lab = 's' + (++swN);
    const saveSB = switchBreak, saveLD = loopDepthSinceSwitch;
    if (midBreak) { switchBreak = lab; loopDepthSinceSwitch = 0; r.push([`run ${lab}@{`, s.line]); }
    const subj = ex(s.e);
    r.push([`when (${subj}) {`, s.line]);
    groups.forEach((g, k) => {
      let st = g.st.slice();
      if (!ends(st)) { for (let j = k + 1; j < groups.length; j++) { st = st.concat(groups[j].st); if (ends(groups[j].st)) break; } }
      if (st.length && st[st.length - 1].k === 'Break' && !st[st.length - 1].label) st = st.slice(0, -1);
      const labs = g.labels.includes('default') ? 'else' : g.labels.map(x => (x.k === 'Name' && /^[A-Z_0-9]+$/.test(x.n) && !lookupVar(x.n) && !fieldType(cls, x.n) ? x.n : ex(x))).join(', ');
      r.push([`    ${labs} -> {`, g.line]);
      pushS(); for (const x of st) r.push(...indent(indent(stmt(x)))); popS();
      r.push(['    }', g.line]);
    });
    r.push(['}', s.line]);
    if (midBreak) r.push(['}', s.line]);
    switchBreak = saveSB; loopDepthSinceSwitch = saveLD;
    return r;
  }
  function hasInnerBreak(st) { let f = false; const top = st.slice(0, -1); (function walk(x, d) { if (!x || f || typeof x !== 'object') return; if (Array.isArray(x)) { x.forEach(y => walk(y, d)); return; } if (x.k === 'Break' && !x.label && d === 0 && !x.impl) { f = true; return; } const loop = ['For', 'ForEach', 'While', 'Do', 'Switch'].includes(x.k); for (const k in x) if (k !== 'line' && k !== 'col') walk(x[k], d + (loop ? 1 : 0)); })(top, 0); if (!f) { const last = st[st.length - 1]; if (last && last.k !== 'Break') (function walk(x, d) { if (!x || f || typeof x !== 'object') return; if (Array.isArray(x)) { x.forEach(y => walk(y, d)); return; } if (x.k === 'Break' && !x.label && d === 0 && !x.impl) { f = true; return; } const loop = ['For', 'ForEach', 'While', 'Do', 'Switch'].includes(x.k); for (const k in x) if (k !== 'line' && k !== 'col') walk(x[k], d + (loop ? 1 : 0)); })(last, 0); } return f; }
  function switchExpr(s) {
    const subj = ex(s.e);
    const parts = s.groups.map(g => {
      const labs = g.labels.includes('default') ? 'else' : g.labels.map(x => (x.k === 'Name' && /^[A-Z_0-9]+$/.test(x.n) ? x.n : ex(x))).join(', ');
      const st = g.st.filter(x => x.k !== 'Break');
      const v = st.length === 1 && st[0].k === 'ExprStmt' ? ex(st[0].e) : st.length === 1 && st[0].k === 'Throw' ? 'throw ' + ex(st[0].e) : 'TODO()';
      return `${labs} -> ${v}`;
    });
    return `when (${subj}) { ${parts.join('; ')} }`;
  }

  /* --- klasy --- */
  function captureMembers(members, anon) {
    const r = [];
    for (const m of members) r.push(...memberLines(m, anon));
    return r;
  }
  function modsK(m, member) {
    const out = [];
    if (m.has('private')) out.push('private'); else if (m.has('protected')) out.push('protected');
    if (m.has('abstract')) out.push('abstract');
    if (m.ann && m.ann.includes('Override')) out.push('override');
    else if (member && !m.has('private') && !m.has('final') && !m.has('static') && cls && cls.kind === 'class' && cls.D.mods && !cls.D.mods.has('final')) out.push('open');
    return out.length ? out.join(' ') + ' ' : '';
  }
  function memberLines(m, anon) {
    curLine = m.line;
    if (m.k === 'Field') {
      const r = [];
      for (const d of m.decls) {
        const t = d.type; const p = prim(t);
        let init;
        if (d.init) { if (d.init.k === 'ArrInit') init = arrInit(d.init, baseEl(t), depthOf(t)); else { if (d.init.k === 'New') d.init.__target = t; init = conv(ex(d.init), d.init, t); } }
        const nullable = !p || (BOX[t.n] && !d.init);
        const ty = kType(t, !PRIM.has(t.n) && (!d.init || (d.init.k === 'Lit' && d.init.kind === 'null')));
        if (!d.init) init = PRIM.has(t.n) ? DEF[t.n] : 'null';
        const fin = m.mods.has('final') && !!d.init;   // final bez inicjalizatora (przypisanie w konstruktorze) → var
        const vis = m.mods.has('private') ? 'private ' : m.mods.has('protected') ? 'protected ' : '';
        const isConst = m.mods.has('static') && fin && (p || t.n === 'String') && d.init && d.init.k === 'Lit';
        r.push([`${vis}${isConst ? 'const val' : fin ? 'val' : 'var'} ${d.name}: ${ty} = ${init}`, d.line]);
      }
      return r;
    }
    if (m.k === 'Method') {
      const ps = m.params.map(p => `${p.type.varargs ? 'vararg ' : ''}${p.name}: ${p.type.varargs ? kType(p.type.el, false) : kType(p.type, !prim(p.type) && !/^(View|Bundle|MenuItem|Menu)$/.test(p.type.n) ? false : false)}`).join(', ');
      const ret = m.ret.n === 'void' ? '' : ': ' + kType(m.ret, false);
      const mods = modsK(m.mods, true).replace(/\bopen /, '');
      if (!m.body) return [[`${mods}${cls && cls.kind === 'interface' ? '' : 'abstract '}fun ${m.name}(${ps})${ret}`.replace('abstract abstract', 'abstract'), m.line]];
      pushS(); m.params.forEach(p => declare(p.name, p.type));
      const saveRet = curRet; curRet = m.ret;
      const r = [[`${mods}fun ${m.name}(${ps})${ret} {`, m.line]];
      // parametry są w Kotlinie stałe – gdy metoda je zmienia, tworzymy zmienną o tej samej nazwie
      for (const p of m.params) if (assigns(m.body, p.name)) r.push([`    var ${p.name} = ${p.name}`, m.line]);
      r.push(...indent(captureBlock(m.body)));
      r.push(['}', m.body.line]);
      curRet = saveRet; popS();
      return r;
    }
    if (m.k === 'Init') return [['init {', m.line], ...indent(captureBlock(m.body)), ['}', m.line]];
    if (m.k === 'Nested') return classLines(m.decl, true);
    if (m.k === 'Ctor') return []; // obsługiwane w classLines
    if (m.k === 'Skip') return [];
    return [];
  }
  function classLines(D, nested) {
    const info = CLS.get(D.name);
    const saveCls = cls; cls = info;
    const r = [];
    const ctors = D.members.filter(m => m.k === 'Ctor');
    if (ctors.length > 1) throw new JErr(`KapiDroid: klasa ${D.name} ma kilka konstruktorów – w tym kursie klasa może mieć jeden konstruktor`, ctors[1].line, ctors[1].col);
    const ctor = ctors[0] || null; info.ctor = ctor;
    let head = '';
    const vis = D.mods.has('private') ? 'private ' : '';
    if (D.kind === 'interface') head = `${vis}interface ${D.name}`;
    else if (D.kind === 'enum') head = `${vis}enum class ${D.name}`;
    else if (D.kind === 'record') head = `data class ${D.name}(${D.recParams.map(p => `val ${p.name}: ${kType(p.type, false)}`).join(', ')})`;
    else {
      const ab = D.mods.has('abstract') ? 'abstract ' : (D.mods.has('final') ? '' : 'open ');
      const inner = info.inner ? 'inner ' : '';
      head = `${vis}${ab}${inner}class ${D.name}`;
    }
    let superArgs = '()';
    let ctorBody = null;
    if (ctor) {
      pushS(); const ps = new Map(); scopes[scopes.length - 1].__ctorParams = true; ctor.params.forEach(p => { ps.set(p.name, true); });
      head += '(' + ctor.params.map(p => `p_${p.name}: ${kType(p.type, false)}`).join(', ') + ')';
      let st = ctor.body.st.slice();
      if (st.length && st[0].k === 'ExprStmt' && st[0].e.k === 'Call' && !st[0].e.obj && st[0].e.n === 'super') { const saveCP = ctorParams; ctorParams = ps; superArgs = '(' + st[0].e.args.map(ex).join(', ') + ')'; ctorParams = saveCP; st = st.slice(1); }
      if (st.length && st[0].k === 'ExprStmt' && st[0].e.k === 'Call' && !st[0].e.obj && st[0].e.n === 'this') throw new JErr('KapiDroid: this(...) w konstruktorze nie jest obsługiwane', st[0].line, st[0].col);
      ctorBody = { st, line: ctor.line, ps };
      popS();
    }
    const supers = [];
    if (D.ext) { const isIface = CLS.has(D.ext.n) ? CLS.get(D.ext.n).kind === 'interface' : false; supers.push(kType(D.ext, false) + (isIface ? '' : superArgs)); }
    for (const t of D.impls) supers.push(kType(t, false));
    if (supers.length) head += ' : ' + supers.join(', ');
    r.push([head + ' {', D.line]);
    if (D.kind === 'enum') {
      r.push(['    ' + D.consts.map(c => c.name + (c.args.length ? '(' + c.args.map(ex).join(', ') + ')' : '')).join(', ') + (D.members.length ? ';' : ''), D.consts.length ? D.consts[0].line : D.line]);
    }
    const statics = [];
    for (const m of D.members) {
      if (m.k === 'Ctor') {
        pushS(); scopes[scopes.length - 1].__ctorParams = true;
        const saveCP = ctorParams; ctorParams = ctorBody.ps;
        r.push(['    init {', m.line]);
        r.push(...indent(indent(captureBlock({ st: ctorBody.st }))));
        r.push(['    }', m.line]);
        ctorParams = saveCP; popS();
        continue;
      }
      if (m.mods && m.mods.has('static') && m.k !== 'Nested') { statics.push(m); continue; }
      if (m.k === 'Init' && m.st) { statics.push(m); continue; }
      r.push(...indent(memberLines(m, false)));
    }
    if (statics.length) {
      r.push(['    companion object {', statics[0].line]);
      for (const m of statics) r.push(...indent(indent(memberLines(m, false))));
      r.push(['    }', statics[statics.length - 1].line]);
    }
    r.push(['}', D.line]);
    cls = saveCls;
    return r;
  }

  // nagłówek pliku
  const lines = [];
  lines.push([opts.pkg ? 'package ' + opts.pkg : '', 1]);
  for (const im of U.imports) if (!im.st) lines.push(['import ' + im.name, 1]);
  for (const D of U.types) { if (D.k !== 'Type') continue; pushS(); lines.push(...classLines(D, false)); popS(); }
  // rozwinięcie fragmentów wielolinijkowych
  const final = [];
  for (const [t, l] of lines) final.push(...expand(t, l));
  for (const [t, l] of final) { out.push(t); map.push(l); }
  return { kt: out.join('\n'), map, classes: U.types.filter(D => D.k === 'Type').map(D => D.name) };
}
KD.j2k = translate;
})(typeof window !== 'undefined' ? window : globalThis);
