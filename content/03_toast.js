// Dział 3: Tworzenie podstawowej aplikacji, krótkie podpowiedzi (Toast)
DICT_ADD({ tvPowitanie: 'tvGreeting', btnPowitaj: 'btnGreet', etImie: 'etName', imie: 'name', licznik: 'counter', btnLicz: 'btnCount', tvLicznik: 'tvCounter' });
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
CH({
  id: 'toast', icon: { neutral: '💬', robot: '🤖', mechanik: '🔧', profesor: '🎓' },
  name: { neutral: T('Pierwsza aplikacja i Toast', 'First app and Toast'), robot: T('Robot mówi: Toast', 'The robot speaks: Toast'), mechanik: T('Pierwsza naprawa: Toast', 'First repair: Toast'), profesor: T('Wykład 3: Toast', 'Lecture 3: Toast') },
  topic: T('przycisk, findViewById, setOnClickListener, Toast.makeText, LENGTH_SHORT / LENGTH_LONG', 'button, findViewById, setOnClickListener, Toast.makeText, LENGTH_SHORT / LENGTH_LONG'),
  ek: ['2.1', '2.4', '2.6', '2.11'],
  lessons: [
    LES('to-pierwsza', T('Przycisk i Toast', 'A button and a Toast'), {
      theory: T(`<p><b>Toast</b> to krótki komunikat, który na chwilę pojawia się na dole ekranu i sam znika.</p>${SNIP('Toast.makeText(this, "Zapisano", Toast.LENGTH_SHORT).show()', 'Toast.makeText(this, "Zapisano", Toast.LENGTH_SHORT).show();')}${KEY('Nie zapomnij o <code>.show()</code> – bez niego Toast się nie pokaże.')}`,
        `<p>A <b>Toast</b> is a short message that appears at the bottom of the screen for a moment and disappears by itself.</p>${SNIP('Toast.makeText(this, "Saved", Toast.LENGTH_SHORT).show()', 'Toast.makeText(this, "Saved", Toast.LENGTH_SHORT).show();')}${KEY('Do not forget <code>.show()</code> – without it the Toast is not displayed.')}`),
      ex: [EX(T('Powitanie', 'Greeting'), T3_APP, { cap: T('Wpisz imię i kliknij przycisk.', 'Type a name and click the button.'), steps: [['type', 'etImie', 'Kapi'], ['click', 'btnPowitaj'], ['text', 'tvPowitanie', '«Cześć|Hi», Kapi!']] })],
      tasks: [
        QZ(1, T('Która metoda wyświetla Toast?', 'Which method displays a Toast?'), ['show()', 'display()', 'open()', 'print()'], T('Toast.makeText(...) tworzy komunikat, a show() go wyświetla.', 'Toast.makeText(...) creates the message and show() displays it.')),
        OUT(1, T('Co pokaże pole tvPowitanie po wpisaniu „Ola” i kliknięciu przycisku?', 'What will tvPowitanie show after typing “Ola” and clicking the button?'), T3_APP, [['type', 'etImie', 'Ola'], ['click', 'btnPowitaj']], 'tvPowitanie', ['Ola', '«Cześć|Hi», $imie!', '…'], T('Tekst składa się z powitania i wpisanego imienia.', 'The text is made of the greeting and the typed name.')),
        FILL(1, T('Uzupełnij wywołanie, które pokazuje Toast.', 'Fill in the call that shows the Toast.'), APP({ xml: T3_XML,
          kt: KACT({ create: `findViewById<Button>(R.id.btnPowitaj).setOnClickListener {\n    Toast.makeText(this, "«Hej|Hey»", Toast.LENGTH_SHORT).__{show}__()\n}` }),
          java: JACT({ create: `Button btnPowitaj = findViewById(R.id.btnPowitaj);\nbtnPowitaj.setOnClickListener(v -> {\n    Toast.makeText(this, "«Hej|Hey»", Toast.LENGTH_SHORT).__{show}__();\n});` }) }),
          T('Metoda show() wyświetla przygotowany komunikat.', 'The show() method displays the prepared message.'), { steps: [['click', 'btnPowitaj'], ['toast', '«Hej|Hey»']] }),
        BUG(2, T('Kliknij linię z błędem: po kliknięciu przycisku nie pojawia się żaden Toast.', 'Click the buggy line: no Toast appears after clicking the button.'), T3_APP,
          { kt: ['Toast.LENGTH_SHORT).show()', 'Toast.LENGTH_SHORT)'], java: ['Toast.LENGTH_SHORT).show();', 'Toast.LENGTH_SHORT);'] },
          T('Bez show() Toast jest tylko utworzony, ale nie wyświetlony.', 'Without show() the Toast is only created, not displayed.'), { steps: [['type', 'etImie', 'Kapi'], ['click', 'btnPowitaj'], ['toast', '«Miło cię poznać|Nice to meet you»']] }),
        CODE(2, T('Napisz kod przycisku btnLicz: każde kliknięcie zwiększa licznik i wyświetla go w tvLicznik.', 'Write the code of btnLicz: each click increases the counter and shows it in tvLicznik.'), APP({
          xml: COL([V('Button', { id: 'btnLicz', text: '+1' }), V('TextView', { id: 'tvLicznik', text: '0', textSize: '32sp' })]),
          kt: KACT({ fields: 'private var licznik = 0', create: `val tvLicznik = findViewById<TextView>(R.id.tvLicznik)\nfindViewById<Button>(R.id.btnLicz).setOnClickListener {\n⟦    licznik++\n    tvLicznik.text = licznik.toString()⟧\n}` }),
          java: JACT({ fields: 'private int licznik = 0;', create: `TextView tvLicznik = findViewById(R.id.tvLicznik);\nButton btnLicz = findViewById(R.id.btnLicz);\nbtnLicz.setOnClickListener(v -> {\n⟦    licznik++;\n    tvLicznik.setText(String.valueOf(licznik));⟧\n});` }) }),
          [['click', 'btnLicz'], ['text', 'tvLicznik', '1'], ['click', 'btnLicz'], ['click', 'btnLicz'], ['text', 'tvLicznik', '3']]),
        LAY(2, T('Dodaj pod polem tekstowym przycisk btnPowitaj z napisem „Powitaj”.', 'Add the button btnPowitaj with the text “Greet” under the text field.'), APP({
          xml: COL([V('EditText', { id: 'etImie', w: 'm' }), '⟦' + V('Button', { id: 'btnPowitaj', text: '«Powitaj|Greet»' }) + '⟧']), kt: KACT({}), java: JACT({}) }),
          [['visible', 'btnPowitaj'], ['text', 'btnPowitaj', '«Powitaj|Greet»']]),
      ],
    }),
  ],
});
