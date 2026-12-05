// Dział 15: Dostosowanie aplikacji do platformy mobilnej
DICT_ADD({ DrugaActivity: 'SecondActivity', activity_druga: 'activity_second', btnDalej: 'btnNext', btnWroc: 'btnBack', tvOdebrane: 'tvReceived', btnZadzwon: 'btnCall', btnStrona: 'btnWeb', btnUdostepnij: 'btnShare', btnPowiadom: 'btnNotify', btnData: 'btnDate', btnGodzina: 'btnTime', tvData: 'tvDate', tvGodzina: 'tvTime', KANAL: 'CHANNEL', kanal: 'channel', menedzer: 'manager', powiadomienie: 'notification', kal: 'cal', rok: 'year', miesiac: 'month', dzien: 'day', godzina: 'hour', minuta: 'minute', dniTygodnia: 'weekdays', utworzKanal: 'createChannel', przypomnij: 'remind' });
const X15_A = COL([V('EditText', { id: 'etImie', w: 'm', hint: '«Imię|Name»' }), V('Button', { id: 'btnDalej', text: '«DALEJ|NEXT»' }), V('TextView', { id: 'tvWynik', text: '' })]);
const X15_B = COL([V('TextView', { id: 'tvOdebrane', text: '', textSize: '22sp' }), V('Button', { id: 'btnWroc', text: '«WRÓĆ|BACK»' })]);
const SECOND = (kt, java) => ({ kt: KACT({ name: 'DrugaActivity', layout: 'activity_druga', create: kt }), java: JACT({ name: 'DrugaActivity', layout: 'activity_druga', create: java }) });
const S15_K = `val imie = intent.getStringExtra("imie")\nfindViewById<TextView>(R.id.tvOdebrane).text = "«Cześć|Hi», $imie!"\nfindViewById<Button>(R.id.btnWroc).setOnClickListener { finish() }`;
const S15_J = `String imie = getIntent().getStringExtra("imie");\nTextView tvOdebrane = findViewById(R.id.tvOdebrane);\ntvOdebrane.setText("«Cześć|Hi», " + imie + "!");\nButton btnWroc = findViewById(R.id.btnWroc);\nbtnWroc.setOnClickListener(v -> finish());`;
const M15_K = `val etImie = findViewById<EditText>(R.id.etImie)\nfindViewById<Button>(R.id.btnDalej).setOnClickListener {\n    val intent = Intent(this, DrugaActivity::class.java)\n    intent.putExtra("imie", etImie.text.toString())\n    startActivity(intent)\n}`;
const M15_J = `EditText etImie = findViewById(R.id.etImie);\nButton btnDalej = findViewById(R.id.btnDalej);\nbtnDalej.setOnClickListener(v -> {\n    Intent intent = new Intent(this, DrugaActivity.class);\n    intent.putExtra("imie", etImie.getText().toString());\n    startActivity(intent);\n});`;
const A15 = (mk, mj, sk, sj) => { const s = SECOND(sk || S15_K, sj || S15_J); return APP({ xml: X15_A, files: { 'activity_druga.xml': X15_B }, kt: KACT({ create: mk || M15_K }), java: JACT({ create: mj || M15_J }), ktFiles: { 'DrugaActivity.kt': s.kt }, javaFiles: { 'DrugaActivity.java': s.java } }); };
// intencje systemowe
const X15_SYS = COL([V('Button', { id: 'btnZadzwon', text: '«ZADZWOŃ|CALL»' }), V('Button', { id: 'btnStrona', text: '«STRONA WWW|WEBSITE»' }), V('Button', { id: 'btnUdostepnij', text: '«UDOSTĘPNIJ|SHARE»' })]);
const SYS_K = `findViewById<Button>(R.id.btnZadzwon).setOnClickListener {
    startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:123456789")))
}
findViewById<Button>(R.id.btnStrona).setOnClickListener {
    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://cke.gov.pl")))
}
findViewById<Button>(R.id.btnUdostepnij).setOnClickListener {
    val intent = Intent(Intent.ACTION_SEND)
    intent.type = "text/plain"
    intent.putExtra(Intent.EXTRA_TEXT, "«Uczę się Androida w KapiPaście!|I am learning Android in KapiPasta!»")
    startActivity(Intent.createChooser(intent, "«Udostępnij|Share»"))
}`;
const SYS_J = `Button btnZadzwon = findViewById(R.id.btnZadzwon);
btnZadzwon.setOnClickListener(v -> startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:123456789"))));
Button btnStrona = findViewById(R.id.btnStrona);
btnStrona.setOnClickListener(v -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://cke.gov.pl"))));
Button btnUdostepnij = findViewById(R.id.btnUdostepnij);
btnUdostepnij.setOnClickListener(v -> {
    Intent intent = new Intent(Intent.ACTION_SEND);
    intent.setType("text/plain");
    intent.putExtra(Intent.EXTRA_TEXT, "«Uczę się Androida w KapiPaście!|I am learning Android in KapiPasta!»");
    startActivity(Intent.createChooser(intent, "«Udostępnij|Share»"));
});`;
const A15_SYS = APP({ xml: X15_SYS, kt: KACT({ create: SYS_K }), java: JACT({ create: SYS_J }) });
// powiadomienia
const X15_N = COL([V('Button', { id: 'btnPowiadom', text: '«PRZYPOMNIJ|REMIND ME»' }), V('TextView', { id: 'tvWynik', text: '' })]);
const N_K = (o) => KACT({ create: `${(o && o.noChannel) ? '' : 'utworzKanal()\n'}findViewById<Button>(R.id.btnPowiadom).setOnClickListener {
    val powiadomienie = NotificationCompat.Builder(this, "kapi")
        .setSmallIcon(R.drawable.ic_launcher_foreground)
        .setContentTitle("«Przypomnienie|Reminder»")
        .setContentText("«Czas na naukę Androida!|Time to study Android!»")
        .setPriority(NotificationCompat.PRIORITY_DEFAULT)
        .build()
    val menedzer = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    menedzer.notify(1, powiadomienie)
}`, methods: `private fun utworzKanal() {
    val kanal = NotificationChannel("kapi", "«Przypomnienia|Reminders»", NotificationManager.IMPORTANCE_DEFAULT)
    val menedzer = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    menedzer.createNotificationChannel(kanal)
}` });
const N_J = (o) => JACT({ create: `${(o && o.noChannel) ? '' : 'utworzKanal();\n'}Button btnPowiadom = findViewById(R.id.btnPowiadom);
btnPowiadom.setOnClickListener(v -> {
    Notification powiadomienie = new NotificationCompat.Builder(this, "kapi")
        .setSmallIcon(R.drawable.ic_launcher_foreground)
        .setContentTitle("«Przypomnienie|Reminder»")
        .setContentText("«Czas na naukę Androida!|Time to study Android!»")
        .setPriority(NotificationCompat.PRIORITY_DEFAULT)
        .build();
    NotificationManager menedzer = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
    menedzer.notify(1, powiadomienie);
});`, methods: `private void utworzKanal() {
    NotificationChannel kanal = new NotificationChannel("kapi", "«Przypomnienia|Reminders»", NotificationManager.IMPORTANCE_DEFAULT);
    NotificationManager menedzer = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
    menedzer.createNotificationChannel(kanal);
}` });
const A15_N = APP({ xml: X15_N, kt: N_K(), java: N_J() });
// data i czas
const X15_D = COL([V('Button', { id: 'btnData', text: '«WYBIERZ DATĘ|PICK A DATE»' }), V('TextView', { id: 'tvData', text: '', textSize: '20sp' }), V('Button', { id: 'btnGodzina', text: '«WYBIERZ GODZINĘ|PICK A TIME»' }), V('TextView', { id: 'tvGodzina', text: '', textSize: '20sp' }), V('TextView', { id: 'tvWynik', text: '' })]);
const D_K = `val kal = Calendar.getInstance()
val tvData = findViewById<TextView>(R.id.tvData)
val tvGodzina = findViewById<TextView>(R.id.tvGodzina)
findViewById<Button>(R.id.btnData).setOnClickListener {
    DatePickerDialog(this, { view, rok, miesiac, dzien ->
        tvData.text = "$dzien.\${miesiac + 1}.$rok"
    }, kal.get(Calendar.YEAR), kal.get(Calendar.MONTH), kal.get(Calendar.DAY_OF_MONTH)).show()
}
findViewById<Button>(R.id.btnGodzina).setOnClickListener {
    TimePickerDialog(this, { view, godzina, minuta ->
        tvGodzina.text = String.format("%02d:%02d", godzina, minuta)
    }, kal.get(Calendar.HOUR_OF_DAY), kal.get(Calendar.MINUTE), true).show()
}`;
const D_J = `Calendar kal = Calendar.getInstance();
TextView tvData = findViewById(R.id.tvData);
TextView tvGodzina = findViewById(R.id.tvGodzina);
Button btnData = findViewById(R.id.btnData);
btnData.setOnClickListener(v -> {
    new DatePickerDialog(this, (view, rok, miesiac, dzien) -> {
        tvData.setText(dzien + "." + (miesiac + 1) + "." + rok);
    }, kal.get(Calendar.YEAR), kal.get(Calendar.MONTH), kal.get(Calendar.DAY_OF_MONTH)).show();
});
Button btnGodzina = findViewById(R.id.btnGodzina);
btnGodzina.setOnClickListener(v -> {
    new TimePickerDialog(this, (view, godzina, minuta) -> {
        tvGodzina.setText(String.format("%02d:%02d", godzina, minuta));
    }, kal.get(Calendar.HOUR_OF_DAY), kal.get(Calendar.MINUTE), true).show();
});`;
const A15_D = (k, j) => APP({ xml: X15_D, kt: KACT({ create: k || D_K }), java: JACT({ create: j || D_J }) });
const CAL_K = (body) => `val kal = Calendar.getInstance()\n${body}`;
DICT_ADD({ view: 'view', intent: 'intent' });
CH({
  id: 'platforma', icon: { neutral: '📲', robot: '📲', mechanik: '📲', profesor: '📲' },
  name: { neutral: T('Aplikacja na platformie mobilnej', 'The app on the mobile platform'), robot: T('Robot współpracuje z telefonem', 'The robot works with the phone'), mechanik: T('Pojazd w systemie', 'The vehicle in the system'), profesor: T('Integracja z systemem Android', 'Integration with the Android system') },
  topic: T('wiele aktywności, intencje jawne i dodatki (extras), stos aktywności i przycisk Wstecz, intencje systemowe (telefon, WWW, udostępnianie), powiadomienia i kanały, data i czas: Calendar, DatePickerDialog, TimePickerDialog', 'multiple activities, explicit intents and extras, the activity back stack and the Back button, system intents (phone, web, share), notifications and channels, date and time: Calendar, DatePickerDialog, TimePickerDialog'),
  ek: ['2.6', '2.7', '2.10'],
  lessons: [
    LES('pl-ekrany', T('Wiele ekranów: Intent', 'Multiple screens: Intent'), {
      theory: T(`<p>Każdy ekran to osobna aktywność (klasa + układ + wpis w manifeście). Przechodzisz między nimi <b>intencją jawną</b> – wskazujesz klasę docelową – i możesz przekazać dane jako <b>dodatki</b> (extras):</p>
${SNIP(`// MainActivity
val intent = Intent(this, DrugaActivity::class.java)
intent.putExtra("imie", etImie.text.toString())
startActivity(intent)

// DrugaActivity – onCreate
val imie = intent.getStringExtra("imie")          // null, gdy brak
val wiek = intent.getIntExtra("wiek", 0)          // 0 – wartość domyślna
finish()                                          // zamknij i wróć`, `// MainActivity
Intent intent = new Intent(this, DrugaActivity.class);
intent.putExtra("imie", etImie.getText().toString());
startActivity(intent);

// DrugaActivity – onCreate
String imie = getIntent().getStringExtra("imie"); // null, gdy brak
int wiek = getIntent().getIntExtra("wiek", 0);    // 0 – wartość domyślna
finish();                                         // zamknij i wróć`)}
${XML(`<activity android:name=".DrugaActivity" />   <!-- w AndroidManifest.xml -->`)}
<p>Aktywności tworzą <b>stos</b>: nowa przykrywa poprzednią, a przycisk <b>Wstecz</b> (albo <code>finish()</code>) zdejmuje ją ze stosu i pokazuje poprzednią.</p>
${WARN('Aktywność niewpisana do manifestu = awaria ActivityNotFoundException. Android Studio (New → Activity) dopisuje ją automatycznie.')}`,
      `<p>Each screen is a separate activity (a class + a layout + a manifest entry). You move between them with an <b>explicit intent</b> – naming the target class – and you can pass data as <b>extras</b>:</p>
${SNIP(`// MainActivity
val intent = Intent(this, SecondActivity::class.java)
intent.putExtra("name", etName.text.toString())
startActivity(intent)

// SecondActivity – onCreate
val name = intent.getStringExtra("name")          // null when missing
val age = intent.getIntExtra("age", 0)            // 0 – the default
finish()                                          // close and go back`, `// MainActivity
Intent intent = new Intent(this, SecondActivity.class);
intent.putExtra("name", etName.getText().toString());
startActivity(intent);

// SecondActivity – onCreate
String name = getIntent().getStringExtra("name"); // null when missing
int age = getIntent().getIntExtra("age", 0);      // 0 – the default
finish();                                         // close and go back`)}
${XML(`<activity android:name=".SecondActivity" />   <!-- in AndroidManifest.xml -->`)}
<p>Activities form a <b>stack</b>: a new one covers the previous one, and the <b>Back</b> button (or <code>finish()</code>) pops it and shows the previous one.</p>
${WARN('An activity missing from the manifest = an ActivityNotFoundException crash. Android Studio (New → Activity) adds it automatically.')}`),
      ex: [EX(T('Przekazanie imienia na drugi ekran', 'Passing a name to the second screen'), A15(), { steps: [['type', 'etImie', 'Kapi'], ['click', 'btnDalej'], ['activity', 'DrugaActivity'], ['text', 'tvOdebrane', '«Cześć|Hi», Kapi!']] })],
      tasks: [
        QZ(1, T('Którą metodą uruchamiasz nową aktywność?', 'Which method starts a new activity?'), ['startActivity(intent)', 'setContentView(intent)', 'openActivity()', 'Intent.run()'], T('Intent mówi, co uruchomić.', 'The intent says what to start.')),
        QZ(1, T('Jak przekażesz tekst do drugiej aktywności?', 'How do you pass a text to the second activity?'), ['intent.putExtra("imie", tekst)', 'intent.setText(tekst)', 'startActivity(tekst)', 'Bundle.send(tekst)'], T('Odbiór: getStringExtra("imie").', 'Receiving: getStringExtra("imie").')),
        QZ(2, T('Co robi finish() w aktywności?', 'What does finish() do in an activity?'), [T('zamyka ją i wraca do poprzedniej na stosie', 'closes it and returns to the previous one on the stack'), T('zamyka całą aplikację zawsze', 'always closes the whole app'), T('kończy onCreate', 'ends onCreate'), T('czyści pola', 'clears the fields')], T('Działa jak przycisk Wstecz.', 'It works like the Back button.')),
        QZ(2, T('Co się stanie, jeśli DrugaActivity nie ma wpisu w manifeście?', 'What happens if DrugaActivity is missing from the manifest?'), [T('awaria ActivityNotFoundException przy startActivity', 'an ActivityNotFoundException crash at startActivity'), T('nic', 'nothing'), T('błąd kompilacji', 'a compile error'), T('ekran będzie pusty', 'the screen will be empty')], T('Każda aktywność musi być w &lt;application&gt; w manifeście.', 'Every activity must be in &lt;application&gt; in the manifest.')),
        QZ(3, T('Co zwróci getIntExtra("wiek", -1), gdy nadawca nie dodał dodatku wiek?', 'What does getIntExtra("age", -1) return when the sender added no age extra?'), ['-1', '0', 'null', T('wyjątek', 'an exception')], T('Drugi argument to wartość domyślna.', 'The second argument is the default.')),
        OUT(1, T('Co pokaże tvOdebrane po wpisaniu „Ola” i kliknięciu DALEJ?', 'What does tvOdebrane show after typing “Ola” and clicking NEXT?'), A15(), [['type', 'etImie', 'Ola'], ['click', 'btnDalej']], 'tvOdebrane', ['Ola', '«Cześć|Hi», null!', '«Cześć|Hi», $imie!'], T('Druga aktywność odczytuje dodatek imie.', 'The second activity reads the imie extra.')),
        OUT(2, T('Która aktywność jest na ekranie po: DALEJ, WRÓĆ, DALEJ, Wstecz?', 'Which activity is on screen after: NEXT, BACK, NEXT, Back?'), A15(), [['click', 'btnDalej'], ['click', 'btnWroc'], ['click', 'btnDalej'], ['back']], 'activity', ['DrugaActivity', T('żadna', 'none'), 'SettingsActivity'], T('finish() i Wstecz zdejmują drugą aktywność ze stosu.', 'finish() and Back both pop the second activity.')),
        FILL(1, T('Uzupełnij uruchomienie drugiej aktywności.', 'Fill in starting the second activity.'), A15(M15_K.replace('    startActivity(intent)', '    __{startActivity}__(intent)'), M15_J.replace('    startActivity(intent);', '    __{startActivity}__(intent);')),
          T('startActivity(intent).', 'startActivity(intent).'), { steps: [['click', 'btnDalej'], ['activity', 'DrugaActivity']] }),
        FILL(2, T('Uzupełnij odczyt przekazanego tekstu.', 'Fill in reading the passed text.'), A15(null, null, S15_K.replace('intent.getStringExtra("imie")', 'intent.__{getStringExtra}__("imie")'), S15_J.replace('getIntent().getStringExtra("imie")', 'getIntent().__{getStringExtra}__("imie")')),
          T('Typ metody odpowiada typowi dodatku.', 'The method type matches the extra type.'), { steps: [['type', 'etImie', 'Bombel'], ['click', 'btnDalej'], ['text', 'tvOdebrane', '«Cześć|Hi», Bombel!']] }),
        BUG(2, T('Kliknij linię z błędem: drugi ekran pokazuje „Cześć, null!”.', 'Click the buggy line: the second screen shows “Hi, null!”.'), A15(),
          { kt: ['    intent.putExtra("imie", etImie.text.toString())', '    intent.putExtra("Imie", etImie.text.toString())'], java: ['    intent.putExtra("imie", etImie.getText().toString());', '    intent.putExtra("Imie", etImie.getText().toString());'] }, T('Klucze dodatków rozróżniają wielkość liter – nadawca i odbiorca muszą użyć tego samego.', 'Extra keys are case-sensitive – the sender and the receiver must use the same one.'), { steps: [['type', 'etImie', 'Kapi'], ['click', 'btnDalej'], ['text', 'tvOdebrane', '«Cześć|Hi», Kapi!']] }),
        CODE(2, T('Przycisk WRÓĆ w DrugaActivity ma zamknąć ekran (finish).', 'The BACK button in DrugaActivity must close the screen (finish).'), A15(null, null, `val imie = intent.getStringExtra("imie")\nfindViewById<TextView>(R.id.tvOdebrane).text = "«Cześć|Hi», $imie!"\nfindViewById<Button>(R.id.btnWroc).setOnClickListener {\n⟦    finish()⟧\n}`, `String imie = getIntent().getStringExtra("imie");\nTextView tvOdebrane = findViewById(R.id.tvOdebrane);\ntvOdebrane.setText("«Cześć|Hi», " + imie + "!");\nButton btnWroc = findViewById(R.id.btnWroc);\nbtnWroc.setOnClickListener(v -> {\n⟦    finish();⟧\n});`),
          [['click', 'btnDalej'], ['activity', 'DrugaActivity'], ['click', 'btnWroc'], ['activity', 'MainActivity']], { file: 'DrugaActivity.kt' }),
        CODE(3, T('Po kliknięciu DALEJ otwórz DrugaActivity i przekaż imię z etImie pod kluczem „imie”.', 'When NEXT is clicked open DrugaActivity passing etImie’s text under the key “imie”.'), A15(`val etImie = findViewById<EditText>(R.id.etImie)\nfindViewById<Button>(R.id.btnDalej).setOnClickListener {\n⟦    val intent = Intent(this, DrugaActivity::class.java)\n    intent.putExtra("imie", etImie.text.toString())\n    startActivity(intent)⟧\n}`, `EditText etImie = findViewById(R.id.etImie);\nButton btnDalej = findViewById(R.id.btnDalej);\nbtnDalej.setOnClickListener(v -> {\n⟦    Intent intent = new Intent(this, DrugaActivity.class);\n    intent.putExtra("imie", etImie.getText().toString());\n    startActivity(intent);⟧\n});`),
          [['type', 'etImie', 'Ruda'], ['click', 'btnDalej'], ['activity', 'DrugaActivity'], ['text', 'tvOdebrane', '«Cześć|Hi», Ruda!']]),
      ],
    }),
    LES('pl-systemowe', T('Intencje systemowe', 'System intents'), {
      theory: T(`<p><b>Intencja niejawna</b> nie wskazuje klasy, tylko <b>akcję</b> – system sam znajduje aplikację, która ją obsłuży (telefon, przeglądarka, poczta…):</p>
${SNIP(SYS_K, SYS_J)}
${TABLE(['Akcja', 'Dane', 'Efekt'], [['ACTION_DIAL', 'tel:123456789', 'wybieranie numeru (bez uprawnień)'], ['ACTION_CALL', 'tel:…', 'od razu dzwoni – wymaga CALL_PHONE'], ['ACTION_VIEW', 'https://…, geo:52.23,21.01', 'strona WWW, mapa'], ['ACTION_SEND', 'EXTRA_TEXT', 'udostępnianie tekstu'], ['MediaStore.ACTION_IMAGE_CAPTURE', '–', 'aparat']])}
${KEY('Dzięki intencjom aplikacja korzysta z możliwości telefonu bez pisania własnego dialera czy przeglądarki.')}`,
      `<p>An <b>implicit intent</b> names no class, only an <b>action</b> – the system finds an app that handles it (phone, browser, mail…):</p>
${SNIP(SYS_K, SYS_J)}
${TABLE(['Action', 'Data', 'Effect'], [['ACTION_DIAL', 'tel:123456789', 'dials a number (no permission)'], ['ACTION_CALL', 'tel:…', 'calls immediately – needs CALL_PHONE'], ['ACTION_VIEW', 'https://…, geo:52.23,21.01', 'a web page, a map'], ['ACTION_SEND', 'EXTRA_TEXT', 'sharing a text'], ['MediaStore.ACTION_IMAGE_CAPTURE', '–', 'the camera']])}
${KEY('With intents the app uses the phone’s abilities without writing its own dialer or browser.')}`),
      ex: [EX(T('Telefon, WWW, udostępnianie', 'Phone, web, share'), A15_SYS, { steps: [['click', 'btnZadzwon'], ['intent', 'DIAL', 'tel:123456789']] })],
      tasks: [
        QZ(1, T('Która akcja otwiera wybieranie numeru bez uprawnień?', 'Which action opens the dialer without permissions?'), ['Intent.ACTION_DIAL', 'Intent.ACTION_CALL', 'Intent.ACTION_SEND', 'Intent.ACTION_PHONE'], T('ACTION_CALL dzwoni od razu i wymaga CALL_PHONE.', 'ACTION_CALL calls at once and needs CALL_PHONE.')),
        QZ(2, T('Czym różni się intencja niejawna od jawnej?', 'How does an implicit intent differ from an explicit one?'), [T('podaje akcję, a nie klasę – system wybiera aplikację', 'it names an action, not a class – the system picks the app'), T('nie ma różnicy', 'no difference'), T('jawna działa tylko w Kotlinie', 'explicit works only in Kotlin'), T('niejawna nie przekazuje danych', 'implicit passes no data')], T('Jawna: Intent(this, Klasa); niejawna: Intent(ACTION_VIEW, uri).', 'Explicit: Intent(this, Class); implicit: Intent(ACTION_VIEW, uri).')),
        QZ(2, T('Jakim schematem zaczyna się Uri numeru telefonu?', 'What scheme starts a phone number Uri?'), ['tel:', 'phone://', 'call:', 'dial:'], T('Uri.parse("tel:123456789").', 'Uri.parse("tel:123456789").')),
        OUT(1, T('Jaką intencję wyśle przycisk STRONA WWW?', 'Which intent does the WEBSITE button send?'), A15_SYS, [['click', 'btnStrona']], 'intent', ['DIAL tel:123456789', 'SEND https://cke.gov.pl', 'VIEW cke.gov.pl'], T('ACTION_VIEW z adresem strony.', 'ACTION_VIEW with the page address.')),
        FILL(2, T('Uzupełnij akcję udostępniania tekstu.', 'Fill in the text-sharing action.'), APP({ xml: X15_SYS, kt: KACT({ create: SYS_K.replace('Intent(Intent.ACTION_SEND)', 'Intent(Intent.__{ACTION_SEND}__)') }), java: JACT({ create: SYS_J.replace('new Intent(Intent.ACTION_SEND)', 'new Intent(Intent.__{ACTION_SEND}__)') }) }),
          T('SEND = wyślij / udostępnij.', 'SEND = send / share.'), { steps: [['click', 'btnUdostepnij'], ['intent', 'SEND']] }),
        CODE(2, T('Przycisk ZADZWOŃ ma otworzyć wybieranie numeru 112 (ACTION_DIAL).', 'The CALL button must open the dialer with 112 (ACTION_DIAL).'), APP({ xml: X15_SYS, kt: KACT({ create: 'findViewById<Button>(R.id.btnZadzwon).setOnClickListener {\n⟦    startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:112")))⟧\n}' }), java: JACT({ create: 'Button btnZadzwon = findViewById(R.id.btnZadzwon);\nbtnZadzwon.setOnClickListener(v -> {\n⟦    startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:112")));⟧\n});' }) }),
          [['click', 'btnZadzwon'], ['intent', 'DIAL', 'tel:112']]),
      ],
    }),
    LES('pl-powiadomienia', T('Powiadomienia', 'Notifications'), {
      theory: T(`<p><b>Powiadomienie</b> pojawia się na pasku stanu, także gdy aplikacja jest w tle. Od Androida 8.0 każde należy do <b>kanału</b> (NotificationChannel), który użytkownik może wyciszyć w ustawieniach – kanał tworzysz raz, przy starcie:</p>
${SNIP(N_K().replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\)\n/, '').replace(/\n}\n$/, '').replace(/^ {4}/gm, '').trim(), N_J().replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\);\n/, '').replace(/\n}\n$/, '').replace(/^ {4}/gm, '').trim())}
${TABLE(['Element', 'Uwagi'], [['setSmallIcon', '<b>wymagana</b> – bez ikony wyjątek'], ['setContentTitle / setContentText', 'tytuł i treść'], ['notify(id, …)', 'to samo id zastępuje poprzednie powiadomienie, cancel(id) je usuwa'], ['POST_NOTIFICATIONS', 'od Androida 13 (API 33) użytkownik musi zgodzić się na powiadomienia']])}
${WARN('Powiadomienie wysłane do nieistniejącego kanału nie pojawi się (w Logcat: „No Channel found”).')}`,
      `<p>A <b>notification</b> appears in the status bar, even when the app is in the background. Since Android 8.0 each belongs to a <b>channel</b> (NotificationChannel), which the user can mute in settings – you create the channel once, at start:</p>
${SNIP(N_K().replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\)\n/, '').replace(/\n}\n$/, '').replace(/^ {4}/gm, '').trim(), N_J().replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\);\n/, '').replace(/\n}\n$/, '').replace(/^ {4}/gm, '').trim())}
${TABLE(['Element', 'Notes'], [['setSmallIcon', '<b>required</b> – no icon = an exception'], ['setContentTitle / setContentText', 'the title and the text'], ['notify(id, …)', 'the same id replaces the previous notification, cancel(id) removes it'], ['POST_NOTIFICATIONS', 'since Android 13 (API 33) the user must allow notifications']])}
${WARN('A notification sent to a channel that does not exist will not show (Logcat: “No Channel found”).')}`),
      ex: [EX(T('Przypomnienie', 'A reminder'), A15_N, { steps: [['click', 'btnPowiadom'], ['notif', '«Czas na naukę|Time to study»']] })],
      tasks: [
        QZ(1, T('Która metoda wyświetla przygotowane powiadomienie?', 'Which method shows a prepared notification?'), ['notify(id, powiadomienie)', 'show()', 'Toast.makeText', 'startActivity'], T('NotificationManager.notify.', 'NotificationManager.notify.')),
        QZ(2, T('Od której wersji Androida powiadomienie musi mieć kanał?', 'Since which Android version must a notification have a channel?'), ['8.0 (API 26)', '4.4 (API 19)', '13 (API 33)', T('nigdy', 'never')], T('Bez kanału na API 26+ powiadomienie się nie pokaże.', 'Without a channel on API 26+ the notification does not show.')),
        QZ(2, T('Który element powiadomienia jest obowiązkowy?', 'Which notification element is required?'), [T('mała ikona (setSmallIcon)', 'the small icon (setSmallIcon)'), T('dźwięk', 'a sound'), T('obrazek', 'a picture'), T('przycisk', 'a button')], T('Bez ikony – IllegalArgumentException.', 'Without an icon – IllegalArgumentException.')),
        QZ(3, T('Jak zaktualizować istniejące powiadomienie zamiast dodawać nowe?', 'How do you update an existing notification instead of adding a new one?'), [T('wywołać notify z tym samym id', 'call notify with the same id'), T('cancelAll i notify', 'cancelAll and notify'), T('nie da się', 'it is impossible'), T('zmienić kanał', 'change the channel')], T('id identyfikuje powiadomienie.', 'The id identifies the notification.')),
        OUT(1, T('Jaki tekst ma powiadomienie po kliknięciu PRZYPOMNIJ (tytuł: treść)?', 'What is the notification text after clicking REMIND ME (title: text)?'), A15_N, [['click', 'btnPowiadom']], 'notif', ['«Czas na naukę Androida!|Time to study Android!»', '«Przypomnienia|Reminders»: kapi', ''], T('Tytuł i treść z Buildera.', 'The title and the text from the Builder.')),
        BUG(2, T('Kliknij linię z błędem: powiadomienie się nie pojawia (Logcat: No Channel found).', 'Click the buggy line: the notification does not appear (Logcat: No Channel found).'), A15_N,
          { kt: ['    val powiadomienie = NotificationCompat.Builder(this, "kapi")', '    val powiadomienie = NotificationCompat.Builder(this, "kapibara")'], java: ['    Notification powiadomienie = new NotificationCompat.Builder(this, "kapi")', '    Notification powiadomienie = new NotificationCompat.Builder(this, "kapibara")'] }, T('Identyfikator kanału w Builderze musi być taki jak przy tworzeniu kanału.', 'The channel id in the Builder must match the one used to create the channel.'), { steps: [['click', 'btnPowiadom'], ['notif', '«Przypomnienie|Reminder»']] }),
        CODE(3, T('Dopisz metodę utworzKanal(): kanał o id „kapi”, nazwie „Przypomnienia”, ważność IMPORTANCE_DEFAULT.', 'Write utworzKanal(): a channel with id “kapi”, name “Reminders”, importance IMPORTANCE_DEFAULT.'), APP({ xml: X15_N, kt: N_K().replace(/(private fun utworzKanal\(\) \{\n)([\s\S]*?)(\n    \}\n)/, (m, a, b, c) => a + '⟦' + b + '⟧' + c), java: N_J().replace(/(private void utworzKanal\(\) \{\n)([\s\S]*?)(\n    \}\n)/, (m, a, b, c) => a + '⟦' + b + '⟧' + c) }),
          [['click', 'btnPowiadom'], ['notif', '«Czas na naukę|Time to study»']]),
      ],
    }),
    LES('pl-czas', T('Data, godzina i kalendarz', 'Date, time and calendar'), {
      theory: T(`<p>Bieżącą datę i godzinę daje <code>Calendar.getInstance()</code>:</p>
${SNIP(`val kal = Calendar.getInstance()
val rok = kal.get(Calendar.YEAR)
val miesiac = kal.get(Calendar.MONTH) + 1          // UWAGA: miesiące od 0!
val dzien = kal.get(Calendar.DAY_OF_MONTH)
val godzina = kal.get(Calendar.HOUR_OF_DAY)        // 0–23
val dzienTyg = kal.get(Calendar.DAY_OF_WEEK)       // 1 = niedziela … 7 = sobota
kal.add(Calendar.DAY_OF_MONTH, 7)                  // za tydzień`, `Calendar kal = Calendar.getInstance();
int rok = kal.get(Calendar.YEAR);
int miesiac = kal.get(Calendar.MONTH) + 1;         // UWAGA: miesiące od 0!
int dzien = kal.get(Calendar.DAY_OF_MONTH);
int godzina = kal.get(Calendar.HOUR_OF_DAY);       // 0–23
int dzienTyg = kal.get(Calendar.DAY_OF_WEEK);      // 1 = niedziela … 7 = sobota
kal.add(Calendar.DAY_OF_MONTH, 7);                 // za tydzień`)}
<p>Datę i godzinę użytkownik wybiera w oknach <b>DatePickerDialog</b> i <b>TimePickerDialog</b> – ich słuchacz dostaje wybrane wartości:</p>
${SNIP(D_K, D_J)}
${TIP('W nowych projektach w Kotlinie i Javie (API 26+) wygodniejsze są klasy java.time: LocalDate, LocalTime, DateTimeFormatter.')}
${EXAM('„Aplikacje typu zegar, kalendarz, formularz” z efektów kształcenia to właśnie: odczyt Calendar, wybór daty/godziny i formatowanie z zerami wiodącymi (%02d).')}`,
      `<p>The current date and time come from <code>Calendar.getInstance()</code>:</p>
${SNIP(`val cal = Calendar.getInstance()
val year = cal.get(Calendar.YEAR)
val month = cal.get(Calendar.MONTH) + 1            // NOTE: months start at 0!
val day = cal.get(Calendar.DAY_OF_MONTH)
val hour = cal.get(Calendar.HOUR_OF_DAY)           // 0–23
val weekday = cal.get(Calendar.DAY_OF_WEEK)        // 1 = Sunday … 7 = Saturday
cal.add(Calendar.DAY_OF_MONTH, 7)                  // in a week`, `Calendar cal = Calendar.getInstance();
int year = cal.get(Calendar.YEAR);
int month = cal.get(Calendar.MONTH) + 1;           // NOTE: months start at 0!
int day = cal.get(Calendar.DAY_OF_MONTH);
int hour = cal.get(Calendar.HOUR_OF_DAY);          // 0–23
int weekday = cal.get(Calendar.DAY_OF_WEEK);       // 1 = Sunday … 7 = Saturday
cal.add(Calendar.DAY_OF_MONTH, 7);                 // in a week`)}
<p>The user picks a date and a time in <b>DatePickerDialog</b> and <b>TimePickerDialog</b> – their listener receives the chosen values:</p>
${SNIP(D_K, D_J)}
${TIP('In new projects (API 26+) the java.time classes are handier: LocalDate, LocalTime, DateTimeFormatter.')}
${EXAM('“Apps like a clock, a calendar, a form” from the learning outcomes mean exactly this: reading Calendar, picking a date/time and formatting with leading zeros (%02d).')}`),
      ex: [EX(T('Wybór daty i godziny', 'Picking a date and a time'), A15_D(), { steps: [['click', 'btnData'], ['pickDate', 2026, 6, 15], ['text', 'tvData', '15.6.2026'], ['click', 'btnGodzina'], ['pickTime', 9, 5], ['text', 'tvGodzina', '09:05']] })],
      tasks: [
        QZ(1, T('Ile wynosi kal.get(Calendar.MONTH) w marcu?', 'What is cal.get(Calendar.MONTH) in March?'), ['2', '3', '1', '0'], T('Miesiące liczone są od 0 (styczeń = 0).', 'Months count from 0 (January = 0).')),
        QZ(2, T('Którą stałą odczytasz godzinę w formacie 24-godzinnym?', 'Which constant reads the hour in 24-hour format?'), ['Calendar.HOUR_OF_DAY', 'Calendar.HOUR', 'Calendar.TIME', 'Calendar.AM_PM'], T('HOUR to 0–11.', 'HOUR is 0–11.')),
        QZ(2, T('Co zwróci String.format("%02d:%02d", 7, 5)?', 'What does String.format("%02d:%02d", 7, 5) return?'), ['07:05', '7:5', '07:5', '7:05'], T('%02d – dwie cyfry z zerem wiodącym.', '%02d – two digits with a leading zero.')),
        OUT(1, T('Co pokaże tvData po wybraniu 1 września 2026?', 'What does tvData show after picking 1 September 2026?'), A15_D(), [['click', 'btnData'], ['pickDate', 2026, 9, 1]], 'tvData', ['1.8.2026', '01.09.2026', '2026-9-1'], T('Listener dostaje miesiąc 8 (od 0), kod dodaje 1.', 'The listener gets month 8 (from 0), the code adds 1.')),
        OUT(2, T('Co pokaże tvWynik, jeśli dziś jest 15 czerwca 2026, 10:30?', 'What does tvWynik show if today is 15 June 2026, 10:30?'), A15_D(CAL_K('kal.add(Calendar.DAY_OF_MONTH, 20)\nfindViewById<TextView>(R.id.tvWynik).text = "${kal.get(Calendar.DAY_OF_MONTH)}.${kal.get(Calendar.MONTH) + 1}"'), 'Calendar kal = Calendar.getInstance();\nkal.add(Calendar.DAY_OF_MONTH, 20);\nTextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText(kal.get(Calendar.DAY_OF_MONTH) + "." + (kal.get(Calendar.MONTH) + 1));'), [['clock', '2026-06-15T10:30:00'], ['restart']], 'tvWynik', ['35.6', '5.6', '15.7'], T('15 czerwca + 20 dni = 5 lipca.', '15 June + 20 days = 5 July.')),
        BUG(3, T('Kliknij linię z błędem: po wybraniu 15 czerwca pokazuje się „15.5.2026”.', 'Click the buggy line: picking 15 June shows “15.5.2026”.'), A15_D(),
          { kt: ['        tvData.text = "$dzien.${miesiac + 1}.$rok"', '        tvData.text = "$dzien.$miesiac.$rok"'], java: ['        tvData.setText(dzien + "." + (miesiac + 1) + "." + rok);', '        tvData.setText(dzien + "." + miesiac + "." + rok);'] }, T('Miesiące w Androidzie liczone są od 0 – trzeba dodać 1.', 'Months in Android count from 0 – add 1.'), { steps: [['click', 'btnData'], ['pickDate', 2026, 6, 15], ['text', 'tvData', '15.6.2026']] }),
        CODE(3, T('Słuchacz TimePickerDialog ma wpisać do tvGodzina godzinę w formacie GG:MM (np. 08:05).', 'The TimePickerDialog listener must put the time into tvGodzina as HH:MM (e.g. 08:05).'), A15_D(D_K.replace('        tvGodzina.text = String.format("%02d:%02d", godzina, minuta)', '⟦        tvGodzina.text = String.format("%02d:%02d", godzina, minuta)⟧'), D_J.replace('        tvGodzina.setText(String.format("%02d:%02d", godzina, minuta));', '⟦        tvGodzina.setText(String.format("%02d:%02d", godzina, minuta));⟧')),
          [['click', 'btnGodzina'], ['pickTime', 8, 5], ['text', 'tvGodzina', '08:05'], ['click', 'btnGodzina'], ['pickTime', 23, 59], ['text', 'tvGodzina', '23:59']]),
      ],
    }),
  ],
});
