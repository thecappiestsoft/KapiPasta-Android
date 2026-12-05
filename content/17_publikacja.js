// Dział 17: Przygotowanie aplikacji do publikacji w sklepie
DICT_ADD({ tvWersja: 'tvVersion', wersja: 'version' });
const GRADLE = (o) => {
  o = Object.assign({ appId: 'com.example.kapi', vc: '1', vn: '"1.0"', minify: 'false', min: '24' }, o || {});
  return `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}

android {
    namespace = "com.example.kapi"
    compileSdk = 35

    defaultConfig {
        applicationId = "${o.appId}"
        minSdk = ${o.min}
        targetSdk = 35
        versionCode = ${o.vc}
        versionName = ${o.vn}
    }

    buildTypes {
        release {
            isMinifyEnabled = ${o.minify}
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
}
`;
};
const X17 = COL([V('TextView', { id: 'tvWersja', text: '', textSize: '20sp' }), V('TextView', { id: 'tvWynik', text: '' })]);
const VER_K = 'findViewById<TextView>(R.id.tvWersja).text = "«Wersja|Version» ${BuildConfig.VERSION_NAME} (${BuildConfig.VERSION_CODE})"';
const VER_J = 'TextView tvWersja = findViewById(R.id.tvWersja);\ntvWersja.setText("«Wersja|Version» " + BuildConfig.VERSION_NAME + " (" + BuildConfig.VERSION_CODE + ")");';
const A17 = (g, k, j) => APP({ xml: X17, files: { 'build.gradle.kts': g || GRADLE() }, kt: KACT({ create: k || VER_K }), java: JACT({ create: j || VER_J }) });
const MAN = (label, icon) => `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:allowBackup="true"
        android:icon="${icon || '@mipmap/ic_launcher'}"
        android:label="${label || '@string/app_name'}"
        android:theme="@style/Theme.Kapi">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>
`;
CH({
  id: 'publikacja', icon: { neutral: '🚀', robot: '🚀', mechanik: '🚀', profesor: '🚀' },
  name: { neutral: T('Publikacja w sklepie', 'Publishing in the store'), robot: T('Robot wyrusza w świat', 'The robot goes out into the world'), mechanik: T('Pojazd w salonie', 'The vehicle in the showroom'), profesor: T('Wydanie aplikacji', 'Releasing the app') },
  topic: T('applicationId, versionCode i versionName, BuildConfig, wersja release, R8 / minifikacja, podpisywanie (keystore), AAB i APK, Google Play Console: karta sklepu, grafiki, klasyfikacja treści, polityka prywatności, bezpieczeństwo danych, ścieżki testów, wymagania targetSdk', 'applicationId, versionCode and versionName, BuildConfig, the release build, R8 / minification, signing (keystore), AAB and APK, Google Play Console: the store listing, graphics, content rating, privacy policy, data safety, testing tracks, targetSdk requirements'),
  ek: ['1.3', '2.11', '2.12'],
  lessons: [
    LES('pu-wersje', T('Identyfikator i wersje aplikacji', 'The app id and versions'), {
      theory: T(`<p>Tożsamość i wersję aplikacji ustawiasz w <code>app/build.gradle.kts</code>:</p>
${XML(`defaultConfig {
    applicationId = "pl.kapipasta.zoo"   // unikalny identyfikator w Google Play – po publikacji NIE do zmiany
    minSdk = 24                          // najstarszy obsługiwany Android
    targetSdk = 35                       // Google Play wymaga aktualnego poziomu API
    versionCode = 3                      // liczba całkowita – każda aktualizacja musi mieć WIĘKSZĄ
    versionName = "1.2"                  // wersja widoczna dla użytkownika
}`)}
${TABLE(['Pole', 'Dla kogo', 'Zasada'], [['applicationId', 'system i sklep', 'odwrócona domena, unikalne, stałe'], ['versionCode', 'system i sklep', 'rośnie przy każdym wydaniu (1, 2, 3…)'], ['versionName', 'użytkownik', 'dowolny tekst, zwykle „główna.poboczna.poprawka”']])}
<p>W kodzie wersję odczytasz z klasy <b>BuildConfig</b> (generowanej przez Gradle):</p>
${SNIP(VER_K, VER_J)}
${KEY('Sklep odrzuci aktualizację, której versionCode nie jest większy od poprzedniego.')}`,
      `<p>You set the app’s identity and version in <code>app/build.gradle.kts</code>:</p>
${XML(`defaultConfig {
    applicationId = "pl.kapipasta.zoo"   // a unique id in Google Play – CANNOT change after publishing
    minSdk = 24                          // the oldest supported Android
    targetSdk = 35                       // Google Play requires a recent API level
    versionCode = 3                      // an integer – every update must have a HIGHER one
    versionName = "1.2"                  // the version shown to the user
}`)}
${TABLE(['Field', 'For whom', 'Rule'], [['applicationId', 'the system and the store', 'reversed domain, unique, permanent'], ['versionCode', 'the system and the store', 'grows with every release (1, 2, 3…)'], ['versionName', 'the user', 'any text, usually “major.minor.patch”']])}
<p>In code you read the version from the <b>BuildConfig</b> class (generated by Gradle):</p>
${SNIP(VER_K, VER_J)}
${KEY('The store rejects an update whose versionCode is not higher than the previous one.')}`),
      ex: [EX(T('Wersja w aplikacji', 'The version in the app'), A17(GRADLE({ vc: '3', vn: '"1.2"' })), { cap: T('Zmień versionName w build.gradle.kts i uruchom ponownie.', 'Change versionName in build.gradle.kts and run again.'), steps: [['text', 'tvWersja', '«Wersja|Version» 1.2 (3)']] })],
      tasks: [
        QZ(1, T('Które pole musi rosnąć przy każdej aktualizacji w sklepie?', 'Which field must grow with every store update?'), ['versionCode', 'versionName', 'applicationId', 'minSdk'], T('versionCode to liczba porównywana przez system.', 'versionCode is the number the system compares.')),
        QZ(1, T('Które pole widzi użytkownik jako numer wersji?', 'Which field does the user see as the version number?'), ['versionName', 'versionCode', 'targetSdk', 'namespace'], T('Np. „1.2.0”.', 'E.g. “1.2.0”.')),
        QZ(2, T('Co się stanie po zmianie applicationId opublikowanej aplikacji?', 'What happens after changing a published app’s applicationId?'), [T('sklep uzna ją za zupełnie nową aplikację', 'the store treats it as a completely new app'), T('nic', 'nothing'), T('zmieni się tylko ikona', 'only the icon changes'), T('aktualizacja przyjdzie automatycznie', 'the update arrives automatically')], T('applicationId to stały identyfikator aplikacji.', 'applicationId is the app’s permanent id.')),
        QZ(2, T('Dlaczego Google Play wymaga aktualnego targetSdk?', 'Why does Google Play require a recent targetSdk?'), [T('aplikacja ma działać zgodnie z nowymi zasadami bezpieczeństwa i prywatności', 'the app must follow current security and privacy rules'), T('żeby była większa', 'to make it bigger'), T('żeby działała na starszych telefonach', 'so it runs on older phones'), T('nie wymaga', 'it does not')], T('Nowe aplikacje i aktualizacje muszą celować w niedawny poziom API.', 'New apps and updates must target a recent API level.')),
        QZ(3, T('Która wartość applicationId jest poprawna i zgodna z konwencją?', 'Which applicationId is valid and follows the convention?'), ['pl.kapipasta.zoo', 'Kapi Zoo', 'zoo', '1pl.kapi'], T('Odwrócona domena, małe litery, segmenty od litery.', 'A reversed domain, lowercase, segments starting with a letter.')),
        OUT(1, T('Co pokaże tvWersja przy versionCode = 7 i versionName = "2.0"?', 'What does tvWersja show with versionCode = 7 and versionName = "2.0"?'), A17(GRADLE({ vc: '7', vn: '"2.0"' })), [], 'tvWersja', ['«Wersja|Version» 7 (2.0)', '«Wersja|Version» 1.0 (1)', '«Wersja|Version» 2.0'], T('Najpierw versionName, w nawiasie versionCode.', 'versionName first, versionCode in brackets.')),
        FILL(2, T('Uzupełnij pole z numerem wersji dla użytkownika.', 'Fill in the field with the user-facing version.'), A17(GRADLE({ vc: '4', vn: '"1.3"' }), VER_K.replace('BuildConfig.VERSION_NAME', 'BuildConfig.__{VERSION_NAME}__'), VER_J.replace('BuildConfig.VERSION_NAME', 'BuildConfig.__{VERSION_NAME}__')),
          T('VERSION_NAME – tekst, VERSION_CODE – liczba.', 'VERSION_NAME – text, VERSION_CODE – a number.'), { steps: [['text', 'tvWersja', '«Wersja|Version» 1.3 (4)']] }),
        CODE(2, T('Przygotuj aktualizację: zmień w build.gradle.kts versionCode na 2 i versionName na "1.1".', 'Prepare an update: in build.gradle.kts change versionCode to 2 and versionName to "1.1".'), A17(GRADLE({ vc: '⟦2⟧', vn: '⟦"1.1"⟧' })),
          [['text', 'tvWersja', '«Wersja|Version» 1.1 (2)']], { file: 'build.gradle.kts', start: A17(GRADLE()) }),
        CODE(3, T('Ustaw identyfikator aplikacji na pl.kapipasta.zoo i pokaż go w tvWynik (BuildConfig.APPLICATION_ID).', 'Set the application id to pl.kapipasta.zoo and show it in tvWynik (BuildConfig.APPLICATION_ID).'), A17(GRADLE({ appId: '⟦pl.kapipasta.zoo⟧' }), VER_K + '\n⟦findViewById<TextView>(R.id.tvWynik).text = BuildConfig.APPLICATION_ID⟧', VER_J + '\n⟦TextView tvWynik = findViewById(R.id.tvWynik);\ntvWynik.setText(BuildConfig.APPLICATION_ID);⟧'),
          [['text', 'tvWynik', 'pl.kapipasta.zoo'], ['fileHas', 'build.gradle.kts', 'applicationId = "pl.kapipasta.zoo"']]),
      ],
    }),
    LES('pu-wydanie', T('Wersja release: podpis, R8, AAB', 'The release build: signing, R8, AAB'), {
      theory: T(`<p>Podczas pracy uruchamiasz wersję <b>debug</b>. Do sklepu trafia wersja <b>release</b>:</p>
<ul><li><b>Podpis</b> – każda aplikacja musi być podpisana kluczem z pliku <b>keystore</b> (.jks). W Android Studio: <i>Build → Generate Signed App Bundle / APK</i>. Klucza i haseł strzeż – bez nich nie wydasz aktualizacji (Google Play App Signing przechowuje klucz aplikacji, a Ty – klucz przesyłania).</li>
<li><b>R8</b> (dawniej ProGuard) – <code>isMinifyEnabled = true</code> usuwa nieużywany kod, skraca nazwy i zmniejsza plik; reguły wyjątków w <code>proguard-rules.pro</code>.</li>
<li><b>Format</b>: do Google Play wysyłasz <b>AAB</b> (Android App Bundle) – sklep tworzy z niego APK dopasowane do urządzenia. APK nadaje się do instalacji ręcznej i testów.</li>
<li><b>Porządki</b>: brak testowych danych i haseł w kodzie, komunikaty Log tylko w debug (<code>if (BuildConfig.DEBUG)</code>), tylko potrzebne uprawnienia, <code>debuggable</code> wyłączone (domyślnie w release).</li></ul>
${SNIP('if (BuildConfig.DEBUG) Log.d("Kapi", "Tylko w wersji testowej")', 'if (BuildConfig.DEBUG) Log.d("Kapi", "Tylko w wersji testowej");')}
${KEY('Testy przed wydaniem: różne rozmiary ekranów, obrót, tryb ciemny, brak Internetu, odmowa uprawnień, stara i nowa wersja Androida.')}`,
      `<p>During work you run the <b>debug</b> build. The store gets the <b>release</b> build:</p>
<ul><li><b>Signing</b> – every app must be signed with a key from a <b>keystore</b> file (.jks). In Android Studio: <i>Build → Generate Signed App Bundle / APK</i>. Guard the key and passwords – without them you cannot release updates (Google Play App Signing keeps the app key, you keep the upload key).</li>
<li><b>R8</b> (formerly ProGuard) – <code>isMinifyEnabled = true</code> removes unused code, shortens names and shrinks the file; exception rules go in <code>proguard-rules.pro</code>.</li>
<li><b>Format</b>: you upload an <b>AAB</b> (Android App Bundle) to Google Play – the store builds device-specific APKs from it. An APK is for manual installs and tests.</li>
<li><b>Clean-up</b>: no test data or passwords in the code, Log messages only in debug (<code>if (BuildConfig.DEBUG)</code>), only the permissions you need, <code>debuggable</code> off (the release default).</li></ul>
${SNIP('if (BuildConfig.DEBUG) Log.d("Kapi", "Debug build only")', 'if (BuildConfig.DEBUG) Log.d("Kapi", "Debug build only");')}
${KEY('Tests before release: different screen sizes, rotation, dark mode, no Internet, denied permissions, old and new Android versions.')}`),
      tasks: [
        QZ(1, T('W jakim formacie wysyłasz nową aplikację do Google Play?', 'Which format do you upload a new app to Google Play in?'), ['AAB (Android App Bundle)', 'EXE', 'ZIP z kodem', 'JAR'], T('Sklep tworzy z AAB pliki APK dla urządzeń.', 'The store builds device APKs from the AAB.')),
        QZ(1, T('W jakim pliku przechowywany jest klucz do podpisywania aplikacji?', 'Which file stores the app signing key?'), [T('keystore (.jks)', 'a keystore (.jks)'), 'strings.xml', 'AndroidManifest.xml', 'build.gradle.kts'], T('Generate Signed Bundle → Create new… tworzy keystore.', 'Generate Signed Bundle → Create new… creates a keystore.')),
        QZ(2, T('Co robi isMinifyEnabled = true?', 'What does isMinifyEnabled = true do?'), [T('włącza R8: usuwa nieużywany kod i zmniejsza aplikację', 'turns on R8: removes unused code and shrinks the app'), T('zmniejsza rozdzielczość ikon', 'lowers icon resolution'), T('wyłącza logi', 'turns logs off'), T('minimalizuje okno', 'minimises the window')], T('Ustawiane w buildTypes.release.', 'Set in buildTypes.release.')),
        QZ(2, T('Co się stanie, gdy zgubisz keystore i nie korzystasz z Play App Signing?', 'What happens if you lose the keystore and do not use Play App Signing?'), [T('nie wydasz już aktualizacji tej aplikacji', 'you can no longer release updates of that app'), T('nic – utworzysz nowy', 'nothing – you create a new one'), T('aplikacja zniknie z telefonów', 'the app disappears from phones'), T('sklep sam podpisze', 'the store signs it itself')], T('Aktualizacja musi mieć ten sam podpis.', 'An update must have the same signature.')),
        QZ(3, T('Po co sprawdzać BuildConfig.DEBUG przed Log.d?', 'Why check BuildConfig.DEBUG before Log.d?'), [T('żeby komunikaty diagnostyczne nie trafiały do wersji dla użytkowników', 'so diagnostic messages do not ship to users'), T('żeby Log działał szybciej', 'so Log runs faster'), T('bo bez tego błąd kompilacji', 'otherwise a compile error'), T('bez powodu', 'no reason')], T('W wersji release DEBUG = false.', 'In the release build DEBUG = false.')),
        QZ(3, T('Którego testu NIE da się pominąć przed wydaniem aplikacji korzystającej z sieci?', 'Which test must not be skipped before releasing a networking app?'), [T('działania bez Internetu (komunikat zamiast awarii)', 'behaviour without the Internet (a message instead of a crash)'), T('zmiany tapety', 'changing the wallpaper'), T('wersji Gradle', 'the Gradle version'), T('koloru ikony', 'the icon colour')], T('Brak sieci to częsta przyczyna awarii i złych ocen.', 'No network is a common cause of crashes and bad reviews.')),
        QZ(1, T('Która wersja aplikacji trafia do użytkowników w sklepie?', 'Which build goes to users in the store?'), ['release', 'debug', 'test', 'emulator'], T('Debug służy do pracy i testów.', 'Debug is for work and tests.')),
        QZ(2, T('Gdzie wpisujesz reguły, które chronią klasy przed usunięciem przez R8?', 'Where do you write rules protecting classes from removal by R8?'), ['proguard-rules.pro', 'strings.xml', 'AndroidManifest.xml', 'local.properties'], T('Np. -keep class pl.kapipasta.model.** { *; }', 'E.g. -keep class pl.kapipasta.model.** { *; }')),
        FILL(2, T('Włącz R8 w wersji release.', 'Turn on R8 in the release build.'), A17(GRADLE({ minify: '__{true}__' })),
          T('isMinifyEnabled = true.', 'isMinifyEnabled = true.'), { steps: [['fileHas', 'build.gradle.kts', 'isMinifyEnabled = true']], file: 'build.gradle.kts' }),
        CODE(2, T('Zapisz w Logcat (Log.d, tag „Kapi”) tekst „start”, ale tylko w wersji debug (BuildConfig.DEBUG).', 'Write “start” to Logcat (Log.d, tag “Kapi”), but only in the debug build (BuildConfig.DEBUG).'), A17(null, VER_K + '\n⟦if (BuildConfig.DEBUG) Log.d("Kapi", "start")⟧', VER_J + '\n⟦if (BuildConfig.DEBUG) Log.d("Kapi", "start");⟧'),
          [['log', 'Kapi: start']]),
      ],
    }),
    LES('pu-sklep', T('Google Play Console', 'Google Play Console'), {
      theory: T(`<p>Aplikację publikujesz w <b>Google Play Console</b> (konto dewelopera – jednorazowa opłata). Przed wydaniem trzeba przygotować:</p>
${TABLE(['Element', 'Wymagania'], [['Karta sklepu', 'nazwa (do 30 znaków), krótki opis (do 80), pełny opis (do 4000)'], ['Grafiki', 'ikona 512×512 px, grafika funkcji 1024×500 px, co najmniej 2 zrzuty ekranu'], ['Klasyfikacja treści', 'kwestionariusz IARC → kategoria wiekowa'], ['Polityka prywatności', 'adres strony – obowiązkowy, gdy aplikacja przetwarza dane osobowe'], ['Bezpieczeństwo danych', 'formularz: jakie dane zbiera i udostępnia aplikacja'], ['Grupa docelowa', 'czy aplikacja jest dla dzieci']])}
<p>Wydania przechodzą przez <b>ścieżki</b>: testy <b>wewnętrzne</b> (do 100 testerów, od razu) → <b>zamknięte</b> (wybrane grupy) → <b>otwarte</b> (każdy może dołączyć) → <b>produkcja</b>, często z <b>wdrażaniem etapowym</b> (np. najpierw 10% użytkowników). Każde wydanie przechodzi przegląd Google.</p>
<p>Ikona aplikacji to <b>ikona adaptacyjna</b> (<code>mipmap-anydpi-v26/ic_launcher.xml</code>: tło + pierwszy plan) – tworzy ją <i>Image Asset Studio</i>, a w manifeście wskazują ją <code>android:icon</code> i <code>android:roundIcon</code>. Nazwę pod ikoną daje <code>android:label</code>.</p>
${TIP('Aplikację można też rozpowszechniać poza Google Play (APK na stronie, inne sklepy: Huawei AppGallery, Amazon, F-Droid) – użytkownik musi wtedy zezwolić na instalację z nieznanych źródeł.')}`,
      `<p>You publish the app in <b>Google Play Console</b> (a developer account – a one-time fee). Before release prepare:</p>
${TABLE(['Element', 'Requirements'], [['Store listing', 'name (up to 30 characters), short description (up to 80), full description (up to 4000)'], ['Graphics', 'a 512×512 px icon, a 1024×500 px feature graphic, at least 2 screenshots'], ['Content rating', 'the IARC questionnaire → an age rating'], ['Privacy policy', 'a web address – required when the app processes personal data'], ['Data safety', 'a form: what data the app collects and shares'], ['Target audience', 'whether the app is for children']])}
<p>Releases go through <b>tracks</b>: <b>internal</b> testing (up to 100 testers, immediately) → <b>closed</b> (selected groups) → <b>open</b> (anyone can join) → <b>production</b>, often with a <b>staged rollout</b> (e.g. 10% of users first). Each release is reviewed by Google.</p>
<p>The app icon is an <b>adaptive icon</b> (<code>mipmap-anydpi-v26/ic_launcher.xml</code>: background + foreground) – made with <i>Image Asset Studio</i> and referenced in the manifest by <code>android:icon</code> and <code>android:roundIcon</code>. The name under the icon comes from <code>android:label</code>.</p>
${TIP('An app can also be distributed outside Google Play (an APK on a website, other stores: Huawei AppGallery, Amazon, F-Droid) – the user must then allow installs from unknown sources.')}`),
      tasks: [
        QZ(1, T('Gdzie publikujesz aplikację w sklepie Google Play?', 'Where do you publish an app to Google Play?'), ['Google Play Console', 'Android Studio', 'Firebase Console', 'Gradle'], T('Konto dewelopera wymaga jednorazowej opłaty.', 'A developer account needs a one-time fee.')),
        QZ(1, T('Jaki rozmiar ma ikona aplikacji w karcie sklepu Google Play?', 'What size is the app icon in the Google Play listing?'), ['512×512 px', '48×48 px', '1024×500 px', '1920×1080 px'], T('1024×500 to grafika funkcji.', '1024×500 is the feature graphic.')),
        QZ(2, T('Która ścieżka testów pozwala najszybciej udostępnić wersję małej grupie testerów?', 'Which testing track gets a build to a small tester group fastest?'), [T('testy wewnętrzne', 'internal testing'), T('produkcja', 'production'), T('testy otwarte', 'open testing'), T('wdrażanie etapowe', 'staged rollout')], T('Do 100 testerów, bez długiego przeglądu.', 'Up to 100 testers, without a long review.')),
        QZ(2, T('Kiedy polityka prywatności jest obowiązkowa?', 'When is a privacy policy required?'), [T('gdy aplikacja zbiera lub przetwarza dane osobowe (i dla aplikacji dla dzieci)', 'when the app collects or processes personal data (and for kids’ apps)'), T('nigdy', 'never'), T('tylko w płatnych aplikacjach', 'only for paid apps'), T('tylko w grach', 'only for games')], T('Wymagają tego zasady Google Play i RODO.', 'Google Play rules and the GDPR require it.')),
        QZ(2, T('Co to jest wdrażanie etapowe (staged rollout)?', 'What is a staged rollout?'), [T('udostępnienie aktualizacji najpierw części użytkowników', 'releasing an update to a fraction of users first'), T('kompilacja w kilku etapach', 'compiling in stages'), T('podpisywanie kluczem', 'signing with a key'), T('test na emulatorze', 'an emulator test')], T('Pozwala wstrzymać wadliwą wersję, zanim trafi do wszystkich.', 'It lets you halt a faulty version before everyone gets it.')),
        QZ(3, T('Ile znaków może mieć nazwa aplikacji w karcie sklepu Google Play?', 'How many characters can the app name in the Google Play listing have?'), ['30', '80', '4000', '12'], T('Krótki opis: 80, pełny: 4000.', 'Short description: 80, full: 4000.')),
        QZ(3, T('Który atrybut manifestu ustala nazwę wyświetlaną pod ikoną aplikacji?', 'Which manifest attribute sets the name shown under the app icon?'), ['android:label', 'android:name', 'applicationId', 'android:title'], T('Zwykle @string/app_name.', 'Usually @string/app_name.')),
        QZ(2, T('Gdzie w projekcie znajdziesz plik ikony adaptacyjnej?', 'Where in the project is the adaptive icon file?'), ['res/mipmap-anydpi-v26/ic_launcher.xml', 'res/drawable/icon.png', 'assets/icon.ico', 'res/values/icon.xml'], T('Image Asset Studio tworzy ikony we wszystkich gęstościach.', 'Image Asset Studio creates icons for all densities.')),
        QZ(3, T('Co sprawdza Google podczas przeglądu wydania?', 'What does Google check during a release review?'), [T('zgodność z zasadami programu (treści, uprawnienia, dane użytkowników)', 'compliance with the policies (content, permissions, user data)'), T('styl kodu', 'code style'), T('liczbę linii kodu', 'the number of code lines'), T('nazwę komputera dewelopera', 'the developer’s computer name')], T('Naruszenia mogą zablokować publikację.', 'Violations can block publishing.')),
        CODE(2, T('Ustaw w manifeście nazwę aplikacji na zasób @string/nazwa_sklep (android:label).', 'Set the app name in the manifest to the @string/nazwa_sklep resource (android:label).'), APP({ xml: X17, files: { 'AndroidManifest.xml': MAN('⟦@string/nazwa_sklep⟧'), 'values/strings.xml': STRINGS({ app_name: 'Kapi', nazwa_sklep: 'KapiZoo' }) }, kt: KACT({ create: VER_K }), java: JACT({ create: VER_J }) }),
          [['fileHas', 'AndroidManifest.xml', 'android:label="@string/nazwa_sklep"']], { file: 'AndroidManifest.xml', start: APP({ xml: X17, files: { 'AndroidManifest.xml': MAN(), 'values/strings.xml': STRINGS({ app_name: 'Kapi', nazwa_sklep: 'KapiZoo' }) }, kt: KACT({ create: VER_K }), java: JACT({ create: VER_J }) }) }),
        CODE(3, T('Aplikacja nie korzysta z sieci – usuń z manifestu zbędne uprawnienie INTERNET (tylko potrzebne uprawnienia!).', 'The app does not use the network – remove the unnecessary INTERNET permission from the manifest (only needed permissions!).'), APP({ xml: X17, files: { 'AndroidManifest.xml': MAN().replace('    <uses-permission android:name="android.permission.INTERNET" />\n', '⟦⟧') }, kt: KACT({ create: VER_K }), java: JACT({ create: VER_J }) }),
          [['text', 'tvWersja', '«Wersja|Version» 1.0 (1)'], ['fileNot', 'AndroidManifest.xml', 'android.permission.INTERNET']], { file: 'AndroidManifest.xml', start: APP({ xml: X17, files: { 'AndroidManifest.xml': MAN() }, kt: KACT({ create: VER_K }), java: JACT({ create: VER_J }) }) }),
      ],
    }),
  ],
});
DICT_ADD({ nazwa_sklep: 'store_name' });
