// Wspólne pomocniki treści kursu KapiPasta - Android (ładowane przez tools/build.js w kontekście vm).
// Teksty: T('po polsku', 'in English'). Kod: «pl|en» w napisach, identyfikatory po polsku tłumaczy DICT (wersja EN).
// Kod ucznia w zadaniach „napisz”: fragment ⟦…⟧ – w kodzie startowym zastępuje go komentarz TODO.
// Luki w zadaniach „uzupełnij”: __{odpowiedź}__ (alternatywy: __{a|||b}__).
var T = (pl, en) => ({ pl, en: en === undefined ? pl : en });
var COURSE = [];
var CUR = null;
function CH(o) { COURSE.push(o); return o; }
function LES(id, title, o) { return Object.assign({ id, title }, o); }

/* słownik identyfikatorów PL -> EN (całe słowa); uzupełniany w plikach działów przez DICT_ADD({...}) */
var DICT = {};
function DICT_ADD(o) { Object.assign(DICT, o); }

/* ---------- importy (jak „auto-import” w Android Studio) ---------- */
var IMPORTS = {
  Bundle: 'android.os.Bundle', Handler: 'android.os.Handler', Looper: 'android.os.Looper', Build: 'android.os.Build', CountDownTimer: 'android.os.CountDownTimer', SystemClock: 'android.os.SystemClock', VibrationEffect: 'android.os.VibrationEffect', Vibrator: 'android.os.Vibrator',
  AppCompatActivity: 'androidx.appcompat.app.AppCompatActivity', AlertDialog: 'androidx.appcompat.app.AlertDialog',
  View: 'android.view.View', ViewGroup: 'android.view.ViewGroup', LayoutInflater: 'android.view.LayoutInflater', Menu: 'android.view.Menu', MenuItem: 'android.view.MenuItem', Gravity: 'android.view.Gravity', KeyEvent: 'android.view.KeyEvent', MotionEvent: 'android.view.MotionEvent',
  TextView: 'android.widget.TextView', Button: 'android.widget.Button', EditText: 'android.widget.EditText', Toast: 'android.widget.Toast', ImageView: 'android.widget.ImageView', ImageButton: 'android.widget.ImageButton',
  CheckBox: 'android.widget.CheckBox', RadioButton: 'android.widget.RadioButton', RadioGroup: 'android.widget.RadioGroup', Switch: 'android.widget.Switch', SeekBar: 'android.widget.SeekBar', ProgressBar: 'android.widget.ProgressBar',
  RatingBar: 'android.widget.RatingBar', Spinner: 'android.widget.Spinner', ListView: 'android.widget.ListView', ArrayAdapter: 'android.widget.ArrayAdapter', AdapterView: 'android.widget.AdapterView', LinearLayout: 'android.widget.LinearLayout',
  ToggleButton: 'android.widget.ToggleButton', NumberPicker: 'android.widget.NumberPicker', CalendarView: 'android.widget.CalendarView', DatePicker: 'android.widget.DatePicker', TimePicker: 'android.widget.TimePicker', ScrollView: 'android.widget.ScrollView', VideoView: 'android.widget.VideoView', CompoundButton: 'android.widget.CompoundButton',
  Log: 'android.util.Log', Intent: 'android.content.Intent', Context: 'android.content.Context', SharedPreferences: 'android.content.SharedPreferences', ContentValues: 'android.content.ContentValues', DialogInterface: 'android.content.DialogInterface',
  Configuration: 'android.content.res.Configuration', Color: 'android.graphics.Color', Uri: 'android.net.Uri',
  Sensor: 'android.hardware.Sensor', SensorEvent: 'android.hardware.SensorEvent', SensorEventListener: 'android.hardware.SensorEventListener', SensorManager: 'android.hardware.SensorManager',
  Location: 'android.location.Location', LocationManager: 'android.location.LocationManager', LocationListener: 'android.location.LocationListener',
  MediaPlayer: 'android.media.MediaPlayer', AudioManager: 'android.media.AudioManager', ToneGenerator: 'android.media.ToneGenerator',
  SQLiteDatabase: 'android.database.sqlite.SQLiteDatabase', SQLiteOpenHelper: 'android.database.sqlite.SQLiteOpenHelper', Cursor: 'android.database.Cursor',
  RecyclerView: 'androidx.recyclerview.widget.RecyclerView', LinearLayoutManager: 'androidx.recyclerview.widget.LinearLayoutManager', GridLayoutManager: 'androidx.recyclerview.widget.GridLayoutManager',
  Snackbar: 'com.google.android.material.snackbar.Snackbar', ContextCompat: 'androidx.core.content.ContextCompat', ActivityCompat: 'androidx.core.app.ActivityCompat', NotificationCompat: 'androidx.core.app.NotificationCompat', NotificationManagerCompat: 'androidx.core.app.NotificationManagerCompat',
  NotificationChannel: 'android.app.NotificationChannel', NotificationManager: 'android.app.NotificationManager', PackageManager: 'android.content.pm.PackageManager', Manifest: 'android.Manifest',
  JSONObject: 'org.json.JSONObject', JSONArray: 'org.json.JSONArray', URL: 'java.net.URL', HttpURLConnection: 'java.net.HttpURLConnection',
  ViewModel: 'androidx.lifecycle.ViewModel',
};
// tylko w Javie (w Kotlinie są w bibliotece standardowej)
var J_IMPORTS = { ArrayList: 'java.util.ArrayList', List: 'java.util.List', HashMap: 'java.util.HashMap', Map: 'java.util.Map', Random: 'java.util.Random', Locale: 'java.util.Locale', Collections: 'java.util.Collections', Arrays: 'java.util.Arrays', Calendar: 'java.util.Calendar', Date: 'java.util.Date' };
var K_IMPORTS = { thread: 'kotlin.concurrent.thread', sqrt: 'kotlin.math.sqrt', abs: 'kotlin.math.abs', roundToInt: 'kotlin.math.roundToInt', Random: 'kotlin.random.Random', Locale: 'java.util.Locale', Calendar: 'java.util.Calendar', viewModels: 'androidx.activity.viewModels' };
function importsFor(code, java) {
  const out = new Set();
  const strip = code.replace(/"(\\.|[^"\\])*"/g, '""').replace(/\/\/[^\n]*/g, '');
  const add = (map) => { for (const k in map) if (new RegExp('(^|[^\\w.])' + k + '\\b').test(strip)) out.add(map[k]); };
  add(IMPORTS); add(java ? J_IMPORTS : K_IMPORTS);
  if (!java && /\bby viewModels\(/.test(strip)) out.add('androidx.activity.viewModels');
  return [...out].sort();
}
var PKG = 'com.example.kapi';
function fileK(body) { const im = importsFor(body, false); return `package ${PKG}\n\n${im.map(x => 'import ' + x).join('\n')}${im.length ? '\n\n' : ''}${body.replace(/^\n+/, '')}`; }
function fileJ(body) { const im = importsFor(body, true); return `package ${PKG};\n\n${im.map(x => 'import ' + x + ';').join('\n')}${im.length ? '\n\n' : ''}${body.replace(/^\n+/, '')}`; }
var ind = (s, n) => String(s || '').replace(/^\n+|\s+$/g, '').split('\n').map(l => (l.trim() ? ' '.repeat(n) + l : '')).join('\n');
/* Aktywność w Kotlinie: { fields, create, methods, layout, name, extra (klasy poza aktywnością) } */
function KACT(o) {
  const name = o.name || 'MainActivity', layout = o.layout || 'activity_main';
  let b = `class ${name} : AppCompatActivity()${o.impl ? ', ' + o.impl : ''} {\n`;
  if (o.fields) b += ind(o.fields, 4) + '\n\n';
  b += `    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContentView(R.layout.${layout})\n`;
  if (o.create) b += ind(o.create, 8) + '\n';
  b += '    }\n';
  if (o.methods) b += '\n' + ind(o.methods, 4) + '\n';
  b += '}\n';
  if (o.extra) b += '\n' + o.extra.replace(/^\n+|\s+$/g, '') + '\n';
  return fileK(b);
}
function JACT(o) {
  const name = o.name || 'MainActivity', layout = o.layout || 'activity_main';
  let b = `public class ${name} extends AppCompatActivity${o.impl ? ' implements ' + o.impl : ''} {\n`;
  if (o.fields) b += ind(o.fields, 4) + '\n\n';
  b += `    @Override\n    protected void onCreate(Bundle savedInstanceState) {\n        super.onCreate(savedInstanceState);\n        setContentView(R.layout.${layout});\n`;
  if (o.create) b += ind(o.create, 8) + '\n';
  b += '    }\n';
  if (o.methods) b += '\n' + ind(o.methods, 4) + '\n';
  b += '}\n';
  if (o.extra) b += '\n' + o.extra.replace(/^\n+|\s+$/g, '') + '\n';
  return fileJ(b);
}
/* ---------- układy XML ---------- */
var NS = 'xmlns:android="http://schemas.android.com/apk/res/android"';
// atrybuty skrótem: id → android:id="@+id/…", w/h: m = match_parent, w = wrap_content, liczba = dp
function A(attrs) {
  const out = [];
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'id') out.push(`android:id="@+id/${v}"`);
    else if (k === 'w' || k === 'h') out.push(`android:layout_${k === 'w' ? 'width' : 'height'}="${v === 'm' ? 'match_parent' : v === 'w' ? 'wrap_content' : typeof v === 'number' ? v + 'dp' : v}"`);
    else out.push(`${k.includes(':') ? k : 'android:' + k}="${v}"`);
  }
  return out;
}
function V(tag, attrs, kids) { // widok XML (bez xmlns – dodaje LAYOUT)
  attrs = Object.assign({ w: 'w', h: 'w' }, attrs || {});
  const a = A(attrs);
  const open = `<${tag}` + (a.length ? '\n    ' + a.join('\n    ') : '');
  if (!kids || !kids.length) return open + ' />';
  return open + '>\n' + kids.map(k => ind(k, 4)).join('\n\n') + `\n</${tag}>`;
}
function LAYOUT(root) { // dodaje nagłówek XML i przestrzeń nazw android (i app, gdy potrzebna)
  const ns = NS + (/\sapp:/.test(root) ? '\n    xmlns:app="http://schemas.android.com/apk/res-auto"' : '');
  return '<?xml version="1.0" encoding="utf-8"?>\n' + root.replace(/^<(\w[\w.]*)/, `<$1 ${ns}`).replace(new RegExp(`^(<[\\w.]+ ${NS.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\n\\s+`), '$1\n    ');
}
// LinearLayout pionowy na cały ekran z odstępami (najczęstszy układ w przykładach)
function COL(kids, attrs) { return LAYOUT(V('LinearLayout', Object.assign({ w: 'm', h: 'm', orientation: 'vertical', padding: '16dp' }, attrs || {}), kids)); }
function STRINGS(o) { return '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n' + Object.entries(o).map(([k, v]) => `    <string name="${k}">${v}</string>`).join('\n') + '\n</resources>'; }
/* ---------- aplikacja: pliki dla Kotlina i Javy ---------- */
// APP({ kt: KACT(...), java: JACT(...), xml: COL([...]), files: { 'strings.xml': ..., ... }, ktFiles, javaFiles })
function APP(o) {
  const common = Object.assign({}, o.files || {});
  if (o.xml) common['activity_main.xml'] = o.xml;
  const kt = Object.assign({ 'MainActivity.kt': o.kt }, common, o.ktFiles || {});
  const java = Object.assign({ 'MainActivity.java': o.java }, common, o.javaFiles || {});
  if (!o.kt) delete kt['MainActivity.kt'];
  if (!o.java) delete java['MainActivity.java'];
  return { kt, java, main: o.main };
}
/* ---------- przykłady i zadania ---------- */
// przykład: działająca aplikacja (▶ Uruchom, 🎨 CappyCoder)
function EX(title, app, o) { return Object.assign({ title, app }, o || {}); }
// quiz: pierwsza opcja poprawna (kolejność losowana w aplikacji)
function QZ(l, q, opts, why, o) { return Object.assign({ t: 'quiz', l, q, opts, why }, o || {}); }
// „Co pokaże ekran?” – build uruchamia aplikację, wykonuje kroki i czyta `read` (id widoku, 'toast', 'log', 'dialog');
// poprawna odpowiedź = to, co naprawdę się pokazało; wrong – błędne odpowiedzi
function OUT(l, q, app, steps, read, wrong, why, o) { return Object.assign({ t: 'quiz', kind: 'out', l, q, app, steps: steps || [], read, wrong, why }, o || {}); }
// „Uzupełnij lukę” – luki __{…}__ w kodzie; steps (opcjonalnie) – test po wypełnieniu
function FILL(l, q, app, why, o) { return Object.assign({ t: 'fill', l, q, app, why }, o || {}); }
// „Znajdź błąd” – app = poprawna wersja; bug = { kt: [poprawnaLinia, błędnaLinia], java: [...] } (fragmenty jednej linii);
// steps – test, który poprawna wersja przechodzi, a błędna nie (albo błąd kompilacji / awaria)
function BUG(l, q, app, bug, why, o) { return Object.assign({ t: 'bug', l, q, app, bug, why }, o || {}); }
// „Napisz kod” – app = rozwiązanie z fragmentami ⟦…⟧ do napisania przez ucznia; steps – test
function CODE(l, q, app, steps, o) { return Object.assign({ t: 'code', l, q, app, steps }, o || {}); }
// „Zbuduj układ” – uczeń edytuje activity_main.xml (fragmenty ⟦…⟧); steps – sprawdzenie widoków i atrybutów
function LAY(l, q, app, steps, o) { return Object.assign({ t: 'code', kind: 'layout', l, q, app, steps, file: 'activity_main.xml' }, o || {}); }
// akapity teorii
var KEY = (t) => `<div class="key">🔑 ${t}</div>`;
var TIP = (t) => `<div class="tip">💡 ${t}</div>`;
var WARN = (t) => `<div class="warn">⚠️ ${t}</div>`;
var EXAM = (t) => `<div class="exam">🎓 ${t}</div>`;
function TABLE(head, rows) { return `<table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }
var C = s => `<code>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`;
/* fragmenty zależne od języka kursu: SNIP – kod w teorii (Kotlin / Java / XML), KJ – tekst */
var SN = [];
function SNIP(kt, java, o) { SN.push(Object.assign({ kt, java: java === undefined ? kt : java }, o || {})); return `@@S${SN.length - 1}@@`; }
function XML(code, o) { SN.push(Object.assign({ kt: code, java: code, lang: 'xml' }, o || {})); return `@@S${SN.length - 1}@@`; }
var KT_TXT = [];
function KJ(kt, java) { KT_TXT.push({ kt, java }); return `@@K${KT_TXT.length - 1}@@`; }
/* aplikacja „konsolowa”: kod w onCreate, wynik przez println (Logcat) – do zadań z języka */
var CON_XML = null;
function CON(kt, java, o) {
  o = o || {};
  if (!CON_XML) CON_XML = COL([V('TextView', { id: 'tvWynik', text: '', textSize: '20sp' })]);
  return APP({ xml: o.xml || CON_XML, kt: KACT({ fields: o.kf, create: kt, methods: o.km, extra: o.kx }), java: JACT({ fields: o.jf, create: java, methods: o.jm, extra: o.jx }) });
}
/* obrazy kostek do zadań w stylu INF.04 (w arkuszu są to pliki JPG; tu – wektorowe drawable) */
function VEC(paths, w) { return `<?xml version="1.0" encoding="utf-8"?>\n<vector xmlns:android="http://schemas.android.com/apk/res/android"\n    android:width="${w || 48}dp" android:height="${w || 48}dp"\n    android:viewportWidth="24" android:viewportHeight="24">\n${paths.map(p => `    <path android:fillColor="${p[0]}" android:pathData="${p[1]}" />`).join('\n')}\n</vector>`; }
var DICE_BOX = [['#333333', 'M4,2h16a2,2 0 0 1 2,2v16a2,2 0 0 1 -2,2h-16a2,2 0 0 1 -2,-2v-16a2,2 0 0 1 2,-2z'], ['#FFFFFF', 'M4.5,3h15a1.5,1.5 0 0 1 1.5,1.5v15a1.5,1.5 0 0 1 -1.5,1.5h-15a1.5,1.5 0 0 1 -1.5,-1.5v-15a1.5,1.5 0 0 1 1.5,-1.5z']];
var DOT = (x, y) => ['#222222', `M${x - 1.6},${y}a1.6,1.6 0 1 0 3.2,0a1.6,1.6 0 1 0 -3.2,0z`];
var PIPS = { 1: [[12, 12]], 2: [[7, 7], [17, 17]], 3: [[7, 7], [12, 12], [17, 17]], 4: [[7, 7], [17, 7], [7, 17], [17, 17]], 5: [[7, 7], [17, 7], [12, 12], [7, 17], [17, 17]], 6: [[7, 6.5], [17, 6.5], [7, 12], [17, 12], [7, 17.5], [17, 17.5]] };
function DICE_FILES() {
  const f = {};
  for (let i = 1; i <= 6; i++) f[`drawable/kosc${i}.xml`] = VEC(DICE_BOX.concat(PIPS[i].map(p => DOT(p[0], p[1]))));
  f['drawable/question.xml'] = VEC(DICE_BOX.concat([['#A52A2A', 'M12,6c-2.2,0 -4,1.6 -4,3.6h2c0,-0.9 0.9,-1.6 2,-1.6s2,0.7 2,1.6c0,1.8 -3,1.6 -3,4.4h2c0,-1.9 3,-2.2 3,-4.4c0,-2 -1.8,-3.6 -4,-3.6zM11,16h2v2h-2z']]));
  return f;
}
/* komentarz dokumentujący funkcję – wzór z arkuszy INF.04 */
function DOCK(name, opis, params, ret, kotlin) {
  const lines = ['/*', '*****************************************', `«nazwa funkcji|function name»: ${name}`, `«opis funkcji|description»: ${opis}`, `«parametry|parameters»: ${params}`, `«zwracany typ i opis|return type and description»: ${ret}`, '«autor|author»: «numer zdającego|candidate number»', '*****************************************', '*/'];
  return lines.join('\n');
}
