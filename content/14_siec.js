// Dział 14: Komunikacja sieciowa z Internetem
DICT_ADD({ adres: 'address', btnPobierz: 'btnFetch', btnWyslij: 'btnSend', tvWynik: 'tvResult', pobierz: 'fetch', wyslij: 'send', odpowiedz: 'response', kod: 'code', polaczenie: 'conn', tablica: 'array', obiekt: 'obj', linia: 'line', etMiasto: 'etCity', miasto: 'city', lvKapibary: 'lvCapybaras', nazwy: 'names', etNazwa: 'etName', cialo: 'body', API: 'API' });
const API = 'https://api.kapipasta.pl';
const X14 = COL([V('EditText', { id: 'etMiasto', w: 'm', hint: '«Miasto|City»', text: 'Warszawa' }), V('Button', { id: 'btnPobierz', text: '«POBIERZ|FETCH»' }), V('TextView', { id: 'tvWynik', text: '', textSize: '18sp' })]);
// Kotlin: thread { } + runOnUiThread; Java: new Thread(() -> …).start() + runOnUiThread
const NK = (bg, ui, o) => KACT({ fields: o && o.kf, create: `val tvWynik = findViewById<TextView>(R.id.tvWynik)
findViewById<Button>(R.id.btnPobierz).setOnClickListener {
    thread {
${ind(bg, 8)}
        runOnUiThread {
${ind(ui, 12)}
        }
    }
}`, methods: o && o.km });
const NJ = (bg, ui, o) => JACT({ fields: o && o.jf, create: `TextView tvWynik = findViewById(R.id.tvWynik);
Button btnPobierz = findViewById(R.id.btnPobierz);
btnPobierz.setOnClickListener(v -> {
    new Thread(() -> {
${ind(bg, 8)}
        runOnUiThread(() -> {
${ind(ui, 12)}
        });
    }).start();
});`, methods: o && o.jm });
const PJ_M = `private String pobierz(String adres) throws IOException {
    HttpURLConnection polaczenie = (HttpURLConnection) new URL(adres).openConnection();
    BufferedReader br = new BufferedReader(new InputStreamReader(polaczenie.getInputStream()));
    StringBuilder sb = new StringBuilder();
    String linia = br.readLine();
    while (linia != null) {
        sb.append(linia);
        linia = br.readLine();
    }
    br.close();
    return sb.toString();
}`;
const PK_M = `private fun pobierz(adres: String): String = URL(adres).readText()`;
const A14_HELLO = APP({ xml: X14, kt: NK(`val odpowiedz = pobierz("${API}/hello")`, 'tvWynik.text = odpowiedz', { km: PK_M }), java: NJ(`String odpowiedz;\ntry {\n    odpowiedz = pobierz("${API}/hello");\n} catch (Exception e) {\n    odpowiedz = "«Błąd|Error»: " + e.getMessage();\n}\nString wynik = odpowiedz;`, 'tvWynik.setText(wynik);', { jm: PJ_M }) });
// pogoda: JSON
const W_K = NK(`val miasto = findViewById<EditText>(R.id.etMiasto).text.toString()\nval obiekt = JSONObject(pobierz("${API}/weather?city=$miasto"))\nval temp = obiekt.getInt("temp")\nval wiatr = obiekt.getInt("wind")`, 'tvWynik.text = "$miasto: $temp°C, «wiatr|wind» $wiatr km/h"', { km: PK_M });
const W_J = NJ(`String miasto = ((EditText) findViewById(R.id.etMiasto)).getText().toString();\nString tekst;\ntry {\n    JSONObject obiekt = new JSONObject(pobierz("${API}/weather?city=" + miasto));\n    tekst = miasto + ": " + obiekt.getInt("temp") + "°C, «wiatr|wind» " + obiekt.getInt("wind") + " km/h";\n} catch (Exception e) {\n    tekst = "«Błąd|Error»";\n}\nString wynik = tekst;`, 'tvWynik.setText(wynik);', { jm: PJ_M });
const A14_W = APP({ xml: X14, kt: W_K, java: W_J });
DICT_ADD({ wiatr: 'windSpeed', tekst: 'text', wynik: 'result', temp: 'temp' });
// lista kapibar z JSONArray
const X14_LIST = COL([V('Button', { id: 'btnPobierz', text: '«POBIERZ KAPIBARY|FETCH CAPYBARAS»' }), V('TextView', { id: 'tvWynik', text: '' }), V('ListView', { id: 'lvKapibary', w: 'm', h: '0dp', layout_weight: '1' })]);
const L_K = KACT({ fields: 'private val nazwy = mutableListOf<String>()', create: `val adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, nazwy)
findViewById<ListView>(R.id.lvKapibary).adapter = adapter
val tvWynik = findViewById<TextView>(R.id.tvWynik)
findViewById<Button>(R.id.btnPobierz).setOnClickListener {
    thread {
        val tablica = JSONArray(URL("${API}/capybaras").readText())
        runOnUiThread {
            nazwy.clear()
            for (i in 0 until tablica.length()) {
                val k = tablica.getJSONObject(i)
                nazwy.add(k.getString("name") + " (" + k.getInt("weight") + " kg)")
            }
            adapter.notifyDataSetChanged()
            tvWynik.text = "«Pobrano|Fetched»: \${nazwy.size}"
        }
    }
}` });
const L_J = JACT({ fields: 'private ArrayList<String> nazwy = new ArrayList<>();', create: `ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, nazwy);
ListView lvKapibary = findViewById(R.id.lvKapibary);
lvKapibary.setAdapter(adapter);
TextView tvWynik = findViewById(R.id.tvWynik);
Button btnPobierz = findViewById(R.id.btnPobierz);
btnPobierz.setOnClickListener(v -> {
    new Thread(() -> {
        try {
            JSONArray tablica = new JSONArray(pobierz("${API}/capybaras"));
            runOnUiThread(() -> {
                nazwy.clear();
                for (int i = 0; i < tablica.length(); i++) {
                    try {
                        JSONObject k = tablica.getJSONObject(i);
                        nazwy.add(k.getString("name") + " (" + k.getInt("weight") + " kg)");
                    } catch (Exception e) { }
                }
                adapter.notifyDataSetChanged();
                tvWynik.setText("«Pobrano|Fetched»: " + nazwy.size());
            });
        } catch (Exception e) { }
    }).start();
});`, methods: PJ_M });
const A14_LIST = APP({ xml: X14_LIST, kt: L_K, java: L_J });
// POST
const X14_POST = COL([V('EditText', { id: 'etNazwa', w: 'm', hint: '«Imię kapibary|Capybara name»' }), V('Button', { id: 'btnWyslij', text: '«WYŚLIJ|SEND»' }), V('TextView', { id: 'tvWynik', text: '' })]);
const P_K = KACT({ create: `val tvWynik = findViewById<TextView>(R.id.tvWynik)
val etNazwa = findViewById<EditText>(R.id.etNazwa)
findViewById<Button>(R.id.btnWyslij).setOnClickListener {
    val cialo = JSONObject()
    cialo.put("name", etNazwa.text.toString())
    cialo.put("weight", 40)
    thread {
        val polaczenie = URL("${API}/capybaras").openConnection() as HttpURLConnection
        polaczenie.requestMethod = "POST"
        polaczenie.setRequestProperty("Content-Type", "application/json")
        polaczenie.doOutput = true
        polaczenie.outputStream.write(cialo.toString().toByteArray())
        val kod = polaczenie.responseCode
        val odpowiedz = if (kod == 201) JSONObject(polaczenie.inputStream.bufferedReader().readText()) else null
        runOnUiThread {
            tvWynik.text = if (odpowiedz != null) "«Dodano|Added», id = \${odpowiedz.getInt("id")}" else "«Błąd|Error» $kod"
        }
    }
}` });
const P_J = JACT({ create: `TextView tvWynik = findViewById(R.id.tvWynik);
EditText etNazwa = findViewById(R.id.etNazwa);
Button btnWyslij = findViewById(R.id.btnWyslij);
btnWyslij.setOnClickListener(v -> {
    String nazwa = etNazwa.getText().toString();
    new Thread(() -> {
        String tekst;
        try {
            JSONObject cialo = new JSONObject();
            cialo.put("name", nazwa);
            cialo.put("weight", 40);
            HttpURLConnection polaczenie = (HttpURLConnection) new URL("${API}/capybaras").openConnection();
            polaczenie.setRequestMethod("POST");
            polaczenie.setRequestProperty("Content-Type", "application/json");
            polaczenie.setDoOutput(true);
            polaczenie.getOutputStream().write(cialo.toString().getBytes());
            int kod = polaczenie.getResponseCode();
            if (kod == 201) {
                BufferedReader br = new BufferedReader(new InputStreamReader(polaczenie.getInputStream()));
                JSONObject odpowiedz = new JSONObject(br.readLine());
                tekst = "«Dodano|Added», id = " + odpowiedz.getInt("id");
            } else {
                tekst = "«Błąd|Error» " + kod;
            }
        } catch (Exception e) {
            tekst = "«Błąd|Error»";
        }
        String wynik = tekst;
        runOnUiThread(() -> tvWynik.setText(wynik));
    }).start();
});` });
const A14_POST = APP({ xml: X14_POST, kt: P_K, java: P_J });
DICT_ADD({ nazwa: 'nameText', k: 'k', br: 'br', sb: 'sb' });
const W = ['wait', 300];
CH({
  id: 'siec', icon: { neutral: '🌐', robot: '🌐', mechanik: '🌐', profesor: '🌐' },
  name: { neutral: T('Komunikacja z Internetem', 'Communicating with the Internet'), robot: T('Robot łączy się z bazą', 'The robot calls home'), mechanik: T('Łączność z centralą', 'Radio link to the base'), profesor: T('Protokół HTTP i formaty danych', 'The HTTP protocol and data formats') },
  topic: T('uprawnienie INTERNET, wątek główny i wątki tła (Thread, ' + 'thread { }, runOnUiThread, korutyny), HTTP GET i POST, HttpURLConnection, kody odpowiedzi, JSON: JSONObject i JSONArray, wyświetlanie danych z sieci na liście', 'the INTERNET permission, the main thread and background threads (Thread, thread { }, runOnUiThread, coroutines), HTTP GET and POST, HttpURLConnection, response codes, JSON: JSONObject and JSONArray, showing network data in a list'),
  ek: ['2.8', '2.6'],
  lessons: [
    LES('ne-watki', T('Wątki i pierwsze zapytanie', 'Threads and the first request'), {
      theory: T(`<p>Aplikacja, która łączy się z Internetem, potrzebuje uprawnienia w manifeście:</p>
${XML('<uses-permission android:name="android.permission.INTERNET" />')}
<p>Interfejs obsługuje <b>wątek główny</b> (UI thread). Zapytanie sieciowe trwa – gdyby blokowało wątek główny, aplikacja by „zamarzła” (po 5 s system pokazuje okno <b>ANR</b> – Application Not Responding). Dlatego Android <b>zabrania</b> sieci w wątku głównym (wyjątek <code>NetworkOnMainThreadException</code>). Zapytanie wykonujesz w <b>wątku tła</b>, a wynik pokazujesz z powrotem w wątku głównym – widoków nie wolno zmieniać z innego wątku (<code>CalledFromWrongThreadException</code>):</p>
${SNIP(`thread {                                         // wątek tła (kotlin.concurrent.thread)
    val odpowiedz = URL("${API}/hello").readText()
    runOnUiThread {                              // powrót do wątku głównego
        tvWynik.text = odpowiedz
    }
}`, `new Thread(() -> {                               // wątek tła
    String odpowiedz = pobierz("${API}/hello");   // (w try/catch – IOException)
    runOnUiThread(() -> tvWynik.setText(odpowiedz));  // powrót do wątku głównego
}).start();`)}
${KJ(`<p>Nowocześniejszy sposób w Kotlinie to <b>korutyny</b> – kod wygląda na sekwencyjny, a część sieciowa wykonuje się w puli wątków IO:</p>
${SNIP(`lifecycleScope.launch {
    val odpowiedz = withContext(Dispatchers.IO) { URL("${API}/hello").readText() }
    tvWynik.text = odpowiedz                     // znowu wątek główny
}`, '')}`, `<p>W Javie zamiast tworzyć wątki ręcznie można użyć puli: <code>Executors.newSingleThreadExecutor().execute(() -> { … })</code>.</p>`)}
<p>W zadaniach używamy symulowanego serwera <b>${API}</b> (działa bez prawdziwego Internetu):</p>
${TABLE(['Zapytanie', 'Odpowiedź'], [['GET /hello', 'tekst <code>Hello from KapiAPI</code>'], ['GET /weather?city=Warszawa', '<code>{"city":"Warszawa","temp":3,"wind":12}</code> (też Kraków, Gdańsk, Poznań)'], ['GET /capybaras', 'tablica: Kapi 50 kg, Bombel 45, Ruda 38, Pasta 52 (pola id, name, weight, age)'], ['GET /capybaras/2', 'jeden obiekt (404, gdy brak)'], ['POST /capybaras', 'dodaje kapibarę z JSON, odpowiada 201 i obiektem z id']])}`,
      `<p>An app connecting to the Internet needs a manifest permission:</p>
${XML('<uses-permission android:name="android.permission.INTERNET" />')}
<p>The interface runs on the <b>main thread</b> (UI thread). A network request takes time – if it blocked the main thread the app would freeze (after 5 s the system shows an <b>ANR</b> dialog – Application Not Responding). So Android <b>forbids</b> networking on the main thread (<code>NetworkOnMainThreadException</code>). You make the request on a <b>background thread</b> and show the result back on the main thread – views must not be changed from another thread (<code>CalledFromWrongThreadException</code>):</p>
${SNIP(`thread {                                         // a background thread (kotlin.concurrent.thread)
    val response = URL("${API}/hello").readText()
    runOnUiThread {                              // back to the main thread
        tvResult.text = response
    }
}`, `new Thread(() -> {                               // a background thread
    String response = fetch("${API}/hello");     // (in try/catch – IOException)
    runOnUiThread(() -> tvResult.setText(response)); // back to the main thread
}).start();`)}
${KJ(`<p>A more modern way in Kotlin is <b>coroutines</b> – the code looks sequential and the network part runs on the IO thread pool:</p>
${SNIP(`lifecycleScope.launch {
    val response = withContext(Dispatchers.IO) { URL("${API}/hello").readText() }
    tvResult.text = response                     // main thread again
}`, '')}`, `<p>In Java instead of creating threads by hand you can use a pool: <code>Executors.newSingleThreadExecutor().execute(() -> { … })</code>.</p>`)}
<p>The tasks use the simulated server <b>${API}</b> (it works without a real Internet):</p>
${TABLE(['Request', 'Response'], [['GET /hello', 'the text <code>Hello from KapiAPI</code>'], ['GET /weather?city=Warszawa', '<code>{"city":"Warszawa","temp":3,"wind":12}</code> (also Kraków, Gdańsk, Poznań)'], ['GET /capybaras', 'an array: Kapi 50 kg, Bombel 45, Ruda 38, Pasta 52 (fields id, name, weight, age)'], ['GET /capybaras/2', 'one object (404 when missing)'], ['POST /capybaras', 'adds a capybara from JSON, replies 201 and the object with an id']])}`),
      ex: [EX(T('Pierwsze zapytanie', 'The first request'), A14_HELLO, { cap: T('Kliknij POBIERZ – odpowiedź przyjdzie z wątku tła.', 'Click FETCH – the response comes from a background thread.'), steps: [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Hello from KapiAPI']] })],
      tasks: [
        QZ(1, T('Które uprawnienie jest potrzebne do połączenia z Internetem?', 'Which permission is needed to connect to the Internet?'), ['android.permission.INTERNET', 'android.permission.NETWORK', 'android.permission.WIFI', 'android.permission.HTTP'], T('To uprawnienie „normalne” – nie wymaga zgody w czasie działania.', 'A “normal” permission – no runtime consent needed.')),
        QZ(1, T('Jaki wyjątek rzuci zapytanie sieciowe w wątku głównym?', 'Which exception does a network request on the main thread throw?'), ['NetworkOnMainThreadException', 'NullPointerException', 'SecurityException', 'ArithmeticException'], T('Wątek główny musi być wolny dla interfejsu.', 'The main thread must stay free for the UI.')),
        QZ(2, T('Co oznacza skrót ANR?', 'What does ANR stand for?'), ['Application Not Responding', 'Android Network Request', 'Automatic Notification Reset', 'Activity Not Running'], T('Pojawia się, gdy wątek główny jest zablokowany ok. 5 s.', 'It appears when the main thread is blocked about 5 s.')),
        QZ(2, T('Którą metodą wrócisz z wątku tła do wątku głównego, żeby zmienić tekst widoku?', 'Which method returns from a background thread to the main thread to change a view text?'), ['runOnUiThread', 'Thread.start', 'setContentView', 'invalidate'], T('Widoki można zmieniać tylko w wątku głównym.', 'Views can only be changed on the main thread.')),
        QZ(3, KJ(T('Co robi withContext(Dispatchers.IO) { … } w korutynie?', 'What does withContext(Dispatchers.IO) { … } do in a coroutine?'), T('Co robi Executors.newSingleThreadExecutor().execute(…)?', 'What does Executors.newSingleThreadExecutor().execute(…) do?')), [KJ(T('wykonuje blok w puli wątków do operacji wejścia-wyjścia i zwraca wynik', 'runs the block on the I/O thread pool and returns the result'), T('wykonuje zadanie w wątku z puli', 'runs the task on a pool thread')), T('blokuje aplikację', 'it blocks the app'), T('wyłącza Internet', 'it turns the Internet off'), T('nic', 'nothing')], T('Wątek główny w tym czasie dalej obsługuje interfejs.', 'Meanwhile the main thread keeps serving the UI.')),
        OUT(1, T('Co pokaże tvWynik po kliknięciu POBIERZ?', 'What does tvWynik show after clicking FETCH?'), A14_HELLO, [['click', 'btnPobierz'], W], 'tvWynik', [`${API}/hello`, '«Błąd|Error»', '200'], T('Serwer odpowiada tekstem powitania.', 'The server replies with a greeting text.')),
        BUG(2, T('Kliknij linię z błędem: aplikacja ulega awarii (CalledFromWrongThreadException).', 'Click the buggy line: the app crashes (CalledFromWrongThreadException).'), APP({ xml: X14, kt: NK(`val odpowiedz = pobierz("${API}/hello")`, 'tvWynik.text = odpowiedz', { km: PK_M }), java: NJ(`String odpowiedz;\ntry {\n    odpowiedz = pobierz("${API}/hello");\n} catch (Exception e) {\n    odpowiedz = "«Błąd|Error»";\n}\nString wynik = odpowiedz;`, 'tvWynik.setText(wynik);', { jm: PJ_M }) }),
          { kt: ['        runOnUiThread {', '        run {'], java: ['        runOnUiThread(() -> {', '        ((Runnable) () -> {'] }, T('Widok można zmienić tylko w wątku głównym – potrzebne runOnUiThread.', 'A view can only be changed on the main thread – runOnUiThread is needed.'), { steps: [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Hello from KapiAPI']] }),
        BUG(3, T('Kliknij linię z błędem: aplikacja ulega awarii przy pobieraniu (brak uprawnienia – zobacz manifest).', 'Click the buggy line: the app crashes when fetching (a missing permission – see the manifest).'), APP({ xml: X14, files: { 'AndroidManifest.xml': `<?xml version="1.0" encoding="utf-8"?>\n<manifest xmlns:android="http://schemas.android.com/apk/res/android">\n\n    <uses-permission android:name="android.permission.INTERNET" />\n\n    <application\n        android:label="@string/app_name"\n        android:theme="@style/Theme.Kapi">\n        <activity\n            android:name=".MainActivity"\n            android:exported="true">\n            <intent-filter>\n                <action android:name="android.intent.action.MAIN" />\n                <category android:name="android.intent.category.LAUNCHER" />\n            </intent-filter>\n        </activity>\n    </application>\n\n</manifest>\n` }, kt: A14_HELLO.kt['MainActivity.kt'], java: A14_HELLO.java['MainActivity.java'] }),
          { kt: ['<uses-permission android:name="android.permission.INTERNET" />', '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />'], java: ['<uses-permission android:name="android.permission.INTERNET" />', '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />'] }, T('ACCESS_NETWORK_STATE pozwala tylko sprawdzić stan sieci – do połączeń potrzebne jest INTERNET.', 'ACCESS_NETWORK_STATE only allows checking the network state – connections need INTERNET.'), { steps: [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Hello from KapiAPI']], file: 'AndroidManifest.xml' }),
        CODE(2, T('W wątku tła pobierz tekst z /hello (funkcja pobierz) i pokaż go w tvWynik przez runOnUiThread.', 'On a background thread fetch the text from /hello (the pobierz function) and show it in tvWynik via runOnUiThread.'), APP({ xml: X14, kt: KACT({ create: `val tvWynik = findViewById<TextView>(R.id.tvWynik)\nfindViewById<Button>(R.id.btnPobierz).setOnClickListener {\n⟦    thread {\n        val odpowiedz = pobierz("${API}/hello")\n        runOnUiThread { tvWynik.text = odpowiedz }\n    }⟧\n}`, methods: PK_M }),
          java: JACT({ create: `TextView tvWynik = findViewById(R.id.tvWynik);\nButton btnPobierz = findViewById(R.id.btnPobierz);\nbtnPobierz.setOnClickListener(v -> {\n⟦    new Thread(() -> {\n        try {\n            String odpowiedz = pobierz("${API}/hello");\n            runOnUiThread(() -> tvWynik.setText(odpowiedz));\n        } catch (Exception e) { }\n    }).start();⟧\n});`, methods: PJ_M }) }),
          [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Hello from KapiAPI']]),
      ],
    }),
    LES('ne-json', T('JSON: odczyt danych z serwera', 'JSON: reading server data'), {
      theory: T(`<p>Serwery zwykle odpowiadają w formacie <b>JSON</b>: obiekty <code>{ "klucz": wartość }</code> i tablice <code>[ … ]</code>. W Androidzie odczytasz je klasami <code>JSONObject</code> i <code>JSONArray</code>:</p>
${SNIP(`val obiekt = JSONObject("""{"city":"Gdańsk","temp":1,"wind":25}""")
val temp = obiekt.getInt("temp")           // 1
val miasto = obiekt.getString("city")       // "Gdańsk"

val tablica = JSONArray(URL("${API}/capybaras").readText())
for (i in 0 until tablica.length()) {
    val k = tablica.getJSONObject(i)
    println(k.getString("name") + " " + k.getInt("weight"))
}`, `JSONObject obiekt = new JSONObject("{\\"city\\":\\"Gdańsk\\",\\"temp\\":1,\\"wind\\":25}");
int temp = obiekt.getInt("temp");           // 1
String miasto = obiekt.getString("city");   // "Gdańsk"

JSONArray tablica = new JSONArray(pobierz("${API}/capybaras"));
for (int i = 0; i < tablica.length(); i++) {
    JSONObject k = tablica.getJSONObject(i);
    System.out.println(k.getString("name") + " " + k.getInt("weight"));
}`)}
${TABLE(['Metoda', 'Zwraca'], [['getString / getInt / getDouble / getBoolean', 'wartość pola (wyjątek JSONException, gdy brak)'], ['optString("x", "brak")', 'wartość albo domyślną, bez wyjątku'], ['getJSONObject / getJSONArray', 'zagnieżdżony obiekt / tablicę'], ['length()', 'liczbę elementów tablicy']])}
${TIP('W większych projektach JSON zamienia się na obiekty bibliotekami (Gson, Moshi, kotlinx.serialization), a zapytania robi Retrofit.')}`,
      `<p>Servers usually reply in <b>JSON</b>: objects <code>{ "key": value }</code> and arrays <code>[ … ]</code>. In Android you read them with <code>JSONObject</code> and <code>JSONArray</code>:</p>
${SNIP(`val obj = JSONObject("""{"city":"Gdańsk","temp":1,"wind":25}""")
val temp = obj.getInt("temp")              // 1
val city = obj.getString("city")           // "Gdańsk"

val array = JSONArray(URL("${API}/capybaras").readText())
for (i in 0 until array.length()) {
    val k = array.getJSONObject(i)
    println(k.getString("name") + " " + k.getInt("weight"))
}`, `JSONObject obj = new JSONObject("{\\"city\\":\\"Gdańsk\\",\\"temp\\":1,\\"wind\\":25}");
int temp = obj.getInt("temp");              // 1
String city = obj.getString("city");        // "Gdańsk"

JSONArray array = new JSONArray(fetch("${API}/capybaras"));
for (int i = 0; i < array.length(); i++) {
    JSONObject k = array.getJSONObject(i);
    System.out.println(k.getString("name") + " " + k.getInt("weight"));
}`)}
${TABLE(['Method', 'Returns'], [['getString / getInt / getDouble / getBoolean', 'the field value (JSONException when missing)'], ['optString("x", "none")', 'the value or a default, no exception'], ['getJSONObject / getJSONArray', 'a nested object / array'], ['length()', 'the number of array elements']])}
${TIP('In bigger projects JSON is mapped to objects by libraries (Gson, Moshi, kotlinx.serialization), and requests are made with Retrofit.')}`),
      ex: [EX(T('Pogoda z serwera', 'Weather from the server'), A14_W, { steps: [['type', 'etMiasto', 'Gdańsk'], ['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Gdańsk: 1°C, «wiatr|wind» 25 km/h']] }), EX(T('Lista kapibar z serwera', 'A list of capybaras from the server'), A14_LIST, { steps: [['click', 'btnPobierz'], W, ['count', 'lvKapibary', 4]] })],
      tasks: [
        QZ(1, T('Który zapis to tablica JSON?', 'Which notation is a JSON array?'), ['[1, 2, 3]', '{1, 2, 3}', '(1, 2, 3)', '<1, 2, 3>'], T('Tablica w nawiasach kwadratowych, obiekt w klamrowych.', 'An array in square brackets, an object in curly braces.')),
        QZ(1, T('Którą klasą odczytasz obiekt JSON {"temp": 3}?', 'Which class reads the JSON object {"temp": 3}?'), ['JSONObject', 'JSONArray', 'Bundle', 'Cursor'], T('getInt("temp") zwróci 3.', 'getInt("temp") returns 3.')),
        QZ(2, T('Co się stanie przy getString("kolor"), gdy w obiekcie nie ma pola kolor?', 'What happens at getString("color") when there is no color field?'), [T('wyjątek JSONException', 'a JSONException'), T('wynik null', 'the result null'), T('pusty tekst', 'an empty string'), T('nic', 'nothing')], T('Bez wyjątku: optString("kolor", "brak").', 'Without an exception: optString("color", "none").')),
        QZ(3, T('Jak przejść po wszystkich elementach JSONArray tablica?', 'How do you go through all elements of a JSONArray?'), [KJ('for (i in 0 until tablica.length())', 'for (int i = 0; i < tablica.length(); i++)'), KJ('for (x in tablica)', 'for (Object x : tablica)'), KJ('tablica.forEach { }', 'tablica.forEach(x -> {})'), KJ('while (tablica.next())', 'while (tablica.next())')], T('JSONArray nie jest kolekcją – iterujemy po indeksach.', 'JSONArray is not a collection – iterate over indexes.')),
        OUT(1, T('Co pokaże tvWynik po pobraniu pogody dla Krakowa?', 'What does tvWynik show after fetching the weather for Kraków?'), A14_W, [['type', 'etMiasto', 'Kraków'], ['click', 'btnPobierz'], W], 'tvWynik', ['Kraków: 3°C, «wiatr|wind» 12 km/h', '«Błąd|Error»', 'Kraków'], T('Dla Krakowa serwer zwraca temp 5 i wiatr 8.', 'For Kraków the server returns temp 5 and wind 8.')),
        OUT(2, T('Co pokaże tvWynik po pobraniu listy kapibar?', 'What does tvWynik show after fetching the capybara list?'), A14_LIST, [['click', 'btnPobierz'], W], 'tvWynik', ['«Pobrano|Fetched»: 0', '«Pobrano|Fetched»: 5', ''], T('Serwer zwraca 4 kapibary.', 'The server returns 4 capybaras.')),
        OUT(2, T('Jaki tekst ma trzecia pozycja listy?', 'What text is the third list item?'), A14_LIST, [['click', 'btnPobierz'], W], 'lvKapibary#2', ['Bombel (45 kg)', 'Ruda', '3'], T('Kolejność jak w tablicy JSON: Kapi, Bombel, Ruda…', 'The JSON array order: Kapi, Bombel, Ruda…')),
        FILL(1, T('Uzupełnij odczyt liczby z pola "temp".', 'Fill in reading the number from the "temp" field.'), APP({ xml: X14, kt: W_K.replace('obiekt.getInt("temp")', 'obiekt.__{getInt}__("temp")'), java: W_J.replace('obiekt.getInt("temp")', 'obiekt.__{getInt}__("temp")') }),
          T('getInt – liczba całkowita.', 'getInt – an integer.'), { steps: [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Warszawa: 3°C, «wiatr|wind» 12 km/h']] }),
        FILL(2, T('Uzupełnij pobranie obiektu z tablicy JSON.', 'Fill in getting an object from the JSON array.'), APP({ xml: X14_LIST, kt: L_K.replace('tablica.getJSONObject(i)', 'tablica.__{getJSONObject}__(i)'), java: L_J.replace('tablica.getJSONObject(i)', 'tablica.__{getJSONObject}__(i)') }),
          T('Każdy element tablicy to obiekt z polami name, weight…', 'Each array element is an object with fields name, weight…'), { steps: [['click', 'btnPobierz'], W, ['itemText', 'lvKapibary', 0, 'Kapi (50 kg)']] }),
        BUG(2, T('Kliknij linię z błędem: po pobraniu lista na ekranie zostaje pusta (choć tvWynik pokazuje 4).', 'Click the buggy line: after fetching the on-screen list stays empty (though tvWynik shows 4).'), A14_LIST,
          { kt: ['            adapter.notifyDataSetChanged()', '            // adapter odświeży się sam'], java: ['                adapter.notifyDataSetChanged();', '                // adapter odświeży się sam'] }, T('Po zmianie danych trzeba powiadomić adapter.', 'After changing the data the adapter must be notified.'), { steps: [['click', 'btnPobierz'], W, ['count', 'lvKapibary', 4]] }),
        BUG(3, T('Kliknij linię z błędem: zamiast temperatury pokazuje się błąd (wyjątek JSONException).', 'Click the buggy line: an error shows instead of the temperature (a JSONException).'), A14_W,
          { kt: ['val temp = obiekt.getInt("temp")', 'val temp = obiekt.getInt("temperature")'], java: ['obiekt.getInt("temp")', 'obiekt.getInt("temperature")'] }, T('Klucz musi być dokładnie taki jak w JSON z serwera: "temp".', 'The key must match the server JSON exactly: "temp".'), { steps: [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Warszawa: 3°C, «wiatr|wind» 12 km/h']] }),
        CODE(2, T('Pokaż w tvWynik nazwę kapibary o id 3 pobraną z /capybaras/3 (pole name).', 'Show in tvWynik the name of the capybara with id 3 fetched from /capybaras/3 (the name field).'), APP({ xml: X14,
          kt: NK(`⟦val obiekt = JSONObject(pobierz("${API}/capybaras/3"))\nval nazwa = obiekt.getString("name")⟧`, 'tvWynik.text = nazwa', { km: PK_M }),
          java: NJ(`String nazwa;\ntry {\n⟦    JSONObject obiekt = new JSONObject(pobierz("${API}/capybaras/3"));\n    nazwa = obiekt.getString("name");⟧\n} catch (Exception e) {\n    nazwa = "«Błąd|Error»";\n}\nString wynik = nazwa;`, 'tvWynik.setText(wynik);', { jm: PJ_M }) }),
          [['click', 'btnPobierz'], W, ['text', 'tvWynik', 'Ruda']]),
        CODE(3, T('Pobierz listę /capybaras i pokaż w tvWynik sumę wag wszystkich kapibar, np. „Razem: 185 kg”.', 'Fetch /capybaras and show the total weight of all capybaras in tvWynik, e.g. “Total: 185 kg”.'), APP({ xml: X14,
          kt: NK(`⟦val tablica = JSONArray(pobierz("${API}/capybaras"))\nvar suma = 0\nfor (i in 0 until tablica.length()) suma += tablica.getJSONObject(i).getInt("weight")⟧`, 'tvWynik.text = "«Razem|Total»: $suma kg"', { km: PK_M }),
          java: NJ(`int s = 0;\ntry {\n⟦    JSONArray tablica = new JSONArray(pobierz("${API}/capybaras"));\n    for (int i = 0; i < tablica.length(); i++) s += tablica.getJSONObject(i).getInt("weight");⟧\n} catch (Exception e) { }\nint suma = s;`, 'tvWynik.setText("«Razem|Total»: " + suma + " kg");', { jm: PJ_M }) }),
          [['click', 'btnPobierz'], W, ['text', 'tvWynik', '«Razem|Total»: 185 kg']]),
      ],
    }),
    LES('ne-post', T('Wysyłanie danych: POST', 'Sending data: POST'), {
      theory: T(`<p>Protokół <b>HTTP</b> ma metody: <b>GET</b> (pobierz), <b>POST</b> (wyślij / utwórz), PUT (zmień), DELETE (usuń). Serwer odpowiada <b>kodem</b>:</p>
${TABLE(['Kod', 'Znaczenie'], [['200 OK', 'sukces'], ['201 Created', 'utworzono nowy zasób (po POST)'], ['400 Bad Request', 'złe dane w zapytaniu'], ['401 / 403', 'brak logowania / brak dostępu'], ['404 Not Found', 'nie ma takiego zasobu'], ['500', 'błąd serwera']])}
<p>POST wysyłasz przez <code>HttpURLConnection</code> – ustawiasz metodę, nagłówek typu treści, włączasz <code>doOutput</code> i zapisujesz JSON do strumienia wyjściowego:</p>
${SNIP(`val polaczenie = URL("${API}/capybaras").openConnection() as HttpURLConnection
polaczenie.requestMethod = "POST"
polaczenie.setRequestProperty("Content-Type", "application/json")
polaczenie.doOutput = true
polaczenie.outputStream.write(cialo.toString().toByteArray())
val kod = polaczenie.responseCode                 // 201
val odpowiedz = polaczenie.inputStream.bufferedReader().readText()`, `HttpURLConnection polaczenie = (HttpURLConnection) new URL("${API}/capybaras").openConnection();
polaczenie.setRequestMethod("POST");
polaczenie.setRequestProperty("Content-Type", "application/json");
polaczenie.setDoOutput(true);
polaczenie.getOutputStream().write(cialo.toString().getBytes());
int kod = polaczenie.getResponseCode();           // 201`)}
${WARN('Android domyślnie blokuje nieszyfrowane http:// – używaj https://.')}`,
      `<p>The <b>HTTP</b> protocol has methods: <b>GET</b> (fetch), <b>POST</b> (send / create), PUT (change), DELETE (remove). The server replies with a <b>code</b>:</p>
${TABLE(['Code', 'Meaning'], [['200 OK', 'success'], ['201 Created', 'a new resource was created (after POST)'], ['400 Bad Request', 'bad data in the request'], ['401 / 403', 'not logged in / no access'], ['404 Not Found', 'no such resource'], ['500', 'server error']])}
<p>You send a POST with <code>HttpURLConnection</code> – set the method, the content type header, turn on <code>doOutput</code> and write the JSON to the output stream:</p>
${SNIP(`val conn = URL("${API}/capybaras").openConnection() as HttpURLConnection
conn.requestMethod = "POST"
conn.setRequestProperty("Content-Type", "application/json")
conn.doOutput = true
conn.outputStream.write(body.toString().toByteArray())
val code = conn.responseCode                      // 201
val response = conn.inputStream.bufferedReader().readText()`, `HttpURLConnection conn = (HttpURLConnection) new URL("${API}/capybaras").openConnection();
conn.setRequestMethod("POST");
conn.setRequestProperty("Content-Type", "application/json");
conn.setDoOutput(true);
conn.getOutputStream().write(body.toString().getBytes());
int code = conn.getResponseCode();                // 201`)}
${WARN('Android blocks unencrypted http:// by default – use https://.')}`),
      ex: [EX(T('Dodawanie kapibary na serwerze', 'Adding a capybara on the server'), A14_POST, { steps: [['type', 'etNazwa', 'Fasolka'], ['click', 'btnWyslij'], W, ['text', 'tvWynik', '«Dodano|Added», id = 5']] })],
      tasks: [
        QZ(1, T('Którą metodą HTTP wysyłasz nowe dane na serwer?', 'Which HTTP method sends new data to the server?'), ['POST', 'GET', 'HEAD', 'OPTIONS'], T('GET pobiera, POST tworzy.', 'GET fetches, POST creates.')),
        QZ(1, T('Co oznacza kod odpowiedzi 404?', 'What does response code 404 mean?'), [T('nie znaleziono zasobu', 'resource not found'), T('sukces', 'success'), T('błąd serwera', 'server error'), T('utworzono', 'created')], T('Np. GET /capybaras/99.', 'E.g. GET /capybaras/99.')),
        QZ(2, T('Który kod zwraca serwer po poprawnym utworzeniu zasobu przez POST?', 'Which code does the server return after creating a resource with POST?'), ['201', '200', '302', '500'], T('201 Created.', '201 Created.')),
        QZ(2, T('Co trzeba włączyć, zanim zapiszesz dane do outputStream połączenia?', 'What must be enabled before writing to the connection’s outputStream?'), [KJ('doOutput = true', 'setDoOutput(true)'), KJ('doInput = false', 'setDoInput(false)'), KJ('useCaches = true', 'setUseCaches(true)'), T('nic', 'nothing')], T('Bez tego: ProtocolException.', 'Otherwise: ProtocolException.')),
        QZ(3, T('Dlaczego zapytanie na http://api.kapipasta.pl się nie powiedzie?', 'Why does a request to http://api.kapipasta.pl fail?'), [T('Android domyślnie blokuje ruch nieszyfrowany (cleartext)', 'Android blocks unencrypted (cleartext) traffic by default'), T('brak takiego serwera', 'there is no such server'), T('http jest szybsze', 'http is faster'), T('powiedzie się', 'it succeeds')], T('Od Androida 9 trzeba używać https albo jawnie zezwolić na http.', 'Since Android 9 use https or explicitly allow http.')),
        OUT(1, T('Co pokaże tvWynik po wysłaniu kapibary „Fasolka”?', 'What does tvWynik show after sending the capybara “Fasolka”?'), A14_POST, [['type', 'etNazwa', 'Fasolka'], ['click', 'btnWyslij'], W], 'tvWynik', ['«Dodano|Added», id = 4', '«Błąd|Error» 400', 'Fasolka'], T('Na serwerze są 4 kapibary – nowa dostaje id 5.', 'The server has 4 capybaras – the new one gets id 5.')),
        OUT(2, T('Co pokaże tvWynik po kliknięciu WYŚLIJ z pustym imieniem?', 'What does tvWynik show after clicking SEND with an empty name?'), A14_POST, [['click', 'btnWyslij'], W], 'tvWynik', ['«Dodano|Added», id = 5', '«Błąd|Error» 404', '«Błąd|Error» 201'], T('Serwer wymaga pola name – odpowiada 400.', 'The server requires the name field – it replies 400.')),
        BUG(2, T('Kliknij linię z błędem: serwer odpowiada 404, bo dostaje zapytanie GET zamiast POST.', 'Click the buggy line: the server replies 404 because it gets GET instead of POST.'), A14_POST,
          { kt: ['        polaczenie.requestMethod = "POST"', '        polaczenie.requestMethod = "GET"'], java: ['            polaczenie.setRequestMethod("POST");', '            polaczenie.setRequestMethod("GET");'] }, T('Dodawanie zasobu to POST.', 'Adding a resource is POST.'), { steps: [['type', 'etNazwa', 'Fasolka'], ['click', 'btnWyslij'], W, ['text', 'tvWynik', '«Dodano|Added», id = 5']] }),
      ],
    }),
  ],
});
