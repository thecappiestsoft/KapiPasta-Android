// Dział 4: Elementy sterujące UI – przyciski, slidery itp., XML do budowy interfejsu
DICT_ADD({ tvTytul: 'tvTitle', btnOk: 'btnOk', btnAnuluj: 'btnCancel', sbGlosnosc: 'sbVolume', tvGlosnosc: 'tvVolume', cbZgoda: 'cbAgree', ivLogo: 'ivLogo', etLogin: 'etLogin', etHaslo: 'etPassword', btnZaloguj: 'btnLogin', wiersz: 'row', tvLewy: 'tvLeft', tvPrawy: 'tvRight', btnA: 'btnA', btnB: 'btnB', btnC: 'btnC', tvOpis: 'tvDesc', pbPostep: 'pbProgress' });
const X4 = (xml, o) => APP(Object.assign({ xml, kt: KACT({}), java: JACT({}) }, o || {}));
const X4_LOGIN = COL([
  V('TextView', { id: 'tvTytul', text: '«Logowanie|Sign in»', textSize: '28sp', textStyle: 'bold', layout_marginBottom: '16dp' }),
  V('EditText', { id: 'etLogin', w: 'm', hint: '«Login|Login»' }),
  V('EditText', { id: 'etHaslo', w: 'm', hint: '«Hasło|Password»', inputType: 'textPassword' }),
  V('CheckBox', { id: 'cbZgoda', text: '«Zapamiętaj mnie|Remember me»' }),
  V('Button', { id: 'btnZaloguj', w: 'm', text: '«Zaloguj|Sign in»' }),
]);
const X4_ROW = (a, b, extra) => COL([V('LinearLayout', Object.assign({ id: 'wiersz', w: 'm', orientation: 'horizontal' }, extra || {}), [a, b])]);
const X4_CON = LAYOUT(V('androidx.constraintlayout.widget.ConstraintLayout', { w: 'm', h: 'm' }, [
  V('TextView', { id: 'tvTytul', text: '«Ustawienia|Settings»', textSize: '24sp', 'app:layout_constraintTop_toTopOf': 'parent', 'app:layout_constraintStart_toStartOf': 'parent', 'app:layout_constraintEnd_toEndOf': 'parent', layout_marginTop: '24dp' }),
  V('Button', { id: 'btnOk', text: 'OK', 'app:layout_constraintTop_toBottomOf': 'tvTytul', 'app:layout_constraintEnd_toEndOf': 'parent', layout_margin: '16dp' }),
  V('Button', { id: 'btnAnuluj', text: '«Anuluj|Cancel»', 'app:layout_constraintTop_toBottomOf': 'tvTytul', 'app:layout_constraintEnd_toStartOf': 'btnOk', layout_marginTop: '16dp' }),
]));
const X4_SEEK = APP({ xml: COL([V('TextView', { id: 'tvGlosnosc', text: '50', textSize: '32sp' }), V('SeekBar', { id: 'sbGlosnosc', w: 'm', max: '100', progress: '50' }), V('ProgressBar', { id: 'pbPostep', w: 'm', style: '?android:attr/progressBarStyleHorizontal', max: '100', progress: '50' })]),
  kt: KACT({ create: `val tvGlosnosc = findViewById<TextView>(R.id.tvGlosnosc)
val pbPostep = findViewById<ProgressBar>(R.id.pbPostep)
findViewById<SeekBar>(R.id.sbGlosnosc).setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
    override fun onProgressChanged(sb: SeekBar, progress: Int, fromUser: Boolean) {
        tvGlosnosc.text = progress.toString()
        pbPostep.progress = progress
    }
    override fun onStartTrackingTouch(sb: SeekBar) {}
    override fun onStopTrackingTouch(sb: SeekBar) {}
})` }),
  java: JACT({ create: `TextView tvGlosnosc = findViewById(R.id.tvGlosnosc);
ProgressBar pbPostep = findViewById(R.id.pbPostep);
SeekBar sbGlosnosc = findViewById(R.id.sbGlosnosc);
sbGlosnosc.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
    @Override
    public void onProgressChanged(SeekBar sb, int progress, boolean fromUser) {
        tvGlosnosc.setText(String.valueOf(progress));
        pbPostep.setProgress(progress);
    }
    @Override
    public void onStartTrackingTouch(SeekBar sb) {}
    @Override
    public void onStopTrackingTouch(SeekBar sb) {}
});` }) });
CH({
  id: 'xml', icon: { neutral: '🧱', robot: '🧱', mechanik: '🧱', profesor: '🧱' },
  name: { neutral: T('Budowa interfejsu w XML', 'Building the interface in XML'), robot: T('Panel sterowania robota w XML', 'The robot’s control panel in XML'), mechanik: T('Deska rozdzielcza w XML', 'The dashboard in XML'), profesor: T('Język XML i układy ekranów', 'The XML language and screen layouts') },
  topic: T('składnia XML, atrybuty widoków, dp i sp, match_parent / wrap_content, margin i padding, gravity, LinearLayout i wagi, ConstraintLayout, FrameLayout, ScrollView, kontrolki w XML (Button, CheckBox, SeekBar, ProgressBar)', 'XML syntax, view attributes, dp and sp, match_parent / wrap_content, margin and padding, gravity, LinearLayout and weights, ConstraintLayout, FrameLayout, ScrollView, controls in XML (Button, CheckBox, SeekBar, ProgressBar)'),
  ek: ['1.2', '2.4', '2.5', '2.6'],
  lessons: [
    LES('xml-podstawy', T('XML i atrybuty widoków', 'XML and view attributes'), {
      theory: T(`<p>Wygląd ekranu opisujesz w języku znaczników <b>XML</b> (w .NET MAUI i WPF podobną rolę pełni <b>XAML</b>). Każdy znacznik to widok, a atrybuty ustawiają jego właściwości:</p>
${XML(`<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:id="@+id/tvTytul"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Logowanie"
        android:textSize="28sp"
        android:textStyle="bold" />

    <Button
        android:id="@+id/btnZaloguj"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Zaloguj" />
</LinearLayout>`)}
${TABLE(['Atrybut', 'Znaczenie'], [['<code>layout_width</code>, <code>layout_height</code>', '<b>wymagane</b>: <code>match_parent</code> (cała dostępna przestrzeń rodzica), <code>wrap_content</code> (tyle, ile potrzeba), albo liczba w dp'], ['<code>dp</code>', 'jednostka niezależna od gęstości ekranu – dla rozmiarów i odstępów'], ['<code>sp</code>', 'jak dp, ale uwzględnia ustawiony przez użytkownika rozmiar czcionki – <b>dla tekstu</b>'], ['<code>padding</code>', 'odstęp <b>wewnątrz</b> widoku (między brzegiem a treścią)'], ['<code>layout_margin</code>', 'odstęp <b>na zewnątrz</b> widoku (od sąsiadów)'], ['<code>gravity</code>', 'ułożenie <b>treści</b> w widoku (np. tekst na środku)'], ['<code>layout_gravity</code>', 'ułożenie <b>widoku</b> w rodzicu'], ['<code>textColor</code>, <code>background</code>', 'kolory, np. <code>#FF5722</code> albo <code>@color/…</code>'], ['<code>visibility</code>', '<code>visible</code>, <code>invisible</code> (zajmuje miejsce), <code>gone</code> (znika całkiem)']])}
${KEY('Znacznik bez dzieci zamykasz skrótem <code>/&gt;</code>. Pierwszy znacznik ma deklarację przestrzeni nazw <code>xmlns:android</code>.')}
${EXAM('W arkuszach INF.04 wygląd jest opisany słownie i obrazem: „rozkład pionowy, tło Beige (#F5F5DC)”, „napis biały na brązowym tle (#A52A2A), największa czcionka, na całą szerokość”, „przyciski wyśrodkowane, marginesy 10”. Każde z tych zdań to osobny punkt w kluczu – przenieś je do XML 1:1: <code>orientation="vertical"</code>, <code>background</code>, <code>textColor</code>, <code>textSize</code>, <code>layout_width="match_parent"</code>, <code>layout_gravity="center"</code>, <code>layout_margin…</code>.')}`,
      `<p>You describe the screen look in the <b>XML</b> markup language (in .NET MAUI and WPF a similar role is played by <b>XAML</b>). Each tag is a view and the attributes set its properties:</p>
${XML(`<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:id="@+id/tvTitle"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Sign in"
        android:textSize="28sp"
        android:textStyle="bold" />

    <Button
        android:id="@+id/btnLogin"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Sign in" />
</LinearLayout>`)}
${TABLE(['Attribute', 'Meaning'], [['<code>layout_width</code>, <code>layout_height</code>', '<b>required</b>: <code>match_parent</code> (all the parent’s space), <code>wrap_content</code> (as much as needed), or a number in dp'], ['<code>dp</code>', 'a density-independent unit – for sizes and spacing'], ['<code>sp</code>', 'like dp, but respects the user’s font size setting – <b>for text</b>'], ['<code>padding</code>', 'space <b>inside</b> the view (between the edge and the content)'], ['<code>layout_margin</code>', 'space <b>outside</b> the view (from neighbours)'], ['<code>gravity</code>', 'placement of the <b>content</b> in the view (e.g. centred text)'], ['<code>layout_gravity</code>', 'placement of the <b>view</b> in its parent'], ['<code>textColor</code>, <code>background</code>', 'colours, e.g. <code>#FF5722</code> or <code>@color/…</code>'], ['<code>visibility</code>', '<code>visible</code>, <code>invisible</code> (keeps its space), <code>gone</code> (removed completely)']])}
${KEY('A tag without children is closed with <code>/&gt;</code>. The first tag declares the <code>xmlns:android</code> namespace.')}
${EXAM('In INF.04 sheets the look is described in words and a picture: “vertical layout, Beige background (#F5F5DC)”, “white text on a brown background (#A52A2A), the largest font, full width”, “buttons centred, margins 10”. Each sentence is a separate point in the marking key – translate them to XML 1:1: <code>orientation="vertical"</code>, <code>background</code>, <code>textColor</code>, <code>textSize</code>, <code>layout_width="match_parent"</code>, <code>layout_gravity="center"</code>, <code>layout_margin…</code>.')}`),
      ex: [EX(T('Ekran logowania', 'A sign-in screen'), X4(X4_LOGIN), { cap: T('Cały ekran jest opisany w activity_main.xml – kod aktywności tylko go wczytuje. Otwórz go w 🎨 CappyCoder i zmień coś myszką.', 'The whole screen is described in activity_main.xml – the activity code only loads it. Open it in 🎨 CappyCoder and change something with the mouse.') })],
      tasks: [
        QZ(1, T('Które dwa atrybuty musi mieć każdy widok w układzie?', 'Which two attributes must every view in a layout have?'), ['layout_width, layout_height', 'id, text', 'padding, margin', 'gravity, orientation'], T('Bez nich budowanie zakończy się błędem.', 'Without them the build fails.')),
        QZ(1, T('Co oznacza wrap_content?', 'What does wrap_content mean?'), [T('widok jest tak duży, jak jego treść', 'the view is as big as its content'), T('widok wypełnia rodzica', 'the view fills the parent'), T('widok jest ukryty', 'the view is hidden'), T('tekst się zawija', 'the text wraps')], T('match_parent wypełnia rodzica, wrap_content dopasowuje się do treści.', 'match_parent fills the parent, wrap_content fits the content.')),
        QZ(1, T('Jakiej jednostki używasz do rozmiaru tekstu?', 'Which unit do you use for text size?'), ['sp', 'dp', 'px', 'pt'], T('sp skaluje się z ustawieniem rozmiaru czcionki w telefonie.', 'sp scales with the phone’s font size setting.')),
        QZ(2, T('Czym różni się padding od layout_margin?', 'How does padding differ from layout_margin?'), [T('padding to odstęp wewnątrz widoku, margin – na zewnątrz', 'padding is space inside the view, margin – outside'), T('niczym', 'no difference'), T('padding działa tylko w poziomie', 'padding works only horizontally'), T('margin działa tylko w tekście', 'margin only works in text')], T('Tło widoku obejmuje padding, ale nie margines.', 'The view background covers the padding but not the margin.')),
        QZ(2, T('Czym różni się visibility="gone" od "invisible"?', 'How does visibility="gone" differ from "invisible"?'), [T('gone nie zajmuje miejsca, invisible zajmuje (puste miejsce)', 'gone takes no space, invisible keeps an empty space'), T('niczym', 'no difference'), T('invisible usuwa widok z XML', 'invisible removes the view from XML'), T('gone działa tylko na przyciskach', 'gone only works on buttons')], T('Przy gone sąsiednie widoki przesuwają się na jego miejsce.', 'With gone the neighbours move into its place.')),
        QZ(2, T('Który atrybut wyśrodkuje tekst wewnątrz TextView?', 'Which attribute centres the text inside a TextView?'), ['android:gravity="center"', 'android:layout_gravity="center"', 'android:center="true"', 'android:align="middle"'], T('gravity dotyczy treści, layout_gravity – położenia widoku w rodzicu.', 'gravity is about the content, layout_gravity – the view’s position in the parent.')),
        QZ(3, T('Który język znaczników opisuje interfejs w .NET MAUI i WPF?', 'Which markup language describes the UI in .NET MAUI and WPF?'), ['XAML', 'HTML', 'JSON', 'YAML'], T('XAML to XML Microsoftu dla interfejsów; w Androidzie używamy XML układów.', 'XAML is Microsoft’s XML for UIs; Android uses XML layouts.')),
        QZ(3, T('Co oznacza @+id/btnOk w porównaniu z @id/btnOk?', 'What does @+id/btnOk mean compared with @id/btnOk?'), [T('+ tworzy nowy identyfikator, bez + odwołujemy się do istniejącego', '+ creates a new id, without + we refer to an existing one'), T('+ oznacza widok widoczny', '+ means a visible view'), T('nic – to literówka', 'nothing – it is a typo'), T('+ oznacza przycisk', '+ means a button')], T('W ConstraintLayout często odwołujesz się do sąsiada przez @id/….', 'In ConstraintLayout you often refer to a neighbour with @id/….')),
        LAY(1, T('Zmień rozmiar tekstu tytułu tvTytul na 32sp.', 'Change the title tvTytul text size to 32sp.'), X4(COL([V('TextView', { id: 'tvTytul', text: '«Logowanie|Sign in»', textSize: '⟦32sp⟧' })])), [['xml', 'TextView', { id: 'tvTytul', textSize: '32sp' }]], { start: X4(COL([V('TextView', { id: 'tvTytul', text: '«Logowanie|Sign in»', textSize: '20sp' })])) }),
        LAY(1, T('Ustaw przyciskowi btnZaloguj szerokość match_parent.', 'Set the width of btnZaloguj to match_parent.'), X4(COL([V('Button', { id: 'btnZaloguj', w: '⟦match_parent⟧', text: '«Zaloguj|Sign in»' }), V('TextView', { id: 'tvOpis', w: 'm', text: '' })])), [['xml', 'Button', { id: 'btnZaloguj', layout_width: 'match_parent' }], ['ratio', 'btnZaloguj', 'tvOpis', 1]], { start: X4(COL([V('Button', { id: 'btnZaloguj', text: '«Zaloguj|Sign in»' }), V('TextView', { id: 'tvOpis', w: 'm', text: '' })])) }),
        LAY(2, T('Dodaj pole hasła etHaslo (EditText, szerokość match_parent) z inputType="textPassword", pod polem etLogin.', 'Add the password field etHaslo (EditText, width match_parent) with inputType="textPassword" under etLogin.'), X4(COL([V('EditText', { id: 'etLogin', w: 'm', hint: 'Login' }), '⟦' + V('EditText', { id: 'etHaslo', w: 'm', inputType: 'textPassword' }) + '⟧'])), [['xml', 'EditText', { id: 'etHaslo', inputType: 'textPassword' }], ['pos', 'etHaslo', 'below', 'etLogin']], { start: X4(COL([V('EditText', { id: 'etLogin', w: 'm', hint: 'Login' })])) }),
        LAY(2, T('Ukryj pole tvOpis tak, żeby nie zajmowało miejsca.', 'Hide tvOpis so that it takes no space.'), X4(COL([V('TextView', { id: 'tvTytul', text: 'Kapi' }), V('TextView', { id: 'tvOpis', text: '«Opis|Description»', visibility: '⟦gone⟧' })])), [['visible', 'tvOpis', false], ['xml', 'TextView', { id: 'tvOpis', visibility: 'gone' }]], { start: X4(COL([V('TextView', { id: 'tvTytul', text: 'Kapi' }), V('TextView', { id: 'tvOpis', text: '«Opis|Description»' })])) }),
        LAY(3, T('Wyśrodkuj tekst w tvTytul (gravity) i nadaj mu pogrubienie (textStyle="bold") oraz kolor #3DDC84.', 'Centre the text in tvTytul (gravity), make it bold (textStyle="bold") and colour #3DDC84.'), X4(COL([V('TextView', { id: 'tvTytul', w: 'm', text: 'Android', gravity: '⟦center⟧', textStyle: '⟦bold⟧', textColor: '⟦#3DDC84⟧' })])), [['xml', 'TextView', { id: 'tvTytul', gravity: 'center', textStyle: 'bold', textColor: '#3DDC84' }]], { start: X4(COL([V('TextView', { id: 'tvTytul', w: 'm', text: 'Android' })])) }),
      ],
    }),
    LES('xml-linear', T('LinearLayout i wagi', 'LinearLayout and weights'), {
      theory: T(`<p><b>LinearLayout</b> ustawia dzieci jedno za drugim: <code>orientation="vertical"</code> – w kolumnie, <code>"horizontal"</code> – w wierszu. Układy można zagnieżdżać (wiersz w kolumnie).</p>
<p>Atrybut <code>layout_weight</code> dzieli <b>wolne miejsce</b> między dzieci w proporcji wag. Żeby dwa przyciski miały równe szerokości, ustaw im <code>layout_width="0dp"</code> i wagę 1:</p>
${XML(`<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">
    <Button android:id="@+id/btnA"
        android:layout_width="0dp" android:layout_height="wrap_content"
        android:layout_weight="1" android:text="A" />
    <Button android:id="@+id/btnB"
        android:layout_width="0dp" android:layout_height="wrap_content"
        android:layout_weight="2" android:text="B" />   <!-- 2× szerszy niż A -->
</LinearLayout>`)}
${TIP('W wierszu (horizontal) waga dzieli szerokość, w kolumnie (vertical) – wysokość (wtedy layout_height="0dp").')}`,
      `<p><b>LinearLayout</b> places its children one after another: <code>orientation="vertical"</code> – in a column, <code>"horizontal"</code> – in a row. Layouts can be nested (a row inside a column).</p>
<p>The <code>layout_weight</code> attribute splits the <b>free space</b> between children in proportion to the weights. To give two buttons equal widths, set <code>layout_width="0dp"</code> and weight 1:</p>
${XML(`<LinearLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">
    <Button android:id="@+id/btnA"
        android:layout_width="0dp" android:layout_height="wrap_content"
        android:layout_weight="1" android:text="A" />
    <Button android:id="@+id/btnB"
        android:layout_width="0dp" android:layout_height="wrap_content"
        android:layout_weight="2" android:text="B" />   <!-- 2× wider than A -->
</LinearLayout>`)}
${TIP('In a row (horizontal) the weight splits the width, in a column (vertical) – the height (then layout_height="0dp").')}`),
      ex: [EX(T('Wiersz przycisków z wagami', 'A row of buttons with weights'), X4(X4_ROW(V('Button', { id: 'btnA', w: '0dp', layout_weight: '1', text: 'A' }), V('Button', { id: 'btnB', w: '0dp', layout_weight: '2', text: 'B' }))), { cap: T('B ma wagę 2, więc jest dwa razy szerszy od A.', 'B has weight 2, so it is twice as wide as A.') })],
      tasks: [
        QZ(1, T('Jak ustawić dzieci LinearLayout w jednym wierszu?', 'How do you put LinearLayout children in one row?'), ['android:orientation="horizontal"', 'android:orientation="vertical"', 'android:gravity="row"', 'android:layout_weight="1"'], T('horizontal = wiersz, vertical = kolumna.', 'horizontal = a row, vertical = a column.')),
        QZ(2, T('Przyciski mają wagi 1 i 3 (szerokość 0dp). Jaką część wiersza zajmuje pierwszy?', 'Buttons have weights 1 and 3 (width 0dp). What part of the row does the first take?'), ['1/4', '1/3', '1/2', '3/4'], T('1 / (1 + 3) = 1/4.', '1 / (1 + 3) = 1/4.')),
        QZ(2, T('Dlaczego przy wagach ustawia się layout_width="0dp"?', 'Why is layout_width="0dp" used with weights?'), [T('żeby całą szerokość rozdzieliły wagi, niezależnie od treści', 'so the whole width is split by the weights regardless of content'), T('żeby ukryć widok', 'to hide the view'), T('bo 0dp to match_parent', 'because 0dp is match_parent'), T('to wymóg XML', 'XML requires it')], T('Z wrap_content waga dzieli tylko pozostałe po treści miejsce.', 'With wrap_content the weight splits only the space left after the content.')),
        QZ(3, T('W pionowym LinearLayout chcesz, żeby lista zajęła całą wolną wysokość pod nagłówkiem. Co ustawisz liście?', 'In a vertical LinearLayout you want a list to take all free height below a header. What do you set on the list?'), ['layout_height="0dp" i layout_weight="1"', 'layout_height="wrap_content"', 'layout_width="0dp" i layout_weight="1"', 'gravity="fill"'], T('W kolumnie waga dzieli wysokość.', 'In a column the weight splits the height.')),
        LAY(1, T('Ustaw układowi wiersz orientację poziomą, żeby tvLewy i tvPrawy były obok siebie.', 'Set the row layout to horizontal so tvLewy and tvPrawy are side by side.'), X4(X4_ROW(V('TextView', { id: 'tvLewy', text: '«Lewy|Left»' }), V('TextView', { id: 'tvPrawy', text: '«Prawy|Right»' }), { orientation: '⟦horizontal⟧' })), [['pos', 'tvPrawy', 'rightOf', 'tvLewy']], { start: X4(X4_ROW(V('TextView', { id: 'tvLewy', text: '«Lewy|Left»' }), V('TextView', { id: 'tvPrawy', text: '«Prawy|Right»' }), { orientation: 'vertical' })) }),
        LAY(2, T('Nadaj przyciskom btnA i btnB równe szerokości (0dp i waga 1).', 'Give btnA and btnB equal widths (0dp and weight 1).'), X4(X4_ROW(V('Button', { id: 'btnA', w: '⟦0dp⟧', layout_weight: '⟦1⟧', text: 'A' }), V('Button', { id: 'btnB', w: '⟦0dp⟧', layout_weight: '⟦1⟧', text: '«Długi przycisk B|A long button B»' }))), [['ratio', 'btnA', 'btnB', 1]], { start: X4(X4_ROW(V('Button', { id: 'btnA', text: 'A' }), V('Button', { id: 'btnB', text: '«Długi przycisk B|A long button B»' }))) }),
        LAY(2, T('Ustaw wagi tak, żeby btnB był 2 razy szerszy od btnA.', 'Set the weights so that btnB is twice as wide as btnA.'), X4(X4_ROW(V('Button', { id: 'btnA', w: '0dp', layout_weight: '⟦1⟧', text: 'A' }), V('Button', { id: 'btnB', w: '0dp', layout_weight: '⟦2⟧', text: 'B' }))), [['ratio', 'btnB', 'btnA', 2]], { start: X4(X4_ROW(V('Button', { id: 'btnA', w: '0dp', layout_weight: '1', text: 'A' }), V('Button', { id: 'btnB', w: '0dp', layout_weight: '1', text: 'B' }))) }),
        LAY(3, T('Pod tytułem tvTytul dodaj poziomy LinearLayout z dwoma przyciskami btnOk („OK”) i btnAnuluj („Anuluj”) o równych szerokościach.', 'Under tvTytul add a horizontal LinearLayout with two buttons btnOk (“OK”) and btnAnuluj (“Cancel”) of equal widths.'), X4(COL([V('TextView', { id: 'tvTytul', text: '«Zapisać?|Save?»', textSize: '24sp' }), '⟦' + V('LinearLayout', { w: 'm', orientation: 'horizontal' }, [V('Button', { id: 'btnOk', w: '0dp', layout_weight: '1', text: 'OK' }), V('Button', { id: 'btnAnuluj', w: '0dp', layout_weight: '1', text: '«Anuluj|Cancel»' })]) + '⟧'])),
          [['pos', 'btnOk', 'below', 'tvTytul'], ['pos', 'btnAnuluj', 'rightOf', 'btnOk'], ['ratio', 'btnOk', 'btnAnuluj', 1], ['text', 'btnAnuluj', '«Anuluj|Cancel»']], { start: X4(COL([V('TextView', { id: 'tvTytul', text: '«Zapisać?|Save?»', textSize: '24sp' })])) }),
      ],
    }),
    LES('xml-constraint', T('ConstraintLayout i inne układy', 'ConstraintLayout and other layouts'), {
      theory: T(`<p><b>ConstraintLayout</b> to domyślny układ nowych projektów. Każdy widok ma <b>więzy</b> (constraints) – „przyczepienia” krawędzi do rodzica (<code>parent</code>) albo do innego widoku. Atrybuty mają przestrzeń nazw <code>app:</code>:</p>
${XML(`<Button android:id="@+id/btnOk"
    android:layout_width="wrap_content" android:layout_height="wrap_content"
    android:text="OK"
    app:layout_constraintTop_toBottomOf="@id/tvTytul"
    app:layout_constraintEnd_toEndOf="parent" />`)}
${TABLE(['Więz', 'Znaczenie'], [['<code>Top_toTopOf="parent"</code>', 'góra widoku przy górze rodzica'], ['<code>Top_toBottomOf="@id/x"</code>', 'pod widokiem x'], ['<code>Start_toEndOf="@id/x"</code>', 'na prawo od x (w językach pisanych od lewej)'], ['<code>Start…parent</code> + <code>End…parent</code>', 'wyśrodkowanie w poziomie']])}
<p>Inne układy: <b>FrameLayout</b> (dzieci jedno na drugim – np. obraz z napisem), <b>ScrollView</b> (przewijanie jednego dziecka, gdy treść się nie mieści), <b>RelativeLayout</b> (starszy, położenie względem sąsiadów), <b>TableLayout</b>/<b>GridLayout</b> (tabele).</p>
${KEY('W ConstraintLayout widok potrzebuje co najmniej jednego więzu poziomego i jednego pionowego – inaczej ląduje w lewym górnym rogu.')}`,
      `<p><b>ConstraintLayout</b> is the default layout of new projects. Each view has <b>constraints</b> – “attachments” of its edges to the parent (<code>parent</code>) or another view. The attributes use the <code>app:</code> namespace:</p>
${XML(`<Button android:id="@+id/btnOk"
    android:layout_width="wrap_content" android:layout_height="wrap_content"
    android:text="OK"
    app:layout_constraintTop_toBottomOf="@id/tvTitle"
    app:layout_constraintEnd_toEndOf="parent" />`)}
${TABLE(['Constraint', 'Meaning'], [['<code>Top_toTopOf="parent"</code>', 'the view’s top at the parent’s top'], ['<code>Top_toBottomOf="@id/x"</code>', 'below view x'], ['<code>Start_toEndOf="@id/x"</code>', 'to the right of x (in left-to-right languages)'], ['<code>Start…parent</code> + <code>End…parent</code>', 'centred horizontally']])}
<p>Other layouts: <b>FrameLayout</b> (children stacked – e.g. an image with a caption), <b>ScrollView</b> (scrolls one child when the content does not fit), <b>RelativeLayout</b> (older, positions relative to neighbours), <b>TableLayout</b>/<b>GridLayout</b> (tables).</p>
${KEY('In ConstraintLayout a view needs at least one horizontal and one vertical constraint – otherwise it lands in the top left corner.')}`),
      ex: [EX(T('Przyciski w ConstraintLayout', 'Buttons in ConstraintLayout'), X4(X4_CON), { cap: T('OK jest przy prawej krawędzi, Anuluj na lewo od OK, oba pod tytułem.', 'OK is at the right edge, Cancel left of OK, both below the title.') })],
      tasks: [
        QZ(1, T('Który układ jest domyślny w nowym projekcie Android Studio?', 'Which layout is the default in a new Android Studio project?'), ['ConstraintLayout', 'LinearLayout', 'TableLayout', 'AbsoluteLayout'], T('ConstraintLayout pozwala budować płaskie, wydajne układy.', 'ConstraintLayout allows flat, efficient layouts.')),
        QZ(1, T('Który układ pozwala przewijać treść, która nie mieści się na ekranie?', 'Which layout lets you scroll content that does not fit on the screen?'), ['ScrollView', 'FrameLayout', 'Space', 'GridLayout'], T('ScrollView ma jedno dziecko (np. LinearLayout) i przewija je.', 'ScrollView has one child (e.g. a LinearLayout) and scrolls it.')),
        QZ(2, T('Jak umieścić widok pod tvTytul w ConstraintLayout?', 'How do you place a view below tvTytul in ConstraintLayout?'), ['app:layout_constraintTop_toBottomOf="@id/tvTytul"', 'app:layout_constraintBottom_toTopOf="@id/tvTytul"', 'android:layout_below="tvTytul"', 'android:gravity="bottom"'], T('Górna krawędź widoku przyczepiona do dolnej krawędzi tytułu.', 'The view’s top edge is attached to the title’s bottom edge.')),
        QZ(2, T('Do czego nadaje się FrameLayout?', 'What is FrameLayout good for?'), [T('do nakładania widoków na siebie, np. napis na obrazku', 'stacking views, e.g. a caption on an image'), T('do list', 'lists'), T('do tabel', 'tables'), T('do przewijania', 'scrolling')], T('Dzieci FrameLayout leżą jedno na drugim.', 'FrameLayout children lie on top of each other.')),
        QZ(3, T('Widok w ConstraintLayout ma tylko więz Top_toTopOf="parent". Gdzie się pojawi w poziomie?', 'A view in ConstraintLayout only has Top_toTopOf="parent". Where will it be horizontally?'), [T('przy lewej krawędzi (brak więzu poziomego)', 'at the left edge (no horizontal constraint)'), T('na środku', 'in the centre'), T('przy prawej krawędzi', 'at the right edge'), T('nie pojawi się', 'it will not appear')], T('Android Studio ostrzega o brakującym więzie.', 'Android Studio warns about the missing constraint.')),
        LAY(2, T('Przypnij btnOk do prawej krawędzi rodzica (End_toEndOf="parent").', 'Attach btnOk to the parent’s right edge (End_toEndOf="parent").'), X4(LAYOUT(V('androidx.constraintlayout.widget.ConstraintLayout', { w: 'm', h: 'm' }, [V('TextView', { id: 'tvTytul', w: 'm', text: '«Ustawienia|Settings»', 'app:layout_constraintTop_toTopOf': 'parent' }), V('Button', { id: 'btnOk', text: 'OK', 'app:layout_constraintTop_toBottomOf': 'tvTytul', 'app:layout_constraintEnd_toEndOf': '⟦parent⟧' })]))),
          [['xml', 'Button', { id: 'btnOk', 'app:layout_constraintEnd_toEndOf': 'parent' }], ['pos', 'btnOk', 'below', 'tvTytul']], { start: X4(LAYOUT(V('androidx.constraintlayout.widget.ConstraintLayout', { w: 'm', h: 'm' }, [V('TextView', { id: 'tvTytul', w: 'm', text: '«Ustawienia|Settings»', 'app:layout_constraintTop_toTopOf': 'parent' }), V('Button', { id: 'btnOk', text: 'OK', 'app:layout_constraintTop_toBottomOf': 'tvTytul', 'app:layout_constraintStart_toStartOf': 'parent' })]))) }),
        LAY(3, T('Ustaw btnAnuluj na lewo od btnOk (End_toStartOf) i pod tytułem.', 'Place btnAnuluj to the left of btnOk (End_toStartOf) and below the title.'), X4(X4_CON),
          [['pos', 'btnAnuluj', 'leftOf', 'btnOk'], ['pos', 'btnAnuluj', 'below', 'tvTytul']], { start: X4(LAYOUT(V('androidx.constraintlayout.widget.ConstraintLayout', { w: 'm', h: 'm' }, [
            V('TextView', { id: 'tvTytul', text: '«Ustawienia|Settings»', textSize: '24sp', 'app:layout_constraintTop_toTopOf': 'parent', 'app:layout_constraintStart_toStartOf': 'parent', 'app:layout_constraintEnd_toEndOf': 'parent', layout_marginTop: '24dp' }),
            V('Button', { id: 'btnOk', text: 'OK', 'app:layout_constraintTop_toBottomOf': 'tvTytul', 'app:layout_constraintEnd_toEndOf': 'parent', layout_margin: '16dp' }),
            V('Button', { id: 'btnAnuluj', text: '«Anuluj|Cancel»' })]))) }),
      ],
    }),
    LES('xml-kontrolki', T('Kontrolki w XML: przyciski, pola wyboru, suwaki', 'Controls in XML: buttons, checkboxes, sliders'), {
      theory: T(`<p>Kontrolki deklarujesz w XML razem z ich stanem początkowym, a w kodzie reagujesz na zmiany:</p>
${TABLE(['Kontrolka', 'Ważne atrybuty XML'], [['Button, ImageButton', '<code>text</code>, <code>enabled</code>, <code>src</code> (obraz)'], ['CheckBox, Switch, ToggleButton', '<code>checked="true"</code>, <code>text</code>'], ['RadioGroup + RadioButton', '<code>checkedButton="@id/…"</code>, <code>orientation</code>'], ['SeekBar (suwak)', '<code>max</code>, <code>min</code>, <code>progress</code>'], ['ProgressBar', '<code>style="?android:attr/progressBarStyleHorizontal"</code>, <code>max</code>, <code>progress</code>, <code>indeterminate</code>'], ['RatingBar', '<code>numStars</code>, <code>rating</code>, <code>stepSize</code>'], ['ImageView', '<code>src="@drawable/…"</code>, <code>scaleType</code>, <code>contentDescription</code>']])}
<p>Suwak (SeekBar) zgłasza zmiany do słuchacza <code>OnSeekBarChangeListener</code>, który ma trzy metody:</p>
${SNIP(`sbGlosnosc.setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
    override fun onProgressChanged(sb: SeekBar, progress: Int, fromUser: Boolean) {
        tvGlosnosc.text = progress.toString()
    }
    override fun onStartTrackingTouch(sb: SeekBar) {}
    override fun onStopTrackingTouch(sb: SeekBar) {}
})`, `sbGlosnosc.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
    @Override public void onProgressChanged(SeekBar sb, int progress, boolean fromUser) {
        tvGlosnosc.setText(String.valueOf(progress));
    }
    @Override public void onStartTrackingTouch(SeekBar sb) {}
    @Override public void onStopTrackingTouch(SeekBar sb) {}
});`)}
${TIP('Więcej o obsłudze tych kontrolek w kodzie – w następnym dziale.')}`,
      `<p>You declare controls in XML together with their initial state, and react to changes in code:</p>
${TABLE(['Control', 'Key XML attributes'], [['Button, ImageButton', '<code>text</code>, <code>enabled</code>, <code>src</code> (image)'], ['CheckBox, Switch, ToggleButton', '<code>checked="true"</code>, <code>text</code>'], ['RadioGroup + RadioButton', '<code>checkedButton="@id/…"</code>, <code>orientation</code>'], ['SeekBar (slider)', '<code>max</code>, <code>min</code>, <code>progress</code>'], ['ProgressBar', '<code>style="?android:attr/progressBarStyleHorizontal"</code>, <code>max</code>, <code>progress</code>, <code>indeterminate</code>'], ['RatingBar', '<code>numStars</code>, <code>rating</code>, <code>stepSize</code>'], ['ImageView', '<code>src="@drawable/…"</code>, <code>scaleType</code>, <code>contentDescription</code>']])}
<p>A slider (SeekBar) reports changes to an <code>OnSeekBarChangeListener</code>, which has three methods:</p>
${SNIP(`sbVolume.setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
    override fun onProgressChanged(sb: SeekBar, progress: Int, fromUser: Boolean) {
        tvVolume.text = progress.toString()
    }
    override fun onStartTrackingTouch(sb: SeekBar) {}
    override fun onStopTrackingTouch(sb: SeekBar) {}
})`, `sbVolume.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
    @Override public void onProgressChanged(SeekBar sb, int progress, boolean fromUser) {
        tvVolume.setText(String.valueOf(progress));
    }
    @Override public void onStartTrackingTouch(SeekBar sb) {}
    @Override public void onStopTrackingTouch(SeekBar sb) {}
});`)}
${TIP('More on handling these controls in code – in the next chapter.')}`),
      ex: [EX(T('Suwak i pasek postępu', 'A slider and a progress bar'), X4_SEEK, { cap: T('Przesuń suwak – liczba i pasek postępu zmieniają się razem.', 'Move the slider – the number and the progress bar change together.'), steps: [['seek', 'sbGlosnosc', 80], ['text', 'tvGlosnosc', '80'], ['progress', 'pbPostep', 80]] })],
      tasks: [
        QZ(1, T('Który atrybut ustawia maksymalną wartość suwaka SeekBar?', 'Which attribute sets the maximum value of a SeekBar?'), ['android:max', 'android:progress', 'android:limit', 'android:end'], T('progress to bieżąca wartość, max – największa.', 'progress is the current value, max – the largest.')),
        QZ(1, T('Jak zaznaczyć CheckBox już w XML?', 'How do you check a CheckBox in XML?'), ['android:checked="true"', 'android:selected="yes"', 'android:value="1"', 'android:on="true"'], T('checked ustawia stan początkowy.', 'checked sets the initial state.')),
        QZ(2, T('Ile metod musi mieć słuchacz OnSeekBarChangeListener?', 'How many methods must an OnSeekBarChangeListener have?'), ['3', '1', '2', '4'], T('onProgressChanged, onStartTrackingTouch, onStopTrackingTouch.', 'onProgressChanged, onStartTrackingTouch, onStopTrackingTouch.')),
        QZ(2, T('Który atrybut opisuje obraz ImageView dla osób niewidomych (czytnik ekranu)?', 'Which attribute describes an ImageView for blind users (screen reader)?'), ['android:contentDescription', 'android:hint', 'android:text', 'android:tooltip'], T('contentDescription odczytuje TalkBack – to ważne dla dostępności.', 'TalkBack reads contentDescription – important for accessibility.')),
        OUT(1, T('Co pokaże tvGlosnosc po przesunięciu suwaka na 30?', 'What will tvGlosnosc show after moving the slider to 30?'), X4_SEEK, [['seek', 'sbGlosnosc', 30]], 'tvGlosnosc', ['50', '0', '100'], T('onProgressChanged wpisuje nową wartość suwaka.', 'onProgressChanged writes the new slider value.')),
        FILL(2, T('Uzupełnij metodę słuchacza wywoływaną przy każdej zmianie suwaka.', 'Fill in the listener method called on every slider change.'), APP({ xml: X4_SEEK.kt['activity_main.xml'],
          kt: X4_SEEK.kt['MainActivity.kt'].replace('override fun onProgressChanged', 'override fun __{onProgressChanged}__'), java: X4_SEEK.java['MainActivity.java'].replace('public void onProgressChanged', 'public void __{onProgressChanged}__') }),
          T('onProgressChanged dostaje nową wartość w parametrze progress.', 'onProgressChanged receives the new value in the progress parameter.'), { steps: [['seek', 'sbGlosnosc', 70], ['text', 'tvGlosnosc', '70']] }),
        BUG(2, T('Kliknij linię z błędem: po przesunięciu suwaka pasek postępu się nie zmienia.', 'Click the buggy line: the progress bar does not change after moving the slider.'), X4_SEEK,
          { kt: ['        pbPostep.progress = progress', '        pbPostep.progress = 50'], java: ['        pbPostep.setProgress(progress);', '        pbPostep.setProgress(50);'] }, T('Pasek ma dostać wartość suwaka (progress), a nie stałą 50.', 'The bar must get the slider value (progress), not a fixed 50.'), { steps: [['seek', 'sbGlosnosc', 20], ['progress', 'pbPostep', 20]] }),
        LAY(1, T('Ustaw suwakowi sbGlosnosc maksimum 10 i wartość początkową 5.', 'Set sbGlosnosc to max 10 and initial value 5.'), X4(COL([V('SeekBar', { id: 'sbGlosnosc', w: 'm', max: '⟦10⟧', progress: '⟦5⟧' })])), [['progress', 'sbGlosnosc', 5], ['xml', 'SeekBar', { id: 'sbGlosnosc', max: '10', progress: '5' }]], { start: X4(COL([V('SeekBar', { id: 'sbGlosnosc', w: 'm' })])) }),
        LAY(2, T('Dodaj pod przyciskiem CheckBox cbZgoda z tekstem „Akceptuję regulamin”, domyślnie niezaznaczony.', 'Add a CheckBox cbZgoda with the text “I accept the terms” under the button, unchecked by default.'), X4(COL([V('Button', { id: 'btnOk', text: 'OK' }), '⟦' + V('CheckBox', { id: 'cbZgoda', text: '«Akceptuję regulamin|I accept the terms»' }) + '⟧'])), [['viewType', 'cbZgoda', 'CheckBox'], ['checked', 'cbZgoda', false], ['text', 'cbZgoda', '«Akceptuję regulamin|I accept the terms»'], ['pos', 'cbZgoda', 'below', 'btnOk']], { start: X4(COL([V('Button', { id: 'btnOk', text: 'OK' })])) }),
        LAY(3, T('Zbuduj ekran logowania: tytuł tvTytul, pola etLogin i etHaslo (hasło: textPassword), przycisk btnZaloguj na całą szerokość – w tej kolejności, w kolumnie.', 'Build a sign-in screen: title tvTytul, fields etLogin and etHaslo (password: textPassword), button btnZaloguj full width – in this order, in a column.'), X4(COL(['⟦' + [V('TextView', { id: 'tvTytul', text: '«Logowanie|Sign in»', textSize: '28sp' }), V('EditText', { id: 'etLogin', w: 'm', hint: 'Login' }), V('EditText', { id: 'etHaslo', w: 'm', inputType: 'textPassword' }), V('Button', { id: 'btnZaloguj', w: 'm', text: '«Zaloguj|Sign in»' }), V('TextView', { id: 'tvOpis', w: 'm', text: '' })].join('\n') + '⟧'])),
          [['pos', 'etLogin', 'below', 'tvTytul'], ['pos', 'etHaslo', 'below', 'etLogin'], ['pos', 'btnZaloguj', 'below', 'etHaslo'], ['xml', 'EditText', { id: 'etHaslo', inputType: 'textPassword' }], ['xml', 'Button', { id: 'btnZaloguj', layout_width: 'match_parent' }]], { start: X4(COL([V('TextView', { id: 'tvOpis', w: 'm', text: '' })])) }),
      ],
    }),
  ],
});
