/* ===== KapiDroid: powiadomienia, data i czas, intencje systemowe =====
   NotificationChannel, NotificationManager(Compat), NotificationCompat.Builder → KD.notifs (baner w emulatorze);
   Calendar (z ustawialnym zegarem: krok 'clock'), DatePickerDialog / TimePickerDialog (kroki 'pickDate' / 'pickTime');
   zapis intencji systemowych (ACTION_DIAL, ACTION_VIEW, ACTION_SEND…) → KD.intents. */
(function () {
'use strict';
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype, E = CC.emulator;
const KD = window.KD = window.KD || {};
const kStr = K.kStr, num = K.num;
const isFn = v => v instanceof K.KFn || typeof v === 'function';
KD.notifs = []; KD.channels = {}; KD.intents = []; KD.clockAt = null; KD.pickers = [];
KD.sysReset = () => { KD.notifs = []; KD.channels = {}; KD.intents = []; KD.clockAt = null; KD.pickers = []; document.querySelectorAll('.kd-notif').forEach(n => n.remove()); };
KD.now = () => (KD.clockAt ? new Date(KD.clockAt.t + (performance.now() - KD.clockAt.p)) : new Date());

/* ---------- powiadomienia ---------- */
function banner(n) {
  const host = document.querySelector('.kd-emu .emu-overlays') || document.querySelector('.kd-emu .emu-screen') || document.querySelector('.kd-emu') || document.body;
  let box = host.querySelector(':scope > .kd-notifs');
  if (!box) { box = document.createElement('div'); box.className = 'kd-notifs'; box.style.cssText = 'position:absolute;left:8px;right:8px;top:30px;z-index:50;display:flex;flex-direction:column;gap:4px;pointer-events:none'; if (getComputedStyle(host).position === 'static') host.style.position = 'relative'; host.appendChild(box); }
  const d = document.createElement('div'); d.className = 'kd-notif'; d.dataset.nid = n.id;
  d.style.cssText = 'background:#fff;color:#222;border-radius:12px;padding:8px 12px;box-shadow:0 2px 8px rgba(0,0,0,.3);font:13px sans-serif';
  d.innerHTML = `<b style="display:block">🔔 ${esc(n.title)}</b><span>${esc(n.text)}</span>`;
  box.querySelectorAll(`[data-nid="${n.id}"]`).forEach(x => x.remove());
  box.appendChild(d); setTimeout(() => d.remove(), 4000);
}
const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
function builder(rt, channel) {
  const n = { channel: channel ? kStr(channel) : null, title: '', text: '', icon: null, priority: 0, autoCancel: false, big: null };
  const b = { kType: 'NotificationCompat.Builder', kGet: () => NF, kSet: () => NF,
    kCall(m, a) {
      switch (m) {
        case 'setSmallIcon': n.icon = a[0]; return b;
        case 'setContentTitle': n.title = kStr(a[0] && a[0].name ? rt.getString(a[0], []) : a[0]); return b;
        case 'setContentText': n.text = kStr(a[0] && a[0].name ? rt.getString(a[0], []) : a[0]); return b;
        case 'setPriority': n.priority = num(a[0]); return b;
        case 'setAutoCancel': n.autoCancel = !!a[0]; return b;
        case 'setStyle': return b;
        case 'setContentIntent': case 'setColor': case 'setOngoing': case 'setLargeIcon': case 'setVibrate': case 'setCategory': case 'setWhen': case 'setChannelId': if (m === 'setChannelId') n.channel = kStr(a[0]); return b;
        case 'build': return { kType: 'Notification', n: Object.assign({}, n), kGet: () => NF, kCall: () => NF };
      }
      return NF;
    } };
  return b;
}
function manager(rt) {
  return { kType: 'NotificationManager', kGet: n => (n === 'activeNotifications' ? KD.notifs.filter(x => x.active).slice() : NF), kSet: () => NF,
    kCall(m, a) {
      switch (m) {
        case 'createNotificationChannel': { const ch = a[0]; if (ch && ch.id) KD.channels[ch.id] = ch; return undefined; }
        case 'notify': {
          const hasId = a.length >= 2; const id = hasId ? num(a[a.length - 2]) : 0; const nt = a[a.length - 1];
          if (!nt || !nt.n) return undefined;
          const n = Object.assign({ id, active: true }, nt.n);
          if (!n.icon) throw new K.KException('IllegalArgumentException', 'Invalid notification (no valid small icon)');
          if (!n.channel || !KD.channels[n.channel]) { rt.log('E', 'NotificationService', `No Channel found for pkg=${rt.pkg}, channelId=${n.channel}`); return undefined; }
          KD.notifs = KD.notifs.filter(x => x.id !== id || !x.active); KD.notifs.push(n);
          rt.log('I', 'NotificationService', `notify id=${id} "${n.title}"`); banner(n); return undefined;
        }
        case 'cancel': { const id = num(a[0]); KD.notifs.forEach(x => { if (x.id === id) x.active = false; }); document.querySelectorAll(`.kd-notif[data-nid="${id}"]`).forEach(x => x.remove()); return undefined; }
        case 'cancelAll': KD.notifs.forEach(x => { x.active = false; }); document.querySelectorAll('.kd-notif').forEach(x => x.remove()); return undefined;
        case 'areNotificationsEnabled': return true;
        case 'getActiveNotifications': return KD.notifs.filter(x => x.active).slice();
      }
      return NF;
    } };
}

/* ---------- Calendar ---------- */
const CAL = { ERA: 0, YEAR: 1, MONTH: 2, WEEK_OF_YEAR: 3, DATE: 5, DAY_OF_MONTH: 5, DAY_OF_YEAR: 6, DAY_OF_WEEK: 7, AM_PM: 9, HOUR: 10, HOUR_OF_DAY: 11, MINUTE: 12, SECOND: 13, MILLISECOND: 14,
  SUNDAY: 1, MONDAY: 2, TUESDAY: 3, WEDNESDAY: 4, THURSDAY: 5, FRIDAY: 6, SATURDAY: 7, JANUARY: 0, FEBRUARY: 1, MARCH: 2, APRIL: 3, MAY: 4, JUNE: 5, JULY: 6, AUGUST: 7, SEPTEMBER: 8, OCTOBER: 9, NOVEMBER: 10, DECEMBER: 11 };
function calendar(d) {
  d = new Date(d.getTime());
  const get = f => { switch (f) { case 1: return d.getFullYear(); case 2: return d.getMonth(); case 5: return d.getDate(); case 6: return Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 864e5) + 1; case 7: return d.getDay() + 1; case 11: return d.getHours(); case 10: return d.getHours() % 12; case 9: return d.getHours() >= 12 ? 1 : 0; case 12: return d.getMinutes(); case 13: return d.getSeconds(); case 14: return d.getMilliseconds(); case 3: { const t = new Date(d.getFullYear(), 0, 1); return Math.ceil(((d - t) / 864e5 + t.getDay() + 1) / 7); } } return 0; };
  const set = (f, v) => { switch (f) { case 1: d.setFullYear(v); break; case 2: d.setMonth(v); break; case 5: d.setDate(v); break; case 6: d.setMonth(0, v); break; case 11: case 10: d.setHours(v); break; case 12: d.setMinutes(v); break; case 13: d.setSeconds(v); break; case 14: d.setMilliseconds(v); break; case 7: d.setDate(d.getDate() + (v - 1 - d.getDay())); break; } };
  const c = { kType: 'Calendar', d,
    kGet(n) { if (n === 'timeInMillis') return d.getTime(); if (n === 'time') return dateObj(d); if (n === 'firstDayOfWeek') return 2; return NF; },
    kSet(n, v) { if (n === 'timeInMillis') { d.setTime(num(v)); return true; } if (n === 'time') { d.setTime(v && v.d ? v.d.getTime() : num(v)); return true; } return NF; },
    kCall(m, a) {
      switch (m) {
        case 'get': return get(num(a[0]));
        case 'set': if (a.length === 2) set(num(a[0]), num(a[1])); else { d.setFullYear(num(a[0]), num(a[1]), num(a[2])); if (a.length >= 5) d.setHours(num(a[3]), num(a[4]), a.length >= 6 ? num(a[5]) : d.getSeconds()); } return undefined;
        case 'add': { const f = num(a[0]), v = num(a[1]); switch (f) { case 1: d.setFullYear(d.getFullYear() + v); break; case 2: d.setMonth(d.getMonth() + v); break; case 5: case 6: case 7: d.setDate(d.getDate() + v); break; case 3: d.setDate(d.getDate() + 7 * v); break; case 10: case 11: d.setHours(d.getHours() + v); break; case 12: d.setMinutes(d.getMinutes() + v); break; case 13: d.setSeconds(d.getSeconds() + v); break; } return undefined; }
        case 'getTimeInMillis': return d.getTime();
        case 'setTimeInMillis': d.setTime(num(a[0])); return undefined;
        case 'getTime': return dateObj(d);
        case 'getActualMaximum': { const f = num(a[0]); if (f === 5) return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); if (f === 6) return (new Date(d.getFullYear(), 1, 29).getMonth() === 1) ? 366 : 365; return 0; }
        case 'before': return d < a[0].d; case 'after': return d > a[0].d;
        case 'clone': return calendar(d);
      }
      return NF;
    },
    kToString: () => d.toString() };
  return c;
}
function dateObj(d) { return { kType: 'Date', d: new Date(d.getTime()), kGet: n => (n === 'time' ? d.getTime() : NF), kCall: m => (m === 'getTime' ? d.getTime() : NF), kToString: () => d.toString() }; }

/* ---------- okna wyboru daty i godziny ---------- */
function picker(rt, kind, args, interp) {
  const lis = args[1];
  const vals = args.slice(2).map(num);
  const p = { kType: kind, kGet: () => NF, kSet: () => NF,
    kCall(m) {
      if (m === 'show') {
        KD.pickers.push(p);
        const t = rt.emu && rt.emu.dialog ? null : null;
        const label = kind === 'DatePickerDialog' ? `${vals[2]}.${String(vals[1] + 1).padStart(2, '0')}.${vals[0]}` : `${String(vals[0]).padStart(2, '0')}:${String(vals[1]).padStart(2, '0')}`;
        E.dialog({ title: kind === 'DatePickerDialog' ? '📅' : '🕒', message: label, buttons: [{ kind: 'negative', text: 'Anuluj' }, { kind: 'positive', text: 'OK' }] }, (b) => { if (b && b.kind === 'positive') p.pick(...vals); });
        return undefined;
      }
      if (m === 'dismiss' || m === 'cancel') return undefined;
      return NF;
    },
    pick(...v) {
      KD.pickers = KD.pickers.filter(x => x !== p);
      rt.guard(() => {
        if (kind === 'DatePickerDialog') { const r = isFn(lis) ? interp.callFn(lis, [null, v[0], v[1], v[2]]) : interp.callMethod(lis, 'onDateSet', [null, v[0], v[1], v[2]]); return r; }
        return isFn(lis) ? interp.callFn(lis, [null, v[0], v[1]]) : interp.callMethod(lis, 'onTimeSet', [null, v[0], v[1]]);
      });
    } };
  return p;
}

/* ---------- podpięcie do środowiska ---------- */
const _b = RP.builtin;
RP.builtin = function (nm, interp) {
  const rt = this;
  switch (nm) {
    case 'NotificationCompat': return { kGet: n => ({ PRIORITY_DEFAULT: 0, PRIORITY_HIGH: 1, PRIORITY_LOW: -1, PRIORITY_MAX: 2, PRIORITY_MIN: -2 })[n] ?? NF, kCall: (n, a) => (n === 'Builder' ? builder(rt, a[1]) : NF) };
    case 'NotificationManager': return { kGet: n => ({ IMPORTANCE_DEFAULT: 3, IMPORTANCE_HIGH: 4, IMPORTANCE_LOW: 2, IMPORTANCE_MIN: 1, IMPORTANCE_NONE: 0 })[n] ?? NF, kCall: () => NF };
    case 'NotificationManagerCompat': return { kGet: () => NF, kCall: n => (n === 'from' ? manager(rt) : NF) };
    case 'Calendar': return { kGet: n => (n in CAL ? CAL[n] : n === 'instance' ? calendar(KD.now()) : NF), kCall: n => (n === 'getInstance' ? calendar(KD.now()) : NF) };
  }
  return _b.call(this, nm, interp);
};
const _bc = RP.builtinCall;
RP.builtinCall = function (nm, args, interp, line, targs) {
  const rt = this;
  switch (nm) {
    case 'NotificationChannel': return { kType: 'NotificationChannel', id: kStr(args[0]), name: kStr(args[1] && args[1].name ? rt.getString(args[1], []) : args[1]), importance: num(args[2]), kGet: () => NF, kSet: () => true, kCall: () => undefined };
    case 'DatePickerDialog': return picker(rt, 'DatePickerDialog', args, interp);
    case 'TimePickerDialog': return picker(rt, 'TimePickerDialog', args, interp);
    case 'Date': return dateObj(args.length ? new Date(num(args[0])) : KD.now());
  }
  return _bc.call(this, nm, args, interp, line, targs);
};
const _ss = RP.systemService;
RP.systemService = function (name) {
  if (/notification/i.test(String(name))) return manager(this);
  return _ss.call(this, name);
};
const _mg = RP.makeGlobals;
RP.makeGlobals = function () {
  const g = _mg.call(this);
  if (g.Context && !g.Context.__kdSys) { const kg = g.Context.kGet; g.Context.kGet = n => (n === 'NOTIFICATION_SERVICE' ? 'notification' : n === 'ALARM_SERVICE' ? 'alarm' : kg(n)); g.Context.__kdSys = true; }
  return g;
};
// intencje systemowe
const _ei = E.externalIntent;
if (_ei && !E.__kdInt) { E.__kdInt = true; E.externalIntent = function (it) { KD.intents.push({ action: kStr(it.action || ''), data: it.data ? kStr(it.data && it.data.kToString ? it.data.kToString() : it.data) : '', text: it.extras && it.extras.get('android.intent.extra.TEXT') != null ? kStr(it.extras.get('android.intent.extra.TEXT')) : '' }); return _ei.apply(this, arguments); }; }
})();
