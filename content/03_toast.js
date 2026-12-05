// Dział 3: Tworzenie podstawowej aplikacji, krótkie podpowiedzi (Toast)
DICT_ADD({ tvPowitanie: 'tvGreeting', btnPowitaj: 'btnGreet', etImie: 'etName', imie: 'name', licznik: 'counter', btnLicz: 'btnCount', tvLicznik: 'tvCounter', etA: 'etA', etB: 'etB', btnDodaj: 'btnAdd', btnWyczysc: 'btnClear', tvSuma: 'tvSum', a: 'a', b: 'b', etWiek: 'etAge', btnSprawdz: 'btnCheck', tvOdp: 'tvAnswer', btnMinus: 'btnMinus', btnPlus: 'btnPlus', btnReset: 'btnReset', btnInfo: 'btnInfo', pokazInfo: 'showInfo', etTekst: 'etText', btnOdwroc: 'btnReverse' });
const T3_XML = COL([V('EditText', { id: 'etImie', w: 'm', hint: '«Twoje imię|Your name»' }), V('Button', { id: 'btnPowitaj', text: '«Powitaj|Greet»' }), V('TextView', { id: 'tvPowitanie', text: '…', textSize: '20sp' })]);
const T3_APP = APP({
  xml: T3_XML,
  kt: KACT({ create: `
val etImie = findViewById<EditText>(R.id.etImie)
val tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)
findViewById<Button>(R.id.btnPowitaj).setOnClickListener {
    val imie = etImie.text.toString()
    tvPowitanie.text = "«Cześć|Hi», $imie!"
    Toast.makeText(this, "«Miło cię poznać|Nice to meet you»", Toast.LENGTH_SHORT).show()
}` }),
  java: JACT({ create: `
EditText etImie = findViewById(R.id.etImie);
TextView tvPowitanie = findViewById(R.id.tvPowitanie);
Button btnPowitaj = findViewById(R.id.btnPowitaj);
btnPowitaj.setOnClickListener(v -> {
    String imie = etImie.getText().toString();
    tvPowitanie.setText("«Cześć|Hi», " + imie + "!");
    Toast.makeText(this, "«Miło cię poznać|Nice to meet you»", Toast.LENGTH_SHORT).show();
});` }),
});
const T3_CALC_XML = COL([V('EditText', { id: 'etA', w: 'm', hint: 'a', inputType: 'number' }), V('EditText', { id: 'etB', w: 'm', hint: 'b', inputType: 'number' }), V('Button', { id: 'btnDodaj', text: 'a + b' }), V('TextView', { id: 'tvSuma', text: '', textSize: '24sp' })]);
const T3_CALC = APP({ xml: T3_CALC_XML,
  kt: KACT({ create: `val etA = findViewById<EditText>(R.id.etA)
val etB = findViewById<EditText>(R.id.etB)
val tvSuma = findViewById<TextView>(R.id.tvSuma)
findViewById<Button>(R.id.btnDodaj).setOnClickListener {
    val a = etA.text.toString().toIntOrNull()
    val b = etB.text.toString().toIntOrNull()
    if (a == null || b == null) {
        Toast.makeText(this, "«Wpisz dwie liczby|Enter two numbers»", Toast.LENGTH_SHORT).show()
    } else {
        tvSuma.text = "«Suma|Sum»: \${a + b}"
    }
}` }),
  java: JACT({ create: `EditText etA = findViewById(R.id.etA);
EditText etB = findViewById(R.id.etB);
TextView tvSuma = findViewById(R.id.tvSuma);
Button btnDodaj = findViewById(R.id.btnDodaj);
btnDodaj.setOnClickListener(v -> {
    String sa = etA.getText().toString();
    String sb = etB.getText().toString();
    if (sa.isEmpty() || sb.isEmpty()) {
        Toast.makeText(this, "«Wpisz dwie liczby|Enter two numbers»", Toast.LENGTH_SHORT).show();
    } else {
        int a = Integer.parseInt(sa);
        int b = Integer.parseInt(sb);
        tvSuma.setText("«Suma|Sum»: " + (a + b));
    }
});` }) });
const T3_CNT_XML = COL([V('TextView', { id: 'tvLicznik', text: '0', textSize: '40sp' }), V('Button', { id: 'btnMinus', text: '-1' }), V('Button', { id: 'btnPlus', text: '+1' }), V('Button', { id: 'btnReset', text: 'Reset' })]);
const T3_CNT = APP({ xml: T3_CNT_XML,
  kt: KACT({ fields: 'private var licznik = 0\nprivate lateinit var tvLicznik: TextView', create: `tvLicznik = findViewById(R.id.tvLicznik)
findViewById<Button>(R.id.btnPlus).setOnClickListener { licznik++; pokaz() }
findViewById<Button>(R.id.btnMinus).setOnClickListener { licznik--; pokaz() }
findViewById<Button>(R.id.btnReset).setOnClickListener {
    licznik = 0
    pokaz()
    Toast.makeText(this, "«Wyzerowano|Reset done»", Toast.LENGTH_SHORT).show()
}`, methods: `private fun pokaz() {\n    tvLicznik.text = licznik.toString()\n}` }),
  java: JACT({ fields: 'private int licznik = 0;\nprivate TextView tvLicznik;', create: `tvLicznik = findViewById(R.id.tvLicznik);
Button btnPlus = findViewById(R.id.btnPlus);
Button btnMinus = findViewById(R.id.btnMinus);
Button btnReset = findViewById(R.id.btnReset);
btnPlus.setOnClickListener(v -> { licznik++; pokaz(); });
btnMinus.setOnClickListener(v -> { licznik--; pokaz(); });
btnReset.setOnClickListener(v -> {
    licznik = 0;
    pokaz();
    Toast.makeText(this, "«Wyzerowano|Reset done»", Toast.LENGTH_SHORT).show();
});`, methods: `private void pokaz() {\n    tvLicznik.setText(String.valueOf(licznik));\n}` }) });
DICT_ADD({ pokaz: 'show', sa: 'sa', sb: 'sb' });
const T3_BTN = (kt, java, xml) => APP({ xml: xml || T3_XML, kt: KACT({ create: kt }), java: JACT({ create: java }) });
DICT_ADD({ tvTytul: 'tvTitle', btnPolub: 'btnLike', tvPolubienia: 'tvLikes', liczbaPolubien: 'likeCount', etEmail: 'etEmail', etHaslo: 'etPassword', etPowtorz: 'etRepeat', btnZatwierdz: 'btnSubmit', tvKomunikat: 'tvMessage', email: 'email' });
const T3_LIKE_XML_RAW = COL([
  V('TextView', { id: 'tvTytul', w: 'm', text: '«Polubienia. Autor: 00000000000|Likes. Author: 00000000000»', textSize: '24sp' }),
  V('Button', { id: 'btnPolub', text: '«POLUB|LIKE»' }),
  V('Button', { id: 'btnUsun', text: '«USUŃ|DELETE»' }),
  V('TextView', { id: 'tvPolubienia', text: '0 «polubień|likes»', textSize: '20sp' })]);
const T3_LIKE_XML = COL([
  V('TextView', { id: 'tvTytul', w: 'm', text: '«Polubienia. Autor: 00000000000|Likes. Author: 00000000000»', textSize: '24sp', textColor: '#FFFFFF', background: '#A52A2A', gravity: 'center', padding: '8dp' }),
  V('Button', { id: 'btnPolub', text: '«POLUB|LIKE»', backgroundTint: '#D2691E', layout_gravity: 'center', layout_marginTop: '10dp', layout_marginBottom: '10dp' }),
  V('Button', { id: 'btnUsun', text: '«USUŃ|DELETE»', backgroundTint: '#D2691E', layout_gravity: 'center', layout_marginTop: '10dp', layout_marginBottom: '10dp' }),
  V('TextView', { id: 'tvPolubienia', text: '0 «polubień|likes»', textSize: '20sp', layout_gravity: 'center', layout_marginTop: '10dp' })], { background: '#F5F5DC' });
const T3_LIKE = APP({ xml: T3_LIKE_XML,
  kt: KACT({ fields: 'private var liczbaPolubien = 0', create: `val tvPolubienia = findViewById<TextView>(R.id.tvPolubienia)
findViewById<Button>(R.id.btnPolub).setOnClickListener {
    liczbaPolubien++
    tvPolubienia.text = "$liczbaPolubien «polubień|likes»"
}
findViewById<Button>(R.id.btnUsun).setOnClickListener {
    if (liczbaPolubien > 0) liczbaPolubien--
    tvPolubienia.text = "$liczbaPolubien «polubień|likes»"
}` }),
  java: JACT({ fields: 'private int liczbaPolubien = 0;', create: `TextView tvPolubienia = findViewById(R.id.tvPolubienia);
Button btnPolub = findViewById(R.id.btnPolub);
Button btnUsun = findViewById(R.id.btnUsun);
btnPolub.setOnClickListener(v -> {
    liczbaPolubien++;
    tvPolubienia.setText(liczbaPolubien + " «polubień|likes»");
});
btnUsun.setOnClickListener(v -> {
    if (liczbaPolubien > 0) liczbaPolubien--;
    tvPolubienia.setText(liczbaPolubien + " «polubień|likes»");
});` }) });
const T3_REG_XML = COL([V('TextView', { id: 'tvTytul', text: '«Rejestracja|Sign up»', textSize: '24sp' }), V('EditText', { id: 'etEmail', w: 'm', hint: 'e-mail', inputType: 'textEmailAddress' }), V('EditText', { id: 'etHaslo', w: 'm', hint: '«Hasło|Password»', inputType: 'textPassword' }), V('EditText', { id: 'etPowtorz', w: 'm', hint: '«Powtórz hasło|Repeat password»', inputType: 'textPassword' }), V('Button', { id: 'btnZatwierdz', text: '«ZATWIERDŹ|SUBMIT»' }), V('TextView', { id: 'tvKomunikat', text: '' })]);
CH({
  id: 'toast', icon: { neutral: '💬', robot: '💬', mechanik: '💬', profesor: '💬' },
  name: { neutral: T('Pierwsza aplikacja i Toast', 'The first app and Toast'), robot: T('Robot reaguje: przyciski i Toast', 'The robot reacts: buttons and Toast'), mechanik: T('Pierwsze uruchomienie: przyciski i Toast', 'First start-up: buttons and Toast'), profesor: T('Interakcja z użytkownikiem: Toast', 'Interacting with the user: Toast') },
  topic: T('TextView, EditText, Button, findViewById, setOnClickListener, odczyt i zamiana tekstu na liczbę, Toast.makeText, LENGTH_SHORT / LENGTH_LONG', 'TextView, EditText, Button, findViewById, setOnClickListener, reading text and parsing numbers, Toast.makeText, LENGTH_SHORT / LENGTH_LONG'),
  ek: ['2.1', '2.4', '2.6', '2.11'],
  lessons: [
    LES('to-widoki', T('Widoki i zdarzenia', 'Views and events'), {
      theory: T(`<p>Ekran aplikacji składa się z <b>widoków</b> (View) zdefiniowanych w XML. Każdy widok, którego używasz w kodzie, ma identyfikator <code>android:id="@+id/…"</code>:</p>
${TABLE(['Widok', 'Do czego', 'Najważniejsze w kodzie'], [['TextView', 'tekst do czytania', KJ('<code>tv.text = "…"</code>', '<code>tv.setText("…")</code>')], ['EditText', 'pole do wpisywania', KJ('<code>et.text.toString()</code>', '<code>et.getText().toString()</code>')], ['Button', 'przycisk', '<code>setOnClickListener { … }</code>']])}
<p>W kodzie widok znajdujesz metodą <code>findViewById</code>, a reakcję na kliknięcie ustawiasz <b>słuchaczem</b> (listener):</p>
${SNIP(`val tvLicznik = findViewById<TextView>(R.id.tvLicznik)
findViewById<Button>(R.id.btnLicz).setOnClickListener {
    licznik++                                   // pole klasy: private var licznik = 0
    tvLicznik.text = licznik.toString()
}`, `TextView tvLicznik = findViewById(R.id.tvLicznik);
Button btnLicz = findViewById(R.id.btnLicz);
btnLicz.setOnClickListener(v -> {               // lambda: v to kliknięty widok
    licznik++;                                  // pole klasy: private int licznik = 0;
    tvLicznik.setText(String.valueOf(licznik));
});`)}
${WARN(KJ('Licznik musi być <b>polem klasy</b> (poza onCreate). Zmienna lokalna w onCreate nie może być zmieniana wewnątrz słuchacza tak, by przetrwała między kliknięciami.', 'Licznik musi być <b>polem klasy</b>. Zmiennej lokalnej z onCreate nie wolno zmieniać w lambdzie (musi być „effectively final”).'))}
${TIP(KJ('Pole widoku, które ustawisz dopiero w onCreate, deklarujesz jako <code>private lateinit var tv: TextView</code>.', 'Widok używany w kilku metodach zapisz w polu: <code>private TextView tv;</code> i przypisz go w onCreate.'))}`,
      `<p>The app screen consists of <b>views</b> defined in XML. Every view you use in code has an id <code>android:id="@+id/…"</code>:</p>
${TABLE(['View', 'Used for', 'Key in code'], [['TextView', 'text to read', KJ('<code>tv.text = "…"</code>', '<code>tv.setText("…")</code>')], ['EditText', 'a field to type in', KJ('<code>et.text.toString()</code>', '<code>et.getText().toString()</code>')], ['Button', 'a button', '<code>setOnClickListener { … }</code>']])}
<p>In code you find a view with <code>findViewById</code>, and set the reaction to a click with a <b>listener</b>:</p>
${SNIP(`val tvCounter = findViewById<TextView>(R.id.tvCounter)
findViewById<Button>(R.id.btnCount).setOnClickListener {
    counter++                                   // class field: private var counter = 0
    tvCounter.text = counter.toString()
}`, `TextView tvCounter = findViewById(R.id.tvCounter);
Button btnCount = findViewById(R.id.btnCount);
btnCount.setOnClickListener(v -> {              // lambda: v is the clicked view
    counter++;                                  // class field: private int counter = 0;
    tvCounter.setText(String.valueOf(counter));
});`)}
${WARN(KJ('The counter must be a <b>class field</b> (outside onCreate) so it survives between clicks.', 'The counter must be a <b>class field</b>. A local variable from onCreate cannot be changed inside a lambda (it must be “effectively final”).'))}
${TIP(KJ('A view field set only in onCreate is declared as <code>private lateinit var tv: TextView</code>.', 'Store a view used in several methods in a field: <code>private TextView tv;</code> and assign it in onCreate.'))}`),
      ex: [EX(T('Licznik z trzema przyciskami', 'A counter with three buttons'), T3_CNT, { cap: T('Trzy przyciski zmieniają jedno pole klasy; wspólny kod jest w metodzie pokaz().', 'Three buttons change one class field; the shared code is in the pokaz() method.'), steps: [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnMinus'], ['text', 'tvLicznik', '1']] })],
      tasks: [
        QZ(1, T('Którą metodą znajdujesz w kodzie widok z układu?', 'Which method finds a layout view in code?'), ['findViewById', 'getView', 'searchView', 'setContentView'], T('findViewById(R.id.…) zwraca widok o danym id.', 'findViewById(R.id.…) returns the view with the given id.')),
        QZ(1, T('Który widok służy do wpisywania tekstu?', 'Which view is used for typing text?'), ['EditText', 'TextView', 'Button', 'ImageView'], T('EditText to pole edycyjne.', 'EditText is an editable field.')),
        QZ(1, T('Jak zapisujesz identyfikator widoku w XML?', 'How do you write a view id in XML?'), ['android:id="@+id/btnLicz"', 'id="btnLicz"', 'android:name="btnLicz"', '@id:btnLicz'], T('@+id/ tworzy nowy identyfikator w klasie R.', '@+id/ creates a new id in the R class.')),
        QZ(2, T('Co ustawia metoda setOnClickListener?', 'What does setOnClickListener set?'), [T('kod wykonywany po kliknięciu widoku', 'the code run when the view is clicked'), T('kolor przycisku', 'the button colour'), T('tekst przycisku', 'the button text'), T('rozmiar widoku', 'the view size')], T('Słuchacz (listener) reaguje na zdarzenie kliknięcia.', 'The listener reacts to the click event.')),
        QZ(2, T('Dlaczego licznik kliknięć jest polem klasy, a nie zmienną w onCreate?', 'Why is the click counter a class field, not a variable in onCreate?'), [T('bo musi zachować wartość między kolejnymi kliknięciami', 'because it must keep its value between clicks'), T('bo pola są szybsze', 'because fields are faster'), T('bo onCreate nie może mieć zmiennych', 'because onCreate cannot have variables'), T('bez powodu', 'no reason')], T('Słuchacz wykonuje się wiele razy, długo po zakończeniu onCreate.', 'The listener runs many times, long after onCreate ends.')),
        OUT(1, T('Co pokaże tvLicznik po kliknięciach: +1, +1, +1, -1?', 'What will tvLicznik show after clicks: +1, +1, +1, -1?'), T3_CNT, [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnMinus']], 'tvLicznik', ['3', '4', '0'], T('3 razy +1 i raz -1.', '+1 three times and -1 once.')),
        OUT(2, T('Co pokaże tvLicznik po kliknięciach: +1, +1, Reset, -1?', 'What will tvLicznik show after clicks: +1, +1, Reset, -1?'), T3_CNT, [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnReset'], ['click', 'btnMinus']], 'tvLicznik', ['1', '0', '2'], T('Reset ustawia 0, potem -1.', 'Reset sets 0, then -1.')),
        OUT(2, T('Co pokaże tvPowitanie po wpisaniu „Ola” i kliknięciu przycisku?', 'What will tvPowitanie show after typing “Ola” and clicking the button?'), T3_APP, [['type', 'etImie', 'Ola'], ['click', 'btnPowitaj']], 'tvPowitanie', ['Ola', '«Cześć|Hi», $imie!', '…'], T('Tekst składa się z powitania i wpisanego imienia.', 'The text is made of the greeting and the typed name.')),
        FILL(1, T('Uzupełnij metodę ustawiającą reakcję na kliknięcie.', 'Fill in the method that sets the click reaction.'), T3_BTN(`val tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)\nfindViewById<Button>(R.id.btnPowitaj).__{setOnClickListener}__ {\n    tvPowitanie.text = "OK"\n}`, `TextView tvPowitanie = findViewById(R.id.tvPowitanie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.__{setOnClickListener}__(v -> {\n    tvPowitanie.setText("OK");\n});`),
          T('setOnClickListener przyjmuje kod do wykonania po kliknięciu.', 'setOnClickListener takes the code to run on click.'), { steps: [['click', 'btnPowitaj'], ['text', 'tvPowitanie', 'OK']] }),
        FILL(2, T('Uzupełnij identyfikator pola, z którego czytamy imię.', 'Fill in the id of the field we read the name from.'), T3_BTN(`val et = findViewById<EditText>(R.id.__{etImie}__)\nval tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)\nfindViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n    tvPowitanie.text = et.text.toString()\n}`, `EditText et = findViewById(R.id.__{etImie}__);\nTextView tvPowitanie = findViewById(R.id.tvPowitanie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n    tvPowitanie.setText(et.getText().toString());\n});`),
          T('Identyfikator musi być taki jak w android:id w układzie.', 'The id must match android:id in the layout.'), { steps: [['type', 'etImie', 'Kapi'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', 'Kapi']] }),
        BUG(2, T('Kliknij linię z błędem: przycisk -1 dodaje zamiast odejmować.', 'Click the buggy line: the -1 button adds instead of subtracting.'), T3_CNT,
          { kt: ['btnMinus).setOnClickListener { licznik--; pokaz() }', 'btnMinus).setOnClickListener { licznik++; pokaz() }'], java: ['btnMinus.setOnClickListener(v -> { licznik--; pokaz(); });', 'btnMinus.setOnClickListener(v -> { licznik++; pokaz(); });'] },
          T('Przycisk minus powinien zmniejszać licznik (licznik--).', 'The minus button should decrease the counter (licznik--).'), { steps: [['click', 'btnMinus'], ['text', 'tvLicznik', '-1']] }),
        BUG(3, T('Kliknij linię z błędem: po kliknięciu +1 wartość na ekranie się nie zmienia.', 'Click the buggy line: the value on screen does not change after +1.'), T3_CNT,
          { kt: ['btnPlus).setOnClickListener { licznik++; pokaz() }', 'btnPlus).setOnClickListener { licznik++ }'], java: ['btnPlus.setOnClickListener(v -> { licznik++; pokaz(); });', 'btnPlus.setOnClickListener(v -> { licznik++; });'] },
          T('Licznik rośnie, ale bez pokaz() tekst na ekranie nie jest odświeżany.', 'The counter grows, but without pokaz() the screen text is not refreshed.'), { steps: [['click', 'btnPlus'], ['text', 'tvLicznik', '1']] }),
        CODE(1, T('Po kliknięciu btnPowitaj ustaw w tvPowitanie tekst „Kliknięto!”.', 'When btnPowitaj is clicked, set tvPowitanie to “Clicked!”.'), T3_BTN(`val tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)\nfindViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n⟦    tvPowitanie.text = "«Kliknięto!|Clicked!»"⟧\n}`, `TextView tvPowitanie = findViewById(R.id.tvPowitanie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n⟦    tvPowitanie.setText("«Kliknięto!|Clicked!»");⟧\n});`), [['text', 'tvPowitanie', '…'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '«Kliknięto!|Clicked!»']]),
        CODE(2, T('Napisz kod przycisku btnLicz: każde kliknięcie zwiększa licznik i wyświetla go w tvLicznik.', 'Write the code of btnLicz: each click increases the counter and shows it in tvLicznik.'), APP({
          xml: COL([V('Button', { id: 'btnLicz', text: '+1' }), V('TextView', { id: 'tvLicznik', text: '0', textSize: '32sp' })]),
          kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\nfindViewById<Button>(R.id.btnLicz).setOnClickListener {\n⟦    licznik++\n    tvLicznik.text = licznik.toString()⟧\n}` }),
          java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);\nButton btnLicz = findViewById(R.id.btnLicz);\nbtnLicz.setOnClickListener(v -> {\n⟦    licznik++;\n    tvLicznik.setText(String.valueOf(licznik));⟧\n});` }) }),
          [['click', 'btnLicz'], ['text', 'tvLicznik', '1'], ['click', 'btnLicz'], ['click', 'btnLicz'], ['text', 'tvLicznik', '3']]),
        CODE(3, T('Przycisk +1 ma zwiększać licznik tylko do 5 – przy próbie przekroczenia licznik zostaje 5.', 'The +1 button increases the counter only up to 5 – beyond that it stays 5.'), APP({ xml: T3_CNT_XML,
          kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n⟦    if (licznik < 5) licznik++\n    tvLicznik.text = licznik.toString()⟧\n}` }),
          java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);\nButton btnPlus = findViewById(R.id.btnPlus);\nbtnPlus.setOnClickListener(v -> {\n⟦    if (licznik < 5) licznik++;\n    tvLicznik.setText(String.valueOf(licznik));⟧\n});` }) }),
          [['click', 'btnPlus'], ['click', 'btnPlus'], ['text', 'tvLicznik', '2'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus'], ['text', 'tvLicznik', '5']]),
        LAY(1, T('Dodaj pod polem tekstowym przycisk btnPowitaj z napisem „Powitaj”.', 'Add the button btnPowitaj with the text “Greet” under the text field.'), APP({
          xml: COL([V('EditText', { id: 'etImie', w: 'm' }), '⟦' + V('Button', { id: 'btnPowitaj', text: '«Powitaj|Greet»' }) + '⟧']), kt: KACT({}), java: JACT({}) }),
          [['visible', 'btnPowitaj'], ['text', 'btnPowitaj', '«Powitaj|Greet»']]),
      ],
    }),
    LES('to-toast', T('Krótkie podpowiedzi: Toast', 'Short hints: Toast'), {
      theory: T(`<p><b>Toast</b> to krótki komunikat, który na chwilę pojawia się na dole ekranu i sam znika. Nie blokuje aplikacji i nie ma przycisków – nadaje się do potwierdzeń („Zapisano”) i krótkich podpowiedzi („Wpisz liczbę”).</p>
${SNIP('Toast.makeText(this, "Zapisano", Toast.LENGTH_SHORT).show()', 'Toast.makeText(this, "Zapisano", Toast.LENGTH_SHORT).show();')}
${TABLE(['Argument', 'Znaczenie'], [['<code>this</code>', 'kontekst – aktywność, w której pokazujemy komunikat (w słuchaczu Javy też <code>MainActivity.this</code>)'], ['"Zapisano"', 'tekst (albo identyfikator zasobu <code>R.string.…</code>)'], ['<code>Toast.LENGTH_SHORT</code> / <code>LENGTH_LONG</code>', 'czas wyświetlania: ok. 2 s / 3,5 s']])}
${KEY('Nie zapomnij o <code>.show()</code> – bez niego Toast jest tylko utworzony, ale się nie pokaże.')}
${TIP('Toast nie nadaje się do ważnych pytań (np. „Usunąć?”) – do tego służy okno dialogowe (AlertDialog), a do komunikatów z akcją – Snackbar.')}`,
      `<p>A <b>Toast</b> is a short message that appears at the bottom of the screen for a moment and disappears by itself. It does not block the app and has no buttons – good for confirmations (“Saved”) and short hints (“Enter a number”).</p>
${SNIP('Toast.makeText(this, "Saved", Toast.LENGTH_SHORT).show()', 'Toast.makeText(this, "Saved", Toast.LENGTH_SHORT).show();')}
${TABLE(['Argument', 'Meaning'], [['<code>this</code>', 'the context – the activity showing the message (in a Java listener also <code>MainActivity.this</code>)'], ['"Saved"', 'the text (or a resource id <code>R.string.…</code>)'], ['<code>Toast.LENGTH_SHORT</code> / <code>LENGTH_LONG</code>', 'display time: about 2 s / 3.5 s']])}
${KEY('Do not forget <code>.show()</code> – without it the Toast is only created and never displayed.')}
${TIP('A Toast is not for important questions (e.g. “Delete?”) – use a dialog (AlertDialog) for those, and a Snackbar for messages with an action.')}`),
      ex: [EX(T('Powitanie', 'Greeting'), T3_APP, { cap: T('Wpisz imię i kliknij przycisk – zobaczysz tekst i Toast.', 'Type a name and click the button – you will see the text and a Toast.'), steps: [['type', 'etImie', 'Kapi'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '«Cześć|Hi», Kapi!']] })],
      tasks: [
        QZ(1, T('Która metoda wyświetla Toast?', 'Which method displays a Toast?'), ['show()', 'display()', 'open()', 'print()'], T('Toast.makeText(...) tworzy komunikat, a show() go wyświetla.', 'Toast.makeText(...) creates the message and show() displays it.')),
        QZ(1, T('Która stała oznacza dłuższy czas wyświetlania Toastu?', 'Which constant means a longer Toast display time?'), ['Toast.LENGTH_LONG', 'Toast.LENGTH_SHORT', 'Toast.DURATION_MAX', 'Toast.LONG'], T('Są tylko dwie wartości: LENGTH_SHORT i LENGTH_LONG.', 'There are only two values: LENGTH_SHORT and LENGTH_LONG.')),
        QZ(2, T('Do czego NIE nadaje się Toast?', 'What is a Toast NOT suitable for?'), [T('do pytania „Czy usunąć plik?” z przyciskami Tak/Nie', 'for the question “Delete the file?” with Yes/No buttons'), T('do potwierdzenia „Zapisano”', 'for the confirmation “Saved”'), T('do podpowiedzi „Wpisz liczbę”', 'for the hint “Enter a number”'), T('do informacji „Brak internetu”', 'for the info “No internet”')], T('Toast nie ma przycisków – pytania zadaje się w AlertDialog.', 'A Toast has no buttons – questions go into an AlertDialog.')),
        QZ(2, T('Co jest pierwszym argumentem Toast.makeText?', 'What is the first argument of Toast.makeText?'), [T('kontekst (np. aktywność this)', 'the context (e.g. the activity this)'), T('tekst', 'the text'), T('czas wyświetlania', 'the display time'), T('kolor', 'the colour')], T('makeText(kontekst, tekst, czas).', 'makeText(context, text, duration).')),
        QZ(3, KJ(T('Co oznacza this w Toast.makeText(this, …) wewnątrz setOnClickListener { } w Kotlinie?', 'What does this mean in Toast.makeText(this, …) inside setOnClickListener { } in Kotlin?'), T('Którego kontekstu użyjesz w anonimowej klasie View.OnClickListener zamiast this?', 'Which context do you use inside an anonymous View.OnClickListener instead of this?')), [KJ(T('aktywność (lambda nie zmienia this)', 'the activity (a lambda does not change this)'), 'MainActivity.this'), KJ(T('przycisk', 'the button'), 'v'), KJ('Toast', 'getContext'), KJ(T('aplikację Google', 'the Google app'), 'Toast.this')], KJ(T('W lambdzie this to nadal obiekt aktywności.', 'In a lambda this is still the activity.'), T('W klasie anonimowej this to obiekt słuchacza, więc piszemy MainActivity.this.', 'In an anonymous class this is the listener object, so we write MainActivity.this.'))),
        OUT(1, T('Jaki Toast pojawi się po kliknięciu przycisku z pustym polem a?', 'Which Toast appears after clicking with field a empty?'), T3_CALC, [['type', 'etB', '5'], ['click', 'btnDodaj']], 'toast', ['«Suma|Sum»: 5', '5', '«Błąd|Error»'], T('Puste pole – aplikacja prosi o dwie liczby.', 'An empty field – the app asks for two numbers.')),
        OUT(2, T('Co pokaże tvSuma po wpisaniu 12 i 30 i kliknięciu?', 'What will tvSuma show after entering 12 and 30 and clicking?'), T3_CALC, [['type', 'etA', '12'], ['type', 'etB', '30'], ['click', 'btnDodaj']], 'tvSuma', ['«Suma|Sum»: 1230', '«Suma|Sum»: a + b', '1230'], T('Tekst jest zamieniany na liczby, więc 12 + 30 = 42.', 'The text is parsed to numbers, so 12 + 30 = 42.')),
        FILL(1, T('Uzupełnij wywołanie, które pokazuje Toast.', 'Fill in the call that shows the Toast.'), T3_BTN(`findViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n    Toast.makeText(this, "«Hej|Hey»", Toast.LENGTH_SHORT).__{show}__()\n}`, `Button btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n    Toast.makeText(this, "«Hej|Hey»", Toast.LENGTH_SHORT).__{show}__();\n});`),
          T('Metoda show() wyświetla przygotowany komunikat.', 'The show() method displays the prepared message.'), { steps: [['click', 'btnPowitaj'], ['toast', '«Hej|Hey»']] }),
        FILL(2, T('Uzupełnij czas wyświetlania – Toast ma być długi.', 'Fill in the duration – the Toast should be long.'), T3_BTN(`findViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n    Toast.makeText(this, "«Długa wiadomość|A long message»", Toast.__{LENGTH_LONG}__).show()\n}`, `Button btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n    Toast.makeText(this, "«Długa wiadomość|A long message»", Toast.__{LENGTH_LONG}__).show();\n});`),
          T('LENGTH_LONG to ok. 3,5 sekundy.', 'LENGTH_LONG is about 3.5 seconds.'), { steps: [['click', 'btnPowitaj'], ['toast', '«Długa wiadomość|A long message»']] }),
        BUG(1, T('Kliknij linię z błędem: po kliknięciu przycisku nie pojawia się żaden Toast.', 'Click the buggy line: no Toast appears after clicking the button.'), T3_APP,
          { kt: ['Toast.LENGTH_SHORT).show()', 'Toast.LENGTH_SHORT)'], java: ['Toast.LENGTH_SHORT).show();', 'Toast.LENGTH_SHORT);'] },
          T('Bez show() Toast jest tylko utworzony, ale nie wyświetlony.', 'Without show() the Toast is only created, not displayed.'), { steps: [['type', 'etImie', 'Kapi'], ['click', 'btnPowitaj'], ['toast', '«Miło cię poznać|Nice to meet you»']] }),
        BUG(3, T('Kliknij linię z błędem: Toast „Wyzerowano” pokazuje się po kliknięciu +1 zamiast Reset.', 'Click the buggy line: the “Reset done” Toast shows after +1 instead of Reset.'), APP({ xml: T3_CNT_XML,
          kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n    licznik++\n    tvLicznik.text = licznik.toString()\n}\nfindViewById<Button>(R.id.btnReset).setOnClickListener {\n    licznik = 0\n    tvLicznik.text = "0"\n    Toast.makeText(this, "«Wyzerowano|Reset done»", Toast.LENGTH_SHORT).show()\n}` }),
          java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);\nButton btnPlus = findViewById(R.id.btnPlus);\nButton btnReset = findViewById(R.id.btnReset);\nbtnPlus.setOnClickListener(v -> {\n    licznik++;\n    tvLicznik.setText(String.valueOf(licznik));\n});\nbtnReset.setOnClickListener(v -> {\n    licznik = 0;\n    tvLicznik.setText("0");\n    Toast.makeText(this, "«Wyzerowano|Reset done»", Toast.LENGTH_SHORT).show();\n});` }) }),
          { kt: ['findViewById<Button>(R.id.btnReset).setOnClickListener {', 'findViewById<Button>(R.id.btnPlus).setOnClickListener {\n'.slice(0, -1) + ' // reset'], java: ['btnReset.setOnClickListener(v -> {', 'btnPlus.setOnClickListener(v -> {'] },
          T('Drugi słuchacz został podpięty do btnPlus (zastępuje pierwszy), a powinien do btnReset.', 'The second listener was attached to btnPlus (replacing the first), it should go to btnReset.'), { steps: [['click', 'btnPlus'], ['noToast'], ['text', 'tvLicznik', '1'], ['click', 'btnReset'], ['toast', '«Wyzerowano|Reset done»']] }),
        CODE(1, T('Po kliknięciu btnPowitaj pokaż Toast „Witaj!” (LENGTH_SHORT).', 'When btnPowitaj is clicked, show the Toast “Welcome!” (LENGTH_SHORT).'), T3_BTN(`findViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n⟦    Toast.makeText(this, "«Witaj!|Welcome!»", Toast.LENGTH_SHORT).show()⟧\n}`, `Button btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n⟦    Toast.makeText(this, "«Witaj!|Welcome!»", Toast.LENGTH_SHORT).show();⟧\n});`), [['click', 'btnPowitaj'], ['toast', '«Witaj!|Welcome!»']]),
        CODE(2, T('Po kliknięciu btnPowitaj pokaż Toast z wpisanym imieniem, np. „Cześć, Ola”.', 'When btnPowitaj is clicked, show a Toast with the typed name, e.g. “Hi, Ola”.'), T3_BTN(`val etImie = findViewById<EditText>(R.id.etImie)\nfindViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n⟦    val imie = etImie.text.toString()\n    Toast.makeText(this, "«Cześć|Hi», $imie", Toast.LENGTH_SHORT).show()⟧\n}`, `EditText etImie = findViewById(R.id.etImie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n⟦    String imie = etImie.getText().toString();\n    Toast.makeText(this, "«Cześć|Hi», " + imie, Toast.LENGTH_SHORT).show();⟧\n});`), [['type', 'etImie', 'Ola'], ['click', 'btnPowitaj'], ['toast', '«Cześć|Hi», Ola']]),
        CODE(3, T('Jeśli pole etImie jest puste, pokaż Toast „Podaj imię”; w przeciwnym razie ustaw tvPowitanie na „Cześć, <imię>!”.', 'If etImie is empty, show the Toast “Enter a name”; otherwise set tvPowitanie to “Hi, <name>!”.'), T3_BTN(`val etImie = findViewById<EditText>(R.id.etImie)\nval tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)\nfindViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n⟦    val imie = etImie.text.toString()\n    if (imie.isEmpty()) {\n        Toast.makeText(this, "«Podaj imię|Enter a name»", Toast.LENGTH_SHORT).show()\n    } else {\n        tvPowitanie.text = "«Cześć|Hi», $imie!"\n    }⟧\n}`, `EditText etImie = findViewById(R.id.etImie);\nTextView tvPowitanie = findViewById(R.id.tvPowitanie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n⟦    String imie = etImie.getText().toString();\n    if (imie.isEmpty()) {\n        Toast.makeText(this, "«Podaj imię|Enter a name»", Toast.LENGTH_SHORT).show();\n    } else {\n        tvPowitanie.setText("«Cześć|Hi», " + imie + "!");\n    }⟧\n});`),
          [['click', 'btnPowitaj'], ['toast', '«Podaj imię|Enter a name»'], ['text', 'tvPowitanie', '…'], ['type', 'etImie', 'Kapi'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '«Cześć|Hi», Kapi!']]),
      ],
    }),
    LES('to-kalkulator', T('Liczby z pól tekstowych', 'Numbers from text fields'), {
      theory: T(`<p>EditText zawsze zwraca <b>tekst</b>. Żeby policzyć, zamień go na liczbę – a gdy użytkownik nic nie wpisał albo wpisał nie-liczbę, pokaż podpowiedź Toastem zamiast dopuścić do awarii:</p>
${SNIP(`val a = etA.text.toString().toIntOrNull()   // null, gdy to nie liczba
if (a == null) {
    Toast.makeText(this, "Wpisz liczbę", Toast.LENGTH_SHORT).show()
    return@setOnClickListener               // przerwij obsługę kliknięcia
}
tvSuma.text = "Wynik: \${a * 2}"`, `String s = etA.getText().toString();
if (s.isEmpty()) {
    Toast.makeText(this, "Wpisz liczbę", Toast.LENGTH_SHORT).show();
    return;                                 // przerwij obsługę kliknięcia
}
int a = Integer.parseInt(s);                // "abc" → NumberFormatException
tvSuma.setText("Wynik: " + (a * 2));`)}
<p>W XML atrybut <code>android:inputType="number"</code> (albo <code>numberDecimal</code>) pokazuje klawiaturę numeryczną, a <code>android:hint</code> – szary tekst podpowiedzi w pustym polu.</p>
${WARN(KJ('<code>"abc".toInt()</code> rzuca wyjątek NumberFormatException i aplikacja ulega awarii. <code>toIntOrNull()</code> zwraca wtedy null.', '<code>Integer.parseInt("")</code> i <code>Integer.parseInt("abc")</code> rzucają NumberFormatException – aplikacja ulega awarii, jeśli tego nie sprawdzisz.'))}`,
      `<p>An EditText always returns <b>text</b>. To compute, convert it to a number – and when the user typed nothing or not a number, show a hint with a Toast instead of crashing:</p>
${SNIP(`val a = etA.text.toString().toIntOrNull()   // null when not a number
if (a == null) {
    Toast.makeText(this, "Enter a number", Toast.LENGTH_SHORT).show()
    return@setOnClickListener               // stop handling the click
}
tvSum.text = "Result: \${a * 2}"`, `String s = etA.getText().toString();
if (s.isEmpty()) {
    Toast.makeText(this, "Enter a number", Toast.LENGTH_SHORT).show();
    return;                                 // stop handling the click
}
int a = Integer.parseInt(s);                // "abc" → NumberFormatException
tvSum.setText("Result: " + (a * 2));`)}
<p>In XML <code>android:inputType="number"</code> (or <code>numberDecimal</code>) shows a numeric keyboard, and <code>android:hint</code> – grey hint text in an empty field.</p>
${WARN(KJ('<code>"abc".toInt()</code> throws NumberFormatException and the app crashes. <code>toIntOrNull()</code> returns null instead.', '<code>Integer.parseInt("")</code> and <code>Integer.parseInt("abc")</code> throw NumberFormatException – the app crashes unless you check.'))}`),
      ex: [EX(T('Dodawanie z kontrolą danych', 'Adding with input checks'), T3_CALC, { cap: T('Spróbuj kliknąć z pustym polem – zobaczysz Toast.', 'Try clicking with an empty field – you will see a Toast.'), steps: [['type', 'etA', '2'], ['type', 'etB', '3'], ['click', 'btnDodaj'], ['text', 'tvSuma', '«Suma|Sum»: 5']] })],
      tasks: [
        QZ(1, T('Jaki typ ma tekst odczytany z EditText po toString()?', 'What type is the text read from an EditText after toString()?'), ['String', 'Int', 'Double', 'Boolean'], T('Pole zawsze zwraca tekst – liczbę trzeba z niego wyciągnąć.', 'The field always returns text – the number must be parsed.')),
        QZ(1, T('Który atrybut pokazuje klawiaturę numeryczną?', 'Which attribute shows a numeric keyboard?'), ['android:inputType="number"', 'android:hint="number"', 'android:text="0"', 'android:keyboard="123"'], T('inputType określa rodzaj danych w polu.', 'inputType sets the kind of data in the field.')),
        QZ(2, T('Co robi atrybut android:hint?', 'What does android:hint do?'), [T('pokazuje szary tekst podpowiedzi, gdy pole jest puste', 'shows grey hint text when the field is empty'), T('ustawia tekst pola', 'sets the field text'), T('pokazuje Toast', 'shows a Toast'), T('blokuje pole', 'locks the field')], T('Podpowiedź znika po wpisaniu tekstu i nie jest wartością pola.', 'The hint disappears when typing and is not the field value.')),
        QZ(3, KJ(T('Co zwróci "12a".toIntOrNull()?', 'What does "12a".toIntOrNull() return?'), T('Co się stanie przy Integer.parseInt("12a")?', 'What happens at Integer.parseInt("12a")?')), [KJ('null', 'NumberFormatException'), KJ('12', '12'), KJ('0', '0'), KJ('NumberFormatException', 'null')], T('„12a” nie jest poprawną liczbą.', '“12a” is not a valid number.')),
        OUT(3, T('Co pokaże tvSuma po wpisaniu 7 i 8, kliknięciu, a potem wyczyszczeniu pola b i ponownym kliknięciu?', 'What will tvSuma show after entering 7 and 8, clicking, then clearing b and clicking again?'), T3_CALC, [['type', 'etA', '7'], ['type', 'etB', '8'], ['click', 'btnDodaj'], ['type', 'etB', ''], ['click', 'btnDodaj']], 'tvSuma', ['«Suma|Sum»: 7', '', '«Wpisz dwie liczby|Enter two numbers»'], T('Drugie kliknięcie tylko pokazuje Toast – tekst w tvSuma zostaje z pierwszego.', 'The second click only shows a Toast – tvSuma keeps the first text.')),
        FILL(2, KJ(T('Uzupełnij zamianę tekstu na liczbę, która nie powoduje awarii.', 'Fill in the conversion that does not crash.'), T('Uzupełnij zamianę tekstu na liczbę.', 'Fill in the text-to-number conversion.')), T3_BTN(`val etImie = findViewById<EditText>(R.id.etImie)\nval tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)\nfindViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n    val n = etImie.text.toString().__{toIntOrNull}__() ?: 0\n    tvPowitanie.text = (n * n).toString()\n}`, `EditText etImie = findViewById(R.id.etImie);\nTextView tvPowitanie = findViewById(R.id.tvPowitanie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n    int n = Integer.__{parseInt}__(etImie.getText().toString());\n    tvPowitanie.setText(String.valueOf(n * n));\n});`),
          KJ(T('toIntOrNull() zwraca null dla złych danych, a ?: 0 daje wartość domyślną.', 'toIntOrNull() returns null for bad data and ?: 0 gives a default.'), T('Integer.parseInt zamienia tekst na int.', 'Integer.parseInt converts text to int.')), { steps: [['type', 'etImie', '9'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '81']] }),
        BUG(2, T('Kliknij linię z błędem: dla 2 i 3 wynik to „23” zamiast 5.', 'Click the buggy line: for 2 and 3 the result is “23” instead of 5.'), T3_CALC,
          { kt: ['tvSuma.text = "«Suma|Sum»: ${a + b}"', 'tvSuma.text = "«Suma|Sum»: $a$b"'], java: ['tvSuma.setText("«Suma|Sum»: " + (a + b));', 'tvSuma.setText("«Suma|Sum»: " + a + b);'] },
          KJ(T('$a$b skleja dwa napisy; dodawanie trzeba policzyć w ${a + b}.', '$a$b joins two strings; the sum must be computed in ${a + b}.'), T('Bez nawiasów "…" + a + b skleja tekst; potrzeba (a + b).', 'Without brackets "…" + a + b concatenates; you need (a + b).')), { steps: [['type', 'etA', '2'], ['type', 'etB', '3'], ['click', 'btnDodaj'], ['text', 'tvSuma', '«Suma|Sum»: 5']] }),
        BUG(3, T('Kliknij linię z błędem: kliknięcie z pustym polem kończy się awarią aplikacji.', 'Click the buggy line: clicking with an empty field crashes the app.'), T3_CALC,
          { kt: ['if (a == null || b == null) {', 'if (false) {'], java: ['if (sa.isEmpty() || sb.isEmpty()) {', 'if (false) {'] },
          T('Bez sprawdzenia danych pusty tekst trafia do obliczeń i powoduje wyjątek.', 'Without the check the empty text reaches the calculation and throws.'), { steps: [['type', 'etA', '4'], ['click', 'btnDodaj'], ['toast', '«Wpisz dwie liczby|Enter two numbers»']] }),
        CODE(2, T('Po kliknięciu btnDodaj pokaż w tvSuma iloczyn liczb z pól etA i etB (zakładamy, że są wpisane).', 'When btnDodaj is clicked, show the product of etA and etB in tvSuma (assume both are filled).'), APP({ xml: T3_CALC_XML,
          kt: KACT({ create: `val etA = findViewById<EditText>(R.id.etA)\nval etB = findViewById<EditText>(R.id.etB)\nval tvSuma = findViewById<TextView>(R.id.tvSuma)\nfindViewById<Button>(R.id.btnDodaj).setOnClickListener {\n⟦    val a = etA.text.toString().toInt()\n    val b = etB.text.toString().toInt()\n    tvSuma.text = (a * b).toString()⟧\n}` }),
          java: JACT({ create: `EditText etA = findViewById(R.id.etA);\nEditText etB = findViewById(R.id.etB);\nTextView tvSuma = findViewById(R.id.tvSuma);\nButton btnDodaj = findViewById(R.id.btnDodaj);\nbtnDodaj.setOnClickListener(v -> {\n⟦    int a = Integer.parseInt(etA.getText().toString());\n    int b = Integer.parseInt(etB.getText().toString());\n    tvSuma.setText(String.valueOf(a * b));⟧\n});` }) }),
          [['type', 'etA', '6'], ['type', 'etB', '7'], ['click', 'btnDodaj'], ['text', 'tvSuma', '42'], ['type', 'etA', '10'], ['click', 'btnDodaj'], ['text', 'tvSuma', '70']]),
        CODE(3, T('Sprawdź wiek z pola etImie: brak liczby → Toast „Podaj wiek”; wiek ≥ 18 → tvPowitanie „pełnoletni”; inaczej „niepełnoletni”.', 'Check the age in etImie: not a number → Toast “Enter age”; age ≥ 18 → tvPowitanie “adult”; otherwise “minor”.'), T3_BTN(`val etImie = findViewById<EditText>(R.id.etImie)\nval tvPowitanie = findViewById<TextView>(R.id.tvPowitanie)\nfindViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n⟦    val wiek = etImie.text.toString().toIntOrNull()\n    if (wiek == null) {\n        Toast.makeText(this, "«Podaj wiek|Enter age»", Toast.LENGTH_SHORT).show()\n    } else if (wiek >= 18) {\n        tvPowitanie.text = "«pełnoletni|adult»"\n    } else {\n        tvPowitanie.text = "«niepełnoletni|minor»"\n    }⟧\n}`, `EditText etImie = findViewById(R.id.etImie);\nTextView tvPowitanie = findViewById(R.id.tvPowitanie);\nButton btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n⟦    String s = etImie.getText().toString();\n    if (s.isEmpty()) {\n        Toast.makeText(this, "«Podaj wiek|Enter age»", Toast.LENGTH_SHORT).show();\n    } else if (Integer.parseInt(s) >= 18) {\n        tvPowitanie.setText("«pełnoletni|adult»");\n    } else {\n        tvPowitanie.setText("«niepełnoletni|minor»");\n    }⟧\n});`),
          [['click', 'btnPowitaj'], ['toast', '«Podaj wiek|Enter age»'], ['type', 'etImie', '17'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '«niepełnoletni|minor»'], ['type', 'etImie', '18'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '«pełnoletni|adult»']]),
        LAY(2, T('Ustaw polu etA klawiaturę numeryczną (inputType="number") i podpowiedź „Pierwsza liczba”.', 'Give etA a numeric keyboard (inputType="number") and the hint “First number”.'), APP({ xml: COL([V('EditText', { id: 'etA', w: 'm', inputType: '⟦number⟧', hint: '⟦«Pierwsza liczba|First number»⟧' })]), kt: KACT({}), java: JACT({}) }),
          [['xml', 'EditText', { 'android:inputType': 'number', 'android:hint': '«Pierwsza liczba|First number»' }]], { start: APP({ xml: COL([V('EditText', { id: 'etA', w: 'm' })]), kt: KACT({}), java: JACT({}) }) }),
      ],
    }),
    LES('to-inf04', T('Na egzaminie INF.04: pierwsza aplikacja z arkusza', 'The INF.04 exam: a first app from an exam sheet'), {
      theory: T(`<p>Część praktyczna egzaminu <b>INF.04</b> (180 minut) ma zwykle trzy elementy: aplikację konsolową, <b>aplikację mobilną</b> i dokumentację ze zrzutami ekranu. Aplikację mobilną robisz w środowisku ze stanowiska – najczęściej <b>Android Studio</b> (Java lub Kotlin) albo .NET MAUI.</p>
${EXAM(`<b>Co jest sprawdzane w aplikacji mobilnej</b> (według kluczy CKE):<ul>
<li>interfejs zapisany w języku znaczników (<b>XML</b> w Androidzie, XAML w MAUI), układ zgodny z obrazem z arkusza – zwykle <b>LinearLayout pionowy</b>;</li>
<li><b>dokładne napisy</b> (wielkość liter, spacje, dopisany numer zdającego), <b>kolory w #hex</b> (np. tło #F5F5DC, przycisk #D2691E), wyśrodkowanie, marginesy – kontrolki nie mogą się stykać;</li>
<li>działanie przycisków dokładnie jak w opisie (wartości początkowe, zerowanie, warunki brzegowe);</li>
<li>kod <b>czytelny</b>: wcięcia, <b>znaczące nazwy</b> zmiennych i metod (np. <code>btnPolub</code>, <code>liczbaPolubien</code>);</li>
<li>próba kompilacji i uruchomienia w <b>emulatorze</b> (np. Pixel) – zrzuty <code>mobile1</code>, <code>mobile2</code>… z widocznym paskiem zadań; przy błędach – zrzut listy błędów;</li>
<li>w folderze <code>mobilna</code>: archiwum całego projektu <code>mobilna.zip</code> + plik XML interfejsu + plik z kodem aktywności.</li></ul>`)}
<p>Typowa aplikacja z arkusza to jeden ekran: tytuł, kilka przycisków, napisy z wynikami, czasem obrazy i lista. Wszystko to znasz już z tego działu – zostaje dokładność.</p>
${TIP('Napisy z arkusza wpisz najpierw do strings.xml albo od razu do XML – i porównaj znak po znaku. Pomyłka w jednej literze to stracony punkt.')}`,
      `<p>The practical part of the Polish <b>INF.04</b> vocational exam (180 minutes) usually has three elements: a console app, a <b>mobile app</b> and documentation with screenshots. You build the mobile app in the environment available on the workstation – most often <b>Android Studio</b> (Java or Kotlin) or .NET MAUI.</p>
${EXAM(`<b>What is checked in the mobile app</b> (according to the official marking keys):<ul>
<li>the interface written in a markup language (<b>XML</b> on Android, XAML in MAUI), a layout matching the sheet’s picture – usually a <b>vertical LinearLayout</b>;</li>
<li><b>exact texts</b> (letter case, spaces, the candidate number appended), <b>#hex colours</b> (e.g. background #F5F5DC, button #D2691E), centring, margins – controls must not touch;</li>
<li>buttons behaving exactly as described (initial values, resetting, edge cases);</li>
<li><b>readable</b> code: indentation, <b>meaningful names</b> of variables and methods (e.g. <code>btnLike</code>, <code>likeCount</code>);</li>
<li>an attempt to compile and run it in an <b>emulator</b> (e.g. Pixel) – screenshots <code>mobile1</code>, <code>mobile2</code>… with the taskbar visible; on errors – a screenshot of the error list;</li>
<li>in the <code>mobilna</code> folder: an archive of the whole project <code>mobilna.zip</code> + the XML layout file + the activity code file.</li></ul>`)}
<p>A typical exam app is one screen: a title, a few buttons, result labels, sometimes images and a list. You already know all of this from this chapter – what remains is precision.</p>
${TIP('Type the sheet’s texts into strings.xml or straight into XML – and compare them character by character. One wrong letter is a lost point.')}`),
      ex: [EX(T('Licznik polubień (styl arkusza)', 'A like counter (exam style)'), T3_LIKE, { cap: T('Tło #F5F5DC, przyciski #D2691E, napisy wyśrodkowane, marginesy 10dp. „USUŃ” nie schodzi poniżej zera.', 'Background #F5F5DC, buttons #D2691E, centred labels, 10dp margins. “DELETE” never goes below zero.'), steps: [['click', 'btnPolub'], ['click', 'btnPolub'], ['click', 'btnUsun'], ['text', 'tvPolubienia', '1 «polubień|likes»']] })],
      tasks: [
        QZ(1, T('W jakim języku należy zapisać interfejs aplikacji mobilnej na egzaminie INF.04 w Android Studio?', 'In which language must the mobile UI be written at the INF.04 exam in Android Studio?'), ['XML', 'HTML', T('tylko w kodzie Javy', 'only in Java code'), 'JSON'], T('Arkusze wymagają interfejsu w języku znaczników: XML (Android) lub XAML (.NET MAUI).', 'The sheets require the UI in a markup language: XML (Android) or XAML (.NET MAUI).')),
        QZ(1, T('Jakie pliki aplikacji mobilnej oddajesz w folderze mobilna?', 'Which mobile app files do you hand in, in the mobilna folder?'), [T('mobilna.zip z całym projektem, plik XML interfejsu i plik z kodem aktywności', 'mobilna.zip with the whole project, the XML layout file and the activity code file'), T('tylko plik APK', 'only the APK file'), T('tylko zrzuty ekranu', 'only screenshots'), T('plik Word z kodem', 'a Word file with the code')], T('Klucz sprawdza też, czy kod da się otworzyć bez archiwum.', 'The key also checks the code can be opened without the archive.')),
        QZ(2, T('Arkusz każe: „przycisk w kolorze Chocolate (#D2691E)”. Który atrybut ustawisz?', 'The sheet says: “a button in Chocolate colour (#D2691E)”. Which attribute do you set?'), ['android:backgroundTint="#D2691E"', 'android:textColor="#D2691E"', 'android:hint="#D2691E"', 'android:tint="Chocolate"'], T('Kolor tła przycisku Material ustawiasz przez backgroundTint (albo background).', 'The Material button background colour is set with backgroundTint (or background).')),
        QZ(2, T('Co zrobić, jeśli aplikacja mobilna się nie kompiluje na koniec egzaminu?', 'What should you do if the mobile app does not compile at the end of the exam?'), [T('zrobić zrzut ekranu z listą błędów i widocznym środowiskiem', 'take a screenshot of the error list with the environment visible'), T('usunąć projekt', 'delete the project'), T('nic – punkty i tak przepadają', 'nothing – the points are lost anyway'), T('oddać sam plik XML', 'hand in only the XML file')], T('Za kod i interfejs nadal można dostać punkty – zrzut z błędami jest wymagany w dokumentacji.', 'You can still score for the code and the UI – a screenshot of the errors is required in the documentation.')),
        QZ(3, T('Arkusz: „napisy nie stykają się – mają margines górny i dolny 10”. Co wpiszesz w XML?', 'The sheet: “labels do not touch – they have a top and bottom margin of 10”. What do you write in XML?'), ['android:layout_marginTop="10dp" i android:layout_marginBottom="10dp"', 'android:padding="10"', 'android:layout_margin="10sp"', 'android:gravity="10dp"'], T('Margines to odstęp na zewnątrz widoku, w dp.', 'A margin is space outside the view, in dp.')),
        OUT(1, T('Co pokaże tvPolubienia po: POLUB, POLUB, POLUB, USUŃ?', 'What does tvPolubienia show after: LIKE, LIKE, LIKE, DELETE?'), T3_LIKE, [['click', 'btnPolub'], ['click', 'btnPolub'], ['click', 'btnPolub'], ['click', 'btnUsun']], 'tvPolubienia', ['3 «polubień|likes»', '1 «polubień|likes»', '-1 «polubień|likes»'], T('3 polubienia, jedno usunięte.', '3 likes, one removed.')),
        OUT(2, T('Co pokaże tvPolubienia po: USUŃ, USUŃ, POLUB?', 'What does tvPolubienia show after: DELETE, DELETE, LIKE?'), T3_LIKE, [['click', 'btnUsun'], ['click', 'btnUsun'], ['click', 'btnPolub']], 'tvPolubienia', ['-1 «polubień|likes»', '0 «polubień|likes»', '3 «polubień|likes»'], T('Licznik nie schodzi poniżej zera, więc po dwóch USUŃ jest 0, a po POLUB – 1.', 'The counter never goes below zero, so after two DELETEs it is 0, and after LIKE – 1.')),
        BUG(2, T('Kliknij linię z błędem: po kilku kliknięciach USUŃ licznik pokazuje liczby ujemne.', 'Click the buggy line: after a few DELETE clicks the counter shows negative numbers.'), T3_LIKE,
          { kt: ['    if (liczbaPolubien > 0) liczbaPolubien--', '    liczbaPolubien--'], java: ['    if (liczbaPolubien > 0) liczbaPolubien--;', '    liczbaPolubien--;'] }, T('Arkusz zwykle wymaga, by liczba polubień nie była ujemna – trzeba to sprawdzić warunkiem.', 'Sheets usually require the like count to never be negative – check it with a condition.'), { steps: [['click', 'btnUsun'], ['text', 'tvPolubienia', '0 «polubień|likes»']] }),
        CODE(2, T('Dopisz obsługę przycisków: POLUB zwiększa licznik, USUŃ zmniejsza, ale nie poniżej 0. Tekst: „n polubień”.', 'Write the button handling: LIKE increases the counter, DELETE decreases it but not below 0. Text: “n likes”.'), APP({ xml: T3_LIKE_XML,
          kt: KACT({ fields: 'private var liczbaPolubien = 0', create: `val tvPolubienia = findViewById<TextView>(R.id.tvPolubienia)\n⟦findViewById<Button>(R.id.btnPolub).setOnClickListener {\n    liczbaPolubien++\n    tvPolubienia.text = "$liczbaPolubien «polubień|likes»"\n}\nfindViewById<Button>(R.id.btnUsun).setOnClickListener {\n    if (liczbaPolubien > 0) liczbaPolubien--\n    tvPolubienia.text = "$liczbaPolubien «polubień|likes»"\n}⟧` }),
          java: JACT({ fields: 'private int liczbaPolubien = 0;', create: `TextView tvPolubienia = findViewById(R.id.tvPolubienia);\nButton btnPolub = findViewById(R.id.btnPolub);\nButton btnUsun = findViewById(R.id.btnUsun);\n⟦btnPolub.setOnClickListener(v -> {\n    liczbaPolubien++;\n    tvPolubienia.setText(liczbaPolubien + " «polubień|likes»");\n});\nbtnUsun.setOnClickListener(v -> {\n    if (liczbaPolubien > 0) liczbaPolubien--;\n    tvPolubienia.setText(liczbaPolubien + " «polubień|likes»");\n});⟧` }) }),
          [['click', 'btnPolub'], ['click', 'btnPolub'], ['text', 'tvPolubienia', '2 «polubień|likes»'], ['click', 'btnUsun'], ['click', 'btnUsun'], ['click', 'btnUsun'], ['text', 'tvPolubienia', '0 «polubień|likes»']]),
        CODE(3, T('Formularz rejestracji: po kliknięciu ZATWIERDŹ – brak „@” w e-mailu → tvKomunikat „Nieprawidłowy adres e-mail”; różne hasła → „Hasła się różnią”; inaczej → „Witaj <e-mail>”.', 'A sign-up form: on SUBMIT – no “@” in the e-mail → tvKomunikat “Invalid e-mail address”; different passwords → “Passwords differ”; otherwise → “Welcome <e-mail>”.'), APP({ xml: T3_REG_XML,
          kt: KACT({ create: `val etEmail = findViewById<EditText>(R.id.etEmail)\nval etHaslo = findViewById<EditText>(R.id.etHaslo)\nval etPowtorz = findViewById<EditText>(R.id.etPowtorz)\nval tvKomunikat = findViewById<TextView>(R.id.tvKomunikat)\nfindViewById<Button>(R.id.btnZatwierdz).setOnClickListener {\n⟦    val email = etEmail.text.toString()\n    if (!email.contains("@")) {\n        tvKomunikat.text = "«Nieprawidłowy adres e-mail|Invalid e-mail address»"\n    } else if (etHaslo.text.toString() != etPowtorz.text.toString()) {\n        tvKomunikat.text = "«Hasła się różnią|Passwords differ»"\n    } else {\n        tvKomunikat.text = "«Witaj|Welcome» $email"\n    }⟧\n}` }),
          java: JACT({ create: `EditText etEmail = findViewById(R.id.etEmail);\nEditText etHaslo = findViewById(R.id.etHaslo);\nEditText etPowtorz = findViewById(R.id.etPowtorz);\nTextView tvKomunikat = findViewById(R.id.tvKomunikat);\nButton btnZatwierdz = findViewById(R.id.btnZatwierdz);\nbtnZatwierdz.setOnClickListener(v -> {\n⟦    String email = etEmail.getText().toString();\n    if (!email.contains("@")) {\n        tvKomunikat.setText("«Nieprawidłowy adres e-mail|Invalid e-mail address»");\n    } else if (!etHaslo.getText().toString().equals(etPowtorz.getText().toString())) {\n        tvKomunikat.setText("«Hasła się różnią|Passwords differ»");\n    } else {\n        tvKomunikat.setText("«Witaj|Welcome» " + email);\n    }⟧\n});` }) }),
          [['type', 'etEmail', 'kapi.pl'], ['click', 'btnZatwierdz'], ['text', 'tvKomunikat', '«Nieprawidłowy adres e-mail|Invalid e-mail address»'], ['type', 'etEmail', 'kapi@kapi.pl'], ['type', 'etHaslo', 'abc'], ['type', 'etPowtorz', 'abd'], ['click', 'btnZatwierdz'], ['text', 'tvKomunikat', '«Hasła się różnią|Passwords differ»'], ['type', 'etPowtorz', 'abc'], ['click', 'btnZatwierdz'], ['text', 'tvKomunikat', '«Witaj|Welcome» kapi@kapi.pl']]),
        LAY(3, T('Ostyluj ekran jak w arkuszu: tło układu #F5F5DC, przyciski btnPolub i btnUsun z backgroundTint #D2691E, napis tvPolubienia wyśrodkowany (layout_gravity="center").', 'Style the screen as in the sheet: layout background #F5F5DC, buttons btnPolub and btnUsun with backgroundTint #D2691E, tvPolubienia centred (layout_gravity="center").'), APP({ xml: T3_LIKE_XML, kt: KACT({}), java: JACT({}) }),
          [['xml', 'LinearLayout', { background: '#F5F5DC' }], ['xml', 'Button', { id: 'btnPolub', backgroundTint: '#D2691E' }], ['xml', 'Button', { id: 'btnUsun', backgroundTint: '#D2691E' }], ['xml', 'TextView', { id: 'tvPolubienia', layout_gravity: 'center' }]], { start: APP({ xml: T3_LIKE_XML_RAW, kt: KACT({}), java: JACT({}) }) }),
      ],
    }),
  ],
});
