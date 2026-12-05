// Dział 2: Podstawowy szkielet aplikacji mobilnej, język Kotlin (w kursie Java – język Java)
DICT_ADD({ tvWynik: 'tvResult', wiek: 'age', imie: 'name', cena: 'price', ilosc: 'amount', razem: 'total', ocena: 'grade', srednia: 'average', oceny: 'grades', dzien: 'day', kwadrat: 'square', powitanie: 'greeting', Kapibara: 'Capybara', przedstaw: 'introduce', waga: 'weight', jedz: 'eat', liczby: 'numbers', maks: 'max', parzyste: 'even', tekst: 'text', dlugosc: 'length', pole: 'area', Prostokat: 'Rectangle', szer: 'w', wys: 'h', punkty: 'points', bonus: 'bonus', poziom: 'level', temp: 'temp', opis: 'desc', i2: 'i2', silnia: 'factorial', n: 'n', zakupy: 'shopping', owoc: 'fruit', licz: 'count', dodaj: 'add', podwoj: 'double2', p: 'p' });
const S2_SKEL = APP({ xml: COL([V('TextView', { id: 'tvWynik', text: '«Gotowe|Ready»', textSize: '20sp' })]), kt: KACT({}), java: JACT({}) });
var L = (pl, en) => '«' + pl + '|' + en + '»';
CH({
  id: 'kotlin', icon: { neutral: '🦴', robot: '🦴', mechanik: '🦴', profesor: '🦴' },
  name: { neutral: T('Szkielet aplikacji i podstawy języka', 'The app skeleton and language basics'), robot: T('Szkielet robota i jego język', 'The robot’s skeleton and its language'), mechanik: T('Rama pojazdu i instrukcje', 'The vehicle frame and instructions'), profesor: T('Anatomia aplikacji i gramatyka języka', 'App anatomy and language grammar') },
  topic: T('struktura projektu, Activity, onCreate, setContentView, klasa R, manifest; zmienne, typy, warunki, pętle, funkcje, klasy, null, listy', 'project structure, Activity, onCreate, setContentView, the R class, the manifest; variables, types, conditions, loops, functions, classes, null, lists'),
  ek: ['2.1', '2.2', '2.11'],
  lessons: [
    LES('kt-szkielet', T('Szkielet aplikacji', 'The app skeleton'), {
      theory: T(`<p>Nowy projekt <i>Empty Views Activity</i> w Android Studio ma najważniejsze pliki:</p>
${TABLE(['Plik', 'Rola'], [['<code>manifests/AndroidManifest.xml</code>', 'opis aplikacji: nazwa, ikona, motyw, aktywności, uprawnienia; aktywność startowa ma filtr <code>MAIN</code> / <code>LAUNCHER</code>'], [KJ('<code>java/…/MainActivity.kt</code>', '<code>java/…/MainActivity.java</code>'), 'kod pierwszego ekranu (aktywności)'], ['<code>res/layout/activity_main.xml</code>', 'wygląd ekranu (układ XML)'], ['<code>res/values/strings.xml</code>', 'teksty aplikacji'], ['<code>build.gradle.kts (Module :app)</code>', 'ustawienia budowania: applicationId, minSdk, targetSdk, zależności']])}
<p><b>Aktywność</b> (Activity) to jeden ekran aplikacji. Klasa dziedziczy po <code>AppCompatActivity</code>, a system wywołuje jej metodę <code>onCreate</code> przy tworzeniu ekranu:</p>
${SNIP(`class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)          // najpierw kod klasy bazowej
        setContentView(R.layout.activity_main)      // pokaż układ z res/layout
        // tu: znajdź widoki i ustaw zdarzenia
    }
}`, `public class MainActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);         // najpierw kod klasy bazowej
        setContentView(R.layout.activity_main);     // pokaż układ z res/layout
        // tu: znajdź widoki i ustaw zdarzenia
    }
}`)}
<p>Klasę <b>R</b> generuje Gradle: każdy zasób dostaje w niej stałą – <code>R.layout.activity_main</code>, <code>R.id.tvWynik</code>, <code>R.string.app_name</code>. Dzięki temu kod odwołuje się do zasobów bez podawania ścieżek plików.</p>
${KEY('Kolejność w onCreate: super.onCreate → setContentView → findViewById. Bez setContentView ekran jest pusty, a findViewById nie znajdzie widoków.')}`,
      `<p>A new <i>Empty Views Activity</i> project in Android Studio has these key files:</p>
${TABLE(['File', 'Role'], [['<code>manifests/AndroidManifest.xml</code>', 'app description: name, icon, theme, activities, permissions; the start activity has the <code>MAIN</code> / <code>LAUNCHER</code> filter'], [KJ('<code>java/…/MainActivity.kt</code>', '<code>java/…/MainActivity.java</code>'), 'the code of the first screen (activity)'], ['<code>res/layout/activity_main.xml</code>', 'the screen look (XML layout)'], ['<code>res/values/strings.xml</code>', 'app texts'], ['<code>build.gradle.kts (Module :app)</code>', 'build settings: applicationId, minSdk, targetSdk, dependencies']])}
<p>An <b>activity</b> is one screen of the app. The class extends <code>AppCompatActivity</code>, and the system calls its <code>onCreate</code> method when the screen is created:</p>
${SNIP(`class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)          // base class code first
        setContentView(R.layout.activity_main)      // show the layout from res/layout
        // here: find views and set events
    }
}`, `public class MainActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);         // base class code first
        setContentView(R.layout.activity_main);     // show the layout from res/layout
        // here: find views and set events
    }
}`)}
<p>The <b>R</b> class is generated by Gradle: every resource gets a constant in it – <code>R.layout.activity_main</code>, <code>R.id.tvResult</code>, <code>R.string.app_name</code>. So code refers to resources without file paths.</p>
${KEY('Order in onCreate: super.onCreate → setContentView → findViewById. Without setContentView the screen is empty and findViewById finds no views.')}`),
      ex: [EX(T('Szkielet aplikacji', 'The app skeleton'), S2_SKEL, { cap: T('Najmniejsza działająca aplikacja: aktywność i jej układ. Zobacz pliki w zakładkach.', 'The smallest working app: an activity and its layout. See the files in the tabs.') })],
      tasks: [
        QZ(1, T('Czym jest aktywność (Activity)?', 'What is an activity?'), [T('jednym ekranem aplikacji', 'one screen of the app'), T('plikiem z tekstami', 'a file with texts'), T('emulatorem', 'an emulator'), T('biblioteką Gradle', 'a Gradle library')], T('Każdy ekran to zwykle osobna aktywność.', 'Each screen is usually a separate activity.')),
        QZ(1, T('Którą metodę system wywołuje przy tworzeniu aktywności?', 'Which method does the system call when an activity is created?'), ['onCreate', 'main', 'onClick', 'start'], T('W onCreate ustawiamy układ i zdarzenia.', 'In onCreate we set the layout and the events.')),
        QZ(1, T('Co robi setContentView(R.layout.activity_main)?', 'What does setContentView(R.layout.activity_main) do?'), [T('pokazuje na ekranie układ z pliku activity_main.xml', 'shows the layout from activity_main.xml on the screen'), T('tworzy nowy plik XML', 'creates a new XML file'), T('zamyka aplikację', 'closes the app'), T('zapisuje tekst w Logcat', 'writes text to Logcat')], T('Układ XML zamienia się w widoki na ekranie.', 'The XML layout turns into views on the screen.')),
        QZ(1, T('W którym pliku jest lista aktywności i uprawnień aplikacji?', 'Which file lists the app’s activities and permissions?'), ['AndroidManifest.xml', 'strings.xml', 'activity_main.xml', 'colors.xml'], T('Manifest opisuje aplikację dla systemu.', 'The manifest describes the app to the system.')),
        QZ(2, T('Skąd się bierze klasa R?', 'Where does the R class come from?'), [T('generuje ją Gradle na podstawie zasobów z res', 'Gradle generates it from the resources in res'), T('piszemy ją ręcznie', 'we write it by hand'), T('jest w Google Play', 'it is in Google Play'), T('to klasa z Javy SE', 'it is a Java SE class')], T('Każdy zasób dostaje w R stałą z identyfikatorem.', 'Each resource gets a constant with an ID in R.')),
        QZ(2, T('Jak oznaczona jest w manifeście aktywność uruchamiana z ikony aplikacji?', 'How is the activity launched from the app icon marked in the manifest?'), [T('filtrem intencji MAIN i LAUNCHER', 'with the MAIN and LAUNCHER intent filter'), T('nazwą MainActivity', 'with the name MainActivity'), T('atrybutem start="true"', 'with start="true"'), T('jest zawsze pierwsza w pliku', 'it is always first in the file')], T('Nazwa klasy nie ma znaczenia – liczy się intent-filter.', 'The class name does not matter – the intent filter does.')),
        QZ(2, T('Po której klasie dziedziczy MainActivity w nowym projekcie?', 'Which class does MainActivity extend in a new project?'), ['AppCompatActivity', 'View', 'Application', 'Fragment'], T('AppCompatActivity zapewnia zgodność wyglądu na starszych wersjach Androida.', 'AppCompatActivity provides consistent look on older Android versions.')),
        QZ(3, T('Gdzie ustawia się applicationId i minSdk?', 'Where are applicationId and minSdk set?'), [T('w build.gradle(.kts) modułu app', 'in the app module’s build.gradle(.kts)'), T('w strings.xml', 'in strings.xml'), T('w MainActivity', 'in MainActivity'), T('w Logcat', 'in Logcat')], T('To ustawienia budowania Gradle.', 'These are Gradle build settings.')),
        FILL(1, T('Uzupełnij wywołanie metody klasy bazowej.', 'Fill in the call to the base class method.'), APP({ xml: S2_SKEL.kt['activity_main.xml'],
          kt: KACT({}).replace('super.onCreate(savedInstanceState)', '__{super}__.onCreate(savedInstanceState)'), java: JACT({}).replace('super.onCreate(savedInstanceState);', '__{super}__.onCreate(savedInstanceState);') }),
          T('super wywołuje wersję metody z klasy bazowej (AppCompatActivity).', 'super calls the base class version of the method (AppCompatActivity).'), { steps: [['text', 'tvWynik', '«Gotowe|Ready»']] }),
        FILL(2, T('Uzupełnij metodę pokazującą układ.', 'Fill in the method that shows the layout.'), APP({ xml: S2_SKEL.kt['activity_main.xml'],
          kt: KACT({}).replace('setContentView(', '__{setContentView}__('), java: JACT({}).replace('setContentView(', '__{setContentView}__(') }),
          T('setContentView ustawia widok aktywności.', 'setContentView sets the activity’s view.'), { steps: [['text', 'tvWynik', '«Gotowe|Ready»']] }),
        CODE(2, T('W onCreate znajdź pole tvWynik i ustaw w nim tekst „Działa!”.', 'In onCreate find tvWynik and set its text to “It works!”.'), CON(`⟦val tvWynik = findViewById<TextView>(R.id.tvWynik)\ntvWynik.text = "${L('Działa!', 'It works!')}"⟧`, `⟦TextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText("${L('Działa!', 'It works!')}");⟧`), [['text', 'tvWynik', L('Działa!', 'It works!')]]),
      ],
    }),
    LES('kt-zmienne', T('Zmienne, typy i operatory', 'Variables, types and operators'), {
      theory: T(`${KJ(`<p>W Kotlinie zmienną deklarujesz słowem <code>val</code> (stała – nie można jej zmienić) albo <code>var</code> (można zmieniać). Typ jest zwykle <b>wnioskowany</b> z wartości:</p>
${SNIP(`val imie = "Kapi"        // String
var wiek = 3             // Int
val waga: Double = 49.5  // typ podany jawnie
wiek = wiek + 1          // var – można zmienić
println("$imie ma $wiek lata")   // szablon napisu: $zmienna
println("Za rok: \${wiek + 1}")  // \${wyrażenie}`)}
<p>Typy: <code>Int</code>, <code>Long</code>, <code>Double</code>, <code>Float</code>, <code>Boolean</code>, <code>Char</code>, <code>String</code>. Zamiana: <code>"12".toInt()</code>, <code>5.toString()</code>, <code>7.toDouble()</code>.</p>`,
`<p>W Javie zmienną deklarujesz z typem; <code>final</code> oznacza stałą (nie można jej zmienić):</p>
${SNIP(`String imie = "Kapi";
int wiek = 3;
final double waga = 49.5;   // stała
wiek = wiek + 1;
System.out.println(imie + " ma " + wiek + " lata");  // łączenie napisów: +
System.out.println("Za rok: " + (wiek + 1));`)}
<p>Typy proste: <code>int</code>, <code>long</code>, <code>double</code>, <code>float</code>, <code>boolean</code>, <code>char</code>; napisy to <code>String</code>. Zamiana: <code>Integer.parseInt("12")</code>, <code>String.valueOf(5)</code>, <code>(double) 7</code>.</p>`)}
${TABLE(['Operator', 'Znaczenie', 'Przykład'], [['+ - * /', 'działania (dzielenie liczb całkowitych obcina część ułamkową)', '7 / 2 = 3, 7.0 / 2 = 3.5'], ['%', 'reszta z dzielenia', '7 % 2 = 1'], ['+= -= ++ --', 'zmiana zmiennej', 'x += 5'], ['== != < > <= >=', 'porównania', 'x >= 18'], ['&& || !', 'i, lub, nie', 'x > 0 && x < 10']])}
${WARN('Dzielenie dwóch liczb całkowitych daje liczbę całkowitą: 7 / 2 to 3. Żeby dostać 3.5, jedna z liczb musi być typu Double.')}`,
      `${KJ(`<p>In Kotlin you declare a variable with <code>val</code> (read-only – cannot change) or <code>var</code> (can change). The type is usually <b>inferred</b> from the value:</p>
${SNIP(`val name = "Kapi"        // String
var age = 3              // Int
val weight: Double = 49.5  // explicit type
age = age + 1            // var – can change
println("$name is $age")         // string template: $variable
println("Next year: \${age + 1}")  // \${expression}`)}
<p>Types: <code>Int</code>, <code>Long</code>, <code>Double</code>, <code>Float</code>, <code>Boolean</code>, <code>Char</code>, <code>String</code>. Conversion: <code>"12".toInt()</code>, <code>5.toString()</code>, <code>7.toDouble()</code>.</p>`,
`<p>In Java you declare a variable with a type; <code>final</code> means a constant (cannot change):</p>
${SNIP(`String name = "Kapi";
int age = 3;
final double weight = 49.5;   // constant
age = age + 1;
System.out.println(name + " is " + age);  // string concatenation: +
System.out.println("Next year: " + (age + 1));`)}
<p>Primitive types: <code>int</code>, <code>long</code>, <code>double</code>, <code>float</code>, <code>boolean</code>, <code>char</code>; text is <code>String</code>. Conversion: <code>Integer.parseInt("12")</code>, <code>String.valueOf(5)</code>, <code>(double) 7</code>.</p>`)}
${TABLE(['Operator', 'Meaning', 'Example'], [['+ - * /', 'arithmetic (integer division drops the fraction)', '7 / 2 = 3, 7.0 / 2 = 3.5'], ['%', 'remainder', '7 % 2 = 1'], ['+= -= ++ --', 'changing a variable', 'x += 5'], ['== != < > <= >=', 'comparisons', 'x >= 18'], ['&& || !', 'and, or, not', 'x > 0 && x < 10']])}
${WARN('Dividing two integers gives an integer: 7 / 2 is 3. To get 3.5 one of the numbers must be a Double.')}`),
      ex: [EX(T('Zmienne w aplikacji', 'Variables in an app'), CON(`val imie = "Kapi"\nvar wiek = 3\nwiek++\nval tvWynik = findViewById<TextView>(R.id.tvWynik)\ntvWynik.text = "$imie: $wiek"\nprintln("${L('Za rok', 'Next year')}: \${wiek + 1}")`,
        `String imie = "Kapi";\nint wiek = 3;\nwiek++;\nTextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText(imie + ": " + wiek);\nSystem.out.println("${L('Za rok', 'Next year')}: " + (wiek + 1));`), { cap: T('Wynik jest na ekranie i w Logcat.', 'The result is on the screen and in Logcat.') })],
      tasks: [
        QZ(1, KJ(T('Która deklaracja tworzy zmienną, której NIE można zmienić?', 'Which declaration creates a variable that can NOT be changed?'), T('Która deklaracja tworzy stałą?', 'Which declaration creates a constant?')), [KJ('val x = 5', 'final int x = 5;'), KJ('var x = 5', 'int x = 5;'), KJ('var x: Int = 5', 'Integer x = 5;'), KJ('x = 5', 'var x = 5;')], KJ(T('val = tylko do odczytu.', 'val = read-only.'), T('final zabrania zmiany wartości.', 'final forbids changing the value.'))),
        QZ(1, T('Ile wynosi 17 % 5?', 'What is 17 % 5?'), ['2', '3', '3.4', '12'], T('% to reszta z dzielenia: 17 = 3·5 + 2.', '% is the remainder: 17 = 3·5 + 2.')),
        QZ(2, T('Ile wynosi 9 / 2 dla liczb całkowitych?', 'What is 9 / 2 for integers?'), ['4', '4.5', '5', '1'], T('Dzielenie całkowite obcina część ułamkową.', 'Integer division drops the fraction.')),
        QZ(2, KJ(T('Jak zamienić napis "42" na liczbę Int?', 'How do you turn the string "42" into an Int?'), T('Jak zamienić napis "42" na liczbę int?', 'How do you turn the string "42" into an int?')), [KJ('"42".toInt()', 'Integer.parseInt("42")'), KJ('Int("42")', '(int) "42"'), KJ('"42" as Int', 'int.parse("42")'), KJ('"42".length', '"42".length()')], T('To standardowa metoda zamiany napisu na liczbę.', 'This is the standard way to parse a string to a number.')),
        OUT(1, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`var x = 5\nx += 3\nx *= 2\nprintln(x)`, `int x = 5;\nx += 3;\nx *= 2;\nSystem.out.println(x);`), [], 'log', ['10', '13', '11'], T('5 + 3 = 8, potem 8 · 2 = 16.', '5 + 3 = 8, then 8 · 2 = 16.')),
        OUT(1, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val imie = "Kapi"\nval wiek = 4\nprintln("$imie ${L('ma', 'is')} $wiek")`, `String imie = "Kapi";\nint wiek = 4;\nSystem.out.println(imie + " ${L('ma', 'is')} " + wiek);`), [], 'log', ['$imie $wiek', 'Kapi 4', `imie ${L('ma', 'is')} wiek`], KJ(T('Szablon $zmienna wstawia wartość zmiennej.', 'The $variable template inserts the value.'), T('+ łączy napisy z wartościami zmiennych.', '+ joins strings with variable values.'))),
        OUT(2, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val a = 7\nval b = 2\nprintln(a / b)\nprintln(a % b)\nprintln(a.toDouble() / b)`, `int a = 7;\nint b = 2;\nSystem.out.println(a / b);\nSystem.out.println(a % b);\nSystem.out.println((double) a / b);`), [], 'log', ['3.5\n1\n3.5', '3\n1\n3', '4\n1\n3.5'], T('7/2 = 3 (całkowite), reszta 1, a po zamianie na Double: 3.5.', '7/2 = 3 (integer), remainder 1, and as a Double: 3.5.')),
        OUT(2, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val cena = 12\nval ilosc = 3\nprintln("${L('Razem', 'Total')}: \${cena * ilosc} zł")`, `int cena = 12;\nint ilosc = 3;\nSystem.out.println("${L('Razem', 'Total')}: " + (cena * ilosc) + " zł");`), [], 'log', [`${L('Razem', 'Total')}: 123 zł`, `${L('Razem', 'Total')}: cena * ilosc zł`, `${L('Razem', 'Total')}: 15 zł`], T('Wyrażenie w nawiasie liczy się najpierw: 12 · 3 = 36.', 'The bracketed expression is computed first: 12 · 3 = 36.')),
        OUT(3, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val x = 10\nval ok = x > 5 && x % 2 == 1\nprintln(ok)\nprintln(!ok || x == 10)`, `int x = 10;\nboolean ok = x > 5 && x % 2 == 1;\nSystem.out.println(ok);\nSystem.out.println(!ok || x == 10);`), [], 'log', ['true\ntrue', 'false\nfalse', 'true\nfalse'], T('10 jest parzyste, więc ok = false; !false = true.', '10 is even, so ok = false; !false = true.')),
        OUT(3, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val tekst = "42"\nval n = tekst.toInt() + 8\nprintln(tekst + 8)\nprintln(n)`, `String tekst = "42";\nint n = Integer.parseInt(tekst) + 8;\nSystem.out.println(tekst + 8);\nSystem.out.println(n);`), [], 'log', ['50\n50', '428\n428', '50\n428'], T('Napis + liczba skleja tekst ("428"), a po zamianie na liczbę dodajemy: 50.', 'String + number concatenates ("428"); after parsing we add: 50.')),
        FILL(1, KJ(T('Uzupełnij słowo kluczowe – zmienna wiek ma się zmieniać.', 'Fill in the keyword – age must be changeable.'), T('Uzupełnij typ zmiennej wiek.', 'Fill in the type of the age variable.')), CON(`__{var}__ wiek = 3\nwiek++\nprintln(wiek)`, `__{int}__ wiek = 3;\nwiek++;\nSystem.out.println(wiek);`),
          KJ(T('var pozwala zmienić wartość (val by nie pozwolił).', 'var allows changing the value (val would not).'), T('Liczba całkowita to int.', 'An integer is int.')), { steps: [['log', '4']] }),
        FILL(2, T('Uzupełnij operator reszty z dzielenia, żeby wypisać 1.', 'Fill in the remainder operator so it prints 1.'), CON(`println(10 __{%}__ 3)`, `System.out.println(10 __{%}__ 3);`), T('10 % 3 = 1.', '10 % 3 = 1.'), { steps: [['log', '1']] }),
        BUG(2, T('Kliknij linię z błędem: średnia z 3 i 4 wychodzi 3 zamiast 3.5.', 'Click the buggy line: the average of 3 and 4 comes out 3 instead of 3.5.'),
          CON(`val a = 3\nval b = 4\nval srednia = (a + b) / 2.0\nprintln(srednia)`, `int a = 3;\nint b = 4;\ndouble srednia = (a + b) / 2.0;\nSystem.out.println(srednia);`),
          { kt: ['val srednia = (a + b) / 2.0', 'val srednia = (a + b) / 2'], java: ['double srednia = (a + b) / 2.0;', 'double srednia = (a + b) / 2;'] }, T('7 / 2 to dzielenie całkowite (3). Trzeba dzielić przez 2.0.', '7 / 2 is integer division (3). Divide by 2.0.'), { steps: [['log', '3.5']] }),
        CODE(1, T('Zadeklaruj zmienne a = 6 i b = 7 i wypisz w Logcat ich iloczyn (42).', 'Declare a = 6 and b = 7 and print their product (42) to Logcat.'), CON(`⟦val a = 6\nval b = 7\nprintln(a * b)⟧`, `⟦int a = 6;\nint b = 7;\nSystem.out.println(a * b);⟧`), [['log', '42']]),
        CODE(2, T('Ustaw w polu tvWynik tekst „Pole: 12”, gdzie 12 to pole prostokąta o bokach szer = 3 i wys = 4 (oblicz je w kodzie).', 'Set tvWynik to “Area: 12”, where 12 is the area of a 3×4 rectangle (compute it in code).'), CON(`⟦val szer = 3\nval wys = 4\nfindViewById<TextView>(R.id.tvWynik).text = "${L('Pole', 'Area')}: \${szer * wys}"⟧`, `⟦int szer = 3;\nint wys = 4;\nTextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText("${L('Pole', 'Area')}: " + (szer * wys));⟧`), [['text', 'tvWynik', `${L('Pole', 'Area')}: 12`]]),
      ],
    }),
    LES('kt-sterowanie', T('Warunki i pętle', 'Conditions and loops'), {
      theory: T(`${KJ(`<p><code>if</code> w Kotlinie jest też <b>wyrażeniem</b> (zwraca wartość). Zamiast <code>switch</code> jest <code>when</code>:</p>
${SNIP(`val ocena = 5
val opis = if (ocena >= 3) "zdane" else "niezdane"
when (ocena) {
    6 -> println("celujący")
    5, 4 -> println("dobrze")
    in 1..3 -> println("słabo")
    else -> println("brak oceny")
}
for (i in 1..5) print(i)         // 12345
for (i in 10 downTo 0 step 5) println(i)   // 10 5 0
var n = 3
while (n > 0) { println(n); n-- }`)}`,
`<p>Wybór wielokierunkowy robisz instrukcją <code>switch</code> (pamiętaj o <code>break</code>), a powtarzanie pętlami <code>for</code>, <code>while</code>, <code>do…while</code>:</p>
${SNIP(`int ocena = 5;
String opis = ocena >= 3 ? "zdane" : "niezdane";   // operator warunkowy
switch (ocena) {
    case 6: System.out.println("celujący"); break;
    case 5: case 4: System.out.println("dobrze"); break;
    default: System.out.println("inna");
}
for (int i = 1; i <= 5; i++) System.out.print(i);   // 12345
for (int i = 10; i >= 0; i -= 5) System.out.println(i);   // 10 5 0
int n = 3;
while (n > 0) { System.out.println(n); n--; }`)}`)}
${KEY('break przerywa pętlę, continue przechodzi do następnego obrotu.')}`,
      `${KJ(`<p>In Kotlin <code>if</code> is also an <b>expression</b> (returns a value). Instead of <code>switch</code> there is <code>when</code>:</p>
${SNIP(`val grade = 5
val desc = if (grade >= 3) "pass" else "fail"
when (grade) {
    6 -> println("excellent")
    5, 4 -> println("good")
    in 1..3 -> println("weak")
    else -> println("no grade")
}
for (i in 1..5) print(i)         // 12345
for (i in 10 downTo 0 step 5) println(i)   // 10 5 0
var n = 3
while (n > 0) { println(n); n-- }`)}`,
`<p>A multi-way choice is the <code>switch</code> statement (remember <code>break</code>), repetition uses <code>for</code>, <code>while</code>, <code>do…while</code>:</p>
${SNIP(`int grade = 5;
String desc = grade >= 3 ? "pass" : "fail";   // conditional operator
switch (grade) {
    case 6: System.out.println("excellent"); break;
    case 5: case 4: System.out.println("good"); break;
    default: System.out.println("other");
}
for (int i = 1; i <= 5; i++) System.out.print(i);   // 12345
for (int i = 10; i >= 0; i -= 5) System.out.println(i);   // 10 5 0
int n = 3;
while (n > 0) { System.out.println(n); n--; }`)}`)}
${KEY('break stops a loop, continue jumps to the next iteration.')}`),
      tasks: [
        QZ(1, KJ(T('Ile razy wykona się pętla for (i in 1..4)?', 'How many times does for (i in 1..4) run?'), T('Ile razy wykona się pętla for (int i = 1; i <= 4; i++)?', 'How many times does for (int i = 1; i <= 4; i++) run?')), ['4', '3', '5', '1'], T('i przyjmuje wartości 1, 2, 3, 4.', 'i takes the values 1, 2, 3, 4.')),
        QZ(2, KJ(T('Co zastępuje w Kotlinie instrukcję switch?', 'What replaces switch in Kotlin?'), T('Czego brakuje w case, jeśli wykonują się też kolejne przypadki?', 'What is missing in a case if the following cases also run?')), [KJ('when', 'break'), KJ('select', 'continue'), KJ('match', 'return'), KJ('case', 'default')], KJ(T('when obsługuje wartości, zakresy (in 1..3) i else.', 'when handles values, ranges (in 1..3) and else.'), T('Bez break wykonanie „przelatuje” do następnego case.', 'Without break execution “falls through” to the next case.'))),
        QZ(2, T('Co robi continue w pętli?', 'What does continue do in a loop?'), [T('przechodzi od razu do następnego obrotu', 'jumps straight to the next iteration'), T('kończy pętlę', 'ends the loop'), T('kończy aplikację', 'ends the app'), T('powtarza ten sam obrót', 'repeats the same iteration')], T('break kończy pętlę, continue pomija resztę obrotu.', 'break ends the loop, continue skips the rest of the iteration.')),
        OUT(1, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val temp = 18\nif (temp > 20) println("${L('ciepło', 'warm')}") else println("${L('chłodno', 'cool')}")`, `int temp = 18;\nif (temp > 20) System.out.println("${L('ciepło', 'warm')}"); else System.out.println("${L('chłodno', 'cool')}");`), [], 'log', [L('ciepło', 'warm'), `${L('ciepło', 'warm')}\n${L('chłodno', 'cool')}`, '18'], T('18 nie jest większe od 20, więc wykonuje się else.', '18 is not greater than 20, so else runs.')),
        OUT(1, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`var suma = 0\nfor (i in 1..4) suma += i\nprintln(suma)`, `int suma = 0;\nfor (int i = 1; i <= 4; i++) suma += i;\nSystem.out.println(suma);`), [], 'log', ['4', '1234', '6'], T('1 + 2 + 3 + 4 = 10.', '1 + 2 + 3 + 4 = 10.')),
        OUT(2, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val dzien = 6\nval opis = when (dzien) {\n    6, 7 -> "${L('weekend', 'weekend')}"\n    else -> "${L('szkoła', 'school')}"\n}\nprintln(opis)`, `int dzien = 6;\nString opis;\nswitch (dzien) {\n    case 6: case 7: opis = "${L('weekend', 'weekend')}"; break;\n    default: opis = "${L('szkoła', 'school')}";\n}\nSystem.out.println(opis);`), [], 'log', [L('szkoła', 'school'), '6', `${L('weekend', 'weekend')}\n${L('szkoła', 'school')}`], T('6 pasuje do gałęzi 6, 7.', '6 matches the 6, 7 branch.')),
        OUT(2, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`var n = 20\nvar licz = 0\nwhile (n > 1) {\n    n /= 2\n    licz++\n}\nprintln(licz)`, `int n = 20;\nint licz = 0;\nwhile (n > 1) {\n    n /= 2;\n    licz++;\n}\nSystem.out.println(licz);`), [], 'log', ['10', '5', '3'], T('20 → 10 → 5 → 2 → 1: cztery dzielenia.', '20 → 10 → 5 → 2 → 1: four divisions.')),
        OUT(3, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`var s = ""\nfor (i in 1..10) {\n    if (i % 3 != 0) continue\n    if (i > 7) break\n    s += i\n}\nprintln(s)`, `String s = "";\nfor (int i = 1; i <= 10; i++) {\n    if (i % 3 != 0) continue;\n    if (i > 7) break;\n    s += i;\n}\nSystem.out.println(s);`), [], 'log', ['369', '3', '12345679'], T('Zostają wielokrotności 3: 3, 6; przy 9 pętla się kończy (9 > 7).', 'Multiples of 3 remain: 3, 6; at 9 the loop ends (9 > 7).')),
        FILL(1, T('Uzupełnij warunek: wypisz „pełnoletni”, gdy wiek ≥ 18.', 'Fill in the condition: print “adult” when age ≥ 18.'), CON(`val wiek = 18\nif (wiek __{>=}__ 18) println("${L('pełnoletni', 'adult')}")`, `int wiek = 18;\nif (wiek __{>=}__ 18) System.out.println("${L('pełnoletni', 'adult')}");`), T('≥ zapisujemy jako >=.', '≥ is written as >=.'), { steps: [['log', L('pełnoletni', 'adult')]] }),
        FILL(2, KJ(T('Uzupełnij pętlę odliczającą 3, 2, 1.', 'Fill in the loop counting down 3, 2, 1.'), T('Uzupełnij pętlę odliczającą 3, 2, 1.', 'Fill in the loop counting down 3, 2, 1.')), CON(`for (i in 3 __{downTo}__ 1) println(i)`, `for (int i = 3; i >= 1; __{i--|||i -= 1|||--i}__) System.out.println(i);`), KJ(T('downTo liczy w dół.', 'downTo counts down.'), T('i-- zmniejsza licznik o 1.', 'i-- decreases the counter by 1.')), { steps: [['log', '1']] }),
        BUG(2, T('Kliknij linię z błędem: pętla ma wypisać liczby 1–5, a wypisuje 1–4.', 'Click the buggy line: the loop should print 1–5 but prints 1–4.'), CON(`for (i in 1..5) {\n    println(i)\n}`, `for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}`),
          { kt: ['for (i in 1..5) {', 'for (i in 1 until 5) {'], java: ['for (int i = 1; i <= 5; i++) {', 'for (int i = 1; i < 5; i++) {'] }, KJ(T('until pomija ostatnią wartość; 1..5 ją obejmuje.', 'until excludes the last value; 1..5 includes it.'), T('i < 5 pomija 5; potrzeba i <= 5.', 'i < 5 skips 5; you need i <= 5.')), { steps: [['log', '5']] }),
        BUG(3, T('Kliknij linię z błędem: dla oceny 1 wypisuje się „dobrze”.', 'Click the buggy line: grade 1 prints “good”.'), CON(`val ocena = 1\nif (ocena > 2) println("${L('dobrze', 'good')}") else println("${L('źle', 'bad')}")`, `int ocena = 1;\nif (ocena > 2) System.out.println("${L('dobrze', 'good')}"); else System.out.println("${L('źle', 'bad')}");`),
          { kt: [`if (ocena > 2) println`, `if (ocena != 2) println`], java: [`if (ocena > 2) System`, `if (ocena != 2) System`] }, T('Warunek != 2 jest prawdziwy dla 1 – trzeba porównać > 2.', 'The != 2 condition is true for 1 – compare with > 2.'), { steps: [['log', L('źle', 'bad')]] }),
        CODE(1, T('Wypisz w Logcat liczby od 1 do 5, każdą w osobnej linii.', 'Print the numbers 1 to 5 to Logcat, each on its own line.'), CON(`⟦for (i in 1..5) println(i)⟧`, `⟦for (int i = 1; i <= 5; i++) System.out.println(i);⟧`), [['logIs', '1\n2\n3\n4\n5']]),
        CODE(2, T('Policz, ile liczb parzystych jest w zakresie 1–20, i wypisz wynik (10).', 'Count the even numbers in 1–20 and print the result (10).'), CON(`⟦var licz = 0\nfor (i in 1..20) if (i % 2 == 0) licz++\nprintln(licz)⟧`, `⟦int licz = 0;\nfor (int i = 1; i <= 20; i++) if (i % 2 == 0) licz++;\nSystem.out.println(licz);⟧`), [['logIs', '10']]),
        CODE(3, T('Oblicz silnię 6! = 720 w pętli i wypisz ją w tvWynik jako „6! = 720”.', 'Compute 6! = 720 in a loop and show it in tvWynik as “6! = 720”.'), CON(`⟦var silnia = 1\nfor (i in 2..6) silnia *= i\nfindViewById<TextView>(R.id.tvWynik).text = "6! = $silnia"⟧`, `⟦int silnia = 1;\nfor (int i = 2; i <= 6; i++) silnia *= i;\nTextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText("6! = " + silnia);⟧`), [['text', 'tvWynik', '6! = 720']]),
      ],
    }),
    LES('kt-funkcje', T('Funkcje, klasy, null i listy', 'Functions, classes, null and lists'), {
      theory: T(`${KJ(`<p><b>Funkcja</b> ma nazwę, parametry z typami i typ wyniku. Krótką funkcję zapisujesz wyrażeniem:</p>
${SNIP(`fun kwadrat(x: Int): Int = x * x
fun powitanie(imie: String = "gość"): String { return "Cześć, $imie!" }

class Kapibara(val imie: String, var waga: Int) {
    fun jedz() { waga += 1 }
    fun przedstaw() = "$imie waży $waga kg"
}
val k = Kapibara("Kapi", 50)
k.jedz()
println(k.przedstaw())        // Kapi waży 51 kg

data class Punkt(val x: Int, val y: Int)   // equals, toString, copy

var tekst: String? = null      // ? – może być null
println(tekst?.length)         // bezpieczne wywołanie → null
println(tekst ?: "brak")       // Elvis: wartość domyślna

val liczby = listOf(3, 8, 1)              // lista niezmienna
val zakupy = mutableListOf("chleb")       // lista zmienna
zakupy.add("mleko")
for (z in zakupy) println(z)
println(liczby.sum())  // 12; też max(), sorted(), filter { it > 2 }`)}`,
`<p><b>Metoda</b> ma typ wyniku, nazwę i parametry z typami:</p>
${SNIP(`int kwadrat(int x) { return x * x; }
String powitanie(String imie) { return "Cześć, " + imie + "!"; }

class Kapibara {
    String imie; int waga;
    Kapibara(String imie, int waga) { this.imie = imie; this.waga = waga; }
    void jedz() { waga += 1; }
    String przedstaw() { return imie + " waży " + waga + " kg"; }
}
Kapibara k = new Kapibara("Kapi", 50);
k.jedz();
System.out.println(k.przedstaw());   // Kapi waży 51 kg

String tekst = null;                 // brak obiektu
if (tekst != null) System.out.println(tekst.length());  // inaczej NullPointerException

List<Integer> liczby = Arrays.asList(3, 8, 1);
List<String> zakupy = new ArrayList<>();
zakupy.add("chleb"); zakupy.add("mleko");
for (String z : zakupy) System.out.println(z);
System.out.println(zakupy.size());   // 2; element: zakupy.get(0)`)}`)}
${KEY(KJ('Kotlin pilnuje null już przy kompilacji: typ String nie może być null, String? – może.', 'Wywołanie metody na null kończy się wyjątkiem NullPointerException i awarią aplikacji – sprawdzaj != null.'))}
${EXAM(`Arkusze INF.04 wymagają <b>komentarza dokumentującego</b> wybraną funkcję według wzoru: nazwa funkcji, opis, parametry, zwracany typ i opis, autor (numer zdającego). Przykład:<pre class="snip">/*\n*****************************************\nnazwa funkcji:       kwadrat\nopis funkcji:        oblicza kwadrat liczby\nparametry:           x – liczba całkowita\nzwracany typ i opis: liczba całkowita – kwadrat x\nautor:               00000000000\n*****************************************\n*/</pre>W kluczu oceniany jest też <b>opis algorytmu</b> w komentarzu (np. „sumowanie oczek, które wystąpiły co najmniej dwa razy”).`)}`,
      `${KJ(`<p>A <b>function</b> has a name, typed parameters and a result type. A short function can be an expression:</p>
${SNIP(`fun square(x: Int): Int = x * x
fun greeting(name: String = "guest"): String { return "Hi, $name!" }

class Capybara(val name: String, var weight: Int) {
    fun eat() { weight += 1 }
    fun introduce() = "$name weighs $weight kg"
}
val k = Capybara("Kapi", 50)
k.eat()
println(k.introduce())        // Kapi weighs 51 kg

data class Point(val x: Int, val y: Int)   // equals, toString, copy

var text: String? = null       // ? – can be null
println(text?.length)          // safe call → null
println(text ?: "none")        // Elvis: default value

val numbers = listOf(3, 8, 1)             // read-only list
val shopping = mutableListOf("bread")     // mutable list
shopping.add("milk")
for (s in shopping) println(s)
println(numbers.sum())  // 12; also max(), sorted(), filter { it > 2 }`)}`,
`<p>A <b>method</b> has a result type, a name and typed parameters:</p>
${SNIP(`int square(int x) { return x * x; }
String greeting(String name) { return "Hi, " + name + "!"; }

class Capybara {
    String name; int weight;
    Capybara(String name, int weight) { this.name = name; this.weight = weight; }
    void eat() { weight += 1; }
    String introduce() { return name + " weighs " + weight + " kg"; }
}
Capybara k = new Capybara("Kapi", 50);
k.eat();
System.out.println(k.introduce());   // Kapi weighs 51 kg

String text = null;                  // no object
if (text != null) System.out.println(text.length());  // otherwise NullPointerException

List<Integer> numbers = Arrays.asList(3, 8, 1);
List<String> shopping = new ArrayList<>();
shopping.add("bread"); shopping.add("milk");
for (String s : shopping) System.out.println(s);
System.out.println(shopping.size());   // 2; an element: shopping.get(0)`)}`)}
${KEY(KJ('Kotlin checks null at compile time: a String can not be null, a String? can.', 'Calling a method on null throws a NullPointerException and crashes the app – check != null.'))}
${EXAM(`The INF.04 sheets require a <b>documentation comment</b> for a chosen function following a template: function name, description, parameters, return type and description, author (candidate number). Example:<pre class="snip">/*\n*****************************************\nnazwa funkcji:       square\nopis funkcji:        computes the square of a number\nparametry:           x – an integer\nzwracany typ i opis: integer – the square of x\nautor:               00000000000\n*****************************************\n*/</pre>The key also checks the <b>algorithm description</b> in the comment (e.g. “sums the pips that occurred at least twice”).`)}`),
      tasks: [
        QZ(1, KJ(T('Jakim słowem zaczyna się funkcja w Kotlinie?', 'Which keyword starts a function in Kotlin?'), T('Co oznacza void przed nazwą metody?', 'What does void before a method name mean?')), [KJ('fun', T('metoda nic nie zwraca', 'the method returns nothing')), KJ('def', T('metoda jest pusta', 'the method is empty')), KJ('function', T('metoda jest prywatna', 'the method is private')), KJ('void', T('metoda zwraca null', 'the method returns null'))], KJ(T('fun nazwa(parametry): Typ', 'fun name(params): Type'), T('void = brak wyniku.', 'void = no result.'))),
        QZ(2, KJ(T('Co oznacza typ String?', 'What does the type String? mean?'), T('Co się stanie przy tekst.length(), gdy tekst == null?', 'What happens at text.length() when text == null?')), [KJ(T('napis, który może być null', 'a string that may be null'), T('wyjątek NullPointerException', 'a NullPointerException')), KJ(T('napis opcjonalnie pusty ""', 'an optionally empty string ""'), T('wynik 0', 'the result 0')), KJ(T('napis o nieznanej długości', 'a string of unknown length'), T('wynik -1', 'the result -1')), KJ(T('błąd składni', 'a syntax error'), T('nic', 'nothing'))], T('Obsługa null to częsta przyczyna awarii aplikacji.', 'Handling null is a common cause of app crashes.')),
        QZ(2, KJ(T('Która lista pozwala dodawać elementy?', 'Which list allows adding elements?'), T('Jak pobrać pierwszy element listy zakupy?', 'How do you get the first element of the list shopping?')), [KJ('mutableListOf("a")', 'zakupy.get(0)'), KJ('listOf("a")', 'zakupy[1]'), KJ('arrayOf("a").toList()', 'zakupy.first'), KJ('emptyList<String>()', 'zakupy.get(1)')], KJ(T('listOf tworzy listę tylko do odczytu.', 'listOf creates a read-only list.'), T('Indeksy zaczynają się od 0.', 'Indexes start at 0.'))),
        QZ(3, KJ(T('Co wypisze println(tekst ?: "brak"), gdy tekst == null?', 'What does println(text ?: "none") print when text == null?'), T('Jak nazywa się metoda tworząca obiekt, o nazwie takiej jak klasa?', 'What is the method that creates an object, named like the class?')), [KJ('brak', T('konstruktor', 'constructor')), KJ('null', T('fabryka', 'factory')), KJ(T('nic', 'nothing'), 'main'), KJ(T('awaria', 'a crash'), 'init')], KJ(T('Operator Elvis ?: daje wartość domyślną dla null.', 'The Elvis operator ?: gives a default for null.'), T('Konstruktor wywołujemy przez new.', 'A constructor is called with new.'))),
        QZ(2, T('Którego pola NIE ma we wzorze komentarza dokumentującego funkcję z arkuszy INF.04?', 'Which field is NOT in the INF.04 function documentation comment template?'), [T('data kompilacji', 'compilation date'), T('nazwa funkcji', 'function name'), T('parametry', 'parameters'), T('zwracany typ i opis', 'return type and description')], T('Wzór: nazwa, opis, parametry, zwracany typ i opis, autor.', 'Template: name, description, parameters, return type and description, author.')),
        OUT(1, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`println(kwadrat(4) + kwadrat(2))`, `System.out.println(kwadrat(4) + kwadrat(2));`, { km: 'fun kwadrat(x: Int): Int = x * x', jm: 'int kwadrat(int x) { return x * x; }' }), [], 'log', ['36', '8', '6'], T('16 + 4 = 20.', '16 + 4 = 20.')),
        OUT(2, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val k = Kapibara("Kapi", 50)\nk.jedz()\nk.jedz()\nprintln(k.przedstaw())`, `Kapibara k = new Kapibara("Kapi", 50);\nk.jedz();\nk.jedz();\nSystem.out.println(k.przedstaw());`,
          { kx: `class Kapibara(val imie: String, var waga: Int) {\n    fun jedz() { waga += 1 }\n    fun przedstaw() = "$imie: $waga kg"\n}`, jx: `class Kapibara {\n    String imie;\n    int waga;\n    Kapibara(String imie, int waga) { this.imie = imie; this.waga = waga; }\n    void jedz() { waga += 1; }\n    String przedstaw() { return imie + ": " + waga + " kg"; }\n}` }), [], 'log', ['Kapi: 50 kg', 'Kapi: 51 kg', 'Kapi: 2 kg'], T('Dwa razy jedz() → 52 kg.', 'eat() twice → 52 kg.')),
        OUT(2, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val zakupy = mutableListOf("${L('chleb', 'bread')}", "${L('mleko', 'milk')}")\nzakupy.add("${L('ser', 'cheese')}")\nzakupy.removeAt(0)\nprintln(zakupy.size)\nprintln(zakupy[0])`, `List<String> zakupy = new ArrayList<>();\nzakupy.add("${L('chleb', 'bread')}");\nzakupy.add("${L('mleko', 'milk')}");\nzakupy.add("${L('ser', 'cheese')}");\nzakupy.remove(0);\nSystem.out.println(zakupy.size());\nSystem.out.println(zakupy.get(0));`), [], 'log', [`3\n${L('chleb', 'bread')}`, `2\n${L('chleb', 'bread')}`, `2\n${L('ser', 'cheese')}`], T('Po usunięciu pierwszego zostają mleko i ser.', 'After removing the first, milk and cheese remain.')),
        OUT(3, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`val liczby = listOf(4, 9, 2, 7)\nvar maks = liczby[0]\nfor (x in liczby) if (x > maks) maks = x\nprintln(maks)\nprintln(liczby.size)`, `List<Integer> liczby = Arrays.asList(4, 9, 2, 7);\nint maks = liczby.get(0);\nfor (int x : liczby) if (x > maks) maks = x;\nSystem.out.println(maks);\nSystem.out.println(liczby.size());`), [], 'log', ['4\n4', '7\n4', '9\n3'], T('Największa liczba to 9, lista ma 4 elementy.', 'The largest number is 9, the list has 4 elements.')),
        OUT(3, T('Co pojawi się w Logcat?', 'What appears in Logcat?'), CON(`var tekst: String? = null\nprintln(tekst?.length ?: 0)\ntekst = "Kapi"\nprintln(tekst?.length ?: 0)`, `String tekst = null;\nSystem.out.println(tekst != null ? tekst.length() : 0);\ntekst = "Kapi";\nSystem.out.println(tekst != null ? tekst.length() : 0);`), [], 'log', ['null\n4', '0\n0', 'NullPointerException'], T('Dla null wynik domyślny 0, potem długość „Kapi” = 4.', 'For null the default is 0, then the length of “Kapi” = 4.')),
        FILL(1, T('Uzupełnij typ wyniku funkcji kwadrat.', 'Fill in the result type of square.'), CON(`println(kwadrat(5))`, `System.out.println(kwadrat(5));`, { km: 'fun kwadrat(x: Int): __{Int}__ = x * x', jm: '__{int}__ kwadrat(int x) { return x * x; }' }), T('Wynik mnożenia liczb całkowitych jest liczbą całkowitą.', 'Multiplying integers gives an integer.'), { steps: [['log', '25']] }),
        FILL(2, KJ(T('Uzupełnij tworzenie listy, do której można dodawać elementy.', 'Fill in creating a list you can add to.'), T('Uzupełnij tworzenie listy, do której można dodawać elementy.', 'Fill in creating a list you can add to.')), CON(`val zakupy = __{mutableListOf}__("${L('chleb', 'bread')}")\nzakupy.add("${L('mleko', 'milk')}")\nprintln(zakupy.size)`, `List<String> zakupy = new __{ArrayList}__<>();\nzakupy.add("${L('chleb', 'bread')}");\nzakupy.add("${L('mleko', 'milk')}");\nSystem.out.println(zakupy.size());`), KJ(T('mutableListOf tworzy listę zmienną.', 'mutableListOf creates a mutable list.'), T('ArrayList to lista o zmiennym rozmiarze.', 'ArrayList is a resizable list.')), { steps: [['log', '2']] }),
        BUG(2, T('Kliknij linię z błędem: funkcja ma zwracać sumę, a zwraca różnicę.', 'Click the buggy line: the function should return the sum but returns the difference.'), CON(`println(dodaj(5, 3))`, `System.out.println(dodaj(5, 3));`, { km: 'fun dodaj(a: Int, b: Int): Int {\n    return a + b\n}', jm: 'int dodaj(int a, int b) {\n    return a + b;\n}' }),
          { kt: ['return a + b', 'return a - b'], java: ['return a + b;', 'return a - b;'] }, T('Operator - odejmuje; potrzebny +.', 'The - operator subtracts; + is needed.'), { steps: [['log', '8']] }),
        BUG(3, T('Kliknij linię z błędem: aplikacja ulega awarii przy starcie.', 'Click the buggy line: the app crashes at start.'), CON(`val zakupy = mutableListOf("a", "b")\nprintln(zakupy[1])`, `List<String> zakupy = new ArrayList<>();\nzakupy.add("a");\nzakupy.add("b");\nSystem.out.println(zakupy.get(1));`),
          { kt: ['println(zakupy[1])', 'println(zakupy[2])'], java: ['System.out.println(zakupy.get(1));', 'System.out.println(zakupy.get(2));'] }, T('Lista ma indeksy 0 i 1 – indeks 2 powoduje wyjątek IndexOutOfBoundsException.', 'The list has indexes 0 and 1 – index 2 throws IndexOutOfBoundsException.'), { steps: [['log', 'b']] }),
        CODE(1, T('Napisz funkcję podwoj(x), która zwraca 2·x. Kod w onCreate wypisze podwoj(21).', 'Write a function podwoj(x) returning 2·x. The code in onCreate prints podwoj(21).'), CON(`println(podwoj(21))`, `System.out.println(podwoj(21));`, { km: '⟦fun podwoj(x: Int): Int = 2 * x⟧', jm: '⟦int podwoj(int x) { return 2 * x; }⟧' }), [['log', '42']], { file: KJ('MainActivity.kt', 'MainActivity.java') }),
        CODE(2, T('Utwórz listę liczb 5, 10, 15, 20 i wypisz w Logcat ich sumę (50).', 'Create a list of 5, 10, 15, 20 and print their sum (50) to Logcat.'), CON(`⟦val liczby = listOf(5, 10, 15, 20)\nprintln(liczby.sum())⟧`, `⟦List<Integer> liczby = Arrays.asList(5, 10, 15, 20);\nint suma = 0;\nfor (int x : liczby) suma += x;\nSystem.out.println(suma);⟧`), [['logIs', '50']]),
        CODE(3, T('Dopisz do klasy Prostokat metodę pole() zwracającą szer·wys. onCreate wypisze pole prostokąta 3×5.', 'Add to Prostokat a method pole() returning w·h. onCreate prints the area of a 3×5 rectangle.'), CON(`val p = Prostokat(3, 5)\nprintln(p.pole())`, `Prostokat p = new Prostokat(3, 5);\nSystem.out.println(p.pole());`,
          { kx: 'class Prostokat(val szer: Int, val wys: Int) {\n⟦    fun pole(): Int = szer * wys⟧\n}', jx: 'class Prostokat {\n    int szer;\n    int wys;\n    Prostokat(int szer, int wys) { this.szer = szer; this.wys = wys; }\n⟦    int pole() { return szer * wys; }⟧\n}' }), [['log', '15']]),
      ],
    }),
  ],
});
