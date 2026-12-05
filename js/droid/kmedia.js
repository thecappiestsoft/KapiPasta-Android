/* ===== KapiDroid: multimedia w emulatorze =====
   MediaPlayer (create(context, R.raw.x), setDataSource/prepare, start, pause, stop, seekTo, isPlaying, duration,
   currentPosition, isLooping, setOnCompletionListener, release), VideoView (setVideoURI/setVideoPath, start, pause,
   stopPlayback, isPlaying, setOnCompletionListener) i ToneGenerator. Dźwięk jest symulowany: czas trwania pliku z res/raw
   podaje jego pierwsza linia „duration=…ms” (domyślnie 3000 ms); w emulatorze słychać krótki sygnał przy starcie.
   Stan odtwarzaczy: KD.media[nazwa] = { playing, pos, starts, completions, released }. */
(function () {
'use strict';
const CC = window.CC, K = CC.kotlin, NF = K.NF, RP = CC.AndroidRuntime.prototype, E = CC.emulator;
const KD = window.KD = window.KD || {};
KD.media = {};
const isFn = v => v instanceof K.KFn || typeof v === 'function';
function beep(freq, ms) {
  if (KD.silent) return;
  try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const ac = KD.__ac || (KD.__ac = new AC()); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = freq || 660; g.gain.value = 0.05; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (ms || 120) / 1000); } catch (e) { }
}
function rawInfo(name) {
  const files = CC.project.files || {};
  const p = Object.keys(files).find(k => new RegExp(`/res/raw/${name}\\.[a-z0-9]+$`).test(k));
  const txt = p ? String(files[p] || '') : null;
  const m = txt && /duration\s*=\s*(\d+)/.exec(txt);
  return { exists: !!p, duration: m ? +m[1] : 3000 };
}
function rawByNumber(num) {
  const files = CC.project.files || {};
  for (const k of Object.keys(files)) { const m = /\/res\/raw\/(\w+)\.[a-z0-9]+$/.exec(k); if (m && K.kStr(new K.RRef('raw', m[1])) === String(num)) return m[1]; }
  return null;
}
function stateOf(name) { return KD.media[name] || (KD.media[name] = { playing: false, pos: 0, starts: 0, completions: 0, released: false }); }
function player(rt, name, duration, kind) {
  const st = stateOf(name);
  let startedAt = 0, timer = null, loop = false, onDone = null, prepared = !!name, released = false;
  const now = () => performance.now();
  const pos = () => Math.min(duration, st.pos + (st.playing ? now() - startedAt : 0));
  const ill = (m) => { throw new K.KException('IllegalStateException', `${kind}: ${m}`); };
  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = rt.timeout(() => {
      timer = null;
      if (loop) { st.pos = 0; startedAt = now(); schedule(); return; }
      st.pos = duration; st.playing = false; st.completions++;
      rt.log('D', 'MediaPlayer', `onCompletion ${name}`);
      if (onDone) rt.guard(() => (isFn(onDone) ? rt.interp.callFn(onDone, [self]) : rt.interp.callMethod(onDone, 'onCompletion', [self])));
    }, Math.max(0, duration - st.pos));
  };
  const self = {
    kType: kind,
    kGet(n) {
      switch (n) {
        case 'isPlaying': return st.playing;
        case 'duration': return duration;
        case 'currentPosition': return Math.round(pos());
        case 'isLooping': return loop;
      }
      return NF;
    },
    kSet(n, v) { if (n === 'isLooping') { loop = !!v; return true; } return NF; },
    kCall(n, a) {
      if (released && n !== 'release') ill('called ' + n + ' after release()');
      switch (n) {
        case 'start':
          if (!prepared) ill('start called in state 1 (not prepared)');
          if (st.playing) return undefined;
          if (st.pos >= duration) st.pos = 0;
          st.playing = true; st.starts++; startedAt = now(); schedule(); beep(kind === 'VideoView' ? 520 : 660, 90);
          rt.log('D', 'MediaPlayer', `start ${name}`); return undefined;
        case 'pause': if (st.playing) { st.pos = pos(); st.playing = false; if (timer) { clearTimeout(timer); timer = null; } } return undefined;
        case 'stop': case 'stopPlayback': st.playing = false; st.pos = 0; if (timer) { clearTimeout(timer); timer = null; } if (kind === 'MediaPlayer') prepared = false; return undefined;
        case 'prepare': case 'prepareAsync': prepared = true; return undefined;
        case 'reset': st.playing = false; st.pos = 0; prepared = false; if (timer) { clearTimeout(timer); timer = null; } return undefined;
        case 'seekTo': st.pos = Math.max(0, Math.min(duration, K.num(a[0]))); if (st.playing) { startedAt = now(); schedule(); } return undefined;
        case 'isPlaying': return st.playing;
        case 'getDuration': return duration;
        case 'getCurrentPosition': return Math.round(pos());
        case 'isLooping': return loop;
        case 'setLooping': loop = !!a[0]; return undefined;
        case 'setVolume': return undefined;
        case 'setOnCompletionListener': onDone = a[0]; return undefined;
        case 'setOnPreparedListener': if (a[0]) rt.timeout(() => rt.guard(() => (isFn(a[0]) ? rt.interp.callFn(a[0], [self]) : rt.interp.callMethod(a[0], 'onPrepared', [self]))), 10); return undefined;
        case 'release': released = true; st.released = true; st.playing = false; if (timer) { clearTimeout(timer); timer = null; } return undefined;
        case 'setDataSource': { const src = K.kStr(a[a.length - 1]); name = src.split('/').pop().replace(/\.[a-z0-9]+$/i, ''); return undefined; }
        case 'setVideoURI': case 'setVideoPath': { const src = K.kStr(a[0] && a[0].kToString ? a[0].kToString() : a[0]); let nm = src.split('/').pop().replace(/\.[a-z0-9]+$/i, ''); if (/^\d+$/.test(nm)) nm = rawByNumber(nm) || nm; const info = rawInfo(nm); duration = info.duration; Object.assign(st, stateOf(nm)); KD.media[nm] = st; name = nm; prepared = true; return undefined; }
      }
      return NF;
    },
    kToString: () => kind + '(' + name + ')',
  };
  return self;
}
const _b = RP.builtin;
RP.builtin = function (nm, interp) {
  const rt = this;
  if (nm === 'MediaPlayer') return {
    kType: 'MediaPlayer.Companion',
    kGet: () => NF,
    kCall(n, a) {
      if (n === 'create') {
        const ref = a[1]; const name = ref && ref.name ? ref.name : K.kStr(ref);
        const info = rawInfo(name);
        if (!info.exists) { rt.log('E', 'MediaPlayer', `create failed: res/raw/${name} not found`); return null; }
        KD.media[name] = { playing: false, pos: 0, starts: 0, completions: 0, released: false };
        return player(rt, name, info.duration, 'MediaPlayer');
      }
      return NF;
    }
  };
  if (nm === 'AudioManager') return { kGet: n => ({ STREAM_MUSIC: 3, STREAM_NOTIFICATION: 5, STREAM_ALARM: 4, STREAM_RING: 2 })[n] ?? NF, kCall: () => NF };
  if (nm === 'ToneGenerator') return { kGet: n => ({ TONE_PROP_BEEP: 24, TONE_CDMA_ALERT_CALL_GUARD: 93, TONE_DTMF_1: 1 })[n] ?? NF, kCall: () => NF };
  return _b.call(this, nm, interp);
};
const _bc = RP.builtinCall;
RP.builtinCall = function (nm, args, interp, line, targs) {
  const rt = this;
  if (nm === 'MediaPlayer') return player(rt, '', 3000, 'MediaPlayer');
  if (nm === 'AudioManager') return { kGet: n => ({ STREAM_MUSIC: 3, STREAM_NOTIFICATION: 5, STREAM_ALARM: 4, STREAM_RING: 2 })[n] ?? NF, kCall: () => NF };
  if (nm === 'ToneGenerator') return { kType: 'ToneGenerator', kCall: (n, a) => { if (n === 'startTone') { const t = KD.media.tone || (KD.media.tone = { count: 0 }); t.count++; beep(880, Math.min(400, K.num(a[1]) || 150)); rt.log('D', 'ToneGenerator', 'tone ' + K.num(a[0])); return true; } if (n === 'stopTone' || n === 'release') return undefined; return NF; }, kGet: () => NF };
  return _bc.call(this, nm, args, interp, line, targs);
};
// VideoView: obiekt widoku z XML dostaje metody odtwarzacza
const _pf = RP.proxyFor;
RP.proxyFor = function (el, act) {
  const p = _pf.call(this, el, act);
  if (p && p.kType === 'VideoView' && !p.__kdVideo) {
    p.__kdVideo = true;
    const pl = player(this, el.dataset.id || 'video', 3000, 'VideoView');
    const kc = p.kCall, kg = p.kGet;
    p.kCall = function (n, a, interp, targs, sup) { const r = pl.kCall(n, a || []); if (r !== NF) { el.classList.toggle('kd-playing', !!pl.kGet('isPlaying')); return r; } return kc.call(this, n, a, interp, targs, sup); };
    p.kGet = function (n) { const r = pl.kGet(n); return r !== NF ? r : kg.call(this, n); };
  }
  return p;
};
})();
/* wibracje: KD.media.vibrator = { count, ms } */
(function () {
  const E = CC.emulator; const _v = E.vibrate;
  if (_v && !E.__kdVib) { E.__kdVib = true; E.vibrate = function (ms) { const KD = window.KD; const v = KD.media.vibrator || (KD.media.vibrator = { count: 0, ms: 0 }); v.count++; v.ms = ms; return _v.apply(this, arguments); }; }
})();
