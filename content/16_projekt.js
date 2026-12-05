// Dział 16: Realizacja zaawansowanej aplikacji w ramach projektu
DICT_ADD({ Zwierze: 'Animal', zoo: 'zoo', etWaga: 'etWeight', btnDodaj: 'btnAdd', tvPodsumowanie: 'tvSummary', lvZoo: 'lvZoo', podsumuj: 'summarize', opis: 'desc', sredniaWaga: 'averageWeight', najciezsze: 'heaviest', etStopnie: 'etDegrees', rgKierunek: 'rgDirection', rbNaF: 'rbToF', rbNaC: 'rbToC', btnPrzelicz: 'btnConvert', przelicz: 'convert', stopnie: 'degrees', naFahrenheita: 'toFahrenheit', naCelsjusza: 'toCelsius', wartosc: 'value', zwierzeta: 'animals', gatunek: 'species', zwierze: 'animal' });
// --- model ---
const ZW_K = `data class Zwierze(val imie: String, val waga: Int) {
    fun opis(): String = "$imie ($waga kg)"
}`;
const ZW_J = `public class Zwierze {
    private final String imie;
    private final int waga;

    public Zwierze(String imie, int waga) {
        this.imie = imie;
        this.waga = waga;
    }

    public String getImie() { return imie; }
    public int getWaga() { return waga; }

    public String opis() { return imie + " (" + waga + " kg)"; }
}`;
const MODEL = { ktFiles: { 'Zwierze.kt': fileK(ZW_K) }, javaFiles: { 'Zwierze.java': fileJ(ZW_J) } };
const MCON = (k, j, o) => APP(Object.assign({ xml: CON_XML, kt: KACT({ create: k, methods: o && o.km }), java: JACT({ create: j, methods: o && o.jm }) }, MODEL));
// --- aplikacja KapiZoo ---
const X16 = COL([
  V('TextView', { id: 'tvTytul', w: 'm', text: 'KapiZoo', textSize: '26sp', textColor: '#FFFFFF', background: '#2E7D32', gravity: 'center', padding: '8dp' }),
  V('EditText', { id: 'etImie', w: 'm', hint: '«Imię|Name»' }),
  V('EditText', { id: 'etWaga', w: 'm', hint: '«Waga (kg)|Weight (kg)»', inputType: 'number' }),
  V('Button', { id: 'btnDodaj', text: '«DODAJ|ADD»', layout_gravity: 'center' }),
  V('TextView', { id: 'tvPodsumowanie', text: '«Zwierząt|Animals»: 0', layout_gravity: 'center' }),
  V('ListView', { id: 'lvZoo', w: 'm', h: '0dp', layout_weight: '1' })]);
const SUM_K = `private fun podsumuj() {
    val tekst = if (zoo.isEmpty()) "«Zwierząt|Animals»: 0"
        else "«Zwierząt|Animals»: \${zoo.size}, «średnia waga|average weight»: \${zoo.sumOf { it.waga } / zoo.size} kg"
    findViewById<TextView>(R.id.tvPodsumowanie).text = tekst
}`;
const SUM_J = `private void podsumuj() {
    String tekst;
    if (zoo.isEmpty()) {
        tekst = "«Zwierząt|Animals»: 0";
    } else {
        int suma = 0;
        for (Zwierze z : zoo) suma += z.getWaga();
        tekst = "«Zwierząt|Animals»: " + zoo.size() + ", «średnia waga|average weight»: " + (suma / zoo.size()) + " kg";
    }
    TextView tvPodsumowanie = findViewById(R.id.tvPodsumowanie);
    tvPodsumowanie.setText(tekst);
}`;
const ZOO_K = (o) => KACT({ fields: 'private val zoo = mutableListOf<Zwierze>()\nprivate val opisy = mutableListOf<String>()\nprivate lateinit var adapter: ArrayAdapter<String>', create: `adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, opisy)
val lvZoo = findViewById<ListView>(R.id.lvZoo)
lvZoo.adapter = adapter
val etImie = findViewById<EditText>(R.id.etImie)
val etWaga = findViewById<EditText>(R.id.etWaga)
findViewById<Button>(R.id.btnDodaj).setOnClickListener {
${(o && o.addK) || `    val imie = etImie.text.toString().trim()
    val waga = etWaga.text.toString().toIntOrNull()
    if (imie.isEmpty() || waga == null || waga <= 0) {
        Toast.makeText(this, "«Podaj imię i wagę|Enter a name and a weight»", Toast.LENGTH_SHORT).show()
    } else {
        zoo.add(Zwierze(imie, waga))
        odswiez()
        etImie.setText("")
        etWaga.setText("")
    }`}
}
lvZoo.setOnItemClickListener { parent, view, position, id ->
${(o && o.clickK) || `    zoo.removeAt(position)
    odswiez()`}
}`, methods: `private fun odswiez() {
    opisy.clear()
    for (z in zoo) opisy.add(z.opis())
    adapter.notifyDataSetChanged()
    podsumuj()
}

${(o && o.sumK) || SUM_K}` });
const ZOO_J = (o) => JACT({ fields: 'private ArrayList<Zwierze> zoo = new ArrayList<>();\nprivate ArrayList<String> opisy = new ArrayList<>();\nprivate ArrayAdapter<String> adapter;', create: `adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, opisy);
ListView lvZoo = findViewById(R.id.lvZoo);
lvZoo.setAdapter(adapter);
EditText etImie = findViewById(R.id.etImie);
EditText etWaga = findViewById(R.id.etWaga);
Button btnDodaj = findViewById(R.id.btnDodaj);
btnDodaj.setOnClickListener(v -> {
${(o && o.addJ) || `    String imie = etImie.getText().toString().trim();
    String tekstWagi = etWaga.getText().toString();
    int waga = tekstWagi.isEmpty() ? 0 : Integer.parseInt(tekstWagi);
    if (imie.isEmpty() || waga <= 0) {
        Toast.makeText(this, "«Podaj imię i wagę|Enter a name and a weight»", Toast.LENGTH_SHORT).show();
    } else {
        zoo.add(new Zwierze(imie, waga));
        odswiez();
        etImie.setText("");
        etWaga.setText("");
    }`}
});
lvZoo.setOnItemClickListener((parent, view, position, id) -> {
${(o && o.clickJ) || `    zoo.remove(position);
    odswiez();`}
});`, methods: `private void odswiez() {
    opisy.clear();
    for (Zwierze z : zoo) opisy.add(z.opis());
    adapter.notifyDataSetChanged();
    podsumuj();
}

${(o && o.sumJ) || SUM_J}` });
const ZOO = (o) => APP(Object.assign({ xml: X16, kt: ZOO_K(o), java: ZOO_J(o) }, MODEL));
const ADD = (imie, waga) => [['type', 'etImie', imie], ['type', 'etWaga', String(waga)], ['click', 'btnDodaj']];
DICT_ADD({ getWaga: 'getWeight', getImie: 'getName', czyDuze: 'checkBig', opisy: 'descs', tekstWagi: 'weightText', odswiez: 'refresh', z: 'z' });
// --- arkusz próbny: przelicznik temperatur ---
const X16_T = COL([
  V('TextView', { id: 'tvTytul', w: 'm', text: '«Przelicznik temperatur. Autor: 00000000000|Temperature converter. Author: 00000000000»', textSize: '24sp', textColor: '#FFFFFF', background: '#1565C0', padding: '8dp' }),
  V('EditText', { id: 'etStopnie', w: 'm', hint: '«Temperatura|Temperature»', inputType: 'numberDecimal|numberSigned', layout_margin: '10dp' }),
  V('RadioGroup', { id: 'rgKierunek', orientation: 'horizontal', checkedButton: '@id/rbNaF', layout_gravity: 'center' }, [V('RadioButton', { id: 'rbNaF', text: '°C → °F' }), V('RadioButton', { id: 'rbNaC', text: '°F → °C' })]),
  V('Button', { id: 'btnPrzelicz', text: '«PRZELICZ|CONVERT»', backgroundTint: '#1565C0', layout_gravity: 'center', layout_margin: '10dp' }),
  V('TextView', { id: 'tvWynik', text: '«Wynik|Result»: ', textSize: '20sp', layout_gravity: 'center', layout_margin: '10dp' })], { background: '#E3F2FD' });
const T_K = (o) => KACT({ create: `val etStopnie = findViewById<EditText>(R.id.etStopnie)
val rgKierunek = findViewById<RadioGroup>(R.id.rgKierunek)
val tvWynik = findViewById<TextView>(R.id.tvWynik)
findViewById<Button>(R.id.btnPrzelicz).setOnClickListener {
${(o && o.clickK) || `    val wartosc = etStopnie.text.toString().replace(',', '.').toDoubleOrNull()
    if (wartosc == null) {
        tvWynik.text = "«Wynik|Result»: «błędne dane|invalid input»"
    } else if (rgKierunek.checkedRadioButtonId == R.id.rbNaF) {
        tvWynik.text = "«Wynik|Result»: " + String.format("%.1f", naFahrenheita(wartosc)) + " °F"
    } else {
        tvWynik.text = "«Wynik|Result»: " + String.format("%.1f", naCelsjusza(wartosc)) + " °C"
    }`}
}`, methods: `${DOCK('naFahrenheita', '«zamienia stopnie Celsjusza na Fahrenheita: F = C · 9 / 5 + 32|converts Celsius to Fahrenheit: F = C · 9 / 5 + 32»', '«c – temperatura w °C|c – temperature in °C»', '«Double – temperatura w °F|Double – temperature in °F»')}
private fun naFahrenheita(c: Double): Double {
${(o && o.fK) || '    return c * 9 / 5 + 32'}
}

private fun naCelsjusza(f: Double): Double {
${(o && o.cK) || '    return (f - 32) * 5 / 9'}
}` });
const T_J = (o) => JACT({ create: `EditText etStopnie = findViewById(R.id.etStopnie);
RadioGroup rgKierunek = findViewById(R.id.rgKierunek);
TextView tvWynik = findViewById(R.id.tvWynik);
Button btnPrzelicz = findViewById(R.id.btnPrzelicz);
btnPrzelicz.setOnClickListener(v -> {
${(o && o.clickJ) || `    String tekst = etStopnie.getText().toString().replace(',', '.');
    if (tekst.isEmpty() || tekst.equals("-")) {
        tvWynik.setText("«Wynik|Result»: «błędne dane|invalid input»");
    } else if (rgKierunek.getCheckedRadioButtonId() == R.id.rbNaF) {
        tvWynik.setText("«Wynik|Result»: " + String.format("%.1f", naFahrenheita(Double.parseDouble(tekst))) + " °F");
    } else {
        tvWynik.setText("«Wynik|Result»: " + String.format("%.1f", naCelsjusza(Double.parseDouble(tekst))) + " °C");
    }`}
});`, methods: `${DOCK('naFahrenheita', '«zamienia stopnie Celsjusza na Fahrenheita: F = C · 9 / 5 + 32|converts Celsius to Fahrenheit: F = C · 9 / 5 + 32»', '«c – temperatura w °C|c – temperature in °C»', '«double – temperatura w °F|double – temperature in °F»')}
private double naFahrenheita(double c) {
${(o && o.fJ) || '    return c * 9 / 5 + 32;'}
}

private double naCelsjusza(double f) {
${(o && o.cJ) || '    return (f - 32) * 5 / 9;'}
}` });
const TEMP = (o) => APP({ xml: X16_T, kt: T_K(o), java: T_J(o) });
CH({
  id: 'projekt', icon: { neutral: '🏗️', robot: '🏗️', mechanik: '🏗️', profesor: '🏗️' },
  name: { neutral: T('Projekt: zaawansowana aplikacja', 'Project: an advanced app'), robot: T('Budujemy własnego robota', 'Building our own robot'), mechanik: T('Składamy pojazd od zera', 'Building a vehicle from scratch'), profesor: T('Projekt zaliczeniowy', 'The final project') },
  topic: T('etapy projektu (wymagania, makieta, model danych, interfejs, logika, testy, dokumentacja), klasa modelu, lista obiektów z adapterem, walidacja formularza, podsumowania; arkusz próbny INF.04: przelicznik temperatur', 'project stages (requirements, mock-up, data model, UI, logic, tests, documentation), a model class, a list of objects with an adapter, form validation, summaries; an INF.04 practice sheet: a temperature converter'),
  ek: ['1.2', '1.3', '2.2', '2.6', '2.7', '2.11'],
  lessons: [
    LES('pr-plan', T('Jak prowadzić projekt aplikacji', 'How to run an app project'), {
      theory: T(`<p>Większą aplikację buduje się etapami – każdy kończy się czymś, co działa:</p>
<ol><li><b>Wymagania</b> – co aplikacja ma robić (lista funkcji, np. „dodaj zwierzę”, „usuń kliknięciem”, „pokaż średnią wagę”).</li>
<li><b>Makieta</b> ekranów – szkic albo projekt w edytorze (tu: 🎨 CappyCoder), potem XML.</li>
<li><b>Model danych</b> – klasy opisujące obiekty (${KJ('<code>data class Zwierze(val imie: String, val waga: Int)</code>', 'klasa <code>Zwierze</code> z polami, konstruktorem i getterami')}).</li>
<li><b>Logika</b> – zdarzenia, walidacja danych, obliczenia w osobnych, dobrze nazwanych metodach.</li>
<li><b>Testy</b> – uruchomienie w emulatorze dla typowych i <b>brzegowych</b> danych (puste pole, zero, liczba ujemna, bardzo długi tekst).</li>
<li><b>Dokumentacja</b> – komentarze do funkcji, zrzuty ekranu, opis działania.</li></ol>
${TABLE(['Dobra praktyka', 'Dlaczego'], [['znaczące nazwy (btnDodaj, sredniaWaga)', 'kod czyta się jak opis'], ['jedna metoda = jedno zadanie (odswiez, podsumuj)', 'łatwiej poprawić i przetestować'], ['dane w modelu, a nie w widokach', 'widoki tylko pokazują stan'], ['kontrola wersji (git, commit po każdym etapie)', 'można wrócić do działającej wersji'], ['walidacja danych użytkownika', 'brak awarii przy złych danych']])}
${EXAM('Na egzaminie te same zasady oceniają egzaminatorzy: czytelność kodu, nazwy, komentarz dokumentujący, działanie zgodne z opisem i zrzuty. Zaplanuj kolejność: najpierw wygląd (XML), potem zdarzenia, na końcu testy i zrzuty.')}`,
      `<p>A bigger app is built in stages – each ends with something that works:</p>
<ol><li><b>Requirements</b> – what the app must do (a list of features, e.g. “add an animal”, “remove by clicking”, “show the average weight”).</li>
<li>A <b>mock-up</b> of the screens – a sketch or a design in an editor (here: 🎨 CappyCoder), then XML.</li>
<li>The <b>data model</b> – classes describing the objects (${KJ('<code>data class Animal(val name: String, val weight: Int)</code>', 'an <code>Animal</code> class with fields, a constructor and getters')}).</li>
<li><b>Logic</b> – events, data validation, calculations in separate, well-named methods.</li>
<li><b>Tests</b> – running in the emulator with typical and <b>edge-case</b> data (an empty field, zero, a negative number, a very long text).</li>
<li><b>Documentation</b> – function comments, screenshots, a description.</li></ol>
${TABLE(['Good practice', 'Why'], [['meaningful names (btnAdd, averageWeight)', 'the code reads like a description'], ['one method = one job (refresh, summarize)', 'easier to fix and test'], ['data in the model, not in views', 'views only show the state'], ['version control (git, a commit after each stage)', 'you can return to a working version'], ['validating user input', 'no crashes on bad data']])}
${EXAM('At the exam the examiners check the same things: code readability, names, the documentation comment, behaviour matching the description and the screenshots. Plan the order: first the look (XML), then the events, finally tests and screenshots.')}`),
      tasks: [
        QZ(1, T('Od czego zaczyna się projekt aplikacji?', 'What does an app project start with?'), [T('od wymagań – listy funkcji aplikacji', 'with requirements – a list of the app’s features'), T('od pisania kodu', 'with writing code'), T('od publikacji w sklepie', 'with publishing in the store'), T('od testów', 'with tests')], T('Najpierw ustalasz, co aplikacja ma robić.', 'First decide what the app must do.')),
        QZ(1, T('Co to jest makieta (mock-up)?', 'What is a mock-up?'), [T('szkic wyglądu ekranów przed programowaniem', 'a sketch of the screens before programming'), T('kopia zapasowa', 'a backup copy'), T('rodzaj testu', 'a kind of test'), T('plik APK', 'an APK file')], T('Narzędzia RAD (projektant, CappyCoder) przyspieszają tworzenie makiety.', 'RAD tools (a designer, CappyCoder) speed up mock-ups.')),
        QZ(2, T('Które dane testowe są „brzegowe” dla pola wagi?', 'Which test data are “edge cases” for a weight field?'), [T('puste pole, 0, liczba ujemna', 'an empty field, 0, a negative number'), T('50', '50'), T('45 i 52', '45 and 52'), T('dowolna poprawna waga', 'any valid weight')], T('Błędy najczęściej pojawiają się na granicach.', 'Bugs usually appear at the boundaries.')),
        QZ(2, T('Do czego służy system kontroli wersji git w projekcie?', 'What is git used for in a project?'), [T('zapisuje historię zmian i pozwala wrócić do działającej wersji', 'it records the history of changes and lets you return to a working version'), T('kompiluje kod', 'it compiles code'), T('testuje aplikację', 'it tests the app'), T('publikuje w sklepie', 'it publishes to the store')], T('W Android Studio: VCS → Commit.', 'In Android Studio: VCS → Commit.')),
        QZ(2, T('Dlaczego obliczenia (np. średnia) warto wydzielić do osobnej metody?', 'Why put calculations (e.g. an average) into a separate method?'), [T('kod jest czytelniejszy i łatwiej go testować', 'the code is clearer and easier to test'), T('bo inaczej się nie skompiluje', 'otherwise it will not compile'), T('bo jest szybszy', 'it is faster'), T('nie warto', 'it is not worth it')], T('Metoda z dobrą nazwą dokumentuje sama siebie.', 'A well-named method documents itself.')),
        QZ(3, T('Która nazwa zmiennej najlepiej spełnia wymaganie „znaczące nazwy” z arkusza INF.04?', 'Which variable name best meets the INF.04 “meaningful names” requirement?'), ['sredniaWaga', 'x2', 'zmienna', 'tmp1'], T('Nazwa mówi, co przechowuje zmienna.', 'The name says what the variable holds.')),
        QZ(3, T('Jakie narzędzia wspierają tworzenie aplikacji mobilnej oprócz IDE?', 'Which tools besides the IDE support building a mobile app?'), [T('emulator, Logcat, debuger, git, Gradle', 'the emulator, Logcat, the debugger, git, Gradle'), T('tylko edytor tekstu', 'only a text editor'), T('tylko przeglądarka', 'only a browser'), T('arkusz kalkulacyjny', 'a spreadsheet')], T('Efekt 1.3: rozpoznaje narzędzia w procesie tworzenia aplikacji.', 'Outcome 1.3: recognises the tools used in building apps.')),
      ],
    }),
    LES('pr-model', T('Model danych', 'The data model'), {
      theory: T(`<p>Dane aplikacji opisuje <b>klasa modelu</b>. Obiekty trzymasz w liście, a widoki tylko je pokazują:</p>
${SNIP(ZW_K + `

val zoo = mutableListOf<Zwierze>()
zoo.add(Zwierze("Kapi", 50))
val srednia = zoo.sumOf { it.waga } / zoo.size
val najciezsze = zoo.maxByOrNull { it.waga }`, ZW_J + `

List<Zwierze> zoo = new ArrayList<>();
zoo.add(new Zwierze("Kapi", 50));
int suma = 0;
for (Zwierze z : zoo) suma += z.getWaga();
int srednia = suma / zoo.size();`)}
${KJ(TIP('<code>data class</code> sama tworzy equals, hashCode, toString i copy. Kolekcje mają gotowe funkcje: sumOf, maxByOrNull, filter, sortedBy.'), TIP('Pola klasy modelu są prywatne (hermetyzacja), a dostęp dają gettery. Na egzaminie INF.04 to element oceniany w zadaniu z klasą.'))}`,
      `<p>The app’s data is described by a <b>model class</b>. Objects live in a list and views only show them:</p>
${SNIP(ZW_K.replace(/imie/g, 'name').replace(/waga/g, 'weight').replace('Zwierze', 'Animal').replace('fun opis', 'fun desc') + `

val zoo = mutableListOf<Animal>()
zoo.add(Animal("Kapi", 50))
val average = zoo.sumOf { it.weight } / zoo.size
val heaviest = zoo.maxByOrNull { it.weight }`, `public class Animal { … }   // private fields, a constructor, getters

List<Animal> zoo = new ArrayList<>();
zoo.add(new Animal("Kapi", 50));
int sum = 0;
for (Animal z : zoo) sum += z.getWeight();
int average = sum / zoo.size();`)}
${KJ(TIP('A <code>data class</code> creates equals, hashCode, toString and copy itself. Collections have ready functions: sumOf, maxByOrNull, filter, sortedBy.'), TIP('Model fields are private (encapsulation) and accessed through getters. At the INF.04 exam this is checked in the class task.'))}`),
      tasks: [
        QZ(1, KJ(T('Co automatycznie tworzy data class?', 'What does a data class create automatically?'), T('Dlaczego pola klasy Zwierze są prywatne?', 'Why are Zwierze’s fields private?')), [KJ(T('equals, hashCode, toString i copy', 'equals, hashCode, toString and copy'), T('hermetyzacja – dostęp tylko przez metody (gettery)', 'encapsulation – access only through methods (getters)')), KJ(T('interfejs użytkownika', 'the user interface'), T('bo Java tego wymaga', 'Java requires it')), KJ(T('bazę danych', 'a database'), T('dla szybkości', 'for speed')), KJ(T('nic', 'nothing'), T('bez powodu', 'no reason'))], T('Model to podstawa czytelnego projektu.', 'The model is the basis of a clean project.')),
        OUT(1, T('Co wypisze kod?', 'What does the code print?'), MCON('val z = Zwierze("Kapi", 50)\nprintln(z.opis())', 'Zwierze z = new Zwierze("Kapi", 50);\nSystem.out.println(z.opis());'), [], 'log', ['Kapi 50', 'Zwierze(Kapi, 50)', 'Kapi'], T('opis() składa imię i wagę.', 'opis() combines the name and the weight.')),
        OUT(2, T('Co wypisze kod (średnia całkowita)?', 'What does the code print (integer average)?'), MCON('val zoo = listOf(Zwierze("Kapi", 50), Zwierze("Ruda", 38), Zwierze("Pasta", 52))\nprintln(zoo.sumOf { it.waga } / zoo.size)', 'List<Zwierze> zoo = Arrays.asList(new Zwierze("Kapi", 50), new Zwierze("Ruda", 38), new Zwierze("Pasta", 52));\nint suma = 0;\nfor (Zwierze z : zoo) suma += z.getWaga();\nSystem.out.println(suma / zoo.size());'), [], 'log', ['46.6', '140', '47'], T('140 / 3 = 46 (dzielenie całkowite).', '140 / 3 = 46 (integer division).')),
        OUT(3, T('Co wypisze kod?', 'What does the code print?'), MCON('val zoo = listOf(Zwierze("Kapi", 50), Zwierze("Ruda", 38), Zwierze("Pasta", 52))\nval lekkie = zoo.filter { it.waga < 51 }.map { it.imie }\nprintln(lekkie.size)\nprintln(lekkie.last())', 'List<Zwierze> zoo = Arrays.asList(new Zwierze("Kapi", 50), new Zwierze("Ruda", 38), new Zwierze("Pasta", 52));\nList<String> lekkie = new ArrayList<>();\nfor (Zwierze z : zoo) if (z.getWaga() < 51) lekkie.add(z.getImie());\nSystem.out.println(lekkie.size());\nSystem.out.println(lekkie.get(lekkie.size() - 1));'), [], 'log', ['3\nPasta', '2\nKapi', '1\nRuda'], T('Lżejsze niż 51: Kapi, Ruda – ostatnia to Ruda.', 'Lighter than 51: Kapi, Ruda – the last is Ruda.')),
        CODE(2, T('Wypisz imię najcięższego zwierzęcia z listy zoo.', 'Print the name of the heaviest animal in zoo.'), MCON('val zoo = listOf(Zwierze("Kapi", 50), Zwierze("Ruda", 38), Zwierze("Pasta", 52))\n⟦val najciezsze = zoo.maxByOrNull { it.waga }\nprintln(najciezsze?.imie)⟧', 'List<Zwierze> zoo = Arrays.asList(new Zwierze("Kapi", 50), new Zwierze("Ruda", 38), new Zwierze("Pasta", 52));\n⟦Zwierze najciezsze = zoo.get(0);\nfor (Zwierze z : zoo) if (z.getWaga() > najciezsze.getWaga()) najciezsze = z;\nSystem.out.println(najciezsze.getImie());⟧'),
          [['logIs', 'Pasta']]),
        CODE(3, T('Dopisz do klasy Zwierze metodę czyDuze(), która zwraca true dla wagi ≥ 50. Kod wypisze wynik dla Kapi (50) i Rudej (38).', 'Add czyDuze() to Zwierze returning true for weight ≥ 50. The code prints it for Kapi (50) and Ruda (38).'), APP({ xml: CON_XML, kt: KACT({ create: 'println(Zwierze("Kapi", 50).czyDuze())\nprintln(Zwierze("Ruda", 38).czyDuze())' }), java: JACT({ create: 'System.out.println(new Zwierze("Kapi", 50).czyDuze());\nSystem.out.println(new Zwierze("Ruda", 38).czyDuze());' }),
          ktFiles: { 'Zwierze.kt': fileK(ZW_K.replace('\n}', '\n⟦    fun czyDuze(): Boolean = waga >= 50⟧\n}')) }, javaFiles: { 'Zwierze.java': fileJ(ZW_J.replace(/\n}$/, '\n\n⟦    public boolean czyDuze() { return waga >= 50; }⟧\n}')) } }),
          [['logIs', 'true\nfalse']], { file: 'Zwierze.kt' }),
      ],
    }),
    LES('pr-zoo', T('Aplikacja KapiZoo', 'The KapiZoo app'), {
      theory: T(`<p>Łączymy wszystko w jedną aplikację. Wymagania <b>KapiZoo</b>:</p>
<ul><li>pola: imię i waga (klawiatura numeryczna), przycisk DODAJ;</li>
<li>walidacja: puste imię albo waga ≤ 0 / brak wagi → Toast „Podaj imię i wagę”, nic nie jest dodawane;</li>
<li>poprawne dane → zwierzę trafia na listę (opis „Kapi (50 kg)”), pola są czyszczone;</li>
<li>pod przyciskiem podsumowanie: „Zwierząt: n, średnia waga: s kg” (dla pustej listy: „Zwierząt: 0”);</li>
<li>kliknięcie pozycji listy usuwa zwierzę i odświeża podsumowanie.</li></ul>
<p>Kod dzieli się na metody: <code>odswiez()</code> (lista → adapter → podsumowanie) i <code>podsumuj()</code>. Model to klasa <code>Zwierze</code>.</p>
${TIP('Otwórz przykład w 🎨 CappyCoder, zmień wygląd i wstaw z powrotem do zadania – tak pracuje się nad projektem.')}`,
      `<p>We put everything together into one app. <b>KapiZoo</b> requirements:</p>
<ul><li>fields: name and weight (numeric keyboard), an ADD button;</li>
<li>validation: an empty name or weight ≤ 0 / no weight → the Toast “Enter a name and a weight”, nothing is added;</li>
<li>valid data → the animal goes onto the list (description “Kapi (50 kg)”), the fields are cleared;</li>
<li>under the button a summary: “Animals: n, average weight: s kg” (for an empty list: “Animals: 0”);</li>
<li>clicking a list item removes the animal and refreshes the summary.</li></ul>
<p>The code is split into methods: <code>refresh()</code> (list → adapter → summary) and <code>summarize()</code>. The model is the <code>Animal</code> class.</p>
${TIP('Open the example in 🎨 CappyCoder, change the look and insert it back into the task – that is how you work on a project.')}`),
      ex: [EX('KapiZoo', ZOO(), { steps: ADD('Kapi', 50).concat(ADD('Ruda', 38), [['text', 'tvPodsumowanie', '«Zwierząt|Animals»: 2, «średnia waga|average weight»: 44 kg']]) })],
      tasks: [
        OUT(1, T('Co pokaże tvPodsumowanie po dodaniu Kapi (50) i Pasty (52)?', 'What does tvPodsumowanie show after adding Kapi (50) and Pasta (52)?'), ZOO(), ADD('Kapi', 50).concat(ADD('Pasta', 52)), 'tvPodsumowanie', ['«Zwierząt|Animals»: 2, «średnia waga|average weight»: 102 kg', '«Zwierząt|Animals»: 0', '«Zwierząt|Animals»: 2, «średnia waga|average weight»: 50 kg'], T('(50 + 52) / 2 = 51.', '(50 + 52) / 2 = 51.')),
        OUT(2, T('Jaki Toast pojawi się po kliknięciu DODAJ z imieniem „Bombel” i wagą 0?', 'Which Toast appears after ADD with the name “Bombel” and weight 0?'), ZOO(), ADD('Bombel', 0), 'toast', ['«Dodano|Added»', 'Bombel (0 kg)', '«Błąd|Error»'], T('Waga musi być większa od 0.', 'The weight must be greater than 0.')),
        OUT(2, T('Co pokaże tvPodsumowanie po dodaniu trzech zwierząt (50, 38, 52) i kliknięciu pierwszej pozycji?', 'What does tvPodsumowanie show after adding three animals (50, 38, 52) and clicking the first item?'), ZOO(), ADD('Kapi', 50).concat(ADD('Ruda', 38), ADD('Pasta', 52), [['item', 'lvZoo', 0]]), 'tvPodsumowanie', ['«Zwierząt|Animals»: 3, «średnia waga|average weight»: 46 kg', '«Zwierząt|Animals»: 2, «średnia waga|average weight»: 51 kg', '«Zwierząt|Animals»: 0'], T('Zostają Ruda i Pasta: (38 + 52) / 2 = 45.', 'Ruda and Pasta remain: (38 + 52) / 2 = 45.')),
        OUT(3, T('Co pokaże tvPodsumowanie po dodaniu Kapi (50) i kliknięciu jej na liście?', 'What does tvPodsumowanie show after adding Kapi (50) and clicking it in the list?'), ZOO(), ADD('Kapi', 50).concat([['item', 'lvZoo', 0]]), 'tvPodsumowanie', ['«Zwierząt|Animals»: 1, «średnia waga|average weight»: 50 kg', '«Zwierząt|Animals»: 0, «średnia waga|average weight»: 0 kg', ''], T('Pusta lista – osobny tekst bez średniej (unikamy dzielenia przez 0).', 'An empty list – a separate text without an average (avoiding division by 0).')),
        BUG(2, T('Kliknij linię z błędem: po dodaniu zwierzęcia pola nie są czyszczone.', 'Click the buggy line: the fields are not cleared after adding an animal.'), ZOO(),
          { kt: ['        etImie.setText("")', '        etImie.hint = ""'], java: ['        etImie.setText("");', '        etImie.setHint("");'] }, T('hint to podpowiedź; tekst pola czyści setText("").', 'hint is the placeholder; setText("") clears the field.'), { steps: ADD('Kapi', 50).concat([['text', 'etImie', '']]) }),
        BUG(3, T('Kliknij linię z błędem: dodanie zwierzęcia z pustą wagą kończy się awarią.', 'Click the buggy line: adding an animal with an empty weight crashes.'), ZOO(),
          { kt: ['    val waga = etWaga.text.toString().toIntOrNull()', '    val waga: Int? = etWaga.text.toString().toInt()'], java: ['    int waga = tekstWagi.isEmpty() ? 0 : Integer.parseInt(tekstWagi);', '    int waga = Integer.parseInt(tekstWagi);'] }, T('Pusty tekst nie jest liczbą – trzeba to obsłużyć przed zamianą.', 'An empty text is not a number – handle it before converting.'), { steps: [['type', 'etImie', 'Kapi'], ['click', 'btnDodaj'], ['toast', '«Podaj imię i wagę|Enter a name and a weight»']] }),
        CODE(2, T('Dokończ podsumuj(): pusta lista → „Zwierząt: 0”, w przeciwnym razie „Zwierząt: n, średnia waga: s kg” (średnia całkowita).', 'Finish podsumuj(): an empty list → “Animals: 0”, otherwise “Animals: n, average weight: s kg” (integer average).'), ZOO({ sumK: SUM_K.replace(/(private fun podsumuj\(\) \{\n)([\s\S]*)(\n\})$/, (m, a, b, c) => a + '⟦' + b + '⟧' + c), sumJ: SUM_J.replace(/(private void podsumuj\(\) \{\n)([\s\S]*)(\n\})$/, (m, a, b, c) => a + '⟦' + b + '⟧' + c) }),
          ADD('Kapi', 50).concat(ADD('Ruda', 38), [['text', 'tvPodsumowanie', '«Zwierząt|Animals»: 2, «średnia waga|average weight»: 44 kg'], ['item', 'lvZoo', 0], ['item', 'lvZoo', 0], ['text', 'tvPodsumowanie', '«Zwierząt|Animals»: 0']])),
        CODE(3, T('Napisz obsługę DODAJ: walidacja (puste imię, brak wagi albo waga ≤ 0 → Toast „Podaj imię i wagę”), dodanie Zwierze do zoo, odswiez(), wyczyszczenie pól.', 'Write the ADD handler: validation (empty name, no weight or weight ≤ 0 → Toast “Enter a name and a weight”), adding a Zwierze to zoo, odswiez(), clearing the fields.'), ZOO({ addK: `⟦    val imie = etImie.text.toString().trim()
    val waga = etWaga.text.toString().toIntOrNull()
    if (imie.isEmpty() || waga == null || waga <= 0) {
        Toast.makeText(this, "«Podaj imię i wagę|Enter a name and a weight»", Toast.LENGTH_SHORT).show()
    } else {
        zoo.add(Zwierze(imie, waga))
        odswiez()
        etImie.setText("")
        etWaga.setText("")
    }⟧`, addJ: `⟦    String imie = etImie.getText().toString().trim();
    String tekstWagi = etWaga.getText().toString();
    int waga = tekstWagi.isEmpty() ? 0 : Integer.parseInt(tekstWagi);
    if (imie.isEmpty() || waga <= 0) {
        Toast.makeText(this, "«Podaj imię i wagę|Enter a name and a weight»", Toast.LENGTH_SHORT).show();
    } else {
        zoo.add(new Zwierze(imie, waga));
        odswiez();
        etImie.setText("");
        etWaga.setText("");
    }⟧` }),
          [['click', 'btnDodaj'], ['toast', '«Podaj imię i wagę|Enter a name and a weight»'], ['count', 'lvZoo', 0]].concat(ADD('Kapi', 50), [['count', 'lvZoo', 1], ['itemText', 'lvZoo', 0, 'Kapi (50 kg)'], ['text', 'etWaga', '']], ADD('Zero', 0), [['count', 'lvZoo', 1]])),
      ],
    }),
    LES('pr-arkusz', T('Arkusz próbny INF.04: przelicznik temperatur', 'INF.04 practice sheet: a temperature converter'), {
      theory: T(`<p>Zadanie w stylu arkusza egzaminacyjnego. <b>Wygląd</b>: tło #E3F2FD, tytuł „Przelicznik temperatur. Autor: …” – biały na #1565C0, pole na temperaturę (liczby z minusem i ułamkiem), dwa przyciski opcji „°C → °F” (domyślnie zaznaczony) i „°F → °C”, przycisk PRZELICZ, napis „Wynik: ”. Kontrolki wyśrodkowane, marginesy 10.</p>
<p><b>Działanie</b>: po kliknięciu PRZELICZ – dla pustego pola „Wynik: błędne dane”; w przeciwnym razie wynik z jednym miejscem po przecinku i jednostką, np. „Wynik: 98.6 °F” (na emulatorze z językiem angielskim). Wzory: <code>F = C · 9 / 5 + 32</code>, <code>C = (F − 32) · 5 / 9</code>. Funkcję przeliczającą opisz komentarzem dokumentującym.</p>
${EXAM('Zwróć uwagę na formatowanie: String.format("%.1f", x) używa separatora dziesiętnego zgodnego z językiem urządzenia: emulator z językiem angielskim pokaże 98.6, telefon po polsku – 98,6. Sprawdź przypadki: 0 °C, 100 °C, −40 (jednakowe w obu skalach), puste pole.')}`,
      `<p>A task in the style of an exam sheet. <b>Look</b>: background #E3F2FD, the title “Temperature converter. Author: …” – white on #1565C0, a temperature field (numbers with a minus and a fraction), two option buttons “°C → °F” (checked by default) and “°F → °C”, a CONVERT button, the label “Result: ”. Controls centred, margins 10.</p>
<p><b>Behaviour</b>: after clicking CONVERT – for an empty field “Result: invalid input”; otherwise the result with one decimal place and the unit, e.g. “Result: 98.6 °F”. Formulas: <code>F = C · 9 / 5 + 32</code>, <code>C = (F − 32) · 5 / 9</code>. Describe the converting function with a documentation comment.</p>
${EXAM('Mind the formatting: String.format("%.1f", x) uses the decimal separator of the device language: an English emulator shows 98.6, a phone set to Polish – 98,6. Check the cases: 0 °C, 100 °C, −40 (the same in both scales), an empty field.')}`),
      ex: [EX(T('Przelicznik temperatur', 'A temperature converter'), TEMP(), { steps: [['type', 'etStopnie', '37'], ['click', 'btnPrzelicz'], ['textHas', 'tvWynik', '°F']] })],
      tasks: [
        QZ(1, T('Ile wynosi 0 °C w stopniach Fahrenheita?', 'What is 0 °C in Fahrenheit?'), ['32 °F', '0 °F', '-32 °F', '100 °F'], T('F = 0 · 9 / 5 + 32 = 32.', 'F = 0 · 9 / 5 + 32 = 32.')),
        QZ(2, T('Który inputType pozwoli wpisać −12,5?', 'Which inputType allows typing −12.5?'), ['numberDecimal|numberSigned', 'number', 'phone', 'text'], T('numberSigned – minus, numberDecimal – część ułamkowa.', 'numberSigned – the minus, numberDecimal – the fraction.')),
        OUT(1, T('Co pokaże tvWynik dla 100 °C → °F?', 'What does tvWynik show for 100 °C → °F?'), TEMP(), [['type', 'etStopnie', '100'], ['click', 'btnPrzelicz']], 'tvWynik', ['«Wynik|Result»: 100 °F', '«Wynik|Result»: 37,8 °C', '«Wynik|Result»: 180 °F'], T('100 · 9 / 5 + 32 = 212.', '100 · 9 / 5 + 32 = 212.')),
        OUT(2, T('Co pokaże tvWynik dla 50 przy wybranym °F → °C?', 'What does tvWynik show for 50 with °F → °C selected?'), TEMP(), [['type', 'etStopnie', '50'], ['radio', 'rbNaC'], ['click', 'btnPrzelicz']], 'tvWynik', ['«Wynik|Result»: 122.0 °F', '«Wynik|Result»: 50 °C', '«Wynik|Result»: 18.0 °C'], T('(50 − 32) · 5 / 9 = 10.', '(50 − 32) · 5 / 9 = 10.')),
        OUT(3, T('Co pokaże tvWynik po kliknięciu PRZELICZ przy pustym polu?', 'What does tvWynik show after CONVERT with an empty field?'), TEMP(), [['click', 'btnPrzelicz']], 'tvWynik', ['«Wynik|Result»: 32.0 °F', '«Wynik|Result»: ', '«Wynik|Result»: 0'], T('Puste pole to błędne dane.', 'An empty field is invalid input.')),
        BUG(2, T('Kliknij linię z błędem: 100 °C daje 244 °F zamiast 212 °F.', 'Click the buggy line: 100 °C gives 244 °F instead of 212 °F.'), TEMP({ fK: '    return c * 9 / 5 + 32', fJ: '    return c * 9 / 5 + 32;' }),
          { kt: ['    return c * 9 / 5 + 32', '    return (c + 32) * 9 / 5'], java: ['    return c * 9 / 5 + 32;', '    return (c + 32) * 9 / 5;'] }, T('Najpierw mnożenie przez 9/5, potem dodanie 32.', 'First multiply by 9/5, then add 32.'), { steps: [['type', 'etStopnie', '100'], ['click', 'btnPrzelicz'], ['textHas', 'tvWynik', '212']] }),
        CODE(2, T('Uzupełnij funkcję naCelsjusza(f) według wzoru C = (F − 32) · 5 / 9.', 'Complete naCelsjusza(f) using C = (F − 32) · 5 / 9.'), TEMP({ cK: '⟦    return (f - 32) * 5 / 9⟧', cJ: '⟦    return (f - 32) * 5 / 9;⟧' }),
          [['radio', 'rbNaC'], ['type', 'etStopnie', '212'], ['click', 'btnPrzelicz'], ['textHas', 'tvWynik', '100'], ['type', 'etStopnie', '-40'], ['click', 'btnPrzelicz'], ['textHas', 'tvWynik', '-40']]),
        CODE(3, T('Napisz całą obsługę PRZELICZ: puste pole → „Wynik: błędne dane”; °C → °F lub °F → °C zależnie od opcji; wynik z jednym miejscem po przecinku i jednostką (String.format("%.1f", …)).', 'Write the whole CONVERT handler: empty field → “Result: invalid input”; °C → °F or °F → °C depending on the option; the result with one decimal and the unit (String.format("%.1f", …)).'), TEMP({ clickK: `⟦    val wartosc = etStopnie.text.toString().replace(',', '.').toDoubleOrNull()
    if (wartosc == null) {
        tvWynik.text = "«Wynik|Result»: «błędne dane|invalid input»"
    } else if (rgKierunek.checkedRadioButtonId == R.id.rbNaF) {
        tvWynik.text = "«Wynik|Result»: " + String.format("%.1f", naFahrenheita(wartosc)) + " °F"
    } else {
        tvWynik.text = "«Wynik|Result»: " + String.format("%.1f", naCelsjusza(wartosc)) + " °C"
    }⟧`, clickJ: `⟦    String tekst = etStopnie.getText().toString().replace(',', '.');
    if (tekst.isEmpty() || tekst.equals("-")) {
        tvWynik.setText("«Wynik|Result»: «błędne dane|invalid input»");
    } else if (rgKierunek.getCheckedRadioButtonId() == R.id.rbNaF) {
        tvWynik.setText("«Wynik|Result»: " + String.format("%.1f", naFahrenheita(Double.parseDouble(tekst))) + " °F");
    } else {
        tvWynik.setText("«Wynik|Result»: " + String.format("%.1f", naCelsjusza(Double.parseDouble(tekst))) + " °C");
    }⟧` }),
          [['click', 'btnPrzelicz'], ['text', 'tvWynik', '«Wynik|Result»: «błędne dane|invalid input»'], ['type', 'etStopnie', '37'], ['click', 'btnPrzelicz'], ['textHas', 'tvWynik', '°F'], ['textHas', 'tvWynik', '98'], ['radio', 'rbNaC'], ['type', 'etStopnie', '-40'], ['click', 'btnPrzelicz'], ['textHas', 'tvWynik', '-40'], ['textHas', 'tvWynik', '°C']]),
        LAY(3, T('Zbuduj wygląd z arkusza: tło układu #E3F2FD, tytuł tvTytul biały na #1565C0, przycisk btnPrzelicz z backgroundTint #1565C0, opcja rbNaF zaznaczona domyślnie (checkedButton w RadioGroup).', 'Build the sheet’s look: layout background #E3F2FD, tvTytul white on #1565C0, btnPrzelicz with backgroundTint #1565C0, rbNaF checked by default (checkedButton on the RadioGroup).'), APP({ xml: X16_T, kt: KACT({}), java: JACT({}) }),
          [['xml', 'LinearLayout', { background: '#E3F2FD' }], ['xml', 'TextView', { id: 'tvTytul', textColor: '#FFFFFF', background: '#1565C0' }], ['xml', 'Button', { id: 'btnPrzelicz', backgroundTint: '#1565C0' }], ['checked', 'rbNaF', true]], { start: APP({ xml: COL([V('TextView', { id: 'tvTytul', w: 'm', text: '«Przelicznik temperatur. Autor: 00000000000|Temperature converter. Author: 00000000000»', textSize: '24sp' }), V('EditText', { id: 'etStopnie', w: 'm', inputType: 'numberDecimal|numberSigned' }), V('RadioGroup', { id: 'rgKierunek', orientation: 'horizontal' }, [V('RadioButton', { id: 'rbNaF', text: '°C → °F' }), V('RadioButton', { id: 'rbNaC', text: '°F → °C' })]), V('Button', { id: 'btnPrzelicz', text: '«PRZELICZ|CONVERT»' }), V('TextView', { id: 'tvWynik', text: '«Wynik|Result»: ' })]), kt: KACT({}), java: JACT({}) }) }),
      ],
    }),
  ],
});
