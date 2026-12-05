// Dział 5: Elementy sterujące UI – przyciski, slidery itp. (obsługa w kodzie)
DICT_ADD({ cbZgoda: 'cbAgree', swTryb: 'swMode', rgRozmiar: 'rgSize', rbMala: 'rbSmall', rbSrednia: 'rbMedium', rbDuza: 'rbLarge', tvCena: 'tvPrice', rbOcena: 'rbRating', tvOcena: 'tvRating', sbR: 'sbR', tvKolor: 'tvColor', btnWyslij: 'btnSend', btnUsun: 'btnDelete', btnPokaz: 'btnShow', tvSzczegoly: 'tvDetails', zaznaczone: 'checked', checkedId: 'checkedId', cbSer: 'cbCheese', cbSos: 'cbSauce', cenaPizzy: 'pizzaPrice', policz: 'compute', tvStan: 'tvState', btnPytaj: 'btnAsk', pbPostep: 'pbProgress', btnKrok: 'btnStep', postep: 'progress', sb: 'sb', grupa: 'group', dlg: 'dlg', which: 'which', np: 'np', sbRozmiar: 'sbSize' });
const K5 = (xml, kt, java, o) => APP({ xml, kt: KACT(Object.assign({ create: kt }, (o && o.k) || {})), java: JACT(Object.assign({ create: java }, (o && o.j) || {})) });
const X5_ZGODA = COL([V('CheckBox', { id: 'cbZgoda', text: '«Akceptuję regulamin|I accept the terms»' }), V('Button', { id: 'btnWyslij', text: '«Wyślij|Send»', enabled: 'false' }), V('TextView', { id: 'tvStan', text: '' })]);
const A5_ZGODA = K5(X5_ZGODA, `val btnWyslij = findViewById<Button>(R.id.btnWyslij)
val tvStan = findViewById<TextView>(R.id.tvStan)
findViewById<CheckBox>(R.id.cbZgoda).setOnCheckedChangeListener { b, zaznaczone ->
    btnWyslij.isEnabled = zaznaczone
}
btnWyslij.setOnClickListener { tvStan.text = "«Wysłano|Sent»" }`, `Button btnWyslij = findViewById(R.id.btnWyslij);
TextView tvStan = findViewById(R.id.tvStan);
CheckBox cbZgoda = findViewById(R.id.cbZgoda);
cbZgoda.setOnCheckedChangeListener((b, zaznaczone) -> {
    btnWyslij.setEnabled(zaznaczone);
});
btnWyslij.setOnClickListener(v -> tvStan.setText("«Wysłano|Sent»"));`);
const X5_PIZZA = COL([
  V('RadioGroup', { id: 'rgRozmiar', w: 'm', orientation: 'horizontal', checkedButton: '@id/rbMala' }, [V('RadioButton', { id: 'rbMala', text: '«Mała|Small»' }), V('RadioButton', { id: 'rbSrednia', text: '«Średnia|Medium»' }), V('RadioButton', { id: 'rbDuza', text: '«Duża|Large»' })]),
  V('CheckBox', { id: 'cbSer', text: '«Dodatkowy ser (+4 zł)|Extra cheese (+4 zł)»' }),
  V('TextView', { id: 'tvCena', text: '20 zł', textSize: '28sp' })]);
const A5_PIZZA = K5(X5_PIZZA, `findViewById<RadioGroup>(R.id.rgRozmiar).setOnCheckedChangeListener { grupa, checkedId -> policz() }
findViewById<CheckBox>(R.id.cbSer).setOnCheckedChangeListener { b, zaznaczone -> policz() }`, `RadioGroup rgRozmiar = findViewById(R.id.rgRozmiar);
CheckBox cbSer = findViewById(R.id.cbSer);
rgRozmiar.setOnCheckedChangeListener((grupa, checkedId) -> policz());
cbSer.setOnCheckedChangeListener((b, zaznaczone) -> policz());`, {
  k: { methods: `private fun policz() {
    val rg = findViewById<RadioGroup>(R.id.rgRozmiar)
    var cena = when (rg.checkedRadioButtonId) {
        R.id.rbSrednia -> 25
        R.id.rbDuza -> 30
        else -> 20
    }
    if (findViewById<CheckBox>(R.id.cbSer).isChecked) cena += 4
    findViewById<TextView>(R.id.tvCena).text = "$cena zł"
}` },
  j: { methods: `private void policz() {
    RadioGroup rg = findViewById(R.id.rgRozmiar);
    CheckBox cbSer = findViewById(R.id.cbSer);
    int cena = 20;
    int id = rg.getCheckedRadioButtonId();
    if (id == R.id.rbSrednia) cena = 25;
    else if (id == R.id.rbDuza) cena = 30;
    if (cbSer.isChecked()) cena += 4;
    TextView tvCena = findViewById(R.id.tvCena);
    tvCena.setText(cena + " zł");
}` } });
const X5_RATE = COL([V('RatingBar', { id: 'rbOcena', numStars: '5', stepSize: '1', rating: '0' }), V('TextView', { id: 'tvOcena', text: '', textSize: '20sp' }), V('ProgressBar', { id: 'pbPostep', w: 'm', style: '?android:attr/progressBarStyleHorizontal', max: '100', progress: '0' }), V('Button', { id: 'btnKrok', text: '+25%' })]);
const A5_RATE = K5(X5_RATE, `val tvOcena = findViewById<TextView>(R.id.tvOcena)
val pbPostep = findViewById<ProgressBar>(R.id.pbPostep)
findViewById<RatingBar>(R.id.rbOcena).setOnRatingBarChangeListener { r, ocena, fromUser ->
    tvOcena.text = "«Ocena|Rating»: \${ocena.toInt()}/5"
}
findViewById<Button>(R.id.btnKrok).setOnClickListener {
    pbPostep.progress = pbPostep.progress + 25
    if (pbPostep.progress >= 100) Toast.makeText(this, "«Gotowe!|Done!»", Toast.LENGTH_SHORT).show()
}`, `TextView tvOcena = findViewById(R.id.tvOcena);
ProgressBar pbPostep = findViewById(R.id.pbPostep);
RatingBar rbOcena = findViewById(R.id.rbOcena);
rbOcena.setOnRatingBarChangeListener((r, ocena, fromUser) -> {
    tvOcena.setText("«Ocena|Rating»: " + (int) ocena + "/5");
});
Button btnKrok = findViewById(R.id.btnKrok);
btnKrok.setOnClickListener(v -> {
    pbPostep.setProgress(pbPostep.getProgress() + 25);
    if (pbPostep.getProgress() >= 100) Toast.makeText(this, "«Gotowe!|Done!»", Toast.LENGTH_SHORT).show();
});`);
const X5_VIS = COL([V('Switch', { id: 'swTryb', text: '«Pokaż szczegóły|Show details»' }), V('TextView', { id: 'tvSzczegoly', text: '«Kapibara: 50 kg, 3 lata|Capybara: 50 kg, 3 years»', visibility: 'gone' }), V('Button', { id: 'btnUsun', text: '«Usuń|Delete»' }), V('TextView', { id: 'tvStan', text: '' })]);
const A5_DLG = K5(X5_VIS, `val tvStan = findViewById<TextView>(R.id.tvStan)
findViewById<Button>(R.id.btnUsun).setOnClickListener {
    AlertDialog.Builder(this)
        .setTitle("«Usuwanie|Deleting»")
        .setMessage("«Czy na pewno usunąć?|Delete for sure?»")
        .setPositiveButton("«Tak|Yes»") { dlg, which -> tvStan.text = "«Usunięto|Deleted»" }
        .setNegativeButton("«Nie|No»") { dlg, which -> tvStan.text = "«Anulowano|Cancelled»" }
        .show()
}`, `TextView tvStan = findViewById(R.id.tvStan);
Button btnUsun = findViewById(R.id.btnUsun);
btnUsun.setOnClickListener(v -> {
    new AlertDialog.Builder(this)
        .setTitle("«Usuwanie|Deleting»")
        .setMessage("«Czy na pewno usunąć?|Delete for sure?»")
        .setPositiveButton("«Tak|Yes»", (dlg, which) -> tvStan.setText("«Usunięto|Deleted»"))
        .setNegativeButton("«Nie|No»", (dlg, which) -> tvStan.setText("«Anulowano|Cancelled»"))
        .show();
});`);
const A5_SW = K5(X5_VIS, `val tvSzczegoly = findViewById<TextView>(R.id.tvSzczegoly)
findViewById<Switch>(R.id.swTryb).setOnCheckedChangeListener { b, zaznaczone ->
    tvSzczegoly.visibility = if (zaznaczone) View.VISIBLE else View.GONE
}`, `TextView tvSzczegoly = findViewById(R.id.tvSzczegoly);
Switch swTryb = findViewById(R.id.swTryb);
swTryb.setOnCheckedChangeListener((b, zaznaczone) -> {
    tvSzczegoly.setVisibility(zaznaczone ? View.VISIBLE : View.GONE);
});`);
CH({
  id: 'kontrolki', icon: { neutral: '🎛️', robot: '🎛️', mechanik: '🎛️', profesor: '🎛️' },
  name: { neutral: T('Kontrolki w kodzie', 'Controls in code'), robot: T('Przełączniki i pokrętła robota', 'The robot’s switches and dials'), mechanik: T('Przełączniki, dźwignie i wskaźniki', 'Switches, levers and gauges'), profesor: T('Kontrolki interfejsu w praktyce', 'Interface controls in practice') },
  topic: T('CheckBox, Switch, RadioGroup, SeekBar, RatingBar, ProgressBar, isEnabled, visibility, okna dialogowe AlertDialog', 'CheckBox, Switch, RadioGroup, SeekBar, RatingBar, ProgressBar, isEnabled, visibility, AlertDialog dialogs'),
  ek: ['2.4', '2.6', '2.7'],
  lessons: [
    LES('ko-wybor', T('Pola wyboru i przełączniki', 'Checkboxes and switches'), {
      theory: T(`<p><b>CheckBox</b> i <b>Switch</b> mają stan zaznaczenia. Odczytujesz go ${KJ('właściwością <code>isChecked</code>', 'metodą <code>isChecked()</code>')}, a na zmianę reagujesz słuchaczem <code>setOnCheckedChangeListener</code>:</p>
${SNIP(`cbZgoda.setOnCheckedChangeListener { b, zaznaczone ->
    btnWyslij.isEnabled = zaznaczone        // przycisk aktywny tylko po zaznaczeniu
}
swTryb.setOnCheckedChangeListener { b, zaznaczone ->
    tvSzczegoly.visibility = if (zaznaczone) View.VISIBLE else View.GONE
}
if (cbSer.isChecked) cena += 4`, `cbZgoda.setOnCheckedChangeListener((b, zaznaczone) -> {
    btnWyslij.setEnabled(zaznaczone);       // przycisk aktywny tylko po zaznaczeniu
});
swTryb.setOnCheckedChangeListener((b, zaznaczone) -> {
    tvSzczegoly.setVisibility(zaznaczone ? View.VISIBLE : View.GONE);
});
if (cbSer.isChecked()) cena += 4;`)}
${TABLE(['Właściwość', KJ('Kotlin', 'Java')], [[T('włączenie widoku', 'enabled'), KJ('<code>isEnabled = false</code>', '<code>setEnabled(false)</code>')], [T('widoczność', 'visibility'), KJ('<code>visibility = View.GONE</code>', '<code>setVisibility(View.GONE)</code>')], [T('zaznaczenie', 'checked'), KJ('<code>isChecked = true</code>', '<code>setChecked(true)</code>')]])}
${KEY('Wyłączony przycisk (enabled = false) jest wyszarzony i nie reaguje na kliknięcia – to dobry sposób, żeby nie dopuścić do błędnej akcji.')}
${EXAM('Typowe zadanie arkuszowe: „sterowanie urządzeniami domowymi” – przełącznik albo przycisk zmienia stan urządzenia, a napis pokazuje go słowami (np. „Oświetlenie: włączone”). Klucz sprawdza <b>stan początkowy</b> (po uruchomieniu) i <b>każde przełączenie</b> w obie strony.')}`,
      `<p><b>CheckBox</b> and <b>Switch</b> have a checked state. You read it with ${KJ('the <code>isChecked</code> property', 'the <code>isChecked()</code> method')} and react to changes with <code>setOnCheckedChangeListener</code>:</p>
${SNIP(`cbAgree.setOnCheckedChangeListener { b, checked ->
    btnSend.isEnabled = checked           // the button is active only when checked
}
swMode.setOnCheckedChangeListener { b, checked ->
    tvDetails.visibility = if (checked) View.VISIBLE else View.GONE
}
if (cbCheese.isChecked) price += 4`, `cbAgree.setOnCheckedChangeListener((b, checked) -> {
    btnSend.setEnabled(checked);          // the button is active only when checked
});
swMode.setOnCheckedChangeListener((b, checked) -> {
    tvDetails.setVisibility(checked ? View.VISIBLE : View.GONE);
});
if (cbCheese.isChecked()) price += 4;`)}
${TABLE(['Property', KJ('Kotlin', 'Java')], [['enabled', KJ('<code>isEnabled = false</code>', '<code>setEnabled(false)</code>')], ['visibility', KJ('<code>visibility = View.GONE</code>', '<code>setVisibility(View.GONE)</code>')], ['checked', KJ('<code>isChecked = true</code>', '<code>setChecked(true)</code>')]])}
${KEY('A disabled button (enabled = false) is greyed out and ignores clicks – a good way to prevent a wrong action.')}
${EXAM('A typical exam task: “controlling home devices” – a switch or a button changes a device state, and a label shows it in words (e.g. “Lights: on”). The key checks the <b>initial state</b> (after start) and <b>every toggle</b> in both directions.')}`),
      ex: [EX(T('Zgoda odblokowuje przycisk', 'Consent unlocks the button'), A5_ZGODA, { cap: T('Przycisk „Wyślij” działa dopiero po zaznaczeniu zgody.', 'The “Send” button works only after checking the box.'), steps: [['enabled', 'btnWyslij', false], ['check', 'cbZgoda', true], ['enabled', 'btnWyslij', true]] }), EX(T('Przełącznik pokazuje szczegóły', 'A switch shows details'), A5_SW, { steps: [['check', 'swTryb', true], ['visible', 'tvSzczegoly']] })],
      tasks: [
        QZ(1, T('Którym słuchaczem reagujesz na zaznaczenie CheckBoxa?', 'Which listener reacts to checking a CheckBox?'), ['setOnCheckedChangeListener', 'setOnClickListener', 'setOnSeekBarChangeListener', 'setOnItemClickListener'], T('Słuchacz dostaje nowy stan (true/false).', 'The listener receives the new state (true/false).')),
        QZ(1, KJ(T('Jak wyłączyć przycisk w Kotlinie?', 'How do you disable a button in Kotlin?'), T('Jak wyłączyć przycisk w Javie?', 'How do you disable a button in Java?')), [KJ('btn.isEnabled = false', 'btn.setEnabled(false);'), KJ('btn.visible = false', 'btn.disable();'), KJ('btn.enabled()', 'btn.setClickable(true);'), KJ('btn.off()', 'btn.setActive(false);')], T('Wyłączony przycisk nie reaguje na kliknięcia.', 'A disabled button ignores clicks.')),
        QZ(2, T('Którą stałą ukryjesz widok tak, by nie zajmował miejsca?', 'Which constant hides a view so it takes no space?'), ['View.GONE', 'View.INVISIBLE', 'View.HIDDEN', 'View.NONE'], T('INVISIBLE zostawia puste miejsce.', 'INVISIBLE leaves an empty space.')),
        QZ(2, T('Czym różni się Switch od CheckBox?', 'How does a Switch differ from a CheckBox?'), [T('tylko wyglądem – oba mają stan zaznaczony / niezaznaczony', 'only in look – both have a checked / unchecked state'), T('Switch nie ma stanu', 'a Switch has no state'), T('CheckBox działa tylko w grupie', 'a CheckBox only works in a group'), T('Switch wymaga uprawnień', 'a Switch needs permissions')], T('Switch częściej oznacza włączenie funkcji (np. trybu ciemnego).', 'A Switch usually turns a feature on (e.g. dark mode).')),
        OUT(1, T('Co pokaże tvStan po: zaznacz zgodę, kliknij Wyślij?', 'What does tvStan show after: check the box, click Send?'), A5_ZGODA, [['check', 'cbZgoda', true], ['click', 'btnWyslij']], 'tvStan', ['true', '«Wyślij|Send»', '«Akceptuję regulamin|I accept the terms»'], T('Po zaznaczeniu przycisk jest aktywny, więc kliknięcie ustawia „Wysłano”.', 'After checking, the button is active, so the click sets “Sent”.')),
        FILL(1, T('Uzupełnij stałą, która pokazuje szczegóły po włączeniu przełącznika.', 'Fill in the constant that shows the details when the switch is on.'), APP({ xml: X5_VIS, kt: A5_SW.kt['MainActivity.kt'].replace('View.VISIBLE', 'View.__{VISIBLE}__'), java: A5_SW.java['MainActivity.java'].replace('View.VISIBLE', 'View.__{VISIBLE}__') }), T('VISIBLE = widoczny.', 'VISIBLE = shown.'), { steps: [['check', 'swTryb', true], ['visible', 'tvSzczegoly']] }),
        FILL(2, KJ(T('Uzupełnij właściwość, która włącza przycisk.', 'Fill in the property that enables the button.'), T('Uzupełnij metodę, która włącza przycisk.', 'Fill in the method that enables the button.')), APP({ xml: X5_ZGODA, kt: A5_ZGODA.kt['MainActivity.kt'].replace('btnWyslij.isEnabled = zaznaczone', 'btnWyslij.__{isEnabled}__ = zaznaczone'), java: A5_ZGODA.java['MainActivity.java'].replace('btnWyslij.setEnabled(zaznaczone)', 'btnWyslij.__{setEnabled}__(zaznaczone)') }),
          T('enabled decyduje, czy widok reaguje na dotyk.', 'enabled decides whether the view reacts to touch.'), { steps: [['check', 'cbZgoda', true], ['enabled', 'btnWyslij', true]] }),
        BUG(2, T('Kliknij linię z błędem: przycisk włącza się po ODznaczeniu zgody, a wyłącza po zaznaczeniu.', 'Click the buggy line: the button is enabled after UNchecking and disabled after checking.'), A5_ZGODA,
          { kt: ['    btnWyslij.isEnabled = zaznaczone', '    btnWyslij.isEnabled = !zaznaczone'], java: ['    btnWyslij.setEnabled(zaznaczone);', '    btnWyslij.setEnabled(!zaznaczone);'] }, T('Negacja ! odwraca stan – przycisk ma być aktywny dokładnie wtedy, gdy zgoda jest zaznaczona.', 'The ! negation inverts the state – the button must be active exactly when the box is checked.'), { steps: [['check', 'cbZgoda', true], ['enabled', 'btnWyslij', true], ['check', 'cbZgoda', false], ['enabled', 'btnWyslij', false]] }),
        BUG(3, T('Kliknij linię z błędem: po wyłączeniu przełącznika szczegóły dalej zajmują miejsce (puste pole).', 'Click the buggy line: after switching off, the details still take space (an empty gap).'), A5_SW,
          { kt: ['if (zaznaczone) View.VISIBLE else View.GONE', 'if (zaznaczone) View.VISIBLE else View.INVISIBLE'], java: ['zaznaczone ? View.VISIBLE : View.GONE', 'zaznaczone ? View.VISIBLE : View.INVISIBLE'] }, T('INVISIBLE ukrywa widok, ale zostawia jego miejsce; GONE usuwa go z układu.', 'INVISIBLE hides the view but keeps its space; GONE removes it from the layout.'), { steps: [['check', 'swTryb', true], ['check', 'swTryb', false], ['ratio', 'tvSzczegoly', 'btnUsun', 0, 'h']] }),
        CODE(1, T('Po zaznaczeniu cbZgoda ustaw w tvStan tekst „Zgoda”, a po odznaczeniu „Brak zgody”.', 'When cbZgoda is checked set tvStan to “Agreed”, when unchecked to “Not agreed”.'), K5(X5_ZGODA, `val tvStan = findViewById<TextView>(R.id.tvStan)\nfindViewById<CheckBox>(R.id.cbZgoda).setOnCheckedChangeListener { b, zaznaczone ->\n⟦    tvStan.text = if (zaznaczone) "«Zgoda|Agreed»" else "«Brak zgody|Not agreed»"⟧\n}`, `TextView tvStan = findViewById(R.id.tvStan);\nCheckBox cbZgoda = findViewById(R.id.cbZgoda);\ncbZgoda.setOnCheckedChangeListener((b, zaznaczone) -> {\n⟦    tvStan.setText(zaznaczone ? "«Zgoda|Agreed»" : "«Brak zgody|Not agreed»");⟧\n});`),
          [['check', 'cbZgoda', true], ['text', 'tvStan', '«Zgoda|Agreed»'], ['check', 'cbZgoda', false], ['text', 'tvStan', '«Brak zgody|Not agreed»']]),
        CODE(2, T('Przełącznik swTryb ma pokazywać (VISIBLE) i ukrywać (GONE) pole tvSzczegoly.', 'The swTryb switch must show (VISIBLE) and hide (GONE) tvSzczegoly.'), K5(X5_VIS, `val tvSzczegoly = findViewById<TextView>(R.id.tvSzczegoly)\nfindViewById<Switch>(R.id.swTryb).setOnCheckedChangeListener { b, zaznaczone ->\n⟦    tvSzczegoly.visibility = if (zaznaczone) View.VISIBLE else View.GONE⟧\n}`, `TextView tvSzczegoly = findViewById(R.id.tvSzczegoly);\nSwitch swTryb = findViewById(R.id.swTryb);\nswTryb.setOnCheckedChangeListener((b, zaznaczone) -> {\n⟦    tvSzczegoly.setVisibility(zaznaczone ? View.VISIBLE : View.GONE);⟧\n});`),
          [['visible', 'tvSzczegoly', false], ['check', 'swTryb', true], ['visible', 'tvSzczegoly'], ['check', 'swTryb', false], ['visible', 'tvSzczegoly', false]]),
        CODE(2, T('Styl INF.04 – urządzenia domowe: przełącznik swTryb steruje oświetleniem. Na starcie tvStan pokazuje „Oświetlenie: wyłączone”, po włączeniu „Oświetlenie: włączone”.', 'INF.04 style – home devices: the swTryb switch controls the lights. At start tvStan shows “Lights: off”, when switched on “Lights: on”.'), K5(X5_VIS, `val tvStan = findViewById<TextView>(R.id.tvStan)\n⟦tvStan.text = "«Oświetlenie: wyłączone|Lights: off»"\nfindViewById<Switch>(R.id.swTryb).setOnCheckedChangeListener { b, zaznaczone ->\n    tvStan.text = if (zaznaczone) "«Oświetlenie: włączone|Lights: on»" else "«Oświetlenie: wyłączone|Lights: off»"\n}⟧`, `TextView tvStan = findViewById(R.id.tvStan);\n⟦tvStan.setText("«Oświetlenie: wyłączone|Lights: off»");\nSwitch swTryb = findViewById(R.id.swTryb);\nswTryb.setOnCheckedChangeListener((b, zaznaczone) -> {\n    tvStan.setText(zaznaczone ? "«Oświetlenie: włączone|Lights: on»" : "«Oświetlenie: wyłączone|Lights: off»");\n});⟧`),
          [['text', 'tvStan', '«Oświetlenie: wyłączone|Lights: off»'], ['check', 'swTryb', true], ['text', 'tvStan', '«Oświetlenie: włączone|Lights: on»'], ['check', 'swTryb', false], ['text', 'tvStan', '«Oświetlenie: wyłączone|Lights: off»']]),
        CODE(3, T('Przycisk btnUsun ma być aktywny tylko wtedy, gdy przełącznik swTryb jest włączony (na starcie – wyłączony).', 'btnUsun must be enabled only when the swTryb switch is on (disabled at start).'), K5(X5_VIS, `val btnUsun = findViewById<Button>(R.id.btnUsun)\n⟦btnUsun.isEnabled = false\nfindViewById<Switch>(R.id.swTryb).setOnCheckedChangeListener { b, zaznaczone ->\n    btnUsun.isEnabled = zaznaczone\n}⟧`, `Button btnUsun = findViewById(R.id.btnUsun);\n⟦btnUsun.setEnabled(false);\nSwitch swTryb = findViewById(R.id.swTryb);\nswTryb.setOnCheckedChangeListener((b, zaznaczone) -> btnUsun.setEnabled(zaznaczone));⟧`),
          [['enabled', 'btnUsun', false], ['check', 'swTryb', true], ['enabled', 'btnUsun', true], ['check', 'swTryb', false], ['enabled', 'btnUsun', false]]),
      ],
    }),
    LES('ko-radio', T('Przyciski opcji: RadioGroup', 'Option buttons: RadioGroup'), {
      theory: T(`<p><b>RadioButton</b>y umieszczone w <b>RadioGroup</b> wykluczają się – zaznaczony może być tylko jeden. Identyfikator zaznaczonego odczytujesz ${KJ('właściwością <code>checkedRadioButtonId</code>', 'metodą <code>getCheckedRadioButtonId()</code>')} (−1, gdy żaden nie jest zaznaczony):</p>
${SNIP(`rgRozmiar.setOnCheckedChangeListener { grupa, checkedId ->
    val cena = when (checkedId) {
        R.id.rbSrednia -> 25
        R.id.rbDuza -> 30
        else -> 20
    }
    tvCena.text = "$cena zł"
}`, `rgRozmiar.setOnCheckedChangeListener((grupa, checkedId) -> {
    int cena = 20;
    if (checkedId == R.id.rbSrednia) cena = 25;
    else if (checkedId == R.id.rbDuza) cena = 30;
    tvCena.setText(cena + " zł");
});`)}
${TIP(KJ('W Kotlinie <code>when</code> świetnie pasuje do sprawdzania identyfikatorów.', 'W Javie identyfikatory R.id nie są stałymi w modułach bibliotek, dlatego zamiast switch często używa się if / else if.'))}`,
      `<p><b>RadioButton</b>s inside a <b>RadioGroup</b> are exclusive – only one can be checked. You read the checked one’s id with ${KJ('the <code>checkedRadioButtonId</code> property', 'the <code>getCheckedRadioButtonId()</code> method')} (−1 when none is checked):</p>
${SNIP(`rgSize.setOnCheckedChangeListener { group, checkedId ->
    val price = when (checkedId) {
        R.id.rbMedium -> 25
        R.id.rbLarge -> 30
        else -> 20
    }
    tvPrice.text = "$price zł"
}`, `rgSize.setOnCheckedChangeListener((group, checkedId) -> {
    int price = 20;
    if (checkedId == R.id.rbMedium) price = 25;
    else if (checkedId == R.id.rbLarge) price = 30;
    tvPrice.setText(price + " zł");
});`)}
${TIP(KJ('In Kotlin <code>when</code> is a great fit for checking ids.', 'In Java R.id values are not constants in library modules, so if / else if is often used instead of switch.'))}`),
      ex: [EX(T('Kalkulator pizzy', 'A pizza calculator'), A5_PIZZA, { cap: T('Rozmiar i dodatek zmieniają cenę.', 'The size and the topping change the price.'), steps: [['radio', 'rbDuza'], ['check', 'cbSer', true], ['text', 'tvCena', '34 zł']] })],
      tasks: [
        QZ(1, T('Ile RadioButtonów w jednej RadioGroup może być zaznaczonych naraz?', 'How many RadioButtons in one RadioGroup can be checked at once?'), [T('jeden', 'one'), T('dowolnie wiele', 'any number'), T('dwa', 'two'), T('żaden', 'none')], T('Grupa pilnuje, by zaznaczony był co najwyżej jeden.', 'The group ensures at most one is checked.')),
        QZ(2, T('Co zwraca getCheckedRadioButtonId(), gdy nic nie jest zaznaczone?', 'What does getCheckedRadioButtonId() return when nothing is checked?'), ['-1', '0', 'null', T('wyjątek', 'an exception')], T('−1 oznacza brak wyboru.', '−1 means no choice.')),
        QZ(2, T('Kiedy wybrać RadioGroup, a kiedy CheckBoxy?', 'When do you choose a RadioGroup and when CheckBoxes?'), [T('RadioGroup – jedna opcja z kilku; CheckBoxy – dowolnie wiele opcji', 'RadioGroup – one option of several; CheckBoxes – any number of options'), T('zawsze RadioGroup', 'always RadioGroup'), T('CheckBoxy tylko na tabletach', 'CheckBoxes only on tablets'), T('nie ma różnicy', 'no difference')], T('Rozmiar pizzy – jeden; dodatki – wiele.', 'Pizza size – one; toppings – many.')),
        OUT(1, T('Co pokaże tvCena po wybraniu średniej pizzy?', 'What does tvCena show after choosing the medium pizza?'), A5_PIZZA, [['radio', 'rbSrednia']], 'tvCena', ['20 zł', '30 zł', '29 zł'], T('Średnia kosztuje 25 zł.', 'Medium costs 25 zł.')),
        OUT(2, T('Co pokaże tvCena po: duża, ser, mała?', 'What does tvCena show after: large, cheese, small?'), A5_PIZZA, [['radio', 'rbDuza'], ['check', 'cbSer', true], ['radio', 'rbMala']], 'tvCena', ['34 zł', '20 zł', '30 zł'], T('Mała 20 zł + ser 4 zł = 24 zł.', 'Small 20 zł + cheese 4 zł = 24 zł.')),
        OUT(3, T('Co pokaże tvCena po: ser, średnia, ser (odznaczony), duża?', 'What does tvCena show after: cheese, medium, cheese (unchecked), large?'), A5_PIZZA, [['check', 'cbSer', true], ['radio', 'rbSrednia'], ['check', 'cbSer', false], ['radio', 'rbDuza']], 'tvCena', ['34 zł', '29 zł', '25 zł'], T('Bez sera, duża: 30 zł.', 'No cheese, large: 30 zł.')),
        FILL(2, KJ(T('Uzupełnij właściwość z identyfikatorem zaznaczonej opcji.', 'Fill in the property with the checked option id.'), T('Uzupełnij metodę zwracającą identyfikator zaznaczonej opcji.', 'Fill in the method returning the checked option id.')), APP({ xml: X5_PIZZA, kt: A5_PIZZA.kt['MainActivity.kt'].replace('rg.checkedRadioButtonId', 'rg.__{checkedRadioButtonId}__'), java: A5_PIZZA.java['MainActivity.java'].replace('rg.getCheckedRadioButtonId()', 'rg.__{getCheckedRadioButtonId}__()') }),
          T('To identyfikator R.id zaznaczonego RadioButtona.', 'It is the R.id of the checked RadioButton.'), { steps: [['radio', 'rbDuza'], ['text', 'tvCena', '30 zł']] }),
        BUG(2, T('Kliknij linię z błędem: duża pizza kosztuje tyle co mała.', 'Click the buggy line: the large pizza costs as much as the small one.'), A5_PIZZA,
          { kt: ['        R.id.rbDuza -> 30', '        R.id.rbMala -> 30'], java: ['    else if (id == R.id.rbDuza) cena = 30;', '    else if (id == R.id.rbMala) cena = 30;'] }, T('Cena 30 zł ma być przypisana do rbDuza.', 'The 30 zł price must be assigned to rbDuza.'), { steps: [['radio', 'rbDuza'], ['text', 'tvCena', '30 zł'], ['radio', 'rbMala'], ['text', 'tvCena', '20 zł']] }),
        CODE(2, T('Po zmianie opcji w rgRozmiar wpisz do tvCena nazwę rozmiaru: „S”, „M” albo „L”.', 'When rgRozmiar changes, write the size name to tvCena: “S”, “M” or “L”.'), K5(X5_PIZZA, `val tvCena = findViewById<TextView>(R.id.tvCena)\nfindViewById<RadioGroup>(R.id.rgRozmiar).setOnCheckedChangeListener { grupa, checkedId ->\n⟦    tvCena.text = when (checkedId) {\n        R.id.rbMala -> "S"\n        R.id.rbSrednia -> "M"\n        else -> "L"\n    }⟧\n}`, `TextView tvCena = findViewById(R.id.tvCena);\nRadioGroup rgRozmiar = findViewById(R.id.rgRozmiar);\nrgRozmiar.setOnCheckedChangeListener((grupa, checkedId) -> {\n⟦    if (checkedId == R.id.rbMala) tvCena.setText("S");\n    else if (checkedId == R.id.rbSrednia) tvCena.setText("M");\n    else tvCena.setText("L");⟧\n});`),
          [['radio', 'rbSrednia'], ['text', 'tvCena', 'M'], ['radio', 'rbDuza'], ['text', 'tvCena', 'L'], ['radio', 'rbMala'], ['text', 'tvCena', 'S']]),
        CODE(3, T('Dokończ metodę policz(): mała 20 zł, średnia 25 zł, duża 30 zł, ser +4 zł; wynik w tvCena jako „24 zł”.', 'Finish policz(): small 20 zł, medium 25 zł, large 30 zł, cheese +4 zł; result in tvCena as “24 zł”.'), APP({ xml: X5_PIZZA,
          kt: A5_PIZZA.kt['MainActivity.kt'].replace(/(private fun policz\(\) \{\n)([\s\S]*?)(\n    \}\n\})/, (m, a, b, c) => a + '⟦' + b + c.replace('\n    }', '⟧\n    }')),
          java: A5_PIZZA.java['MainActivity.java'].replace(/(private void policz\(\) \{\n)([\s\S]*?)(\n    \}\n\})/, (m, a, b, c) => a + '⟦' + b + c.replace('\n    }', '⟧\n    }')) }),
          [['radio', 'rbSrednia'], ['text', 'tvCena', '25 zł'], ['check', 'cbSer', true], ['text', 'tvCena', '29 zł'], ['radio', 'rbMala'], ['text', 'tvCena', '24 zł']]),
      ],
    }),
    LES('ko-suwaki', T('Suwaki, oceny i postęp', 'Sliders, ratings and progress'), {
      theory: T(`<p><b>SeekBar</b> to suwak do wybierania liczby (głośność, rozmiar), <b>RatingBar</b> – gwiazdki oceny, a <b>ProgressBar</b> pokazuje postęp, którego użytkownik nie zmienia:</p>
${SNIP(`rbOcena.setOnRatingBarChangeListener { r, ocena, fromUser ->   // ocena: Float
    tvOcena.text = "Ocena: \${ocena.toInt()}/5"
}
pbPostep.progress = pbPostep.progress + 25          // max ustawiasz w XML
sbRozmiar.progress = 10                             // suwak też możesz ustawić z kodu
tvTekst.textSize = sbRozmiar.progress.toFloat()     // np. rozmiar tekstu z suwaka`, `rbOcena.setOnRatingBarChangeListener((r, ocena, fromUser) -> {   // ocena: float
    tvOcena.setText("Ocena: " + (int) ocena + "/5");
});
pbPostep.setProgress(pbPostep.getProgress() + 25);   // max ustawiasz w XML
sbRozmiar.setProgress(10);                           // suwak też możesz ustawić z kodu
tvTekst.setTextSize(sbRozmiar.getProgress());        // np. rozmiar tekstu z suwaka`)}
${TIP('Parametr fromUser mówi, czy zmianę zrobił użytkownik (true), czy kod (false).')}`,
      `<p>A <b>SeekBar</b> is a slider for picking a number (volume, size), a <b>RatingBar</b> – rating stars, and a <b>ProgressBar</b> shows progress the user does not change:</p>
${SNIP(`rbRating.setOnRatingBarChangeListener { r, rating, fromUser ->   // rating: Float
    tvRating.text = "Rating: \${rating.toInt()}/5"
}
pbProgress.progress = pbProgress.progress + 25          // max is set in XML
sbSize.progress = 10                                    // you can set a slider from code too
tvText.textSize = sbSize.progress.toFloat()             // e.g. text size from a slider`, `rbRating.setOnRatingBarChangeListener((r, rating, fromUser) -> {   // rating: float
    tvRating.setText("Rating: " + (int) rating + "/5");
});
pbProgress.setProgress(pbProgress.getProgress() + 25);   // max is set in XML
sbSize.setProgress(10);                                  // you can set a slider from code too
tvText.setTextSize(sbSize.getProgress());                // e.g. text size from a slider`)}
${TIP('The fromUser parameter tells whether the user (true) or code (false) made the change.')}`),
      ex: [EX(T('Ocena i pasek postępu', 'A rating and a progress bar'), A5_RATE, { cap: T('Kliknij gwiazdki i przycisk +25%.', 'Click the stars and the +25% button.'), steps: [['seek', 'rbOcena', 4], ['text', 'tvOcena', '«Ocena|Rating»: 4/5'], ['click', 'btnKrok'], ['progress', 'pbPostep', 25]] })],
      tasks: [
        QZ(1, T('Która kontrolka służy do oceny w gwiazdkach?', 'Which control is for star ratings?'), ['RatingBar', 'SeekBar', 'ProgressBar', 'StarView'], T('numStars ustala liczbę gwiazdek.', 'numStars sets the number of stars.')),
        QZ(2, T('Jaki typ ma ocena w słuchaczu RatingBar?', 'What type is the rating in a RatingBar listener?'), [KJ('Float', 'float'), KJ('Int', 'int'), 'String', KJ('Boolean', 'boolean')], T('Oceny mogą być połówkowe (stepSize 0.5).', 'Ratings can be halves (stepSize 0.5).')),
        QZ(2, T('Co oznacza parametr fromUser w słuchaczu suwaka?', 'What does fromUser mean in a slider listener?'), [T('czy zmianę zrobił użytkownik palcem', 'whether the user made the change by touch'), T('kto jest zalogowany', 'who is logged in'), T('czy suwak jest aktywny', 'whether the slider is enabled'), T('czy wartość jest dodatnia', 'whether the value is positive')], T('Pozwala odróżnić zmianę z kodu od zmiany przez użytkownika.', 'It tells a code change from a user change.')),
        OUT(1, T('Co pokaże tvOcena po wybraniu 3 gwiazdek?', 'What does tvOcena show after choosing 3 stars?'), A5_RATE, [['seek', 'rbOcena', 3]], 'tvOcena', ['«Ocena|Rating»: 3.0/5', '3', '«Ocena|Rating»: 5/5'], T('Ocena jest zamieniana na liczbę całkowitą.', 'The rating is converted to an integer.')),
        OUT(2, T('Jaki Toast pojawi się po czterech kliknięciach +25%?', 'Which Toast appears after four +25% clicks?'), A5_RATE, [['click', 'btnKrok'], ['click', 'btnKrok'], ['click', 'btnKrok'], ['click', 'btnKrok']], 'toast', ['100%', '«Błąd|Error»', '+25%'], T('Po czwartym kliknięciu postęp wynosi 100, więc pojawia się „Gotowe!”.', 'After the fourth click progress is 100, so “Done!” appears.')),
        FILL(2, T('Uzupełnij słuchacza RatingBar.', 'Fill in the RatingBar listener.'), APP({ xml: X5_RATE, kt: A5_RATE.kt['MainActivity.kt'].replace('setOnRatingBarChangeListener', '__{setOnRatingBarChangeListener}__'), java: A5_RATE.java['MainActivity.java'].replace('setOnRatingBarChangeListener', '__{setOnRatingBarChangeListener}__') }), T('Każda kontrolka ma własny rodzaj słuchacza.', 'Each control has its own kind of listener.'), { steps: [['seek', 'rbOcena', 2], ['text', 'tvOcena', '«Ocena|Rating»: 2/5']] }),
        BUG(3, T('Kliknij linię z błędem: pasek postępu stoi w miejscu po kliknięciu +25%.', 'Click the buggy line: the progress bar does not move after +25%.'), A5_RATE,
          { kt: ['    pbPostep.progress = pbPostep.progress + 25', '    pbPostep.progress + 25'], java: ['    pbPostep.setProgress(pbPostep.getProgress() + 25);', '    int nowy = pbPostep.getProgress() + 25;'] }, T('Obliczona wartość musi zostać przypisana do paska.', 'The computed value must be assigned to the bar.'), { steps: [['click', 'btnKrok'], ['progress', 'pbPostep', 25]] }),
        CODE(2, T('Każde kliknięcie btnKrok zwiększa pasek pbPostep o 10.', 'Each click of btnKrok increases pbPostep by 10.'), K5(X5_RATE, `val pbPostep = findViewById<ProgressBar>(R.id.pbPostep)\nfindViewById<Button>(R.id.btnKrok).setOnClickListener {\n⟦    pbPostep.progress = pbPostep.progress + 10⟧\n}`, `ProgressBar pbPostep = findViewById(R.id.pbPostep);\nButton btnKrok = findViewById(R.id.btnKrok);\nbtnKrok.setOnClickListener(v -> {\n⟦    pbPostep.setProgress(pbPostep.getProgress() + 10);⟧\n});`), [['click', 'btnKrok'], ['click', 'btnKrok'], ['click', 'btnKrok'], ['progress', 'pbPostep', 30]]),
        CODE(3, T('Suwak sbRozmiar (max 40) ustawia rozmiar tekstu tvOcena: tekst „Rozmiar: n”, gdzie n to wartość suwaka.', 'The sbRozmiar slider (max 40) sets tvOcena: text “Size: n”, where n is the slider value.'), K5(COL([V('SeekBar', { id: 'sbRozmiar', w: 'm', max: '40', progress: '20' }), V('TextView', { id: 'tvOcena', text: '' })]), `val tvOcena = findViewById<TextView>(R.id.tvOcena)\nfindViewById<SeekBar>(R.id.sbRozmiar).setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {\n    override fun onProgressChanged(sb: SeekBar, progress: Int, fromUser: Boolean) {\n⟦        tvOcena.text = "«Rozmiar|Size»: $progress"\n        tvOcena.textSize = progress.toFloat()⟧\n    }\n    override fun onStartTrackingTouch(sb: SeekBar) {}\n    override fun onStopTrackingTouch(sb: SeekBar) {}\n})`, `TextView tvOcena = findViewById(R.id.tvOcena);\nSeekBar sbRozmiar = findViewById(R.id.sbRozmiar);\nsbRozmiar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {\n    @Override\n    public void onProgressChanged(SeekBar sb, int progress, boolean fromUser) {\n⟦        tvOcena.setText("«Rozmiar|Size»: " + progress);\n        tvOcena.setTextSize(progress);⟧\n    }\n    @Override\n    public void onStartTrackingTouch(SeekBar sb) {}\n    @Override\n    public void onStopTrackingTouch(SeekBar sb) {}\n});`),
          [['seek', 'sbRozmiar', 30], ['text', 'tvOcena', '«Rozmiar|Size»: 30'], ['seek', 'sbRozmiar', 12], ['text', 'tvOcena', '«Rozmiar|Size»: 12']]),
      ],
    }),
    LES('ko-dialog', T('Okna dialogowe', 'Dialogs'), {
      theory: T(`<p><b>AlertDialog</b> to okno, które przerywa pracę i czeka na decyzję użytkownika – np. potwierdzenie usunięcia. Budujesz je klasą <code>AlertDialog.Builder</code>:</p>
${SNIP(`AlertDialog.Builder(this)
    .setTitle("Usuwanie")
    .setMessage("Czy na pewno usunąć?")
    .setPositiveButton("Tak") { dlg, which -> usun() }
    .setNegativeButton("Nie", null)          // null – tylko zamknij
    .show()`, `new AlertDialog.Builder(this)
    .setTitle("Usuwanie")
    .setMessage("Czy na pewno usunąć?")
    .setPositiveButton("Tak", (dlg, which) -> usun())
    .setNegativeButton("Nie", null)          // null – tylko zamknij
    .show();`)}
<p>Zamiast wiadomości okno może mieć listę do wyboru: <code>setItems(arrayOf("A", "B")) { dlg, which -> … }</code> (<code>which</code> to numer wybranej pozycji).</p>
${TABLE(['Komunikat', 'Kiedy'], [['Toast', 'krótka informacja, bez decyzji'], ['Snackbar', 'informacja z jedną akcją (np. Cofnij)'], ['AlertDialog', 'decyzja, potwierdzenie, wybór']])}`,
      `<p>An <b>AlertDialog</b> is a window that interrupts the user and waits for a decision – e.g. confirming a deletion. You build it with <code>AlertDialog.Builder</code>:</p>
${SNIP(`AlertDialog.Builder(this)
    .setTitle("Deleting")
    .setMessage("Delete for sure?")
    .setPositiveButton("Yes") { dlg, which -> delete() }
    .setNegativeButton("No", null)          // null – just close
    .show()`, `new AlertDialog.Builder(this)
    .setTitle("Deleting")
    .setMessage("Delete for sure?")
    .setPositiveButton("Yes", (dlg, which) -> delete())
    .setNegativeButton("No", null)          // null – just close
    .show();`)}
<p>Instead of a message the dialog can have a list to choose from: <code>setItems(arrayOf("A", "B")) { dlg, which -> … }</code> (<code>which</code> is the index of the chosen item).</p>
${TABLE(['Message', 'When'], [['Toast', 'short info, no decision'], ['Snackbar', 'info with one action (e.g. Undo)'], ['AlertDialog', 'a decision, confirmation, choice']])}`),
      ex: [EX(T('Potwierdzenie usunięcia', 'Confirming a deletion'), A5_DLG, { cap: T('Kliknij „Usuń” i wybierz odpowiedź w oknie.', 'Click “Delete” and choose an answer in the dialog.'), steps: [['click', 'btnUsun'], ['dialog', 'positive'], ['text', 'tvStan', '«Usunięto|Deleted»']] })],
      tasks: [
        QZ(1, T('Którą klasą budujesz okno dialogowe z przyciskami Tak/Nie?', 'Which class builds a dialog with Yes/No buttons?'), ['AlertDialog.Builder', 'Toast', 'DialogView', 'Intent'], T('Builder ustawia tytuł, treść i przyciski, a show() pokazuje okno.', 'The builder sets the title, message and buttons; show() displays it.')),
        QZ(2, T('Co oznacza which w słuchaczu setItems?', 'What does which mean in a setItems listener?'), [T('numer wybranej pozycji listy (od 0)', 'the index of the chosen item (from 0)'), T('tekst przycisku', 'the button text'), T('identyfikator okna', 'the dialog id'), T('liczbę pozycji', 'the number of items')], T('Pozycje są numerowane od 0.', 'Items are numbered from 0.')),
        QZ(2, T('Kiedy użyć AlertDialog zamiast Toast?', 'When do you use an AlertDialog instead of a Toast?'), [T('gdy użytkownik musi podjąć decyzję', 'when the user must make a decision'), T('zawsze', 'always'), T('gdy komunikat jest krótki', 'when the message is short'), T('nigdy', 'never')], T('Toast nie ma przycisków i sam znika.', 'A Toast has no buttons and disappears by itself.')),
        OUT(1, T('Co pokaże tvStan po kliknięciu „Usuń” i wybraniu „Nie”?', 'What does tvStan show after clicking “Delete” and choosing “No”?'), A5_DLG, [['click', 'btnUsun'], ['dialog', 'negative']], 'tvStan', ['«Usunięto|Deleted»', '', '«Nie|No»'], T('Przycisk negatywny ustawia „Anulowano”.', 'The negative button sets “Cancelled”.')),
        FILL(2, T('Uzupełnij metodę dodającą przycisk „Tak”.', 'Fill in the method adding the “Yes” button.'), APP({ xml: X5_VIS, kt: A5_DLG.kt['MainActivity.kt'].replace('.setPositiveButton(', '.__{setPositiveButton}__('), java: A5_DLG.java['MainActivity.java'].replace('.setPositiveButton(', '.__{setPositiveButton}__(') }),
          T('Positive = potwierdzenie, Negative = rezygnacja.', 'Positive = confirm, Negative = cancel.'), { steps: [['click', 'btnUsun'], ['dialog', 'positive'], ['text', 'tvStan', '«Usunięto|Deleted»']] }),
        BUG(2, T('Kliknij linię z błędem: po kliknięciu „Usuń” okno się nie pojawia.', 'Click the buggy line: the dialog does not appear after clicking “Delete”.'), A5_DLG,
          { kt: ['        .show()', '        .create()'], java: ['        .show();', '        .create();'] }, T('create() tylko tworzy okno; show() je wyświetla.', 'create() only builds the dialog; show() displays it.'), { steps: [['click', 'btnUsun'], ['dialog', 'negative'], ['text', 'tvStan', '«Anulowano|Cancelled»']] }),
        CODE(2, T('Po kliknięciu btnUsun pokaż okno z tytułem „Koniec” i przyciskiem „OK”, który ustawia tvStan na „Zamknięto”.', 'When btnUsun is clicked show a dialog titled “End” with an “OK” button that sets tvStan to “Closed”.'), K5(X5_VIS, `val tvStan = findViewById<TextView>(R.id.tvStan)\nfindViewById<Button>(R.id.btnUsun).setOnClickListener {\n⟦    AlertDialog.Builder(this)\n        .setTitle("«Koniec|End»")\n        .setPositiveButton("OK") { dlg, which -> tvStan.text = "«Zamknięto|Closed»" }\n        .show()⟧\n}`, `TextView tvStan = findViewById(R.id.tvStan);\nButton btnUsun = findViewById(R.id.btnUsun);\nbtnUsun.setOnClickListener(v -> {\n⟦    new AlertDialog.Builder(this)\n        .setTitle("«Koniec|End»")\n        .setPositiveButton("OK", (dlg, which) -> tvStan.setText("«Zamknięto|Closed»"))\n        .show();⟧\n});`),
          [['click', 'btnUsun'], ['dialog', 'positive'], ['text', 'tvStan', '«Zamknięto|Closed»']]),
        CODE(3, T('Po kliknięciu btnUsun pokaż okno z listą „Mała”, „Średnia”, „Duża” (setItems); wybrana pozycja trafia do tvStan.', 'When btnUsun is clicked show a dialog with the list “Small”, “Medium”, “Large” (setItems); the chosen item goes to tvStan.'), K5(X5_VIS, `val tvStan = findViewById<TextView>(R.id.tvStan)\nval rozmiary = arrayOf("«Mała|Small»", "«Średnia|Medium»", "«Duża|Large»")\nfindViewById<Button>(R.id.btnUsun).setOnClickListener {\n⟦    AlertDialog.Builder(this)\n        .setItems(rozmiary) { dlg, which -> tvStan.text = rozmiary[which] }\n        .show()⟧\n}`, `TextView tvStan = findViewById(R.id.tvStan);\nString[] rozmiary = {"«Mała|Small»", "«Średnia|Medium»", "«Duża|Large»"};\nButton btnUsun = findViewById(R.id.btnUsun);\nbtnUsun.setOnClickListener(v -> {\n⟦    new AlertDialog.Builder(this)\n        .setItems(rozmiary, (dlg, which) -> tvStan.setText(rozmiary[which]))\n        .show();⟧\n});`),
          [['click', 'btnUsun'], ['dialogItem', 1], ['text', 'tvStan', '«Średnia|Medium»'], ['click', 'btnUsun'], ['dialogItem', 2], ['text', 'tvStan', '«Duża|Large»']]),
      ],
    }),
  ],
});
DICT_ADD({ rozmiary: 'sizes', cena: 'price', rg: 'rg', id: 'id' });
