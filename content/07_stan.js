// Dział 7: Przechowywanie stanu aplikacji
DICT_ADD({ outState: 'outState', stan: 'state', KLUCZ: 'KEY', LicznikVM: 'CounterVM', vm: 'vm', prefs: 'prefs', ustawienia: 'settings', etNick: 'etNick', btnZapisz: 'btnSave', tvNick: 'tvNick', nick: 'nick', cbCiemny: 'cbDark', ciemny: 'dark', uruchomienia: 'launches', tvUruchomienia: 'tvLaunches' });
const X7 = COL([V('TextView', { id: 'tvLicznik', text: '0', textSize: '40sp' }), V('Button', { id: 'btnPlus', text: '+1' })]);
const LIFE_K = `override fun onStart() { super.onStart(); Log.d("Kapi", "onStart") }
override fun onResume() { super.onResume(); Log.d("Kapi", "onResume") }
override fun onPause() { super.onPause(); Log.d("Kapi", "onPause") }
override fun onStop() { super.onStop(); Log.d("Kapi", "onStop") }
override fun onDestroy() { super.onDestroy(); Log.d("Kapi", "onDestroy") }`;
const LIFE_J = `@Override protected void onStart() { super.onStart(); Log.d("Kapi", "onStart"); }
@Override protected void onResume() { super.onResume(); Log.d("Kapi", "onResume"); }
@Override protected void onPause() { super.onPause(); Log.d("Kapi", "onPause"); }
@Override protected void onStop() { super.onStop(); Log.d("Kapi", "onStop"); }
@Override protected void onDestroy() { super.onDestroy(); Log.d("Kapi", "onDestroy"); }`;
const A7_LIFE = APP({ xml: X7, kt: KACT({ create: 'Log.d("Kapi", "onCreate")', methods: LIFE_K }), java: JACT({ create: 'Log.d("Kapi", "onCreate");', methods: LIFE_J }) });
const A7_LOST = APP({ xml: X7,
  kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n    licznik++\n    tvLicznik.text = licznik.toString()\n}` }),
  java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);\nButton btnPlus = findViewById(R.id.btnPlus);\nbtnPlus.setOnClickListener(v -> {\n    licznik++;\n    tvLicznik.setText(String.valueOf(licznik));\n});` }) });
const A7_SAVE = APP({ xml: X7,
  kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)
if (savedInstanceState != null) {
    licznik = savedInstanceState.getInt("licznik")
}
tvLicznik.text = licznik.toString()
findViewById<Button>(R.id.btnPlus).setOnClickListener {
    licznik++
    tvLicznik.text = licznik.toString()
}`, methods: `override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    outState.putInt("licznik", licznik)
}` }),
  java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);
if (savedInstanceState != null) {
    licznik = savedInstanceState.getInt("licznik");
}
tvLicznik.setText(String.valueOf(licznik));
Button btnPlus = findViewById(R.id.btnPlus);
btnPlus.setOnClickListener(v -> {
    licznik++;
    tvLicznik.setText(String.valueOf(licznik));
});`, methods: `@Override
protected void onSaveInstanceState(Bundle outState) {
    super.onSaveInstanceState(outState);
    outState.putInt("licznik", licznik);
}` }) });
const X7_PREF = COL([V('EditText', { id: 'etNick', w: 'm', hint: 'Nick' }), V('Button', { id: 'btnZapisz', text: '«ZAPISZ|SAVE»' }), V('TextView', { id: 'tvNick', text: '', textSize: '20sp' }), V('TextView', { id: 'tvUruchomienia', text: '' })]);
const A7_PREF = APP({ xml: X7_PREF,
  kt: KACT({ create: `val prefs = getSharedPreferences("ustawienia", MODE_PRIVATE)
val tvNick = findViewById<TextView>(R.id.tvNick)
tvNick.text = prefs.getString("nick", "«(brak)|(none)»")
val uruchomienia = prefs.getInt("uruchomienia", 0) + 1
prefs.edit().putInt("uruchomienia", uruchomienia).apply()
findViewById<TextView>(R.id.tvUruchomienia).text = "«Uruchomienia|Launches»: $uruchomienia"
val etNick = findViewById<EditText>(R.id.etNick)
findViewById<Button>(R.id.btnZapisz).setOnClickListener {
    val nick = etNick.text.toString()
    prefs.edit().putString("nick", nick).apply()
    tvNick.text = nick
}` }),
  java: JACT({ create: `SharedPreferences prefs = getSharedPreferences("ustawienia", MODE_PRIVATE);
TextView tvNick = findViewById(R.id.tvNick);
tvNick.setText(prefs.getString("nick", "«(brak)|(none)»"));
int uruchomienia = prefs.getInt("uruchomienia", 0) + 1;
prefs.edit().putInt("uruchomienia", uruchomienia).apply();
TextView tvUruchomienia = findViewById(R.id.tvUruchomienia);
tvUruchomienia.setText("«Uruchomienia|Launches»: " + uruchomienia);
EditText etNick = findViewById(R.id.etNick);
Button btnZapisz = findViewById(R.id.btnZapisz);
btnZapisz.setOnClickListener(v -> {
    String nick = etNick.getText().toString();
    prefs.edit().putString("nick", nick).apply();
    tvNick.setText(nick);
});` }) });
const VM_K = `class LicznikVM : ViewModel() {
    var licznik = 0
}`;
const VM_J = `public class LicznikVM extends ViewModel {
    int licznik = 0;
}`;
const A7_VM = APP({ xml: X7,
  kt: KACT({ fields: 'private val vm: LicznikVM by viewModels()', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\ntvLicznik.text = vm.licznik.toString()\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n    vm.licznik++\n    tvLicznik.text = vm.licznik.toString()\n}` }),
  java: JACT({ fields: 'private LicznikVM vm;', create: `vm = new ViewModelProvider(this).get(LicznikVM.class);\nTextView tvLicznik = findViewById(R.id.tvLicznik);\ntvLicznik.setText(String.valueOf(vm.licznik));\nButton btnPlus = findViewById(R.id.btnPlus);\nbtnPlus.setOnClickListener(v -> {\n    vm.licznik++;\n    tvLicznik.setText(String.valueOf(vm.licznik));\n});` }),
  ktFiles: { 'LicznikVM.kt': fileK(VM_K) }, javaFiles: { 'LicznikVM.java': fileJ(VM_J) } });
CH({
  id: 'stan', icon: { neutral: '💾', robot: '💾', mechanik: '💾', profesor: '💾' },
  name: { neutral: T('Przechowywanie stanu aplikacji', 'Storing the app state'), robot: T('Pamięć robota', 'The robot’s memory'), mechanik: T('Notes mechanika: zapamiętywanie stanu', 'The mechanic’s notebook: remembering state'), profesor: T('Cykl życia i trwałość danych', 'Lifecycle and data persistence') },
  topic: T('cykl życia aktywności, obrót ekranu, onSaveInstanceState i Bundle, ViewModel, SharedPreferences', 'activity lifecycle, screen rotation, onSaveInstanceState and Bundle, ViewModel, SharedPreferences'),
  ek: ['2.3', '2.6', '2.10'],
  lessons: [
    LES('sn-cykl', T('Cykl życia aktywności', 'The activity lifecycle'), {
      theory: T(`<p>System sam wywołuje metody aktywności, gdy zmienia się jej stan:</p>
${TABLE(['Metoda', 'Kiedy'], [['onCreate', 'aktywność powstaje – ustawiasz układ i zdarzenia'], ['onStart', 'aktywność staje się widoczna'], ['onResume', 'użytkownik może z nią pracować (jest na pierwszym planie)'], ['onPause', 'traci pierwszy plan (np. przychodzi połączenie, okno innej aplikacji)'], ['onStop', 'przestaje być widoczna (przycisk Home, inna aktywność)'], ['onDestroy', 'jest niszczona (Wstecz, obrót ekranu, brak pamięci)']])}
<p>Typowe sekwencje: uruchomienie – <code>onCreate → onStart → onResume</code>; przycisk Home – <code>onPause → onStop</code>; powrót – <code>onStart → onResume</code>.</p>
${WARN('<b>Obrót ekranu</b> (i np. zmiana języka) <b>niszczy aktywność i tworzy ją od nowa</b>: onPause → onStop → onDestroy → onCreate → onStart → onResume. Pola klasy wracają do wartości początkowych – licznik spada do 0!')}`,
      `<p>The system itself calls activity methods when its state changes:</p>
${TABLE(['Method', 'When'], [['onCreate', 'the activity is created – set the layout and events'], ['onStart', 'the activity becomes visible'], ['onResume', 'the user can interact with it (foreground)'], ['onPause', 'it loses the foreground (e.g. an incoming call, another app’s window)'], ['onStop', 'it is no longer visible (Home button, another activity)'], ['onDestroy', 'it is destroyed (Back, screen rotation, low memory)']])}
<p>Typical sequences: start – <code>onCreate → onStart → onResume</code>; the Home button – <code>onPause → onStop</code>; return – <code>onStart → onResume</code>.</p>
${WARN('<b>Screen rotation</b> (and e.g. a language change) <b>destroys the activity and creates it again</b>: onPause → onStop → onDestroy → onCreate → onStart → onResume. Class fields return to their initial values – the counter drops to 0!')}`),
      ex: [EX(T('Cykl życia w Logcat', 'The lifecycle in Logcat'), A7_LIFE, { cap: T('Obróć emulator albo naciśnij Home i wróć – obserwuj Logcat.', 'Rotate the emulator or press Home and return – watch Logcat.'), steps: [['rotate'], ['log', 'onDestroy']] }), EX(T('Licznik gubi stan po obrocie', 'The counter loses its state on rotation'), A7_LOST, { steps: [['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '0']] })],
      tasks: [
        QZ(1, T('Która metoda jest wywoływana jako pierwsza przy uruchomieniu aktywności?', 'Which method is called first when an activity starts?'), ['onCreate', 'onResume', 'onStart', 'onPause'], T('onCreate → onStart → onResume.', 'onCreate → onStart → onResume.')),
        QZ(1, T('Co dzieje się z aktywnością przy obrocie ekranu?', 'What happens to an activity on screen rotation?'), [T('jest niszczona i tworzona od nowa', 'it is destroyed and created again'), T('nic', 'nothing'), T('aplikacja się zamyka', 'the app closes'), T('tylko obraca się obraz', 'only the picture rotates')], T('Dlatego trzeba zapisywać stan.', 'That is why state must be saved.')),
        QZ(2, T('Które metody wywoła naciśnięcie przycisku Home?', 'Which methods does pressing Home call?'), ['onPause, onStop', 'onDestroy', 'onPause, onStop, onDestroy', 'onStop, onCreate'], T('Aktywność zostaje w pamięci, tylko przestaje być widoczna.', 'The activity stays in memory, it is just not visible.')),
        QZ(2, T('W której metodzie najlepiej wstrzymać odtwarzanie muzyki, gdy użytkownik wychodzi z aplikacji?', 'In which method should you pause music when the user leaves the app?'), ['onPause', 'onCreate', 'onStart', 'onResume'], T('onPause to pierwszy sygnał utraty pierwszego planu.', 'onPause is the first sign of losing the foreground.')),
        QZ(3, T('Która sekwencja następuje po powrocie do aplikacji z ekranu głównego?', 'Which sequence follows returning to the app from the home screen?'), ['onStart, onResume', 'onCreate, onStart, onResume', 'onResume', 'onRestart, onCreate'], T('Aktywność istnieje, więc onCreate nie jest wołane (przed onStart jest jeszcze onRestart).', 'The activity exists, so onCreate is not called (onRestart comes before onStart).')),
        OUT(1, T('Co zapisze aplikacja w Logcat zaraz po uruchomieniu?', 'What does the app write to Logcat right after starting?'), A7_LIFE, [], 'log', ['onCreate', 'onCreate\nonResume', 'onStart\nonCreate\nonResume'], T('Kolejność: onCreate, onStart, onResume.', 'Order: onCreate, onStart, onResume.')),
        OUT(2, T('Co pojawi się w Logcat po uruchomieniu i naciśnięciu Home?', 'What appears in Logcat after starting and pressing Home?'), A7_LIFE, [['home']], 'log', ['onCreate\nonStart\nonResume\nonPause\nonStop\nonDestroy', 'onCreate\nonStart\nonResume', 'onCreate\nonStart\nonResume\nonStop'], T('Home: onPause i onStop (bez onDestroy).', 'Home: onPause and onStop (no onDestroy).')),
        OUT(2, T('Co pokaże tvLicznik po 3 kliknięciach i obrocie ekranu?', 'What does tvLicznik show after 3 clicks and a rotation?'), A7_LOST, [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate']], 'tvLicznik', ['3', '4', '1'], T('Po obrocie powstaje nowy obiekt aktywności – pole licznik = 0.', 'After rotation a new activity object is created – licznik = 0.')),
        OUT(3, T('Co zapisze Logcat po uruchomieniu i jednym obrocie ekranu?', 'What does Logcat show after starting and one rotation?'), A7_LIFE, [['rotate']], 'log', ['onCreate\nonStart\nonResume\nonPause\nonStop', 'onCreate\nonStart\nonResume\nonCreate\nonStart\nonResume', 'onCreate\nonStart\nonResume\nonDestroy\nonCreate'], T('Stara aktywność: onPause, onStop, onDestroy; nowa: onCreate, onStart, onResume.', 'Old activity: onPause, onStop, onDestroy; new: onCreate, onStart, onResume.')),
        FILL(2, T('Uzupełnij metodę wywoływaną, gdy aktywność przestaje być widoczna.', 'Fill in the method called when the activity is no longer visible.'), APP({ xml: X7, kt: KACT({ create: '', methods: 'override fun __{onStop}__() {\n    super.onStop()\n    Log.d("Kapi", "«niewidoczna|hidden»")\n}' }), java: JACT({ create: '', methods: '@Override\nprotected void __{onStop}__() {\n    super.onStop();\n    Log.d("Kapi", "«niewidoczna|hidden»");\n}' }) }),
          T('onStop – aktywność nie jest już widoczna.', 'onStop – the activity is no longer visible.'), { steps: [['home'], ['log', '«niewidoczna|hidden»']] }),
        CODE(2, T('Dopisz onResume, które zapisze w Logcat (Log.d, tag „Kapi”) tekst „Wracam!”.', 'Add onResume writing “I’m back!” to Logcat (Log.d, tag “Kapi”).'), APP({ xml: X7, kt: KACT({ methods: '⟦override fun onResume() {\n    super.onResume()\n    Log.d("Kapi", "«Wracam!|I’m back!»")\n}⟧' }), java: JACT({ methods: '⟦@Override\nprotected void onResume() {\n    super.onResume();\n    Log.d("Kapi", "«Wracam!|I’m back!»");\n}⟧' }) }),
          [['log', '«Wracam!|I’m back!»'], ['home'], ['resume'], ['log', '«Wracam!|I’m back!»']], { file: KJ('MainActivity.kt', 'MainActivity.java') }),
      ],
    }),
    LES('sn-bundle', T('Zapisywanie stanu: onSaveInstanceState', 'Saving state: onSaveInstanceState'), {
      theory: T(`<p>Przed zniszczeniem aktywności (np. przy obrocie) system wywołuje <code>onSaveInstanceState(outState)</code>. Wkładasz tam wartości do <b>Bundle</b> (pary klucz–wartość), a nowa aktywność dostaje ten Bundle w <code>onCreate(savedInstanceState)</code>:</p>
${SNIP(`override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    outState.putInt("licznik", licznik)
}
// w onCreate:
if (savedInstanceState != null) {
    licznik = savedInstanceState.getInt("licznik")
}`, `@Override
protected void onSaveInstanceState(Bundle outState) {
    super.onSaveInstanceState(outState);
    outState.putInt("licznik", licznik);
}
// w onCreate:
if (savedInstanceState != null) {
    licznik = savedInstanceState.getInt("licznik");
}`)}
<p>Bundle ma metody <code>putInt/getInt</code>, <code>putString/getString</code>, <code>putBoolean/getBoolean</code>, <code>putDouble</code>… Przy pierwszym uruchomieniu <code>savedInstanceState</code> jest <b>null</b>.</p>
${TIP('Tekst wpisany w EditText z id Android zapamiętuje sam – ręcznie zapisujesz pola klasy i to, co ustawiasz z kodu.')}
${KEY('Bundle przetrwa obrót, ale NIE zamknięcie aplikacji. Do trwałego zapisu służą SharedPreferences i baza danych.')}`,
      `<p>Before destroying an activity (e.g. on rotation) the system calls <code>onSaveInstanceState(outState)</code>. You put values into a <b>Bundle</b> (key–value pairs), and the new activity receives it in <code>onCreate(savedInstanceState)</code>:</p>
${SNIP(`override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    outState.putInt("counter", counter)
}
// in onCreate:
if (savedInstanceState != null) {
    counter = savedInstanceState.getInt("counter")
}`, `@Override
protected void onSaveInstanceState(Bundle outState) {
    super.onSaveInstanceState(outState);
    outState.putInt("counter", counter);
}
// in onCreate:
if (savedInstanceState != null) {
    counter = savedInstanceState.getInt("counter");
}`)}
<p>A Bundle has <code>putInt/getInt</code>, <code>putString/getString</code>, <code>putBoolean/getBoolean</code>, <code>putDouble</code>… On the first start <code>savedInstanceState</code> is <b>null</b>.</p>
${TIP('Android remembers the text typed in an EditText that has an id by itself – you save class fields and what you set from code.')}
${KEY('A Bundle survives rotation but NOT closing the app. For permanent storage use SharedPreferences and a database.')}`),
      ex: [EX(T('Licznik odporny na obrót', 'A rotation-proof counter'), A7_SAVE, { steps: [['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '2']] })],
      tasks: [
        QZ(1, T('W której metodzie zapisujesz stan przed obrotem?', 'In which method do you save state before rotation?'), ['onSaveInstanceState', 'onCreate', 'onRotate', 'onStop'], T('Wartości trafiają do Bundle outState.', 'Values go into the outState Bundle.')),
        QZ(2, T('Ile wynosi savedInstanceState przy pierwszym uruchomieniu?', 'What is savedInstanceState on the first start?'), ['null', T('pusty Bundle', 'an empty Bundle'), '0', T('ostatni zapis', 'the last save')], T('Dlatego sprawdzamy != null.', 'That is why we check != null.')),
        QZ(2, T('Czy Bundle z onSaveInstanceState przetrwa zamknięcie aplikacji przyciskiem Wstecz?', 'Does the Bundle from onSaveInstanceState survive closing the app with Back?'), [T('nie – do tego służą SharedPreferences', 'no – use SharedPreferences for that'), T('tak, zawsze', 'yes, always'), T('tylko na tabletach', 'only on tablets'), T('tylko w Kotlinie', 'only in Kotlin')], T('Bundle chroni przed obrotem i zmianą konfiguracji.', 'A Bundle protects against rotation and configuration changes.')),
        OUT(1, T('Co pokaże tvLicznik po 2 kliknięciach i obrocie?', 'What does tvLicznik show after 2 clicks and a rotation?'), A7_SAVE, [['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate']], 'tvLicznik', ['0', '3', '1'], T('Stan zapisany w Bundle wraca po obrocie.', 'The state saved in the Bundle comes back after rotation.')),
        OUT(2, T('Co pokaże tvLicznik po: klik, obrót, klik, obrót, klik?', 'What does tvLicznik show after: click, rotate, click, rotate, click?'), A7_SAVE, [['click', 'btnPlus'], ['rotate'], ['click', 'btnPlus'], ['rotate'], ['click', 'btnPlus']], 'tvLicznik', ['1', '0', '2'], T('Licznik przetrwa każdy obrót: 1, 2, 3.', 'The counter survives every rotation: 1, 2, 3.')),
        FILL(1, T('Uzupełnij zapis licznika do Bundle.', 'Fill in saving the counter to the Bundle.'), APP({ xml: X7, kt: A7_SAVE.kt['MainActivity.kt'].replace('outState.putInt(', 'outState.__{putInt}__('), java: A7_SAVE.java['MainActivity.java'].replace('outState.putInt(', 'outState.__{putInt}__(') }),
          T('putInt zapisuje liczbę całkowitą pod kluczem.', 'putInt stores an integer under a key.'), { steps: [['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '1']] }),
        FILL(2, T('Uzupełnij klucz odczytu – musi być taki sam jak przy zapisie.', 'Fill in the reading key – it must match the saving key.'), APP({ xml: X7, kt: A7_SAVE.kt['MainActivity.kt'].replace('savedInstanceState.getInt("licznik")', 'savedInstanceState.getInt(__{"licznik"}__)'), java: A7_SAVE.java['MainActivity.java'].replace('savedInstanceState.getInt("licznik")', 'savedInstanceState.getInt(__{"licznik"}__)') }),
          T('Inny klucz = brak wartości (0).', 'A different key = no value (0).'), { steps: [['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '2']] }),
        BUG(2, T('Kliknij linię z błędem: po obrocie licznik się zeruje, mimo zapisu w Bundle.', 'Click the buggy line: after rotation the counter resets despite saving to the Bundle.'), A7_SAVE,
          { kt: ['    licznik = savedInstanceState.getInt("licznik")', '    val licznik = savedInstanceState.getInt("licznik")'], java: ['    licznik = savedInstanceState.getInt("licznik");', '    int licznik = savedInstanceState.getInt("licznik");'] }, T('Deklaracja tworzy nową zmienną lokalną – pole klasy zostaje 0.', 'The declaration creates a new local variable – the class field stays 0.'), { steps: [['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '1']] }),
        BUG(3, T('Kliknij linię z błędem: po obrocie ekranu licznik zawsze pokazuje 0.', 'Click the buggy line: after rotation the counter always shows 0.'), A7_SAVE,
          { kt: ['if (savedInstanceState != null) {', 'if (savedInstanceState == null) {'], java: ['if (savedInstanceState != null) {', 'if (savedInstanceState == null) {'] }, T('Odczyt ma się wykonać, gdy Bundle istnieje (po obrocie), czyli != null.', 'Reading must happen when the Bundle exists (after rotation), i.e. != null.'), { steps: [['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '1']] }),
        CODE(2, T('Dopisz zapis i odczyt licznika tak, by przetrwał obrót ekranu.', 'Add saving and restoring the counter so it survives rotation.'), APP({ xml: X7,
          kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\n⟦if (savedInstanceState != null) licznik = savedInstanceState.getInt("licznik")⟧\ntvLicznik.text = licznik.toString()\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n    licznik++\n    tvLicznik.text = licznik.toString()\n}`, methods: '⟦override fun onSaveInstanceState(outState: Bundle) {\n    super.onSaveInstanceState(outState)\n    outState.putInt("licznik", licznik)\n}⟧' }),
          java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);\n⟦if (savedInstanceState != null) licznik = savedInstanceState.getInt("licznik");⟧\ntvLicznik.setText(String.valueOf(licznik));\nButton btnPlus = findViewById(R.id.btnPlus);\nbtnPlus.setOnClickListener(v -> {\n    licznik++;\n    tvLicznik.setText(String.valueOf(licznik));\n});`, methods: '⟦@Override\nprotected void onSaveInstanceState(Bundle outState) {\n    super.onSaveInstanceState(outState);\n    outState.putInt("licznik", licznik);\n}⟧' }) }),
          [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '3'], ['click', 'btnPlus'], ['text', 'tvLicznik', '4']]),
      ],
    }),
    LES('sn-viewmodel', T('ViewModel', 'ViewModel'), {
      theory: T(`<p><b>ViewModel</b> to obiekt na dane ekranu, który <b>przeżywa obrót</b> – system oddaje nowej aktywności ten sam obiekt. Nie trzeba niczego zapisywać ręcznie:</p>
${SNIP(`class LicznikVM : ViewModel() {
    var licznik = 0
}
// w aktywności (pole klasy):
private val vm: LicznikVM by viewModels()
// użycie:
vm.licznik++
tvLicznik.text = vm.licznik.toString()`, `public class LicznikVM extends ViewModel {
    int licznik = 0;
}
// w aktywności:
vm = new ViewModelProvider(this).get(LicznikVM.class);
// użycie:
vm.licznik++;
tvLicznik.setText(String.valueOf(vm.licznik));`)}
${TABLE(['', 'Bundle', 'ViewModel', 'SharedPreferences'], [[T('obrót ekranu', 'rotation'), '✔', '✔', '✔'], [T('zamknięcie aplikacji', 'closing the app'), '✘', '✘', '✔'], [T('duże dane', 'large data'), '✘', '✔', T('tylko proste wartości', 'simple values only')]])}`,
      `<p>A <b>ViewModel</b> is an object for screen data that <b>survives rotation</b> – the system hands the same object to the new activity. Nothing has to be saved by hand:</p>
${SNIP(`class CounterVM : ViewModel() {
    var counter = 0
}
// in the activity (class field):
private val vm: CounterVM by viewModels()
// usage:
vm.counter++
tvCounter.text = vm.counter.toString()`, `public class CounterVM extends ViewModel {
    int counter = 0;
}
// in the activity:
vm = new ViewModelProvider(this).get(CounterVM.class);
// usage:
vm.counter++;
tvCounter.setText(String.valueOf(vm.counter));`)}
${TABLE(['', 'Bundle', 'ViewModel', 'SharedPreferences'], [['rotation', '✔', '✔', '✔'], ['closing the app', '✘', '✘', '✔'], ['large data', '✘', '✔', 'simple values only']])}`),
      ex: [EX(T('Licznik w ViewModelu', 'A counter in a ViewModel'), A7_VM, { steps: [['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '2']] })],
      tasks: [
        QZ(1, T('Po jakiej klasie dziedziczy ViewModel ekranu?', 'Which class does a screen ViewModel extend?'), ['ViewModel', 'Activity', 'Bundle', 'View'], T('Klasa ViewModel z biblioteki androidx.lifecycle.', 'The ViewModel class from androidx.lifecycle.')),
        QZ(2, T('Czy dane w ViewModelu przetrwają obrót ekranu?', 'Does ViewModel data survive rotation?'), [T('tak', 'yes'), T('nie', 'no'), T('tylko liczby', 'only numbers'), T('tylko w Javie', 'only in Java')], T('Ten sam obiekt trafia do nowej aktywności.', 'The same object goes to the new activity.')),
        QZ(2, T('Gdzie zapiszesz ustawienie, które ma przetrwać wyłączenie telefonu?', 'Where do you store a setting that must survive switching the phone off?'), ['SharedPreferences', 'ViewModel', 'Bundle', T('pole klasy', 'a class field')], T('SharedPreferences zapisują dane w pliku.', 'SharedPreferences write the data to a file.')),
        OUT(1, T('Co pokaże tvLicznik po 4 kliknięciach i dwóch obrotach?', 'What does tvLicznik show after 4 clicks and two rotations?'), A7_VM, [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['rotate']], 'tvLicznik', ['0', '2', '6'], T('ViewModel przeżywa obroty.', 'The ViewModel survives rotations.')),
        FILL(2, KJ(T('Uzupełnij delegat tworzący ViewModel.', 'Fill in the delegate creating the ViewModel.'), T('Uzupełnij klasę, która dostarcza ViewModel.', 'Fill in the class that provides the ViewModel.')), APP({ xml: X7, kt: A7_VM.kt['MainActivity.kt'].replace('by viewModels()', 'by __{viewModels}__()'), java: A7_VM.java['MainActivity.java'].replace('new ViewModelProvider(this)', 'new __{ViewModelProvider}__(this)'), ktFiles: { 'LicznikVM.kt': A7_VM.kt['LicznikVM.kt'] }, javaFiles: { 'LicznikVM.java': A7_VM.java['LicznikVM.java'] } }),
          T('To on pilnuje, by po obrocie dostać ten sam obiekt.', 'It ensures the same object is returned after rotation.'), { steps: [['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '1']] }),
        CODE(3, T('Przenieś licznik do ViewModelu: dopisz pole licznik w klasie LicznikVM.', 'Move the counter to the ViewModel: add the licznik field to LicznikVM.'), APP({ xml: X7, kt: A7_VM.kt['MainActivity.kt'], java: A7_VM.java['MainActivity.java'], ktFiles: { 'LicznikVM.kt': fileK('class LicznikVM : ViewModel() {\n⟦    var licznik = 0⟧\n}') }, javaFiles: { 'LicznikVM.java': fileJ('public class LicznikVM extends ViewModel {\n⟦    int licznik = 0;⟧\n}') } }),
          [['click', 'btnPlus'], ['click', 'btnPlus'], ['rotate'], ['text', 'tvLicznik', '2']], { file: KJ('LicznikVM.kt', 'LicznikVM.java') }),
      ],
    }),
    LES('sn-prefs', T('SharedPreferences: ustawienia użytkownika', 'SharedPreferences: user settings'), {
      theory: T(`<p><b>SharedPreferences</b> zapisują proste wartości (liczby, napisy, true/false) w pliku aplikacji. Przetrwają zamknięcie aplikacji i restart telefonu – idealne na ustawienia, nick, najlepszy wynik:</p>
${SNIP(`val prefs = getSharedPreferences("ustawienia", MODE_PRIVATE)
// zapis:
prefs.edit().putString("nick", "Kapi").apply()
prefs.edit().putInt("rekord", 120).putBoolean("ciemny", true).apply()
// odczyt (z wartością domyślną):
val nick = prefs.getString("nick", "(brak)")
val rekord = prefs.getInt("rekord", 0)`, `SharedPreferences prefs = getSharedPreferences("ustawienia", MODE_PRIVATE);
// zapis:
prefs.edit().putString("nick", "Kapi").apply();
prefs.edit().putInt("rekord", 120).putBoolean("ciemny", true).apply();
// odczyt (z wartością domyślną):
String nick = prefs.getString("nick", "(brak)");
int rekord = prefs.getInt("rekord", 0);`)}
${KEY('Zmiany zapisuje dopiero apply() (w tle) albo commit() (od razu, zwraca true/false). Bez nich edit() nic nie zmieni.')}
${TIP('MODE_PRIVATE oznacza, że plik widzi tylko Twoja aplikacja (piaskownica).')}`,
      `<p><b>SharedPreferences</b> store simple values (numbers, strings, true/false) in an app file. They survive closing the app and rebooting the phone – perfect for settings, a nickname, the best score:</p>
${SNIP(`val prefs = getSharedPreferences("settings", MODE_PRIVATE)
// save:
prefs.edit().putString("nick", "Kapi").apply()
prefs.edit().putInt("record", 120).putBoolean("dark", true).apply()
// read (with a default value):
val nick = prefs.getString("nick", "(none)")
val record = prefs.getInt("record", 0)`, `SharedPreferences prefs = getSharedPreferences("settings", MODE_PRIVATE);
// save:
prefs.edit().putString("nick", "Kapi").apply();
prefs.edit().putInt("record", 120).putBoolean("dark", true).apply();
// read (with a default value):
String nick = prefs.getString("nick", "(none)");
int record = prefs.getInt("record", 0);`)}
${KEY('Changes are saved only by apply() (in the background) or commit() (immediately, returns true/false). Without them edit() changes nothing.')}
${TIP('MODE_PRIVATE means only your app sees the file (the sandbox).')}`),
      ex: [EX(T('Nick i licznik uruchomień', 'A nickname and a launch counter'), A7_PREF, { cap: T('Zapisz nick, a potem uruchom aplikację ponownie.', 'Save a nickname, then restart the app.'), steps: [['type', 'etNick', 'Kapi'], ['click', 'btnZapisz'], ['restart'], ['text', 'tvNick', 'Kapi'], ['text', 'tvUruchomienia', '«Uruchomienia|Launches»: 2']] })],
      tasks: [
        QZ(1, T('Która metoda zapisuje zmiany w SharedPreferences w tle?', 'Which method saves SharedPreferences changes in the background?'), ['apply()', 'save()', 'store()', 'flush()'], T('apply() działa asynchronicznie, commit() – od razu.', 'apply() works asynchronously, commit() – immediately.')),
        QZ(1, T('Jakie dane nadają się do SharedPreferences?', 'Which data suits SharedPreferences?'), [T('proste ustawienia: nick, rekord, tryb ciemny', 'simple settings: nick, record, dark mode'), T('tysiące rekordów z wyszukiwaniem', 'thousands of searchable records'), T('filmy', 'videos'), T('zdjęcia', 'photos')], T('Do dużych, uporządkowanych danych służy baza SQLite.', 'For large, structured data use SQLite.')),
        QZ(2, T('Co zwróci prefs.getInt("rekord", 0), gdy nic nie zapisano?', 'What does prefs.getInt("record", 0) return when nothing was saved?'), ['0', 'null', '-1', T('wyjątek', 'an exception')], T('Drugi argument to wartość domyślna.', 'The second argument is the default.')),
        QZ(3, T('Co oznacza MODE_PRIVATE?', 'What does MODE_PRIVATE mean?'), [T('plik preferencji jest dostępny tylko dla tej aplikacji', 'the preferences file is only accessible to this app'), T('dane są szyfrowane hasłem', 'the data is password-encrypted'), T('dane nie są zapisywane', 'the data is not saved'), T('tylko odczyt', 'read only')], T('To domyślny i zalecany tryb.', 'It is the default and recommended mode.')),
        OUT(1, T('Co pokaże tvUruchomienia po dwóch ponownych uruchomieniach aplikacji?', 'What does tvUruchomienia show after restarting the app twice?'), A7_PREF, [['restart'], ['restart']], 'tvUruchomienia', ['«Uruchomienia|Launches»: 1', '«Uruchomienia|Launches»: 2', '«Uruchomienia|Launches»: 0'], T('Każde uruchomienie dodaje 1: pierwsze + dwa ponowne = 3.', 'Each start adds 1: the first + two restarts = 3.')),
        OUT(2, T('Co pokaże tvNick po zapisaniu „Ola”, wpisaniu „Ela” (bez zapisu) i ponownym uruchomieniu?', 'What does tvNick show after saving “Ola”, typing “Ela” (without saving) and restarting?'), A7_PREF, [['type', 'etNick', 'Ola'], ['click', 'btnZapisz'], ['type', 'etNick', 'Ela'], ['restart']], 'tvNick', ['Ela', '«(brak)|(none)»', 'OlaEla'], T('Zapisany jest tylko nick „Ola”.', 'Only the nickname “Ola” was saved.')),
        FILL(1, T('Uzupełnij zatwierdzenie zapisu nicku.', 'Fill in committing the nickname save.'), APP({ xml: X7_PREF, kt: A7_PREF.kt['MainActivity.kt'].replace('prefs.edit().putString("nick", nick).apply()', 'prefs.edit().putString("nick", nick).__{apply|||commit}__()'), java: A7_PREF.java['MainActivity.java'].replace('prefs.edit().putString("nick", nick).apply();', 'prefs.edit().putString("nick", nick).__{apply|||commit}__();') }),
          T('Bez apply() / commit() nic nie trafi do pliku.', 'Without apply() / commit() nothing reaches the file.'), { steps: [['type', 'etNick', 'Kapi'], ['click', 'btnZapisz'], ['restart'], ['text', 'tvNick', 'Kapi']] }),
        BUG(2, T('Kliknij linię z błędem: po ponownym uruchomieniu nick znika.', 'Click the buggy line: the nickname disappears after restart.'), A7_PREF,
          { kt: ['    prefs.edit().putString("nick", nick).apply()', '    prefs.edit().putString("nick", nick)'], java: ['    prefs.edit().putString("nick", nick).apply();', '    prefs.edit().putString("nick", nick);'] }, T('edit() bez apply() nie zapisuje zmian.', 'edit() without apply() does not save.'), { steps: [['type', 'etNick', 'Kapi'], ['click', 'btnZapisz'], ['restart'], ['text', 'tvNick', 'Kapi']] }),
        BUG(3, T('Kliknij linię z błędem: licznik uruchomień zawsze pokazuje 1.', 'Click the buggy line: the launch counter always shows 1.'), A7_PREF,
          { kt: ['prefs.edit().putInt("uruchomienia", uruchomienia).apply()', 'prefs.edit().putInt("uruchomienie", uruchomienia).apply()'], java: ['prefs.edit().putInt("uruchomienia", uruchomienia).apply();', 'prefs.edit().putInt("uruchomienie", uruchomienia).apply();'] }, T('Zapis i odczyt używają różnych kluczy.', 'Saving and reading use different keys.'), { steps: [['restart'], ['text', 'tvUruchomienia', '«Uruchomienia|Launches»: 2']] }),
        CODE(2, T('Po kliknięciu ZAPISZ zapisz nick z etNick pod kluczem „nick”; przy starcie pokaż zapisany nick w tvNick (domyślnie pusty tekst).', 'On SAVE store etNick’s text under “nick”; at start show the saved nick in tvNick (default: empty text).'), APP({ xml: X7_PREF,
          kt: KACT({ create: `val prefs = getSharedPreferences("ustawienia", MODE_PRIVATE)\nval tvNick = findViewById<TextView>(R.id.tvNick)\nval etNick = findViewById<EditText>(R.id.etNick)\n⟦tvNick.text = prefs.getString("nick", "")\nfindViewById<Button>(R.id.btnZapisz).setOnClickListener {\n    prefs.edit().putString("nick", etNick.text.toString()).apply()\n}⟧` }),
          java: JACT({ create: `SharedPreferences prefs = getSharedPreferences("ustawienia", MODE_PRIVATE);\nTextView tvNick = findViewById(R.id.tvNick);\nEditText etNick = findViewById(R.id.etNick);\n⟦tvNick.setText(prefs.getString("nick", ""));\nButton btnZapisz = findViewById(R.id.btnZapisz);\nbtnZapisz.setOnClickListener(v -> {\n    prefs.edit().putString("nick", etNick.getText().toString()).apply();\n});⟧` }) }),
          [['type', 'etNick', 'Bombel'], ['click', 'btnZapisz'], ['pref', 'nick', 'Bombel'], ['restart'], ['text', 'tvNick', 'Bombel']]),
        CODE(3, T('Licznik z przyciskiem +1 ma pamiętać wartość po zamknięciu aplikacji: zapisuj ją w SharedPreferences (klucz „licznik”) po każdym kliknięciu i wczytuj przy starcie.', 'The +1 counter must remember its value after closing the app: save it in SharedPreferences (key “licznik”) after each click and load it at start.'), APP({ xml: X7,
          kt: KACT({ fields: 'private var licznik = 0', create: `val prefs = getSharedPreferences("ustawienia", MODE_PRIVATE)\nval tvLicznik = findViewById<TextView>(R.id.tvLicznik)\n⟦licznik = prefs.getInt("licznik", 0)\ntvLicznik.text = licznik.toString()\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n    licznik++\n    tvLicznik.text = licznik.toString()\n    prefs.edit().putInt("licznik", licznik).apply()\n}⟧` }),
          java: JACT({ fields: 'private int licznik = 0;', create: `SharedPreferences prefs = getSharedPreferences("ustawienia", MODE_PRIVATE);\nTextView tvLicznik = findViewById(R.id.tvLicznik);\n⟦licznik = prefs.getInt("licznik", 0);\ntvLicznik.setText(String.valueOf(licznik));\nButton btnPlus = findViewById(R.id.btnPlus);\nbtnPlus.setOnClickListener(v -> {\n    licznik++;\n    tvLicznik.setText(String.valueOf(licznik));\n    prefs.edit().putInt("licznik", licznik).apply();\n});⟧` }) }),
          [['click', 'btnPlus'], ['click', 'btnPlus'], ['restart'], ['text', 'tvLicznik', '2'], ['click', 'btnPlus'], ['restart'], ['text', 'tvLicznik', '3']]),
      ],
    }),
  ],
});
