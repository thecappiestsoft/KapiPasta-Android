// Dział 9: Zasoby aplikacji
DICT_ADD({ tvPowitanie: 'tvGreeting', powitanie: 'greeting', wynik_punkty: 'score_points', kolor_akcent: 'accent_color', odstep: 'spacing', ivKosc: 'ivDie', ivKosc1: 'ivDie1', ivKosc2: 'ivDie2', ivKosc3: 'ivDie3', ivKosc4: 'ivDie4', ivKosc5: 'ivDie5', kosc1: 'die1', kosc2: 'die2', kosc3: 'die3', kosc4: 'die4', kosc5: 'die5', kosc6: 'die6', question: 'question', btnRzuc: 'btnRoll', btnReset: 'btnReset', tvWynikLosowania: 'tvRollScore', tvWynikGry: 'tvGameScore', wynikGry: 'gameScore', obrazKosci: 'dieImage', policzPunkty: 'countPoints', rzut: 'roll', kosci: 'dice', liczba: 'number', punkty: 'points', ile: 'count', oczka: 'pips', dni: 'days', tvDzien: 'tvDay', spDni: 'spDays', btnLosuj: 'btnDraw', wartosc: 'value', losuj: 'draw' });
const S9 = (o) => STRINGS(Object.assign({ app_name: 'Kapi' }, o));
const X9_HELLO = COL([V('TextView', { id: 'tvPowitanie', text: '@string/powitanie', textSize: '@dimen/tytul', textColor: '@color/kolor_akcent' }), V('Button', { id: 'btnPlus', text: '@string/dodaj' }), V('TextView', { id: 'tvWynik', text: '' })]);
const F9_VALUES = { 'values/strings.xml': S9({ powitanie: '«Witaj w KapiPaście!|Welcome to KapiPasta!»', dodaj: '«DODAJ PUNKT|ADD A POINT»', wynik_punkty: '«Masz %1$d pkt|You have %1$d pts»' }), 'values/colors.xml': '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="kolor_akcent">#3DDC84</color>\n</resources>', 'values/dimens.xml': '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <dimen name="tytul">26sp</dimen>\n</resources>' };
DICT_ADD({ dodaj: 'add', tytul: 'title' });
const A9_HELLO = APP({ xml: X9_HELLO, files: F9_VALUES,
  kt: KACT({ fields: 'private var punkty = 0', create: `val tvWynik = findViewById<TextView>(R.id.tvWynik)\nfindViewById<Button>(R.id.btnPlus).setOnClickListener {\n    punkty++\n    tvWynik.text = getString(R.string.wynik_punkty, punkty)\n}` }),
  java: JACT({ fields: 'private int punkty = 0;', create: `TextView tvWynik = findViewById(R.id.tvWynik);\nButton btnPlus = findViewById(R.id.btnPlus);\nbtnPlus.setOnClickListener(v -> {\n    punkty++;\n    tvWynik.setText(getString(R.string.wynik_punkty, punkty));\n});` }) });
// gra w kości – wzorowana na arkuszu INF.04 (czerwiec 2024)
const X9_DICE = COL([
  V('TextView', { id: 'tvTytul', w: 'm', text: '«Gra w kości. Autor: 00000000000|Dice game. Author: 00000000000»', textSize: '24sp', textColor: '#FFFFFF', background: '#A52A2A', padding: '8dp' }),
  V('Button', { id: 'btnRzuc', text: '«RZUĆ KOŚĆMI|ROLL THE DICE»', backgroundTint: '#D2691E', layout_gravity: 'center', layout_marginTop: '10dp', layout_marginBottom: '10dp' }),
  V('LinearLayout', { w: 'm', orientation: 'horizontal', background: '#FFFFFF' }, [1, 2, 3, 4, 5].map(i => V('ImageView', { id: 'ivKosc' + i, w: '0dp', h: '60dp', layout_weight: '1', layout_margin: '9dp', src: '@drawable/question' }))),
  V('TextView', { id: 'tvWynikLosowania', text: '«Wynik tego losowania|This roll’s score»: 0', layout_gravity: 'center', layout_marginTop: '10dp', layout_marginBottom: '10dp' }),
  V('TextView', { id: 'tvWynikGry', text: '«Wynik gry|Game score»: 0', layout_gravity: 'center', layout_marginTop: '10dp', layout_marginBottom: '10dp' }),
  V('Button', { id: 'btnReset', text: '«RESETUJ WYNIK|RESET SCORE»', backgroundTint: '#D2691E', layout_gravity: 'center', layout_marginTop: '10dp', layout_marginBottom: '10dp' })], { background: '#F5F5DC' });
const DICE_K = {
  fields: 'private val kosci = mutableListOf<ImageView>()\nprivate var wynikGry = 0',
  create: `kosci.add(findViewById(R.id.ivKosc1))
kosci.add(findViewById(R.id.ivKosc2))
kosci.add(findViewById(R.id.ivKosc3))
kosci.add(findViewById(R.id.ivKosc4))
kosci.add(findViewById(R.id.ivKosc5))
val tvWynikLosowania = findViewById<TextView>(R.id.tvWynikLosowania)
val tvWynikGry = findViewById<TextView>(R.id.tvWynikGry)
findViewById<Button>(R.id.btnRzuc).setOnClickListener {
    val rzut = IntArray(5)
    for (i in 0 until 5) {
        rzut[i] = Random.nextInt(1, 7)
        kosci[i].setImageResource(obrazKosci(rzut[i]))
    }
    val punkty = policzPunkty(rzut)
    wynikGry += punkty
    tvWynikLosowania.text = "«Wynik tego losowania|This roll’s score»: $punkty"
    tvWynikGry.text = "«Wynik gry|Game score»: $wynikGry"
}
findViewById<Button>(R.id.btnReset).setOnClickListener {
    for (k in kosci) k.setImageResource(R.drawable.question)
    wynikGry = 0
    tvWynikLosowania.text = "«Wynik tego losowania|This roll’s score»: 0"
    tvWynikGry.text = "«Wynik gry|Game score»: 0"
}`,
  methods: `private fun obrazKosci(liczba: Int): Int = when (liczba) {
    1 -> R.drawable.kosc1
    2 -> R.drawable.kosc2
    3 -> R.drawable.kosc3
    4 -> R.drawable.kosc4
    5 -> R.drawable.kosc5
    else -> R.drawable.kosc6
}

${DOCK('policzPunkty', '«sumuje oczka kości, które wypadły co najmniej dwa razy|sums the pips of dice that occurred at least twice»', '«rzut – tablica z wynikami 5 kości|rzut – an array with the results of 5 dice»', '«Int – liczba punktów za rzut|Int – the points for the roll»')}
private fun policzPunkty(rzut: IntArray): Int {
    var punkty = 0
    for (oczka in 1..6) {
        var ile = 0
        for (x in rzut) if (x == oczka) ile++
        if (ile >= 2) punkty += oczka * ile
    }
    return punkty
}`,
};
const DICE_J = {
  fields: 'private ImageView[] kosci = new ImageView[5];\nprivate int wynikGry = 0;\nprivate Random random = new Random();',
  create: `kosci[0] = findViewById(R.id.ivKosc1);
kosci[1] = findViewById(R.id.ivKosc2);
kosci[2] = findViewById(R.id.ivKosc3);
kosci[3] = findViewById(R.id.ivKosc4);
kosci[4] = findViewById(R.id.ivKosc5);
TextView tvWynikLosowania = findViewById(R.id.tvWynikLosowania);
TextView tvWynikGry = findViewById(R.id.tvWynikGry);
Button btnRzuc = findViewById(R.id.btnRzuc);
Button btnReset = findViewById(R.id.btnReset);
btnRzuc.setOnClickListener(v -> {
    int[] rzut = new int[5];
    for (int i = 0; i < 5; i++) {
        rzut[i] = random.nextInt(6) + 1;
        kosci[i].setImageResource(obrazKosci(rzut[i]));
    }
    int punkty = policzPunkty(rzut);
    wynikGry += punkty;
    tvWynikLosowania.setText("«Wynik tego losowania|This roll’s score»: " + punkty);
    tvWynikGry.setText("«Wynik gry|Game score»: " + wynikGry);
});
btnReset.setOnClickListener(v -> {
    for (ImageView k : kosci) k.setImageResource(R.drawable.question);
    wynikGry = 0;
    tvWynikLosowania.setText("«Wynik tego losowania|This roll’s score»: 0");
    tvWynikGry.setText("«Wynik gry|Game score»: 0");
});`,
  methods: `private int obrazKosci(int liczba) {
    switch (liczba) {
        case 1: return R.drawable.kosc1;
        case 2: return R.drawable.kosc2;
        case 3: return R.drawable.kosc3;
        case 4: return R.drawable.kosc4;
        case 5: return R.drawable.kosc5;
        default: return R.drawable.kosc6;
    }
}

${DOCK('policzPunkty', '«sumuje oczka kości, które wypadły co najmniej dwa razy|sums the pips of dice that occurred at least twice»', '«rzut – tablica z wynikami 5 kości|rzut – an array with the results of 5 dice»', '«int – liczba punktów za rzut|int – the points for the roll»')}
private int policzPunkty(int[] rzut) {
    int punkty = 0;
    for (int oczka = 1; oczka <= 6; oczka++) {
        int ile = 0;
        for (int x : rzut) if (x == oczka) ile++;
        if (ile >= 2) punkty += oczka * ile;
    }
    return punkty;
}`,
};
const A9_DICE = (k, j) => APP({ xml: X9_DICE, files: DICE_FILES(), kt: KACT(Object.assign({}, DICE_K, k || {})), java: JACT(Object.assign({}, DICE_J, j || {})) });
// pomocnicza: punkty dla podanego rzutu (do zadań z logiki)
const PTS = (arrK, arrJ) => CON(`println(policzPunkty(${arrK}))`, `System.out.println(policzPunkty(${arrJ}));`, { km: DICE_K.methods.split('\n\n').slice(1).join('\n\n'), jm: DICE_J.methods.split('\n\n').slice(1).join('\n\n') });
CH({
  id: 'zasoby', icon: { neutral: '🎨', robot: '🎨', mechanik: '🎨', profesor: '🎨' },
  name: { neutral: T('Zasoby aplikacji', 'App resources'), robot: T('Magazyn części robota: zasoby', 'The robot’s parts store: resources'), mechanik: T('Półki z częściami: zasoby', 'Shelves of parts: resources'), profesor: T('Zasoby: teksty, kolory, obrazy', 'Resources: texts, colours, images') },
  topic: T('folder res, strings.xml i formatowanie, colors.xml, dimens.xml, string-array, drawable i mipmap, ImageView i setImageResource, gra w kości (arkusz INF.04)', 'the res folder, strings.xml and formatting, colors.xml, dimens.xml, string-array, drawable and mipmap, ImageView and setImageResource, the dice game (INF.04 sheet)'),
  ek: ['2.4', '2.6', '2.7', '2.10'],
  lessons: [
    LES('zs-wartosci', T('Teksty, kolory i wymiary', 'Strings, colours and dimensions'), {
      theory: T(`<p><b>Zasoby</b> (resources) to wszystko poza kodem: teksty, kolory, wymiary, obrazy, układy. Leżą w folderze <code>res</code>, a każdy dostaje identyfikator w klasie <code>R</code>:</p>
${TABLE(['Plik', 'Przykład', 'W XML', 'W kodzie'], [['res/values/strings.xml', '&lt;string name="powitanie"&gt;Witaj&lt;/string&gt;', '@string/powitanie', 'getString(R.string.powitanie)'], ['res/values/colors.xml', '&lt;color name="kolor_akcent"&gt;#3DDC84&lt;/color&gt;', '@color/kolor_akcent', KJ('getColor(R.color.kolor_akcent)', 'ContextCompat.getColor(this, R.color.kolor_akcent)')], ['res/values/dimens.xml', '&lt;dimen name="tytul"&gt;26sp&lt;/dimen&gt;', '@dimen/tytul', 'resources.getDimension(…)'], ['res/values/strings.xml', '&lt;string-array name="dni"&gt;&lt;item&gt;Pn&lt;/item&gt;…', '@array/dni', KJ('resources.getStringArray(R.array.dni)', 'getResources().getStringArray(R.array.dni)')]])}
<p>Teksty z miejscami na wartości formatujesz jak <code>String.format</code>: <code>%1$d</code> – pierwsza liczba, <code>%2$s</code> – drugi napis:</p>
${XML('<string name="wynik_punkty">Masz %1$d pkt</string>')}
${SNIP('tvWynik.text = getString(R.string.wynik_punkty, punkty)     // „Masz 3 pkt”', 'tvWynik.setText(getString(R.string.wynik_punkty, punkty));  // „Masz 3 pkt”')}
${KEY('Teksty w strings.xml łatwo przetłumaczyć (dział Lokalizowanie) i poprawić w jednym miejscu. Android Studio podkreśla teksty wpisane na sztywno w XML (Hardcoded string).')}
${EXAM('Na egzaminie możesz wpisać napisy bezpośrednio w XML – liczy się efekt na ekranie. Ale nazwy zasobów i identyfikatory powinny być znaczące (<code>btnRzuc</code>, a nie <code>button2</code>).')}`,
      `<p><b>Resources</b> are everything except code: texts, colours, dimensions, images, layouts. They live in the <code>res</code> folder and each gets an id in the <code>R</code> class:</p>
${TABLE(['File', 'Example', 'In XML', 'In code'], [['res/values/strings.xml', '&lt;string name="greeting"&gt;Welcome&lt;/string&gt;', '@string/greeting', 'getString(R.string.greeting)'], ['res/values/colors.xml', '&lt;color name="accent_color"&gt;#3DDC84&lt;/color&gt;', '@color/accent_color', KJ('getColor(R.color.accent_color)', 'ContextCompat.getColor(this, R.color.accent_color)')], ['res/values/dimens.xml', '&lt;dimen name="title"&gt;26sp&lt;/dimen&gt;', '@dimen/title', 'resources.getDimension(…)'], ['res/values/strings.xml', '&lt;string-array name="days"&gt;&lt;item&gt;Mon&lt;/item&gt;…', '@array/days', KJ('resources.getStringArray(R.array.days)', 'getResources().getStringArray(R.array.days)')]])}
<p>Texts with placeholders are formatted like <code>String.format</code>: <code>%1$d</code> – the first number, <code>%2$s</code> – the second string:</p>
${XML('<string name="score_points">You have %1$d pts</string>')}
${SNIP('tvResult.text = getString(R.string.score_points, points)     // “You have 3 pts”', 'tvResult.setText(getString(R.string.score_points, points));  // “You have 3 pts”')}
${KEY('Texts in strings.xml are easy to translate (the Localisation chapter) and to fix in one place. Android Studio underlines texts hard-coded in XML (Hardcoded string).')}
${EXAM('At the exam you may type texts directly into XML – what counts is the screen. But resource names and ids should be meaningful (<code>btnRoll</code>, not <code>button2</code>).')}`),
      ex: [EX(T('Teksty, kolor i rozmiar z zasobów', 'Texts, colour and size from resources'), A9_HELLO, { cap: T('Otwórz pliki strings.xml, colors.xml i dimens.xml.', 'Open strings.xml, colors.xml and dimens.xml.'), steps: [['click', 'btnPlus'], ['text', 'tvWynik', '«Masz 1 pkt|You have 1 pts»']] })],
      tasks: [
        QZ(1, T('W którym pliku trzymasz teksty aplikacji?', 'Which file holds the app’s texts?'), ['res/values/strings.xml', 'res/layout/activity_main.xml', 'AndroidManifest.xml', 'build.gradle'], T('strings.xml w res/values.', 'strings.xml in res/values.')),
        QZ(1, T('Jak odwołasz się w XML do tekstu o nazwie powitanie?', 'How do you refer to the string named greeting in XML?'), ['@string/powitanie', 'R.string.powitanie', '$powitanie', '@text/powitanie'], T('W XML: @typ/nazwa, w kodzie: R.typ.nazwa.', 'In XML: @type/name, in code: R.type.name.')),
        QZ(2, T('Co wstawi %1$d w tekście zasobu?', 'What does %1$d insert in a resource string?'), [T('pierwszy argument jako liczbę całkowitą', 'the first argument as an integer'), T('procent', 'a percent sign'), T('datę', 'a date'), T('nic', 'nothing')], T('%2$s – drugi argument jako napis.', '%2$s – the second argument as a string.')),
        QZ(2, T('Gdzie zdefiniujesz listę dni tygodnia do Spinnera?', 'Where do you define a list of weekdays for a Spinner?'), [T('jako string-array w strings.xml', 'as a string-array in strings.xml'), T('w colors.xml', 'in colors.xml'), T('w manifeście', 'in the manifest'), T('w Gradle', 'in Gradle')], T('android:entries="@array/dni".', 'android:entries="@array/days".')),
        QZ(3, T('Dlaczego warto trzymać teksty w strings.xml, a nie w kodzie?', 'Why keep texts in strings.xml rather than in code?'), [T('łatwe tłumaczenie i zmiana w jednym miejscu', 'easy translation and changing in one place'), T('aplikacja działa szybciej', 'the app runs faster'), T('tak wymaga kompilator', 'the compiler requires it'), T('teksty w kodzie są zakazane', 'texts in code are forbidden')], T('Folder values-en może mieć angielskie wersje tych samych nazw.', 'A values-en folder can have English versions of the same names.')),
        OUT(1, T('Co pokaże tvWynik po trzech kliknięciach?', 'What does tvWynik show after three clicks?'), A9_HELLO, [['click', 'btnPlus'], ['click', 'btnPlus'], ['click', 'btnPlus']], 'tvWynik', ['«Masz %1$d pkt|You have %1$d pts»', '«Masz 1 pkt|You have 1 pts»', '3'], T('%1$d zamienia się na wartość punkty.', '%1$d becomes the value of punkty.')),
        OUT(1, T('Jaki tekst ma tvPowitanie?', 'What text does tvPowitanie have?'), A9_HELLO, [], 'tvPowitanie', ['@string/powitanie', 'powitanie', 'app_name'], T('@string/powitanie zostaje zastąpione treścią z strings.xml.', '@string/powitanie is replaced by the text from strings.xml.')),
        FILL(1, T('Uzupełnij odwołanie do tekstu przycisku.', 'Fill in the reference to the button text.'), APP({ xml: X9_HELLO.replace('android:text="@string/dodaj"', 'android:text="@__{string}__/dodaj"'), files: F9_VALUES, kt: KACT({}), java: JACT({}) }),
          T('Teksty: @string/…, kolory: @color/…', 'Texts: @string/…, colours: @color/…'), { steps: [['text', 'btnPlus', '«DODAJ PUNKT|ADD A POINT»']] }),
        FILL(2, T('Uzupełnij metodę pobierającą tekst z zasobów.', 'Fill in the method reading a string resource.'), APP({ xml: X9_HELLO, files: F9_VALUES, kt: A9_HELLO.kt['MainActivity.kt'].replace('getString(R.string', '__{getString}__(R.string'), java: A9_HELLO.java['MainActivity.java'].replace('getString(R.string', '__{getString}__(R.string') }),
          T('getString(id, argumenty…) formatuje tekst.', 'getString(id, args…) formats the text.'), { steps: [['click', 'btnPlus'], ['text', 'tvWynik', '«Masz 1 pkt|You have 1 pts»']] }),
        BUG(2, T('Kliknij linię z błędem: zamiast liczby punktów pojawia się długi numer.', 'Click the buggy line: a long number appears instead of the points.'), A9_HELLO,
          { kt: ['    tvWynik.text = getString(R.string.wynik_punkty, punkty)', '    tvWynik.text = R.string.wynik_punkty.toString()'], java: ['    tvWynik.setText(getString(R.string.wynik_punkty, punkty));', '    tvWynik.setText(String.valueOf(R.string.wynik_punkty));'] }, T('R.string.… to tylko identyfikator (liczba). Tekst daje getString.', 'R.string.… is only an id (a number). getString returns the text.'), { steps: [['click', 'btnPlus'], ['text', 'tvWynik', '«Masz 1 pkt|You have 1 pts»']] }),
        LAY(2, T('Ustaw tytułowi tvPowitanie kolor z zasobu kolor_akcent (@color/…).', 'Set tvPowitanie’s colour from the kolor_akcent resource (@color/…).'), APP({ xml: X9_HELLO.replace('android:textColor="@color/kolor_akcent"', 'android:textColor="⟦@color/kolor_akcent⟧"'), files: F9_VALUES, kt: KACT({}), java: JACT({}) }),
          [['xml', 'TextView', { id: 'tvPowitanie', textColor: '@color/kolor_akcent' }]], { start: APP({ xml: X9_HELLO.replace(/\n\s*android:textColor="@color\/kolor_akcent"/, ''), files: F9_VALUES, kt: KACT({}), java: JACT({}) }) }),
        CODE(3, T('Dopisz w strings.xml tekst wynik_dzien = „Dziś jest %1$s” i ustaw go w tvWynik z argumentem „poniedziałek”.', 'Add wynik_dzien = “Today is %1$s” to strings.xml and set it in tvWynik with the argument “Monday”.'), APP({ xml: X9_HELLO, files: Object.assign({}, F9_VALUES, { 'values/strings.xml': S9({ powitanie: 'Kapi', dodaj: '+1', wynik_punkty: '%1$d', wynik_dzien: '⟦«Dziś jest %1$s|Today is %1$s»⟧' }) }),
          kt: KACT({ create: '⟦findViewById<TextView>(R.id.tvWynik).text = getString(R.string.wynik_dzien, "«poniedziałek|Monday»")⟧' }), java: JACT({ create: '⟦TextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText(getString(R.string.wynik_dzien, "«poniedziałek|Monday»"));⟧' }) }),
          [['text', 'tvWynik', '«Dziś jest poniedziałek|Today is Monday»']], { file: 'MainActivity.kt' }),
      ],
    }),
    LES('zs-obrazy', T('Obrazy: drawable i ImageView', 'Images: drawable and ImageView'), {
      theory: T(`<p>Obrazy umieszczasz w <code>res/drawable</code> (PNG, JPG albo wektorowe XML), a ikonę aplikacji w <code>res/mipmap</code>. Nazwy plików: <b>małe litery, cyfry i _</b> (np. <code>kosc1.png</code>, nie <code>Kość 1.PNG</code>).</p>
${XML(`<ImageView
    android:id="@+id/ivKosc"
    android:layout_width="0dp"
    android:layout_height="60dp"
    android:layout_weight="1"
    android:src="@drawable/question"
    android:contentDescription="kość" />`)}
<p>Obraz zmieniasz w kodzie metodą <code>setImageResource</code>:</p>
${SNIP('ivKosc.setImageResource(R.drawable.kosc6)', 'ivKosc.setImageResource(R.drawable.kosc6);')}
${TABLE(['scaleType', 'Efekt'], [['fitCenter (domyślny)', 'cały obraz widoczny, proporcje zachowane'], ['centerCrop', 'wypełnia widok, przycina brzegi'], ['fitXY', 'rozciąga do rozmiaru widoku (zniekształca)']])}
${EXAM('W arkuszu dostajesz obrazy w archiwum (np. <code>pliki1.zip</code> z hasłem). Skopiuj je do <code>app/src/main/res/drawable</code> (w Android Studio: przeciągnij do folderu drawable). Wymaganie typu „obrazy w całości widoczne, nie stykają się, wypełniają szerokość” to: waga 1 + szerokość 0dp + margines.')}`,
      `<p>Images go into <code>res/drawable</code> (PNG, JPG or vector XML), and the app icon into <code>res/mipmap</code>. File names: <b>lowercase letters, digits and _</b> (e.g. <code>die1.png</code>, not <code>Die 1.PNG</code>).</p>
${XML(`<ImageView
    android:id="@+id/ivDie"
    android:layout_width="0dp"
    android:layout_height="60dp"
    android:layout_weight="1"
    android:src="@drawable/question"
    android:contentDescription="die" />`)}
<p>You change the image in code with <code>setImageResource</code>:</p>
${SNIP('ivDie.setImageResource(R.drawable.die6)', 'ivDie.setImageResource(R.drawable.die6);')}
${TABLE(['scaleType', 'Effect'], [['fitCenter (default)', 'the whole image visible, proportions kept'], ['centerCrop', 'fills the view, crops the edges'], ['fitXY', 'stretches to the view size (distorts)']])}
${EXAM('In the exam sheet you get images in an archive (e.g. a password-protected <code>pliki1.zip</code>). Copy them to <code>app/src/main/res/drawable</code> (in Android Studio: drag them onto the drawable folder). A requirement like “images fully visible, not touching, filling the width” means: weight 1 + width 0dp + a margin.')}`),
      tasks: [
        QZ(1, T('W którym folderze umieszczasz obrazy używane w aplikacji?', 'Which folder holds the images used by the app?'), ['res/drawable', 'res/layout', 'res/values', 'java'], T('Ikona aplikacji – mipmap.', 'The app icon – mipmap.')),
        QZ(1, T('Która nazwa pliku obrazu jest poprawna w Androidzie?', 'Which image file name is valid in Android?'), ['kosc_1.png', 'Kość 1.png', 'kosc-1.png', '1kosc.PNG'], T('Tylko małe litery, cyfry i podkreślnik, na początku litera.', 'Only lowercase letters, digits and underscores, starting with a letter.')),
        QZ(2, T('Którą metodą zmienisz obraz ImageView w kodzie?', 'Which method changes an ImageView image in code?'), ['setImageResource(R.drawable.kosc6)', 'setText("kosc6")', 'setBackgroundText(kosc6)', 'setSrc("@drawable/kosc6")'], T('Argumentem jest identyfikator zasobu.', 'The argument is the resource id.')),
        QZ(2, T('Który atrybut opisuje obraz dla czytnika ekranu?', 'Which attribute describes an image for a screen reader?'), ['android:contentDescription', 'android:hint', 'android:alt', 'android:label'], T('Ważne dla dostępności (TalkBack).', 'Important for accessibility (TalkBack).')),
        QZ(3, T('Który scaleType wypełni cały ImageView, przycinając brzegi obrazu?', 'Which scaleType fills the whole ImageView by cropping the edges?'), ['centerCrop', 'fitCenter', 'fitXY', 'center'], T('fitXY też wypełnia, ale zniekształca.', 'fitXY also fills, but distorts.')),
        OUT(1, T('Jaki obraz pokazuje ivKosc1 tuż po uruchomieniu gry w kości?', 'Which image does ivKosc1 show right after starting the dice game?'), A9_DICE(), [], 'img:ivKosc1', ['kosc1', 'kosc6', 'ic_launcher'], T('android:src="@drawable/question" w XML.', 'android:src="@drawable/question" in XML.')),
        FILL(2, T('Uzupełnij metodę ustawiającą obraz kości po resecie.', 'Fill in the method setting the die image after reset.'), A9_DICE({ create: DICE_K.create.replace('for (k in kosci) k.setImageResource(R.drawable.question)', 'for (k in kosci) k.__{setImageResource}__(R.drawable.question)') }, { create: DICE_J.create.replace('for (ImageView k : kosci) k.setImageResource(R.drawable.question);', 'for (ImageView k : kosci) k.__{setImageResource}__(R.drawable.question);') }),
          T('setImageResource przyjmuje R.drawable.…', 'setImageResource takes R.drawable.…'), { steps: [['click', 'btnRzuc'], ['click', 'btnReset'], ['image', 'ivKosc3', 'question']] }),
        BUG(2, T('Kliknij linię z błędem: po wyrzuceniu szóstki kość pokazuje piątkę.', 'Click the buggy line: rolling a six shows a five.'), A9_DICE(),
          { kt: ['    else -> R.drawable.kosc6', '    else -> R.drawable.kosc5'], java: ['        default: return R.drawable.kosc6;', '        default: return R.drawable.kosc5;'] }, T('Dla 6 (gałąź else/default) potrzebny jest obraz kosc6.', 'For 6 (the else/default branch) the kosc6 image is needed.'), { steps: [['seed', 4], ['click', 'btnRzuc'], ['image', 'ivKosc2', 'kosc2'], ['image', 'ivKosc1', 'kosc6']] }),
        LAY(1, T('Ustaw obrazowi ivKosc1 obraz początkowy @drawable/question.', 'Set ivKosc1’s initial image to @drawable/question.'), APP({ xml: COL([V('ImageView', { id: 'ivKosc1', w: '60dp', h: '60dp', src: '⟦@drawable/question⟧' })]), files: DICE_FILES(), kt: KACT({}), java: JACT({}) }),
          [['image', 'ivKosc1', 'question']], { start: APP({ xml: COL([V('ImageView', { id: 'ivKosc1', w: '60dp', h: '60dp' })]), files: DICE_FILES(), kt: KACT({}), java: JACT({}) }) }),
        CODE(2, T('Po kliknięciu btnRzuc ustaw na ivKosc1 obraz kosc6.', 'When btnRzuc is clicked, set ivKosc1 to the kosc6 image.'), APP({ xml: COL([V('ImageView', { id: 'ivKosc1', w: '60dp', h: '60dp', src: '@drawable/question' }), V('Button', { id: 'btnRzuc', text: '«RZUĆ|ROLL»' })]), files: DICE_FILES(),
          kt: KACT({ create: 'val ivKosc1 = findViewById<ImageView>(R.id.ivKosc1)\nfindViewById<Button>(R.id.btnRzuc).setOnClickListener {\n⟦    ivKosc1.setImageResource(R.drawable.kosc6)⟧\n}' }), java: JACT({ create: 'ImageView ivKosc1 = findViewById(R.id.ivKosc1);\nButton btnRzuc = findViewById(R.id.btnRzuc);\nbtnRzuc.setOnClickListener(v -> {\n⟦    ivKosc1.setImageResource(R.drawable.kosc6);⟧\n});' }) }),
          [['image', 'ivKosc1', 'question'], ['click', 'btnRzuc'], ['image', 'ivKosc1', 'kosc6']]),
        CODE(3, T('Dokończ metodę obrazKosci(liczba), która zwraca R.drawable.kosc1 … kosc6 dla liczb 1–6 (dla innych – question). Przycisk pokaże kolejno 1, 2, … 6.', 'Finish obrazKosci(liczba) returning R.drawable.kosc1 … kosc6 for 1–6 (question otherwise). The button shows 1, 2, … 6 in turn.'), APP({ xml: COL([V('ImageView', { id: 'ivKosc1', w: '60dp', h: '60dp', src: '@drawable/question' }), V('Button', { id: 'btnRzuc', text: '+1' })]), files: DICE_FILES(),
          kt: KACT({ fields: 'private var liczba = 0', create: 'val ivKosc1 = findViewById<ImageView>(R.id.ivKosc1)\nfindViewById<Button>(R.id.btnRzuc).setOnClickListener {\n    liczba++\n    ivKosc1.setImageResource(obrazKosci(liczba))\n}', methods: 'private fun obrazKosci(liczba: Int): Int {\n⟦    return when (liczba) {\n        1 -> R.drawable.kosc1\n        2 -> R.drawable.kosc2\n        3 -> R.drawable.kosc3\n        4 -> R.drawable.kosc4\n        5 -> R.drawable.kosc5\n        6 -> R.drawable.kosc6\n        else -> R.drawable.question\n    }⟧\n}' }),
          java: JACT({ fields: 'private int liczba = 0;', create: 'ImageView ivKosc1 = findViewById(R.id.ivKosc1);\nButton btnRzuc = findViewById(R.id.btnRzuc);\nbtnRzuc.setOnClickListener(v -> {\n    liczba++;\n    ivKosc1.setImageResource(obrazKosci(liczba));\n});', methods: 'private int obrazKosci(int liczba) {\n⟦    switch (liczba) {\n        case 1: return R.drawable.kosc1;\n        case 2: return R.drawable.kosc2;\n        case 3: return R.drawable.kosc3;\n        case 4: return R.drawable.kosc4;\n        case 5: return R.drawable.kosc5;\n        case 6: return R.drawable.kosc6;\n        default: return R.drawable.question;\n    }⟧\n}' }) }),
          [['click', 'btnRzuc'], ['image', 'ivKosc1', 'kosc1'], ['click', 'btnRzuc'], ['click', 'btnRzuc'], ['image', 'ivKosc1', 'kosc3'], ['click', 'btnRzuc'], ['click', 'btnRzuc'], ['click', 'btnRzuc'], ['image', 'ivKosc1', 'kosc6'], ['click', 'btnRzuc'], ['image', 'ivKosc1', 'question']]),
      ],
    }),
    LES('zs-kosci', T('Arkusz INF.04: gra w kości', 'INF.04 sheet: the dice game'), {
      theory: T(`<p>Ta lekcja odtwarza aplikację mobilną z arkusza INF.04 (czerwiec 2024): <b>gra w kości</b>. Wymagania:</p>
<ul><li>tytuł „Gra w kości. Autor: …” – biały tekst na tle #A52A2A, największa czcionka, cała szerokość;</li>
<li>przycisk „RZUĆ KOŚĆMI” (#D2691E), pod nim <b>5 obrazów kości</b> w poziomym układzie na białym tle – początkowo <code>question</code>, w całości widoczne, nie stykają się, wypełniają szerokość (wysokość 60, marginesy 9);</li>
<li>napisy „Wynik tego losowania: 0” i „Wynik gry: 0”, przycisk „RESETUJ WYNIK”; tło układu #F5F5DC, kontrolki wyśrodkowane, marginesy 10;</li>
<li><b>RZUĆ KOŚĆMI</b> losuje 5 liczb 1–6 i pokazuje je obrazami; punkty za rzut to <b>suma oczek, które wypadły co najmniej dwa razy</b> (np. 2, 2, 3, 5, 5 → 14); wynik gry rośnie o te punkty;</li>
<li><b>RESETUJ WYNIK</b> – wszystkie kości wracają do <code>question</code>, oba wyniki = 0.</li></ul>
${SNIP(`val rzut = IntArray(5)
for (i in 0 until 5) {
    rzut[i] = Random.nextInt(1, 7)                 // 1..6
    kosci[i].setImageResource(obrazKosci(rzut[i]))
}`, `int[] rzut = new int[5];
for (int i = 0; i < 5; i++) {
    rzut[i] = random.nextInt(6) + 1;               // 1..6 (Random random = new Random();)
    kosci[i].setImageResource(obrazKosci(rzut[i]));
}`)}
${EXAM('Punktowane są osobno: wygląd (każdy element), losowanie i obrazy, liczenie punktów, sumowanie wyniku gry, reset, czytelność kodu i zrzuty mobile1–mobile3 (stan początkowy, po rzucie, po resecie). Funkcję liczącą punkty opisz komentarzem dokumentującym.')}`,
      `<p>This lesson rebuilds the mobile app from the INF.04 sheet (June 2024): the <b>dice game</b>. Requirements:</p>
<ul><li>the title “Dice game. Author: …” – white text on #A52A2A, the largest font, full width;</li>
<li>a “ROLL THE DICE” button (#D2691E), under it <b>5 die images</b> in a horizontal layout on white – initially <code>question</code>, fully visible, not touching, filling the width (height 60, margins 9);</li>
<li>labels “This roll’s score: 0” and “Game score: 0”, a “RESET SCORE” button; layout background #F5F5DC, controls centred, margins 10;</li>
<li><b>ROLL</b> draws 5 numbers 1–6 and shows them as images; the roll score is <b>the sum of pips that occurred at least twice</b> (e.g. 2, 2, 3, 5, 5 → 14); the game score grows by it;</li>
<li><b>RESET</b> – all dice return to <code>question</code>, both scores = 0.</li></ul>
${SNIP(`val roll = IntArray(5)
for (i in 0 until 5) {
    roll[i] = Random.nextInt(1, 7)                 // 1..6
    dice[i].setImageResource(dieImage(roll[i]))
}`, `int[] roll = new int[5];
for (int i = 0; i < 5; i++) {
    roll[i] = random.nextInt(6) + 1;               // 1..6 (Random random = new Random();)
    dice[i].setImageResource(dieImage(roll[i]));
}`)}
${EXAM('Points are awarded separately for: the look (each element), drawing and images, scoring, summing the game score, reset, code readability and screenshots mobile1–mobile3 (start, after a roll, after reset). Describe the scoring function with a documentation comment.')}`),
      ex: [EX(T('Gra w kości', 'The dice game'), A9_DICE(), { cap: T('Pełne rozwiązanie w stylu arkusza. Kliknij RZUĆ KOŚĆMI kilka razy, potem RESETUJ.', 'A full exam-style solution. Click ROLL a few times, then RESET.'), steps: [['click', 'btnRzuc'], ['click', 'btnReset'], ['text', 'tvWynikGry', '«Wynik gry|Game score»: 0']] })],
      tasks: [
        QZ(1, KJ(T('Które wywołanie losuje liczbę od 1 do 6?', 'Which call draws a number from 1 to 6?'), T('Które wywołanie losuje liczbę od 1 do 6 (Random random = new Random())?', 'Which call draws a number from 1 to 6 (Random random = new Random())?')), [KJ('Random.nextInt(1, 7)', 'random.nextInt(6) + 1'), KJ('Random.nextInt(1, 6)', 'random.nextInt(6)'), KJ('Random.nextInt(6)', 'random.nextInt(7)'), KJ('Random.nextInt(0, 6)', 'random.nextInt(1, 6)')], T('Górna granica nie jest losowana.', 'The upper bound is never drawn.')),
        QZ(2, T('Ile punktów daje rzut 4, 4, 4, 1, 6?', 'How many points does the roll 4, 4, 4, 1, 6 give?'), ['12', '4', '19', '0'], T('Tylko czwórka wypadła ≥ 2 razy: 4 · 3 = 12.', 'Only four occurred ≥ 2 times: 4 · 3 = 12.')),
        QZ(2, T('Jak spełnić wymaganie „5 obrazów wypełnia całą szerokość i się nie styka”?', 'How do you meet “5 images fill the whole width and do not touch”?'), [T('width 0dp, layout_weight 1 i margines dla każdego ImageView', 'width 0dp, layout_weight 1 and a margin on each ImageView'), T('width match_parent dla każdego', 'width match_parent on each'), T('scaleType fitXY', 'scaleType fitXY'), T('padding układu 0', 'layout padding 0')], T('Wagi dzielą szerokość po równo, margines rozdziela obrazy.', 'Weights split the width evenly, the margin separates the images.')),
        OUT(1, T('Co wypisze kod (punkty dla rzutu 2, 2, 3, 5, 5)?', 'What does the code print (points for the roll 2, 2, 3, 5, 5)?'), PTS('intArrayOf(2, 2, 3, 5, 5)', 'new int[]{2, 2, 3, 5, 5}'), [], 'log', ['17', '7', '0'], T('2 + 2 + 5 + 5 = 14 (trójka wypadła raz).', '2 + 2 + 5 + 5 = 14 (three occurred once).')),
        OUT(2, T('Co wypisze kod (rzut 6, 1, 6, 1, 6)?', 'What does the code print (roll 6, 1, 6, 1, 6)?'), PTS('intArrayOf(6, 1, 6, 1, 6)', 'new int[]{6, 1, 6, 1, 6}'), [], 'log', ['18', '2', '7'], T('Szóstki: 18, jedynki: 2 → 20.', 'Sixes: 18, ones: 2 → 20.')),
        OUT(2, T('Co wypisze kod (rzut 1, 2, 3, 4, 5)?', 'What does the code print (roll 1, 2, 3, 4, 5)?'), PTS('intArrayOf(1, 2, 3, 4, 5)', 'new int[]{1, 2, 3, 4, 5}'), [], 'log', ['15', '5', '1'], T('Żadna liczba nie powtórzyła się – 0 punktów.', 'No number repeated – 0 points.')),
        OUT(3, T('Co pokaże tvWynikGry po: RZUĆ, RZUĆ, RESETUJ, RZUĆ? (ziarno losowania jest stałe – sprawdź, co wypadło, w emulatorze)', 'What does tvWynikGry show after: ROLL, ROLL, RESET, ROLL? (the random seed is fixed – check the dice in the emulator)'), A9_DICE(), [['seed', 2024], ['click', 'btnRzuc'], ['click', 'btnRzuc'], ['click', 'btnReset'], ['click', 'btnRzuc']], 'tvWynikGry', ['«Wynik gry|Game score»: 0', '«Wynik gry|Game score»: 99', '«Wynik gry|Game score»: -1'], T('Po resecie liczy się tylko ostatni rzut – wynik gry równa się wynikowi tego losowania.', 'After the reset only the last roll counts – the game score equals this roll’s score.')),
        FILL(2, T('Uzupełnij warunek: liczą się oczka, które wypadły co najmniej dwa razy.', 'Fill in the condition: pips that occurred at least twice count.'), APP({ xml: CON_XML, kt: KACT({ create: 'println(policzPunkty(intArrayOf(3, 3, 3, 2, 4)))', methods: DICE_K.methods.split('\n\n').slice(1).join('\n\n').replace('if (ile >= 2)', 'if (ile __{>=}__ 2)') }), java: JACT({ create: 'System.out.println(policzPunkty(new int[]{3, 3, 3, 2, 4}));', methods: DICE_J.methods.split('\n\n').slice(1).join('\n\n').replace('if (ile >= 2)', 'if (ile __{>=}__ 2)') }) }),
          T('„Co najmniej dwa” to ≥ 2, czyli >= 2 (albo > 1).', '“At least two” is ≥ 2, i.e. >= 2 (or > 1).'), { steps: [['logIs', '9']] }),
        BUG(3, T('Kliknij linię z błędem: wynik gry nie rośnie – pokazuje zawsze wynik ostatniego rzutu.', 'Click the buggy line: the game score does not grow – it always shows the last roll.'), A9_DICE(),
          { kt: ['    wynikGry += punkty', '    wynikGry = punkty'], java: ['    wynikGry += punkty;', '    wynikGry = punkty;'] }, T('Wynik gry ma się sumować: +=.', 'The game score must accumulate: +=.'), { steps: [['seed', 11], ['click', 'btnRzuc'], ['text', 'tvWynikLosowania', '«Wynik tego losowania|This roll’s score»: 16'], ['click', 'btnRzuc'], ['text', 'tvWynikGry', '«Wynik gry|Game score»: 28']] }),
        CODE(2, T('Napisz funkcję policzPunkty(rzut): suma oczek, które wypadły co najmniej dwa razy. Aktywność wypisze wynik dla 2, 2, 3, 5, 5 oraz 6, 6, 6, 6, 1.', 'Write policzPunkty(rzut): the sum of pips that occurred at least twice. The activity prints the result for 2, 2, 3, 5, 5 and 6, 6, 6, 6, 1.'), APP({ xml: CON_XML,
          kt: KACT({ create: 'println(policzPunkty(intArrayOf(2, 2, 3, 5, 5)))\nprintln(policzPunkty(intArrayOf(6, 6, 6, 6, 1)))', methods: 'private fun policzPunkty(rzut: IntArray): Int {\n⟦    var punkty = 0\n    for (oczka in 1..6) {\n        var ile = 0\n        for (x in rzut) if (x == oczka) ile++\n        if (ile >= 2) punkty += oczka * ile\n    }\n    return punkty⟧\n}' }),
          java: JACT({ create: 'System.out.println(policzPunkty(new int[]{2, 2, 3, 5, 5}));\nSystem.out.println(policzPunkty(new int[]{6, 6, 6, 6, 1}));', methods: 'private int policzPunkty(int[] rzut) {\n⟦    int punkty = 0;\n    for (int oczka = 1; oczka <= 6; oczka++) {\n        int ile = 0;\n        for (int x : rzut) if (x == oczka) ile++;\n        if (ile >= 2) punkty += oczka * ile;\n    }\n    return punkty;⟧\n}' }) }),
          [['logIs', '14\n24']]),
        CODE(3, T('Dopisz obsługę RESETUJ WYNIK: wszystkie kości wracają do question, wynik gry = 0, oba napisy pokazują 0.', 'Write the RESET SCORE handler: all dice return to question, the game score = 0, both labels show 0.'), A9_DICE({ create: DICE_K.create.replace(/findViewById<Button>\(R\.id\.btnReset\)\.setOnClickListener \{\n([\s\S]*?)\n\}$/, (m, body) => 'findViewById<Button>(R.id.btnReset).setOnClickListener {\n⟦' + body + '⟧\n}') }, { create: DICE_J.create.replace(/btnReset\.setOnClickListener\(v -> \{\n([\s\S]*?)\n\}\);$/, (m, body) => 'btnReset.setOnClickListener(v -> {\n⟦' + body + '⟧\n});') }),
          [['seed', 5], ['click', 'btnRzuc'], ['click', 'btnRzuc'], ['click', 'btnReset'], ['image', 'ivKosc1', 'question'], ['image', 'ivKosc5', 'question'], ['text', 'tvWynikGry', '«Wynik gry|Game score»: 0'], ['text', 'tvWynikLosowania', '«Wynik tego losowania|This roll’s score»: 0']]),
      ],
    }),
  ],
});
