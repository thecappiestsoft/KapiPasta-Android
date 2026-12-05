// Dział 10: Kwalifikatory zasobów
DICT_ADD({ tvTryb: 'tvMode', tvUklad: 'tvLayout', tablet: 'tablet', tlo: 'background', tekst_kolor: 'text_color', kolumny: 'columns', tvKolumny: 'tvColumns', poziomo: 'landscape', btnSprawdz: 'btnCheck', panelBoczny: 'sidePanel', tytul_rozmiar: 'title_size' });
const L10 = (txt, extra) => COL([V('TextView', Object.assign({ id: 'tvUklad', text: txt, textSize: '22sp' }, extra || {})), V('TextView', { id: 'tvTryb', text: '' }), V('Button', { id: 'btnSprawdz', text: '«SPRAWDŹ|CHECK»' })]);
const A10_LAND = APP({ xml: L10('«Pionowo|Portrait»'), files: { 'layout-land/activity_main.xml': LAYOUT(V('LinearLayout', { w: 'm', h: 'm', orientation: 'horizontal', padding: '16dp' }, [V('TextView', { id: 'tvUklad', text: '«Poziomo|Landscape»', textSize: '22sp' }), V('TextView', { id: 'tvTryb', text: '' }), V('Button', { id: 'btnSprawdz', text: '«SPRAWDŹ|CHECK»' })])) }, kt: KACT({}), java: JACT({}) });
const ORI_K = `val tvTryb = findViewById<TextView>(R.id.tvTryb)
if (resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE) {
    tvTryb.text = "«poziomo|landscape»"
} else {
    tvTryb.text = "«pionowo|portrait»"
}`;
const ORI_J = `TextView tvTryb = findViewById(R.id.tvTryb);
if (getResources().getConfiguration().orientation == Configuration.ORIENTATION_LANDSCAPE) {
    tvTryb.setText("«poziomo|landscape»");
} else {
    tvTryb.setText("«pionowo|portrait»");
}`;
const A10_ORI = APP({ xml: L10('Kapi'), kt: KACT({ create: ORI_K }), java: JACT({ create: ORI_J }) });
const BOOLS = (v) => `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <bool name="tablet">${v}</bool>\n    <integer name="kolumny">${v === 'true' ? 3 : 1}</integer>\n</resources>`;
const A10_TAB = APP({ xml: L10('Kapi'), files: { 'values/bools.xml': BOOLS('false'), 'values-sw600dp/bools.xml': BOOLS('true') },
  kt: KACT({ create: `val tvTryb = findViewById<TextView>(R.id.tvTryb)\nval tablet = resources.getBoolean(R.bool.tablet)\nval kolumny = resources.getInteger(R.integer.kolumny)\ntvTryb.text = if (tablet) "«Tablet|Tablet», «kolumny|columns»: $kolumny" else "«Telefon|Phone», «kolumny|columns»: $kolumny"` }),
  java: JACT({ create: `TextView tvTryb = findViewById(R.id.tvTryb);\nboolean tablet = getResources().getBoolean(R.bool.tablet);\nint kolumny = getResources().getInteger(R.integer.kolumny);\ntvTryb.setText(tablet ? "«Tablet|Tablet», «kolumny|columns»: " + kolumny : "«Telefon|Phone», «kolumny|columns»: " + kolumny);` }) });
const COLS = (bg, fg) => `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="tlo">${bg}</color>\n    <color name="tekst_kolor">${fg}</color>\n</resources>`;
const NIGHT_S = (t) => STRINGS({ app_name: 'Kapi', tryb: t });
const A10_NIGHT = APP({ xml: COL([V('TextView', { id: 'tvTryb', text: '@string/tryb', textSize: '22sp', textColor: '@color/tekst_kolor' })], { background: '@color/tlo' }), files: { 'values/colors.xml': COLS('#FFFFFF', '#222222'), 'values-night/colors.xml': COLS('#121212', '#EEEEEE'), 'values/strings.xml': NIGHT_S('«Tryb jasny|Light mode»'), 'values-night/strings.xml': NIGHT_S('«Tryb ciemny|Dark mode»') }, kt: KACT({}), java: JACT({}) });
DICT_ADD({ tryb: 'mode' });
CH({
  id: 'kwalifikatory', icon: { neutral: '🗂️', robot: '🗂️', mechanik: '🗂️', profesor: '🗂️' },
  name: { neutral: T('Kwalifikatory zasobów', 'Resource qualifiers'), robot: T('Robot dopasowuje się do otoczenia', 'The robot adapts to its surroundings'), mechanik: T('Części do różnych modeli', 'Parts for different models'), profesor: T('Kwalifikatory: zasoby alternatywne', 'Qualifiers: alternative resources') },
  topic: T('foldery z kwalifikatorami (land, sw600dp, night, język, gęstość ekranu, wersja API), wybór najlepiej pasującego zasobu, orientacja w kodzie, zasoby bool i integer', 'folders with qualifiers (land, sw600dp, night, language, screen density, API version), choosing the best matching resource, orientation in code, bool and integer resources'),
  ek: ['2.4', '2.10'],
  lessons: [
    LES('kw-zasady', T('Jak działają kwalifikatory', 'How qualifiers work'), {
      theory: T(`<p>Ten sam zasób może mieć kilka wersji w folderach z <b>kwalifikatorem</b> po myślniku. System w czasie działania wybiera wersję, która najlepiej pasuje do urządzenia:</p>
${TABLE(['Kwalifikator', 'Przykład folderu', 'Kiedy używany'], [['orientacja', 'layout-land, layout-port', 'ekran poziomo / pionowo'], ['najmniejsza szerokość', 'layout-sw600dp', 'krótszy bok ≥ 600dp (tablet 7"+)'], ['tryb nocny', 'values-night', 'włączony ciemny motyw'], ['język i region', 'values-en, values-pl, values-en-rGB', 'język systemu'], ['gęstość ekranu', 'drawable-mdpi … drawable-xxxhdpi', 'liczba pikseli na cal'], ['wersja Androida', 'values-v31', 'API ≥ 31']])}
<p>Plik w folderze z kwalifikatorem musi mieć <b>tę samą nazwę</b> co domyślny (np. <code>layout-land/activity_main.xml</code>). Folder <b>bez</b> kwalifikatora (<code>layout</code>, <code>values</code>) to wersja domyślna – musi zawierać wszystko, inaczej na nietypowym urządzeniu aplikacja ulegnie awarii.</p>
${TABLE(['Gęstość', 'dpi', '1dp ='], [['mdpi', '160', '1 px'], ['hdpi', '240', '1,5 px'], ['xhdpi', '320', '2 px'], ['xxhdpi', '480', '3 px'], ['xxxhdpi', '640', '4 px']])}
${KEY('Dzięki jednostce dp i kwalifikatorom gęstości ten sam układ wygląda podobnie na ekranach o różnej rozdzielczości.')}`,
      `<p>One resource can have several versions in folders with a <b>qualifier</b> after a dash. At runtime the system picks the version that best fits the device:</p>
${TABLE(['Qualifier', 'Folder example', 'Used when'], [['orientation', 'layout-land, layout-port', 'landscape / portrait screen'], ['smallest width', 'layout-sw600dp', 'shorter side ≥ 600dp (7"+ tablet)'], ['night mode', 'values-night', 'dark theme on'], ['language and region', 'values-en, values-pl, values-en-rGB', 'system language'], ['screen density', 'drawable-mdpi … drawable-xxxhdpi', 'pixels per inch'], ['Android version', 'values-v31', 'API ≥ 31']])}
<p>A file in a qualified folder must have <b>the same name</b> as the default one (e.g. <code>layout-land/activity_main.xml</code>). The folder <b>without</b> a qualifier (<code>layout</code>, <code>values</code>) is the default – it must contain everything, otherwise the app crashes on an unusual device.</p>
${TABLE(['Density', 'dpi', '1dp ='], [['mdpi', '160', '1 px'], ['hdpi', '240', '1.5 px'], ['xhdpi', '320', '2 px'], ['xxhdpi', '480', '3 px'], ['xxxhdpi', '640', '4 px']])}
${KEY('Thanks to dp and density qualifiers the same layout looks similar on screens of different resolutions.')}`),
      tasks: [
        QZ(2, T('Który folder wybierze system dla języka angielskiego, jeśli istnieją values i values-en?', 'Which folder does the system pick for English if values and values-en exist?'), ['values-en', 'values', T('oba naraz', 'both at once'), T('żaden', 'neither')], T('Zasób z values-en nadpisuje domyślny; brakujące nazwy biorą się z values.', 'A resource from values-en overrides the default; missing names come from values.')),
        QZ(2, T('Co oznacza folder drawable-v26?', 'What does the drawable-v26 folder mean?'), [T('obrazy dla Androida 8.0 (API 26) i nowszych', 'images for Android 8.0 (API 26) and newer'), T('26 obrazów', '26 images'), T('wersja 26 aplikacji', 'app version 26'), T('obrazy 26dp', '26dp images')], T('Kwalifikator v<API> – minimalna wersja systemu.', 'The v<API> qualifier – the minimum system version.')),
        QZ(1, T('Który folder zawiera układ używany przy poziomej orientacji ekranu?', 'Which folder holds the layout used in landscape?'), ['layout-land', 'layout-port', 'layout-wide', 'layout-horizontal'], T('land = landscape.', 'land = landscape.')),
        QZ(1, T('Który folder zawiera kolory dla trybu ciemnego?', 'Which folder holds colours for dark mode?'), ['values-night', 'values-dark', 'values-black', 'colors-night'], T('night = tryb nocny.', 'night = night mode.')),
        QZ(2, T('Co oznacza kwalifikator sw600dp?', 'What does the sw600dp qualifier mean?'), [T('najmniejsza szerokość ekranu co najmniej 600dp (tablet)', 'smallest screen width of at least 600dp (tablet)'), T('ekran ma 600 pikseli', 'the screen has 600 pixels'), T('wersja API 600', 'API version 600'), T('600 dpi', '600 dpi')], T('sw = smallest width, krótszy bok w dp.', 'sw = smallest width, the shorter side in dp.')),
        QZ(2, T('Ile pikseli ma 10dp na ekranie xxhdpi?', 'How many pixels is 10dp on an xxhdpi screen?'), ['30', '10', '20', '15'], T('xxhdpi: 1dp = 3px.', 'xxhdpi: 1dp = 3px.')),
        QZ(2, T('Jak musi się nazywać plik układu w folderze layout-land, żeby zastąpił activity_main.xml?', 'What must the layout file in layout-land be named to replace activity_main.xml?'), ['activity_main.xml', 'activity_main_land.xml', 'land.xml', T('dowolnie', 'anything')], T('Nazwy muszą być identyczne – różni się tylko folder.', 'The names must be identical – only the folder differs.')),
        QZ(3, T('Dlaczego folder values (bez kwalifikatora) musi mieć wszystkie teksty?', 'Why must the values folder (without a qualifier) have all texts?'), [T('bo jest wersją domyślną – gdy żaden folder nie pasuje, brak zasobu powoduje awarię', 'it is the default – when no folder matches, a missing resource crashes the app'), T('bo jest szybszy', 'it is faster'), T('bo tak wymaga Google Play', 'Google Play requires it'), T('nie musi', 'it does not have to')], T('Np. telefon z językiem japońskim użyje values, jeśli nie ma values-ja.', 'E.g. a phone set to Japanese uses values if there is no values-ja.')),
        QZ(3, T('Który folder obrazów jest dla ekranów o największej gęstości?', 'Which image folder is for the highest-density screens?'), ['drawable-xxxhdpi', 'drawable-mdpi', 'drawable-hdpi', 'drawable-ldpi'], T('xxxhdpi = 640 dpi, 1dp = 4px.', 'xxxhdpi = 640 dpi, 1dp = 4px.')),
      ],
    }),
    LES('kw-orientacja', T('Orientacja ekranu', 'Screen orientation'), {
      theory: T(`<p>Gdy istnieje <code>res/layout-land/activity_main.xml</code>, po obrocie (aktywność jest tworzona od nowa) <code>setContentView(R.layout.activity_main)</code> wczyta wersję poziomą. Układ poziomy musi mieć <b>te same identyfikatory</b> widoków, których używa kod – inaczej findViewById zwróci null.</p>
<p>Orientację sprawdzisz też w kodzie:</p>
${SNIP(ORI_K, ORI_J)}
${TIP('W Android Studio wersję poziomą utworzysz w edytorze układu: ikona orientacji → <i>Create Landscape Qualifier</i>.')}`,
      `<p>When <code>res/layout-land/activity_main.xml</code> exists, after rotation (the activity is recreated) <code>setContentView(R.layout.activity_main)</code> loads the landscape version. The landscape layout must have <b>the same view ids</b> the code uses – otherwise findViewById returns null.</p>
<p>You can also check the orientation in code:</p>
${SNIP(ORI_K, ORI_J)}
${TIP('In Android Studio create the landscape version in the layout editor: the orientation icon → <i>Create Landscape Qualifier</i>.')}`),
      ex: [EX(T('Osobny układ poziomy', 'A separate landscape layout'), A10_LAND, { cap: T('Obróć emulator – zobacz plik layout-land/activity_main.xml.', 'Rotate the emulator – see layout-land/activity_main.xml.'), steps: [['rotate'], ['text', 'tvUklad', '«Poziomo|Landscape»']] })],
      tasks: [
        QZ(1, T('Co się dzieje z aktywnością po obrocie, gdy istnieje layout-land?', 'What happens to the activity after rotation when layout-land exists?'), [T('jest tworzona od nowa i wczytuje układ poziomy', 'it is recreated and loads the landscape layout'), T('obraca tylko obraz', 'it only rotates the picture'), T('nic', 'nothing'), T('aplikacja się zamyka', 'the app closes')], T('setContentView wybiera wersję pasującą do nowej orientacji.', 'setContentView picks the version matching the new orientation.')),
        QZ(2, T('Jaką wartość ma configuration.orientation w pionie?', 'What is configuration.orientation in portrait?'), ['Configuration.ORIENTATION_PORTRAIT (1)', 'Configuration.ORIENTATION_LANDSCAPE (2)', '0', '90'], T('Pion = 1, poziom = 2.', 'Portrait = 1, landscape = 2.')),
        QZ(3, T('Układ poziomy nie ma widoku btnSprawdz, a kod wywołuje na nim setOnClickListener. Co się stanie po obrocie?', 'The landscape layout has no btnSprawdz, but the code calls setOnClickListener on it. What happens after rotation?'), [T('awaria – findViewById zwróci null', 'a crash – findViewById returns null'), T('przycisk pojawi się sam', 'the button appears by itself'), T('nic', 'nothing'), T('błąd kompilacji', 'a compile error')], T('Identyfikator istnieje w R (z układu pionowego), ale widoku nie ma na ekranie.', 'The id exists in R (from the portrait layout) but the view is not on screen.')),
        OUT(1, T('Co pokaże tvUklad po obróceniu ekranu?', 'What does tvUklad show after rotating the screen?'), A10_LAND, [['rotate']], 'tvUklad', ['«Pionowo|Portrait»', 'Kapi', 'land'], T('Po obrocie wczytuje się layout-land.', 'After rotation layout-land is loaded.')),
        OUT(1, T('Co pokaże tvTryb po uruchomieniu i jednym obrocie?', 'What does tvTryb show after starting and one rotation?'), A10_ORI, [['rotate']], 'tvTryb', ['«pionowo|portrait»', '2', ''], T('Aktywność tworzy się od nowa i sprawdza nową orientację.', 'The activity is recreated and checks the new orientation.')),
        OUT(2, T('Co pokaże tvUklad po dwóch obrotach?', 'What does tvUklad show after two rotations?'), A10_LAND, [['rotate'], ['rotate']], 'tvUklad', ['«Poziomo|Landscape»', 'Kapi', ''], T('Dwa obroty – z powrotem pionowo.', 'Two rotations – back to portrait.')),
        FILL(2, T('Uzupełnij stałą orientacji poziomej.', 'Fill in the landscape orientation constant.'), APP({ xml: L10('Kapi'), kt: KACT({ create: ORI_K.replace('Configuration.ORIENTATION_LANDSCAPE', 'Configuration.__{ORIENTATION_LANDSCAPE}__') }), java: JACT({ create: ORI_J.replace('Configuration.ORIENTATION_LANDSCAPE', 'Configuration.__{ORIENTATION_LANDSCAPE}__') }) }),
          T('ORIENTATION_LANDSCAPE = poziomo, ORIENTATION_PORTRAIT = pionowo.', 'ORIENTATION_LANDSCAPE = landscape, ORIENTATION_PORTRAIT = portrait.'), { steps: [['text', 'tvTryb', '«pionowo|portrait»'], ['rotate'], ['text', 'tvTryb', '«poziomo|landscape»']] }),
        BUG(3, T('Kliknij linię z błędem: po obrocie aplikacja ulega awarii przy ustawianiu tekstu (układ poziomy jest w zakładce layout-land).', 'Click the buggy line: after rotation the app crashes when setting text (the landscape layout is in the layout-land tab).'), APP({ xml: L10('Kapi'), files: { 'layout-land/activity_main.xml': L10('Kapi', { textSize: '30sp' }) }, kt: KACT({ create: ORI_K }), java: JACT({ create: ORI_J }) }),
          { kt: ['android:id="@+id/tvTryb"', 'android:id="@+id/tvTrybPoziomo"'], java: ['android:id="@+id/tvTryb"', 'android:id="@+id/tvTrybPoziomo"'] }, T('Układ poziomy musi mieć te same identyfikatory co pionowy.', 'The landscape layout must have the same ids as the portrait one.'), { steps: [['rotate'], ['text', 'tvTryb', '«poziomo|landscape»']], file: 'layout-land/activity_main.xml' }),
        LAY(2, T('W układzie poziomym (layout-land) ułóż tvUklad i tvTryb obok siebie (orientation="horizontal").', 'In the landscape layout (layout-land) put tvUklad and tvTryb side by side (orientation="horizontal").'), APP({ xml: L10('Kapi'), files: { 'layout-land/activity_main.xml': LAYOUT(V('LinearLayout', { w: 'm', h: 'm', orientation: '⟦horizontal⟧', padding: '16dp' }, [V('TextView', { id: 'tvUklad', text: '«Poziomo|Landscape»' }), V('TextView', { id: 'tvTryb', text: ' · ' }), V('Button', { id: 'btnSprawdz', text: 'OK' })])) }, kt: KACT({}), java: JACT({}) }),
          [['rotate'], ['pos', 'tvTryb', 'rightOf', 'tvUklad']], { file: 'layout-land/activity_main.xml', start: APP({ xml: L10('Kapi'), files: { 'layout-land/activity_main.xml': LAYOUT(V('LinearLayout', { w: 'm', h: 'm', orientation: 'vertical', padding: '16dp' }, [V('TextView', { id: 'tvUklad', text: '«Poziomo|Landscape»' }), V('TextView', { id: 'tvTryb', text: ' · ' }), V('Button', { id: 'btnSprawdz', text: 'OK' })])) }, kt: KACT({}), java: JACT({}) }) }),
        CODE(2, T('W onCreate ustaw tvTryb na „pionowo” albo „poziomo” zależnie od orientacji ekranu.', 'In onCreate set tvTryb to “portrait” or “landscape” depending on the orientation.'), APP({ xml: L10('Kapi'), kt: KACT({ create: '⟦' + ORI_K + '⟧' }), java: JACT({ create: '⟦' + ORI_J + '⟧' }) }),
          [['text', 'tvTryb', '«pionowo|portrait»'], ['rotate'], ['text', 'tvTryb', '«poziomo|landscape»']]),
      ],
    }),
    LES('kw-tablet', T('Tablety i tryb ciemny', 'Tablets and dark mode'), {
      theory: T(`<p>Tablet rozpoznasz po najmniejszej szerokości ekranu. Zamiast sprawdzać rozmiar w kodzie, przygotuj <b>wartości</b> w dwóch folderach i odczytaj je z zasobów:</p>
${XML(`<!-- res/values/bools.xml -->
<resources>
    <bool name="tablet">false</bool>
    <integer name="kolumny">1</integer>
</resources>

<!-- res/values-sw600dp/bools.xml -->
<resources>
    <bool name="tablet">true</bool>
    <integer name="kolumny">3</integer>
</resources>`)}
${SNIP('val tablet = resources.getBoolean(R.bool.tablet)\nval kolumny = resources.getInteger(R.integer.kolumny)   // np. GridLayoutManager(this, kolumny)', 'boolean tablet = getResources().getBoolean(R.bool.tablet);\nint kolumny = getResources().getInteger(R.integer.kolumny);   // np. new GridLayoutManager(this, kolumny)')}
<p>Podobnie <b>tryb ciemny</b>: kolory w <code>values/colors.xml</code> i ich ciemne wersje w <code>values-night/colors.xml</code> (te same nazwy). Układ używa <code>@color/…</code> i sam dopasowuje się do motywu.</p>
${TIP('W emulatorze tablet wybierzesz w Device Manager (np. Medium Tablet), a tryb ciemny włączysz w Ustawieniach → Wyświetlacz.')}`,
      `<p>You recognise a tablet by the smallest screen width. Instead of checking the size in code, prepare <b>values</b> in two folders and read them from resources:</p>
${XML(`<!-- res/values/bools.xml -->
<resources>
    <bool name="tablet">false</bool>
    <integer name="columns">1</integer>
</resources>

<!-- res/values-sw600dp/bools.xml -->
<resources>
    <bool name="tablet">true</bool>
    <integer name="columns">3</integer>
</resources>`)}
${SNIP('val tablet = resources.getBoolean(R.bool.tablet)\nval columns = resources.getInteger(R.integer.columns)   // e.g. GridLayoutManager(this, columns)', 'boolean tablet = getResources().getBoolean(R.bool.tablet);\nint columns = getResources().getInteger(R.integer.columns);   // e.g. new GridLayoutManager(this, columns)')}
<p>Similarly <b>dark mode</b>: colours in <code>values/colors.xml</code> and their dark versions in <code>values-night/colors.xml</code> (the same names). The layout uses <code>@color/…</code> and adapts to the theme by itself.</p>
${TIP('In the emulator pick a tablet in Device Manager (e.g. Medium Tablet) and turn on dark mode in Settings → Display.')}`),
      ex: [EX(T('Telefon czy tablet?', 'Phone or tablet?'), A10_TAB, { steps: [['device', 'tablet'], ['textHas', 'tvTryb', 'Tablet']] }), EX(T('Tryb ciemny z values-night', 'Dark mode with values-night'), A10_NIGHT, { steps: [['night', true], ['text', 'tvTryb', '«Tryb ciemny|Dark mode»']] })],
      tasks: [
        QZ(1, T('Które urządzenie użyje zasobów z values-sw600dp?', 'Which device uses resources from values-sw600dp?'), [T('tablet 10"', 'a 10" tablet'), T('mały telefon', 'a small phone'), T('każde', 'every one'), T('żadne', 'none')], T('Telefony mają zwykle krótszy bok 360–430dp.', 'Phones usually have a shorter side of 360–430dp.')),
        QZ(2, T('Jak odczytasz w kodzie zasób &lt;integer name="kolumny"&gt;?', 'How do you read the &lt;integer name="columns"&gt; resource in code?'), [KJ('resources.getInteger(R.integer.kolumny)', 'getResources().getInteger(R.integer.kolumny)'), 'R.integer.kolumny', KJ('getString(R.integer.kolumny)', 'getString(R.integer.kolumny)'), 'Integer.parseInt("kolumny")'], T('R.integer.… to tylko identyfikator.', 'R.integer.… is only an id.')),
        OUT(1, T('Co pokaże tvTryb na telefonie?', 'What does tvTryb show on a phone?'), A10_TAB, [], 'tvTryb', ['«Tablet|Tablet», «kolumny|columns»: 3', '«Telefon|Phone», «kolumny|columns»: 3', 'false'], T('Telefon: values/bools.xml.', 'Phone: values/bools.xml.')),
        OUT(2, T('Co pokaże tvTryb na tablecie (Medium Tablet)?', 'What does tvTryb show on a tablet (Medium Tablet)?'), A10_TAB, [['device', 'tablet']], 'tvTryb', ['«Telefon|Phone», «kolumny|columns»: 1', '«Tablet|Tablet», «kolumny|columns»: 1', 'true'], T('Tablet ma sw ≥ 600dp – wartości z values-sw600dp.', 'A tablet has sw ≥ 600dp – values from values-sw600dp.')),
        OUT(2, T('Co pokaże tvTryb po włączeniu trybu ciemnego?', 'What does tvTryb show after turning dark mode on?'), A10_NIGHT, [['night', true]], 'tvTryb', ['«Tryb jasny|Light mode»', '@string/tryb', 'night'], T('values-night/strings.xml nadpisuje tekst.', 'values-night/strings.xml overrides the text.')),
        FILL(2, T('Uzupełnij nazwę zasobu logicznego (bool) z pliku bools.xml.', 'Fill in the bool resource name from bools.xml.'), APP({ xml: L10('Kapi'), files: { 'values/bools.xml': BOOLS('false'), 'values-sw600dp/bools.xml': BOOLS('true') }, kt: A10_TAB.kt['MainActivity.kt'].replace('R.bool.tablet', 'R.bool.__{tablet}__'), java: A10_TAB.java['MainActivity.java'].replace('R.bool.tablet', 'R.bool.__{tablet}__') }),
          T('Nazwa zasobu bool z pliku bools.xml.', 'The bool resource name from bools.xml.'), { steps: [['device', 'tablet'], ['textHas', 'tvTryb', 'Tablet']] }),
        QZ(1, T('Co znajdziesz w folderze values-night?', 'What do you find in the values-night folder?'), [T('wersje kolorów i tekstów dla trybu ciemnego', 'versions of colours and texts for dark mode'), T('zasoby na noc z alarmami', 'night resources with alarms'), T('układy poziome', 'landscape layouts'), T('ikony', 'icons')], T('Te same nazwy zasobów, inne wartości.', 'The same resource names, different values.')),
        QZ(3, T('Urządzenie jest tabletem w orientacji poziomej. Który folder układu ma pierwszeństwo, jeśli istnieją wszystkie?', 'The device is a tablet in landscape. Which layout folder wins if all exist?'), ['layout-sw600dp-land', 'layout-land', 'layout-sw600dp', 'layout'], T('System wybiera najbardziej dopasowany zestaw kwalifikatorów.', 'The system picks the most specific matching set of qualifiers.')),
        OUT(3, T('Co pokaże tvTryb po włączeniu trybu ciemnego i wyłączeniu go?', 'What does tvTryb show after turning dark mode on and off again?'), A10_NIGHT, [['night', true], ['night', false]], 'tvTryb', ['«Tryb ciemny|Dark mode»', '@string/tryb', ''], T('Po wyłączeniu wracają wartości z values.', 'When off, the values from values come back.')),
        CODE(2, T('Dopisz values-sw600dp/bools.xml, w którym tablet = true i kolumny = 3.', 'Add values-sw600dp/bools.xml with tablet = true and kolumny = 3.'), APP({ xml: L10('Kapi'), files: { 'values/bools.xml': BOOLS('false'), 'values-sw600dp/bools.xml': '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n⟦    <bool name="tablet">true</bool>\n    <integer name="kolumny">3</integer>⟧\n</resources>' }, kt: A10_TAB.kt['MainActivity.kt'], java: A10_TAB.java['MainActivity.java'] }),
          [['text', 'tvTryb', '«Telefon|Phone», «kolumny|columns»: 1'], ['device', 'tablet'], ['text', 'tvTryb', '«Tablet|Tablet», «kolumny|columns»: 3']], { file: 'values-sw600dp/bools.xml' }),
        LAY(3, T('Ustaw układowi tło @color/tlo, a tekstowi tvTryb kolor @color/tekst_kolor – kolory zmienią się w trybie ciemnym.', 'Set the layout background to @color/tlo and tvTryb’s text colour to @color/tekst_kolor – they will change in dark mode.'), APP({ xml: COL([V('TextView', { id: 'tvTryb', text: 'Kapi', textSize: '22sp', textColor: '⟦@color/tekst_kolor⟧' })], { background: '⟦@color/tlo⟧' }), files: { 'values/colors.xml': COLS('#FFFFFF', '#222222'), 'values-night/colors.xml': COLS('#121212', '#EEEEEE') }, kt: KACT({}), java: JACT({}) }),
          [['xml', 'LinearLayout', { background: '@color/tlo' }], ['xml', 'TextView', { id: 'tvTryb', textColor: '@color/tekst_kolor' }]], { start: APP({ xml: COL([V('TextView', { id: 'tvTryb', text: 'Kapi', textSize: '22sp', textColor: '#222222' })], { background: '#FFFFFF' }), files: { 'values/colors.xml': COLS('#FFFFFF', '#222222'), 'values-night/colors.xml': COLS('#121212', '#EEEEEE') }, kt: KACT({}), java: JACT({}) }) }),
        CODE(3, T('Dopisz plik values-night/colors.xml z kolorem tlo = #121212 i tekst_kolor = #EEEEEE (te same nazwy co w values).', 'Add values-night/colors.xml with tlo = #121212 and tekst_kolor = #EEEEEE (the same names as in values).'), APP({ xml: A10_NIGHT.kt['activity_main.xml'], files: { 'values/colors.xml': COLS('#FFFFFF', '#222222'), 'values-night/colors.xml': '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n⟦    <color name="tlo">#121212</color>\n    <color name="tekst_kolor">#EEEEEE</color>⟧\n</resources>', 'values/strings.xml': NIGHT_S('Kapi') }, kt: KACT({}), java: JACT({}) }),
          [['res', 'color', 'tlo', '#FFFFFF'], ['night', true], ['res', 'color', 'tlo', '#121212'], ['res', 'color', 'tekst_kolor', '#EEEEEE']], { file: 'values-night/colors.xml' }),
      ],
    }),
  ],
});
