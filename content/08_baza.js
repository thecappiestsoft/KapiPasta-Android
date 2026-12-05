// Dział 8: Lokalna baza danych (SQLite)
DICT_ADD({ BazaKapi: 'CapyDb', kapibary: 'capybaras', imie: 'name', waga: 'weight', wiek: 'age', zagroda: 'pen', wynik: 'result', dodaj: 'add', wszystkie: 'all', usun: 'remove', ile: 'howMany', notatki: 'notes', tresc: 'content', etTresc: 'etContent', btnDodaj: 'btnAdd', lvNotatki: 'lvNotes', odswiez: 'refresh', lista: 'list', adapter: 'adapter', etImie: 'etName', etWaga: 'etWeight', tvLiczba: 'tvCount', srednia: 'average', zmienWage: 'changeWeight' });
const DB_KT = (extra) => fileK(`class BazaKapi(context: Context) : SQLiteOpenHelper(context, "kapi.db", null, 1) {
    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE kapibary (id INTEGER PRIMARY KEY AUTOINCREMENT, imie TEXT NOT NULL, waga INTEGER, wiek INTEGER, zagroda TEXT)")
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Kapi', 50, 4, 'A')")
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Bombel', 45, 2, 'B')")
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Ruda', 38, 1, 'A')")
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Pasta', 52, 6, 'B')")
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        db.execSQL("DROP TABLE IF EXISTS kapibary")
        onCreate(db)
    }${extra ? '\n\n' + ind(extra, 4) : ''}
}
`);
const DB_J = (extra) => fileJ(`public class BazaKapi extends SQLiteOpenHelper {
    public BazaKapi(Context context) {
        super(context, "kapi.db", null, 1);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE kapibary (id INTEGER PRIMARY KEY AUTOINCREMENT, imie TEXT NOT NULL, waga INTEGER, wiek INTEGER, zagroda TEXT)");
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Kapi', 50, 4, 'A')");
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Bombel', 45, 2, 'B')");
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Ruda', 38, 1, 'A')");
        db.execSQL("INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Pasta', 52, 6, 'B')");
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        db.execSQL("DROP TABLE IF EXISTS kapibary");
        onCreate(db);
    }${extra ? '\n\n' + ind(extra, 4) : ''}
}
`);
const X8 = COL([V('TextView', { id: 'tvWynik', text: '', textSize: '18sp' })]);
// zapytanie SELECT -> wiersze w Logcat (kolumny rozdzielone przecinkami)
const QK = (sql, pre) => `val db = BazaKapi(this).writableDatabase\n${(pre || []).map(s => `db.execSQL("${s}")\n`).join('')}val c = db.rawQuery("${sql}", null)\nwhile (c.moveToNext()) {\n    var wiersz = ""\n    for (i in 0 until c.columnCount) wiersz += (if (i > 0) ", " else "") + c.getString(i)\n    println(wiersz)\n}\nc.close()`;
const QJ = (sql, pre) => `SQLiteDatabase db = new BazaKapi(this).getWritableDatabase();\n${(pre || []).map(s => `db.execSQL("${s}");\n`).join('')}Cursor c = db.rawQuery("${sql}", null);\nwhile (c.moveToNext()) {\n    String wiersz = "";\n    for (int i = 0; i < c.getColumnCount(); i++) wiersz += (i > 0 ? ", " : "") + c.getString(i);\n    System.out.println(wiersz);\n}\nc.close();`;
const SQ = (sql, pre, o) => APP(Object.assign({ xml: X8, kt: KACT({ create: QK(sql, pre) }), java: JACT({ create: QJ(sql, pre) }), ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } }, o || {}));
const SQF = (sqlK, sqlJ, pre) => APP({ xml: X8, kt: KACT({ create: QK(sqlK, pre) }), java: JACT({ create: QJ(sqlJ, pre) }), ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } });
// aplikacja notatek (trwała lista)
const X8_NOTES = COL([V('EditText', { id: 'etTresc', w: 'm', hint: '«Treść notatki|Note text»' }), V('Button', { id: 'btnDodaj', text: '«DODAJ|ADD»' }), V('TextView', { id: 'tvLiczba', text: '' }), V('ListView', { id: 'lvNotatki', w: 'm', h: '0dp', layout_weight: '1' })]);
const NOTES_DB_KT = fileK(`class BazaNotatek(context: Context) : SQLiteOpenHelper(context, "notatki.db", null, 1) {
    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE notatki (id INTEGER PRIMARY KEY AUTOINCREMENT, tresc TEXT NOT NULL)")
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        db.execSQL("DROP TABLE IF EXISTS notatki")
        onCreate(db)
    }

    fun dodaj(tresc: String) {
        val cv = ContentValues()
        cv.put("tresc", tresc)
        writableDatabase.insert("notatki", null, cv)
    }

    fun wszystkie(): MutableList<String> {
        val wynik = mutableListOf<String>()
        val c = readableDatabase.rawQuery("SELECT tresc FROM notatki ORDER BY id", null)
        while (c.moveToNext()) wynik.add(c.getString(0))
        c.close()
        return wynik
    }

    fun usun(tresc: String) {
        writableDatabase.delete("notatki", "tresc = ?", arrayOf(tresc))
    }
}
`);
const NOTES_DB_J = fileJ(`public class BazaNotatek extends SQLiteOpenHelper {
    public BazaNotatek(Context context) {
        super(context, "notatki.db", null, 1);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE notatki (id INTEGER PRIMARY KEY AUTOINCREMENT, tresc TEXT NOT NULL)");
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        db.execSQL("DROP TABLE IF EXISTS notatki");
        onCreate(db);
    }

    public void dodaj(String tresc) {
        ContentValues cv = new ContentValues();
        cv.put("tresc", tresc);
        getWritableDatabase().insert("notatki", null, cv);
    }

    public List<String> wszystkie() {
        List<String> wynik = new ArrayList<>();
        Cursor c = getReadableDatabase().rawQuery("SELECT tresc FROM notatki ORDER BY id", null);
        while (c.moveToNext()) wynik.add(c.getString(0));
        c.close();
        return wynik;
    }

    public void usun(String tresc) {
        getWritableDatabase().delete("notatki", "tresc = ?", new String[]{tresc});
    }
}
`);
const NOTES_KT = KACT({ fields: 'private lateinit var baza: BazaNotatek\nprivate val lista = mutableListOf<String>()\nprivate lateinit var adapter: ArrayAdapter<String>', create: `baza = BazaNotatek(this)
adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, lista)
val lvNotatki = findViewById<ListView>(R.id.lvNotatki)
lvNotatki.adapter = adapter
odswiez()
val etTresc = findViewById<EditText>(R.id.etTresc)
findViewById<Button>(R.id.btnDodaj).setOnClickListener {
    val tresc = etTresc.text.toString()
    if (tresc.isNotEmpty()) {
        baza.dodaj(tresc)
        etTresc.setText("")
        odswiez()
    }
}
lvNotatki.setOnItemClickListener { parent, view, position, id ->
    baza.usun(lista[position])
    odswiez()
}`, methods: `private fun odswiez() {
    lista.clear()
    lista.addAll(baza.wszystkie())
    adapter.notifyDataSetChanged()
    findViewById<TextView>(R.id.tvLiczba).text = "«Notatek|Notes»: \${lista.size}"
}` });
const NOTES_J = JACT({ fields: 'private BazaNotatek baza;\nprivate ArrayList<String> lista = new ArrayList<>();\nprivate ArrayAdapter<String> adapter;', create: `baza = new BazaNotatek(this);
adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, lista);
ListView lvNotatki = findViewById(R.id.lvNotatki);
lvNotatki.setAdapter(adapter);
odswiez();
EditText etTresc = findViewById(R.id.etTresc);
Button btnDodaj = findViewById(R.id.btnDodaj);
btnDodaj.setOnClickListener(v -> {
    String tresc = etTresc.getText().toString();
    if (!tresc.isEmpty()) {
        baza.dodaj(tresc);
        etTresc.setText("");
        odswiez();
    }
});
lvNotatki.setOnItemClickListener((parent, view, position, id) -> {
    baza.usun(lista.get(position));
    odswiez();
});`, methods: `private void odswiez() {
    lista.clear();
    lista.addAll(baza.wszystkie());
    adapter.notifyDataSetChanged();
    TextView tvLiczba = findViewById(R.id.tvLiczba);
    tvLiczba.setText("«Notatek|Notes»: " + lista.size());
}` });
const A8_NOTES = APP({ xml: X8_NOTES, kt: NOTES_KT, java: NOTES_J, ktFiles: { 'BazaNotatek.kt': NOTES_DB_KT }, javaFiles: { 'BazaNotatek.java': NOTES_DB_J } });
DICT_ADD({ BazaNotatek: 'NotesDb', baza: 'database' });
CH({
  id: 'baza', icon: { neutral: '🗄️', robot: '🗄️', mechanik: '🗄️', profesor: '🗄️' },
  name: { neutral: T('Lokalna baza danych SQLite', 'A local SQLite database'), robot: T('Archiwum robota: SQLite', 'The robot’s archive: SQLite'), mechanik: T('Kartoteka warsztatu: SQLite', 'The workshop’s records: SQLite'), profesor: T('Relacyjna baza danych w telefonie', 'A relational database on the phone') },
  topic: T('SQL w SQLite (CREATE, INSERT, SELECT, WHERE, ORDER BY, funkcje agregujące, UPDATE, DELETE), SQLiteOpenHelper, onCreate / onUpgrade, ContentValues, Cursor, zapytania z parametrami', 'SQL in SQLite (CREATE, INSERT, SELECT, WHERE, ORDER BY, aggregate functions, UPDATE, DELETE), SQLiteOpenHelper, onCreate / onUpgrade, ContentValues, Cursor, parameterised queries'),
  ek: ['2.3', '2.9'],
  lessons: [
    LES('db-sql', T('SQL w SQLite', 'SQL in SQLite'), {
      theory: T(`<p>Android ma wbudowaną relacyjną bazę <b>SQLite</b> – cała baza to jeden plik w katalogu aplikacji. Dane trzymasz w <b>tabelach</b> (wiersze i kolumny) i obsługujesz językiem <b>SQL</b>:</p>
${XML(`CREATE TABLE kapibary (id INTEGER PRIMARY KEY AUTOINCREMENT, imie TEXT NOT NULL, waga INTEGER, wiek INTEGER, zagroda TEXT);
INSERT INTO kapibary (imie, waga, wiek, zagroda) VALUES ('Kapi', 50, 4, 'A');
SELECT imie, waga FROM kapibary WHERE waga > 40 ORDER BY waga DESC;
SELECT COUNT(*), AVG(waga), MAX(wiek) FROM kapibary;
SELECT zagroda, COUNT(*) FROM kapibary GROUP BY zagroda;
UPDATE kapibary SET waga = 51 WHERE imie = 'Kapi';
DELETE FROM kapibary WHERE wiek < 2;`)}
${TABLE(['Typ SQLite', 'Co przechowuje'], [['INTEGER', 'liczby całkowite (też id i wartości logiczne 0/1)'], ['REAL', 'liczby zmiennoprzecinkowe'], ['TEXT', 'napisy'], ['BLOB', 'dane binarne']])}
<p>W kodzie zapytanie <code>SELECT</code> wykonujesz metodą <code>rawQuery</code>, która zwraca <b>Cursor</b> – „wskaźnik” przesuwany po wierszach wyniku:</p>
${SNIP(`val c = db.rawQuery("SELECT imie, waga FROM kapibary ORDER BY imie", null)
while (c.moveToNext()) {                  // następny wiersz (false, gdy koniec)
    val imie = c.getString(0)             // kolumna 0
    val waga = c.getInt(1)                // kolumna 1
}
c.close()`, `Cursor c = db.rawQuery("SELECT imie, waga FROM kapibary ORDER BY imie", null);
while (c.moveToNext()) {                  // następny wiersz (false, gdy koniec)
    String imie = c.getString(0);         // kolumna 0
    int waga = c.getInt(1);               // kolumna 1
}
c.close();`)}
<p>W zadaniach tego rozdziału baza <code>kapi.db</code> ma na starcie tabelę <b>kapibary</b>:</p>
${TABLE(['id', 'imie', 'waga', 'wiek', 'zagroda'], [['1', 'Kapi', '50', '4', 'A'], ['2', 'Bombel', '45', '2', 'B'], ['3', 'Ruda', '38', '1', 'A'], ['4', 'Pasta', '52', '6', 'B']])}`,
      `<p>Android has a built-in relational database, <b>SQLite</b> – the whole database is one file in the app folder. Data lives in <b>tables</b> (rows and columns) and is handled with <b>SQL</b>:</p>
${XML(`CREATE TABLE capybaras (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, weight INTEGER, age INTEGER, pen TEXT);
INSERT INTO capybaras (name, weight, age, pen) VALUES ('Kapi', 50, 4, 'A');
SELECT name, weight FROM capybaras WHERE weight > 40 ORDER BY weight DESC;
SELECT COUNT(*), AVG(weight), MAX(age) FROM capybaras;
SELECT pen, COUNT(*) FROM capybaras GROUP BY pen;
UPDATE capybaras SET weight = 51 WHERE name = 'Kapi';
DELETE FROM capybaras WHERE age < 2;`)}
${TABLE(['SQLite type', 'Stores'], [['INTEGER', 'integers (also ids and booleans 0/1)'], ['REAL', 'floating-point numbers'], ['TEXT', 'strings'], ['BLOB', 'binary data']])}
<p>In code you run a <code>SELECT</code> with <code>rawQuery</code>, which returns a <b>Cursor</b> – a “pointer” moved over the result rows:</p>
${SNIP(`val c = db.rawQuery("SELECT name, weight FROM capybaras ORDER BY name", null)
while (c.moveToNext()) {                  // next row (false at the end)
    val name = c.getString(0)             // column 0
    val weight = c.getInt(1)              // column 1
}
c.close()`, `Cursor c = db.rawQuery("SELECT name, weight FROM capybaras ORDER BY name", null);
while (c.moveToNext()) {                  // next row (false at the end)
    String name = c.getString(0);         // column 0
    int weight = c.getInt(1);             // column 1
}
c.close();`)}
<p>In this chapter’s tasks the <code>kapi.db</code> database starts with the <b>capybaras</b> table:</p>
${TABLE(['id', 'name', 'weight', 'age', 'pen'], [['1', 'Kapi', '50', '4', 'A'], ['2', 'Bombel', '45', '2', 'B'], ['3', 'Ruda', '38', '1', 'A'], ['4', 'Pasta', '52', '6', 'B']])}`),
      ex: [EX(T('Zapytanie SELECT', 'A SELECT query'), SQ('SELECT imie, waga FROM kapibary WHERE waga > 40 ORDER BY waga DESC'), { cap: T('Wynik zapytania jest w Logcat – zmień zapytanie i uruchom ponownie.', 'The query result is in Logcat – change the query and run again.') })],
      tasks: [
        QZ(1, T('Która instrukcja SQL pobiera dane z tabeli?', 'Which SQL statement reads data from a table?'), ['SELECT', 'INSERT', 'UPDATE', 'CREATE'], T('SELECT … FROM tabela.', 'SELECT … FROM table.')),
        QZ(1, T('Który typ SQLite przechowuje napisy?', 'Which SQLite type stores strings?'), ['TEXT', 'INTEGER', 'REAL', 'BLOB'], T('TEXT – napisy, INTEGER – liczby całkowite.', 'TEXT – strings, INTEGER – integers.')),
        QZ(2, T('Co robi PRIMARY KEY AUTOINCREMENT przy kolumnie id?', 'What does PRIMARY KEY AUTOINCREMENT on id do?'), [T('nadaje każdemu nowemu wierszowi kolejny unikalny numer', 'gives each new row the next unique number'), T('sortuje tabelę', 'sorts the table'), T('szyfruje kolumnę', 'encrypts the column'), T('usuwa duplikaty', 'removes duplicates')], T('Klucz główny jednoznacznie identyfikuje wiersz.', 'The primary key identifies a row uniquely.')),
        QZ(2, T('Co zwraca rawQuery?', 'What does rawQuery return?'), ['Cursor', T('listę napisów', 'a list of strings'), 'Bundle', T('liczbę wierszy', 'the number of rows')], T('Cursor przesuwasz moveToNext() po wierszach.', 'You move the Cursor over rows with moveToNext().')),
        QZ(3, T('Którą klauzulą grupujesz wiersze, np. żeby policzyć kapibary w każdej zagrodzie?', 'Which clause groups rows, e.g. to count capybaras in each pen?'), ['GROUP BY', 'ORDER BY', 'WHERE', 'HAVING'], T('SELECT zagroda, COUNT(*) FROM kapibary GROUP BY zagroda.', 'SELECT pen, COUNT(*) FROM capybaras GROUP BY pen.')),
        OUT(1, T('Co wypisze zapytanie?', 'What does the query print?'), SQ('SELECT imie FROM kapibary WHERE zagroda = \'A\''), [], 'log', ['Kapi', 'Kapi\nBombel', 'Bombel\nPasta'], T('Zagroda A: Kapi i Ruda.', 'Pen A: Kapi and Ruda.')),
        OUT(1, T('Co wypisze zapytanie?', 'What does the query print?'), SQ('SELECT COUNT(*) FROM kapibary WHERE waga >= 45'), [], 'log', ['2', '4', '1'], T('Waga ≥ 45: Kapi, Bombel, Pasta – 3.', 'Weight ≥ 45: Kapi, Bombel, Pasta – 3.')),
        OUT(2, T('Co wypisze zapytanie?', 'What does the query print?'), SQ('SELECT imie, wiek FROM kapibary ORDER BY wiek DESC LIMIT 2'), [], 'log', ['Ruda, 1\nBombel, 2', 'Pasta, 6', 'Kapi, 4\nPasta, 6'], T('Malejąco po wieku, dwa pierwsze: Pasta (6), Kapi (4).', 'Descending by age, the first two: Pasta (6), Kapi (4).')),
        OUT(2, T('Co wypisze zapytanie?', 'What does the query print?'), SQ('SELECT zagroda, SUM(waga) FROM kapibary GROUP BY zagroda ORDER BY zagroda'), [], 'log', ['A, 50\nB, 45', 'A, 2\nB, 2', '185'], T('A: 50 + 38 = 88, B: 45 + 52 = 97.', 'A: 50 + 38 = 88, B: 45 + 52 = 97.')),
        OUT(3, T('Co wypisze zapytanie po wykonaniu UPDATE i DELETE?', 'What does the query print after the UPDATE and DELETE?'), SQ('SELECT imie, waga FROM kapibary ORDER BY id', ["UPDATE kapibary SET waga = waga + 5 WHERE zagroda = 'A'", 'DELETE FROM kapibary WHERE waga < 50']), [], 'log', ['Kapi, 55\nRuda, 43\nPasta, 52', 'Kapi, 50\nPasta, 52', 'Kapi, 55\nBombel, 45\nPasta, 52'], T('A dostaje +5: Kapi 55, Ruda 43. Usuwamy < 50: Bombel (45) i Ruda (43).', 'Pen A gets +5: Kapi 55, Ruda 43. Remove < 50: Bombel (45) and Ruda (43).')),
        FILL(1, T('Uzupełnij zapytanie, żeby wypisać imiona kapibar starszych niż 3 lata.', 'Fill in the query to print the names of capybaras older than 3.'), SQF('SELECT imie FROM kapibary __{WHERE}__ wiek > 3', 'SELECT imie FROM kapibary __{WHERE}__ wiek > 3'), T('WHERE filtruje wiersze.', 'WHERE filters rows.'), { steps: [['logIs', 'Kapi\nPasta']] }),
        FILL(2, T('Uzupełnij funkcję, która policzy średnią wagę.', 'Fill in the function computing the average weight.'), SQF('SELECT __{AVG}__(waga) FROM kapibary', 'SELECT __{AVG}__(waga) FROM kapibary'), T('AVG – średnia, SUM – suma, COUNT – liczba.', 'AVG – average, SUM – sum, COUNT – count.'), { steps: [['logIs', '46.25']] }),
        BUG(2, T('Kliknij linię z błędem: wynik ma być posortowany od najlżejszej kapibary.', 'Click the buggy line: the result should be sorted from the lightest capybara.'), SQ('SELECT imie FROM kapibary ORDER BY waga'),
          { kt: ['ORDER BY waga"', 'ORDER BY waga DESC"'], java: ['ORDER BY waga"', 'ORDER BY waga DESC"'] }, T('DESC sortuje malejąco; rosnąco to ASC (domyślnie).', 'DESC sorts descending; ascending is ASC (the default).'), { steps: [['logIs', 'Ruda\nBombel\nKapi\nPasta']] }),
        CODE(2, T('Wypisz imiona wszystkich kapibar z zagrody B w kolejności alfabetycznej (zmień tylko zapytanie).', 'Print the names of all capybaras in pen B alphabetically (change only the query).'), APP({ xml: X8, kt: KACT({ create: QK("⟦SELECT imie FROM kapibary WHERE zagroda = 'B' ORDER BY imie⟧") }), java: JACT({ create: QJ("⟦SELECT imie FROM kapibary WHERE zagroda = 'B' ORDER BY imie⟧") }), ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } }),
          [['logIs', 'Bombel\nPasta']], { start: APP({ xml: X8, kt: KACT({ create: QK('SELECT * FROM kapibary') }), java: JACT({ create: QJ('SELECT * FROM kapibary') }), ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } }) }),
        CODE(3, T('Wypisz dla każdej zagrody jej literę i liczbę kapibar, np. „A, 2” (jedno zapytanie).', 'Print each pen’s letter and number of capybaras, e.g. “A, 2” (one query).'), APP({ xml: X8, kt: KACT({ create: QK('⟦SELECT zagroda, COUNT(*) FROM kapibary GROUP BY zagroda ORDER BY zagroda⟧') }), java: JACT({ create: QJ('⟦SELECT zagroda, COUNT(*) FROM kapibary GROUP BY zagroda ORDER BY zagroda⟧') }), ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } }),
          [['logIs', 'A, 2\nB, 2']], { start: APP({ xml: X8, kt: KACT({ create: QK('SELECT zagroda FROM kapibary') }), java: JACT({ create: QJ('SELECT zagroda FROM kapibary') }), ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } }) }),
      ],
    }),
    LES('db-helper', T('SQLiteOpenHelper i operacje na danych', 'SQLiteOpenHelper and data operations'), {
      theory: T(`<p>Bazą zarządza klasa dziedzicząca po <b>SQLiteOpenHelper</b>. Podajesz jej nazwę pliku i <b>wersję</b> bazy, a ona:</p>
<ul><li>przy pierwszym otwarciu wywołuje <code>onCreate(db)</code> – tu tworzysz tabele i dane startowe,</li>
<li>gdy zwiększysz numer wersji – wywołuje <code>onUpgrade(db, stara, nowa)</code> – tu zmieniasz strukturę,</li>
<li>daje dostęp do bazy: ${KJ('<code>writableDatabase</code> / <code>readableDatabase</code>', '<code>getWritableDatabase()</code> / <code>getReadableDatabase()</code>')}.</li></ul>
${SNIP(DB_KT().replace(/^[\s\S]*?class/, 'class').split('\n').slice(0, 4).join('\n') + '\n        …\n    }\n    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) { … }\n\n    fun dodaj(imie: String, waga: Int): Long {\n        val cv = ContentValues()\n        cv.put("imie", imie)\n        cv.put("waga", waga)\n        return writableDatabase.insert("kapibary", null, cv)      // id nowego wiersza\n    }\n}',
  DB_J().replace(/^[\s\S]*?public class/, 'public class').split('\n').slice(0, 8).join('\n') + '\n        …\n    }\n    …\n    public long dodaj(String imie, int waga) {\n        ContentValues cv = new ContentValues();\n        cv.put("imie", imie);\n        cv.put("waga", waga);\n        return getWritableDatabase().insert("kapibary", null, cv);   // id nowego wiersza\n    }\n}')}
${TABLE(['Metoda SQLiteDatabase', 'Co robi'], [['<code>execSQL(sql)</code>', 'CREATE, DROP, INSERT, UPDATE, DELETE bez wyniku'], ['<code>rawQuery(sql, args)</code>', 'SELECT → Cursor'], ['<code>insert(tabela, null, cv)</code>', 'wstawia wiersz z ContentValues, zwraca id'], ['<code>update(tabela, cv, "id = ?", args)</code>', 'zmienia wiersze, zwraca ich liczbę'], ['<code>delete(tabela, "id = ?", args)</code>', 'usuwa wiersze, zwraca ich liczbę']])}
${WARN('Wartości od użytkownika przekazuj jako parametry <code>?</code> (np. <code>rawQuery("… WHERE imie = ?", arrayOf(imie))</code>), a nie doklejaj do napisu SQL – inaczej grozi błąd albo atak <b>SQL injection</b>.')}`,
      `<p>The database is managed by a class extending <b>SQLiteOpenHelper</b>. You give it the file name and the database <b>version</b>, and it:</p>
<ul><li>on the first open calls <code>onCreate(db)</code> – create the tables and start data here,</li>
<li>when you raise the version number – calls <code>onUpgrade(db, old, new)</code> – change the structure here,</li>
<li>gives access to the database: ${KJ('<code>writableDatabase</code> / <code>readableDatabase</code>', '<code>getWritableDatabase()</code> / <code>getReadableDatabase()</code>')}.</li></ul>
${SNIP(DB_KT().replace(/^[\s\S]*?class/, 'class').split('\n').slice(0, 4).join('\n') + '\n        …\n    }\n    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) { … }\n\n    fun add(name: String, weight: Int): Long {\n        val cv = ContentValues()\n        cv.put("name", name)\n        cv.put("weight", weight)\n        return writableDatabase.insert("capybaras", null, cv)     // the new row id\n    }\n}',
  DB_J().replace(/^[\s\S]*?public class/, 'public class').split('\n').slice(0, 8).join('\n') + '\n        …\n    }\n    …\n    public long add(String name, int weight) {\n        ContentValues cv = new ContentValues();\n        cv.put("name", name);\n        cv.put("weight", weight);\n        return getWritableDatabase().insert("capybaras", null, cv);  // the new row id\n    }\n}')}
${TABLE(['SQLiteDatabase method', 'What it does'], [['<code>execSQL(sql)</code>', 'CREATE, DROP, INSERT, UPDATE, DELETE without a result'], ['<code>rawQuery(sql, args)</code>', 'SELECT → Cursor'], ['<code>insert(table, null, cv)</code>', 'inserts a row from ContentValues, returns the id'], ['<code>update(table, cv, "id = ?", args)</code>', 'changes rows, returns their count'], ['<code>delete(table, "id = ?", args)</code>', 'deletes rows, returns their count']])}
${WARN('Pass user values as <code>?</code> parameters (e.g. <code>rawQuery("… WHERE name = ?", arrayOf(name))</code>) instead of gluing them into the SQL string – otherwise you risk an error or an <b>SQL injection</b> attack.')}`),
      ex: [EX(T('Notatki w bazie danych', 'Notes in a database'), A8_NOTES, { cap: T('Dodaj notatki i uruchom aplikację ponownie – zostają. Kliknięcie notatki ją usuwa.', 'Add notes and restart the app – they stay. Clicking a note deletes it.'), steps: [['type', 'etTresc', '«Kupić marchew|Buy carrots»'], ['click', 'btnDodaj'], ['restart'], ['count', 'lvNotatki', 1]] })],
      tasks: [
        QZ(1, T('Po której klasie dziedziczy klasa zarządzająca bazą?', 'Which class does the database manager extend?'), ['SQLiteOpenHelper', 'SQLiteDatabase', 'Cursor', 'ContentValues'], T('Helper tworzy i aktualizuje bazę.', 'The helper creates and upgrades the database.')),
        QZ(1, T('Kiedy wywoływane jest onCreate helpera?', 'When is the helper’s onCreate called?'), [T('przy pierwszym otwarciu bazy (gdy pliku jeszcze nie ma)', 'on the first database open (when the file does not exist yet)'), T('przy każdym uruchomieniu aplikacji', 'on every app start'), T('przy obrocie ekranu', 'on rotation'), T('nigdy', 'never')], T('Dlatego dane startowe nie dublują się po restarcie.', 'That is why start data is not duplicated after a restart.')),
        QZ(2, T('Jak wymusić wywołanie onUpgrade po zmianie struktury tabeli?', 'How do you trigger onUpgrade after changing the table structure?'), [T('zwiększyć numer wersji w konstruktorze helpera', 'raise the version number in the helper constructor'), T('zmienić nazwę aktywności', 'rename the activity'), T('wywołać onUpgrade ręcznie w onCreate', 'call onUpgrade manually in onCreate'), T('obrócić ekran', 'rotate the screen')], T('Helper porównuje zapisaną wersję z podaną.', 'The helper compares the stored version with the given one.')),
        QZ(2, T('Do czego służy ContentValues?', 'What is ContentValues for?'), [T('do par kolumna–wartość przy insert i update', 'column–value pairs for insert and update'), T('do wyników zapytania', 'query results'), T('do ustawień aplikacji', 'app settings'), T('do przekazywania danych między ekranami', 'passing data between screens')], T('cv.put("imie", "Kapi").', 'cv.put("name", "Kapi").')),
        QZ(3, T('Dlaczego zamiast "… WHERE imie = \'" + imie + "\'" piszemy "… WHERE imie = ?" z argumentem?', 'Why write "… WHERE name = ?" with an argument instead of gluing the name into the string?'), [T('chroni przed SQL injection i błędami z apostrofami', 'it protects against SQL injection and apostrophe errors'), T('jest szybsze do pisania', 'it is quicker to type'), T('bo SQLite nie zna napisów', 'SQLite has no strings'), T('bez powodu', 'no reason')], T('Imię „O\'Brien” zepsułoby sklejone zapytanie.', 'The name “O\'Brien” would break a glued query.')),
        QZ(2, T('Co zwraca metoda delete(tabela, warunek, argumenty)?', 'What does delete(table, where, args) return?'), [T('liczbę usuniętych wierszy', 'the number of deleted rows'), T('id usuniętego wiersza', 'the deleted row id'), 'Cursor', T('nic', 'nothing')], T('Podobnie update zwraca liczbę zmienionych wierszy.', 'Similarly update returns the number of changed rows.')),
        OUT(1, T('Co pokaże tvLiczba po dodaniu dwóch notatek i ponownym uruchomieniu aplikacji?', 'What does tvLiczba show after adding two notes and restarting the app?'), A8_NOTES, [['type', 'etTresc', 'A'], ['click', 'btnDodaj'], ['type', 'etTresc', 'B'], ['click', 'btnDodaj'], ['restart']], 'tvLiczba', ['«Notatek|Notes»: 0', '«Notatek|Notes»: 4', '«Notatek|Notes»: 1'], T('Dane są w pliku bazy – przetrwają restart.', 'The data is in the database file – it survives a restart.')),
        OUT(2, T('Co pokaże tvLiczba po dodaniu „A”, „B”, „C” i kliknięciu drugiej notatki?', 'What does tvLiczba show after adding “A”, “B”, “C” and clicking the second note?'), A8_NOTES, [['type', 'etTresc', 'A'], ['click', 'btnDodaj'], ['type', 'etTresc', 'B'], ['click', 'btnDodaj'], ['type', 'etTresc', 'C'], ['click', 'btnDodaj'], ['item', 'lvNotatki', 1]], 'tvLiczba', ['«Notatek|Notes»: 3', '«Notatek|Notes»: 1', '«Notatek|Notes»: 0'], T('Kliknięcie usuwa notatkę z bazy – zostają 2.', 'The click deletes the note from the database – 2 remain.')),
        OUT(3, T('Co wypisze kod? (insert zwraca id nowego wiersza)', 'What does the code print? (insert returns the new row id)'), APP({ xml: X8,
          kt: KACT({ create: 'val baza = BazaKapi(this)\nval cv = ContentValues()\ncv.put("imie", "Fasolka")\ncv.put("waga", 30)\nprintln(baza.writableDatabase.insert("kapibary", null, cv))\nval c = baza.readableDatabase.rawQuery("SELECT COUNT(*) FROM kapibary", null)\nc.moveToFirst()\nprintln(c.getInt(0))\nc.close()' }),
          java: JACT({ create: 'BazaKapi baza = new BazaKapi(this);\nContentValues cv = new ContentValues();\ncv.put("imie", "Fasolka");\ncv.put("waga", 30);\nSystem.out.println(baza.getWritableDatabase().insert("kapibary", null, cv));\nCursor c = baza.getReadableDatabase().rawQuery("SELECT COUNT(*) FROM kapibary", null);\nc.moveToFirst();\nSystem.out.println(c.getInt(0));\nc.close();' }),
          ktFiles: { 'BazaKapi.kt': DB_KT() }, javaFiles: { 'BazaKapi.java': DB_J() } }), [], 'log', ['1\n1', '4\n4', '0\n5'], T('Są 4 wiersze, więc nowy ma id 5 i jest ich 5.', 'There are 4 rows, so the new one gets id 5 and the count is 5.')),
        FILL(1, T('Uzupełnij metodę wstawiającą wiersz z ContentValues.', 'Fill in the method inserting a row from ContentValues.'), APP({ xml: X8_NOTES, kt: NOTES_KT, java: NOTES_J, ktFiles: { 'BazaNotatek.kt': NOTES_DB_KT.replace('writableDatabase.insert(', 'writableDatabase.__{insert}__(') }, javaFiles: { 'BazaNotatek.java': NOTES_DB_J.replace('getWritableDatabase().insert(', 'getWritableDatabase().__{insert}__(') } }),
          T('insert(tabela, null, wartości).', 'insert(table, null, values).'), { steps: [['type', 'etTresc', 'X'], ['click', 'btnDodaj'], ['count', 'lvNotatki', 1]] }),
        FILL(2, T('Uzupełnij przejście do następnego wiersza kursora.', 'Fill in moving the cursor to the next row.'), APP({ xml: X8_NOTES, kt: NOTES_KT, java: NOTES_J, ktFiles: { 'BazaNotatek.kt': NOTES_DB_KT.replace('while (c.moveToNext())', 'while (c.__{moveToNext}__())') }, javaFiles: { 'BazaNotatek.java': NOTES_DB_J.replace('while (c.moveToNext())', 'while (c.__{moveToNext}__())') } }),
          T('moveToNext zwraca false, gdy wierszy już nie ma.', 'moveToNext returns false when there are no more rows.'), { steps: [['type', 'etTresc', 'X'], ['click', 'btnDodaj'], ['type', 'etTresc', 'Y'], ['click', 'btnDodaj'], ['count', 'lvNotatki', 2]] }),
        BUG(2, T('Kliknij linię z błędem: kliknięcie notatki nie usuwa jej z bazy (po restarcie wraca).', 'Click the buggy line: clicking a note does not delete it from the database (it returns after restart).'), A8_NOTES,
          { kt: ['writableDatabase.delete("notatki", "tresc = ?", arrayOf(tresc))', 'readableDatabase.rawQuery("SELECT * FROM notatki WHERE tresc = ?", arrayOf(tresc))'], java: ['getWritableDatabase().delete("notatki", "tresc = ?", new String[]{tresc});', 'getReadableDatabase().rawQuery("SELECT * FROM notatki WHERE tresc = ?", new String[]{tresc});'] }, T('SELECT tylko czyta – do usuwania służy delete (albo DELETE FROM).', 'SELECT only reads – deleting uses delete (or DELETE FROM).'), { steps: [['type', 'etTresc', 'X'], ['click', 'btnDodaj'], ['item', 'lvNotatki', 0], ['restart'], ['count', 'lvNotatki', 0]] }),
        BUG(3, T('Kliknij linię z błędem: aplikacja ulega awarii przy pierwszym uruchomieniu („no such table”).', 'Click the buggy line: the app crashes on the first start (“no such table”).'), A8_NOTES,
          { kt: ['db.execSQL("CREATE TABLE notatki (id INTEGER PRIMARY KEY AUTOINCREMENT, tresc TEXT NOT NULL)")', 'Log.d("Baza", "onCreate")'], java: ['db.execSQL("CREATE TABLE notatki (id INTEGER PRIMARY KEY AUTOINCREMENT, tresc TEXT NOT NULL)");', 'Log.d("Baza", "onCreate");'] }, T('onCreate helpera musi utworzyć tabelę – inaczej każde zapytanie kończy się wyjątkiem.', 'The helper’s onCreate must create the table – otherwise every query throws.'), { steps: [['text', 'tvLiczba', '«Notatek|Notes»: 0']] }),
        CODE(2, T('Dopisz w BazaNotatek metodę ile(), która zwraca liczbę notatek (SELECT COUNT(*)). Aktywność wypisze ją w Logcat po dodaniu dwóch notatek.', 'Add a method ile() to BazaNotatek returning the number of notes (SELECT COUNT(*)). The activity logs it after adding two notes.'), APP({ xml: X8,
          kt: KACT({ create: 'val baza = BazaNotatek(this)\nbaza.dodaj("A")\nbaza.dodaj("B")\nprintln(baza.ile())' }), java: JACT({ create: 'BazaNotatek baza = new BazaNotatek(this);\nbaza.dodaj("A");\nbaza.dodaj("B");\nSystem.out.println(baza.ile());' }),
          ktFiles: { 'BazaNotatek.kt': NOTES_DB_KT.replace(/\n}\n$/, '\n\n⟦    fun ile(): Int {\n        val c = readableDatabase.rawQuery("SELECT COUNT(*) FROM notatki", null)\n        c.moveToFirst()\n        val n = c.getInt(0)\n        c.close()\n        return n\n    }⟧\n}\n') },
          javaFiles: { 'BazaNotatek.java': NOTES_DB_J.replace(/\n}\n$/, '\n\n⟦    public int ile() {\n        Cursor c = getReadableDatabase().rawQuery("SELECT COUNT(*) FROM notatki", null);\n        c.moveToFirst();\n        int n = c.getInt(0);\n        c.close();\n        return n;\n    }⟧\n}\n') } }),
          [['logIs', '2']], { file: 'BazaNotatek.kt' }),
        CODE(3, T('Dopisz w BazaKapi metodę zmienWage(imie, waga), która przez update i ContentValues zmieni wagę kapibary o danym imieniu (parametr ?).', 'Add zmienWage(imie, waga) to BazaKapi which uses update and ContentValues to change the weight of the capybara with that name (a ? parameter).'), APP({ xml: X8,
          kt: KACT({ create: 'val baza = BazaKapi(this)\nbaza.zmienWage("Ruda", 40)\nval c = baza.readableDatabase.rawQuery("SELECT waga FROM kapibary WHERE imie = ?", arrayOf("Ruda"))\nc.moveToFirst()\nprintln(c.getInt(0))\nc.close()' }),
          java: JACT({ create: 'BazaKapi baza = new BazaKapi(this);\nbaza.zmienWage("Ruda", 40);\nCursor c = baza.getReadableDatabase().rawQuery("SELECT waga FROM kapibary WHERE imie = ?", new String[]{"Ruda"});\nc.moveToFirst();\nSystem.out.println(c.getInt(0));\nc.close();' }),
          ktFiles: { 'BazaKapi.kt': DB_KT('⟦fun zmienWage(imie: String, waga: Int) {\n    val cv = ContentValues()\n    cv.put("waga", waga)\n    writableDatabase.update("kapibary", cv, "imie = ?", arrayOf(imie))\n}⟧') },
          javaFiles: { 'BazaKapi.java': DB_J('⟦public void zmienWage(String imie, int waga) {\n    ContentValues cv = new ContentValues();\n    cv.put("waga", waga);\n    getWritableDatabase().update("kapibary", cv, "imie = ?", new String[]{imie});\n}⟧') } }),
          [['logIs', '40']], { file: 'BazaKapi.kt' }),
      ],
    }),
  ],
});
