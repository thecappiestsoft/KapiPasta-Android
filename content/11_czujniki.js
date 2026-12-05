// Dział 11: Czujniki
DICT_ADD({ sm: 'sm', czujnik: 'sensor', tvSwiatlo: 'tvLight', tvStan: 'tvState', tvX: 'tvX', tvRuch: 'tvMotion', tvPozycja: 'tvPosition', lux: 'lux', x: 'x', y: 'y', z: 'z', sila: 'force', potrzasniecia: 'shakes', blisko: 'near', lm: 'lm', szer: 'lat', dlug: 'lng', btnGps: 'btnGps', akcel: 'accel', odleglosc: 'distance', KOD_GPS: 'GPS_CODE', pokazPozycje: 'showPosition' });
const X11 = COL([V('TextView', { id: 'tvStan', text: '…', textSize: '22sp' }), V('TextView', { id: 'tvX', text: '' })]);
// czujnik światła – aktywność implementuje SensorEventListener
const LIGHT_K = (body) => KACT({ impl: 'SensorEventListener', fields: 'private lateinit var sm: SensorManager\nprivate var czujnik: Sensor? = null', create: `sm = getSystemService(Context.SENSOR_SERVICE) as SensorManager\nczujnik = sm.getDefaultSensor(Sensor.TYPE_LIGHT)`, methods: `override fun onResume() {
    super.onResume()
    sm.registerListener(this, czujnik, SensorManager.SENSOR_DELAY_NORMAL)
}

override fun onPause() {
    super.onPause()
    sm.unregisterListener(this)
}

override fun onSensorChanged(event: SensorEvent) {
${ind(body, 4)}
}

override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}` });
const LIGHT_J = (body) => JACT({ impl: 'SensorEventListener', fields: 'private SensorManager sm;\nprivate Sensor czujnik;', create: `sm = (SensorManager) getSystemService(Context.SENSOR_SERVICE);\nczujnik = sm.getDefaultSensor(Sensor.TYPE_LIGHT);`, methods: `@Override
protected void onResume() {
    super.onResume();
    sm.registerListener(this, czujnik, SensorManager.SENSOR_DELAY_NORMAL);
}

@Override
protected void onPause() {
    super.onPause();
    sm.unregisterListener(this);
}

@Override
public void onSensorChanged(SensorEvent event) {
${ind(body, 4)}
}

@Override
public void onAccuracyChanged(Sensor sensor, int accuracy) {}` });
const LIGHT_BODY_K = `val lux = event.values[0].toInt()\nfindViewById<TextView>(R.id.tvX).text = "$lux lx"\nfindViewById<TextView>(R.id.tvStan).text = if (lux < 50) "«Ciemno|Dark»" else "«Jasno|Bright»"`;
const LIGHT_BODY_J = `int lux = (int) event.values[0];\nTextView tvX = findViewById(R.id.tvX);\ntvX.setText(lux + " lx");\nTextView tvStan = findViewById(R.id.tvStan);\ntvStan.setText(lux < 50 ? "«Ciemno|Dark»" : "«Jasno|Bright»");`;
const A11_LIGHT = APP({ xml: X11, kt: LIGHT_K(LIGHT_BODY_K), java: LIGHT_J(LIGHT_BODY_J) });
// akcelerometr – słuchacz jako obiekt
const ACC = (bodyK, bodyJ, o) => APP({ xml: X11,
  kt: KACT({ fields: (o && o.kf ? o.kf + '\n' : '') + `private val sluchacz = object : SensorEventListener {
    override fun onSensorChanged(event: SensorEvent) {
${ind(bodyK, 8)}
    }
    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}
}`, create: `val sm = getSystemService(Context.SENSOR_SERVICE) as SensorManager\nsm.registerListener(sluchacz, sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER), SensorManager.SENSOR_DELAY_UI)` }),
  java: JACT({ fields: (o && o.jf ? o.jf + '\n' : '') + `private final SensorEventListener sluchacz = new SensorEventListener() {
    @Override
    public void onSensorChanged(SensorEvent event) {
${ind(bodyJ, 8)}
    }
    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {}
};`, create: `SensorManager sm = (SensorManager) getSystemService(Context.SENSOR_SERVICE);\nsm.registerListener(sluchacz, sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER), SensorManager.SENSOR_DELAY_UI);` }) });
DICT_ADD({ sluchacz: 'listener', wstrzas: 'shaking' });
const TILT_K = `val x = event.values[0]\nfindViewById<TextView>(R.id.tvStan).text = when {\n    x > 3 -> "«Pochylony w lewo|Tilted left»"\n    x < -3 -> "«Pochylony w prawo|Tilted right»"\n    else -> "«Prosto|Level»"\n}`;
const TILT_J = `float x = event.values[0];\nTextView tvStan = findViewById(R.id.tvStan);\nif (x > 3) tvStan.setText("«Pochylony w lewo|Tilted left»");\nelse if (x < -3) tvStan.setText("«Pochylony w prawo|Tilted right»");\nelse tvStan.setText("«Prosto|Level»");`;
const A11_TILT = ACC(TILT_K, TILT_J);
const SHAKE_K = `val x = event.values[0]\nval y = event.values[1]\nval z = event.values[2]\nval sila = Math.sqrt((x * x + y * y + z * z).toDouble())\nif (sila > 15 && !wstrzas) {\n    potrzasniecia++\n    findViewById<TextView>(R.id.tvStan).text = "«Potrząśnięcia|Shakes»: $potrzasniecia"\n}\nwstrzas = sila > 15`;
const SHAKE_J = `float x = event.values[0];\nfloat y = event.values[1];\nfloat z = event.values[2];\ndouble sila = Math.sqrt(x * x + y * y + z * z);\nif (sila > 15 && !wstrzas) {\n    potrzasniecia++;\n    TextView tvStan = findViewById(R.id.tvStan);\n    tvStan.setText("«Potrząśnięcia|Shakes»: " + potrzasniecia);\n}\nwstrzas = sila > 15;`;
const A11_SHAKE = ACC(SHAKE_K, SHAKE_J, { kf: 'private var potrzasniecia = 0\nprivate var wstrzas = false', jf: 'private int potrzasniecia = 0;\nprivate boolean wstrzas = false;' });
// GPS
const X11_GPS = COL([V('Button', { id: 'btnGps', text: '«POKAŻ POZYCJĘ|SHOW POSITION»' }), V('TextView', { id: 'tvPozycja', text: '', textSize: '20sp' })]);
const GPS_K = KACT({ create: `findViewById<Button>(R.id.btnGps).setOnClickListener {
    if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
        ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.ACCESS_FINE_LOCATION), 1)
    } else {
        pokazPozycje()
    }
}`, methods: `private fun pokazPozycje() {
    val lm = getSystemService(Context.LOCATION_SERVICE) as LocationManager
    lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 1f) { location ->
        findViewById<TextView>(R.id.tvPozycja).text = "\${location.latitude}, \${location.longitude}"
    }
}` });
const GPS_J = JACT({ create: `Button btnGps = findViewById(R.id.btnGps);
btnGps.setOnClickListener(v -> {
    if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
        ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.ACCESS_FINE_LOCATION}, 1);
    } else {
        pokazPozycje();
    }
});`, methods: `private void pokazPozycje() {
    LocationManager lm = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
    lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 1f, location -> {
        TextView tvPozycja = findViewById(R.id.tvPozycja);
        tvPozycja.setText(location.getLatitude() + ", " + location.getLongitude());
    });
}` });
const A11_GPS = APP({ xml: X11_GPS, kt: GPS_K, java: GPS_J });
DICT_ADD({ location: 'location' });
CH({
  id: 'czujniki', icon: { neutral: '📡', robot: '📡', mechanik: '📡', profesor: '📡' },
  name: { neutral: T('Czujniki i lokalizacja', 'Sensors and location'), robot: T('Zmysły robota', 'The robot’s senses'), mechanik: T('Czujniki w pojeździe', 'Sensors in the vehicle'), profesor: T('Czujniki urządzenia mobilnego', 'Mobile device sensors') },
  topic: T('SensorManager, typy czujników, SensorEventListener, onSensorChanged i event.values, rejestracja w onResume / onPause, akcelerometr, czujnik światła i zbliżeniowy, wykrywanie potrząśnięcia, GPS: uprawnienia i LocationManager', 'SensorManager, sensor types, SensorEventListener, onSensorChanged and event.values, registering in onResume / onPause, accelerometer, light and proximity sensors, shake detection, GPS: permissions and LocationManager'),
  ek: ['2.1', '2.6', '2.7'],
  lessons: [
    LES('cz-podstawy', T('SensorManager i czujnik światła', 'SensorManager and the light sensor'), {
      theory: T(`<p>Telefon ma wiele <b>czujników</b>. Dostęp do nich daje usługa systemowa <code>SensorManager</code>:</p>
${TABLE(['Stała Sensor.TYPE_…', 'Mierzy', 'event.values'], [['ACCELEROMETER', 'przyspieszenie (z grawitacją)', '[x, y, z] w m/s²'], ['GYROSCOPE', 'prędkość obrotu', '[x, y, z] w rad/s'], ['LIGHT', 'natężenie światła', '[lux]'], ['PROXIMITY', 'odległość od przeszkody (np. ucha)', '[cm]'], ['MAGNETIC_FIELD', 'pole magnetyczne (kompas)', '[x, y, z] w µT'], ['PRESSURE', 'ciśnienie (barometr)', '[hPa]']])}
<p>Odczyty przychodzą do <b>słuchacza</b> <code>SensorEventListener</code> (metody <code>onSensorChanged</code> i <code>onAccuracyChanged</code>). Słuchacza <b>rejestrujesz w onResume</b> i <b>wyrejestrowujesz w onPause</b> – czujnik nie zużywa baterii, gdy aplikacja jest w tle:</p>
${SNIP(`class MainActivity : AppCompatActivity(), SensorEventListener {
    private lateinit var sm: SensorManager
    private var czujnik: Sensor? = null
    // onCreate:
    //   sm = getSystemService(Context.SENSOR_SERVICE) as SensorManager
    //   czujnik = sm.getDefaultSensor(Sensor.TYPE_LIGHT)     // null, gdy brak czujnika
    override fun onResume() { super.onResume(); sm.registerListener(this, czujnik, SensorManager.SENSOR_DELAY_NORMAL) }
    override fun onPause() { super.onPause(); sm.unregisterListener(this) }
    override fun onSensorChanged(event: SensorEvent) {
        val lux = event.values[0]
    }
    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}
}`, `public class MainActivity extends AppCompatActivity implements SensorEventListener {
    private SensorManager sm;
    private Sensor czujnik;
    // onCreate:
    //   sm = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
    //   czujnik = sm.getDefaultSensor(Sensor.TYPE_LIGHT);   // null, gdy brak czujnika
    @Override protected void onResume() { super.onResume(); sm.registerListener(this, czujnik, SensorManager.SENSOR_DELAY_NORMAL); }
    @Override protected void onPause() { super.onPause(); sm.unregisterListener(this); }
    @Override public void onSensorChanged(SensorEvent event) {
        float lux = event.values[0];
    }
    @Override public void onAccuracyChanged(Sensor sensor, int accuracy) {}
}`)}
${TIP('W emulatorze wartości czujników ustawisz w <i>Extended Controls → Virtual sensors</i> (tu: panel czujników obok ekranu).')}`,
      `<p>A phone has many <b>sensors</b>. Access is given by the <code>SensorManager</code> system service:</p>
${TABLE(['Sensor.TYPE_… constant', 'Measures', 'event.values'], [['ACCELEROMETER', 'acceleration (with gravity)', '[x, y, z] in m/s²'], ['GYROSCOPE', 'rotation speed', '[x, y, z] in rad/s'], ['LIGHT', 'light level', '[lux]'], ['PROXIMITY', 'distance to an obstacle (e.g. an ear)', '[cm]'], ['MAGNETIC_FIELD', 'magnetic field (compass)', '[x, y, z] in µT'], ['PRESSURE', 'pressure (barometer)', '[hPa]']])}
<p>Readings arrive at a <b>listener</b> <code>SensorEventListener</code> (methods <code>onSensorChanged</code> and <code>onAccuracyChanged</code>). <b>Register</b> it in <b>onResume</b> and <b>unregister</b> it in <b>onPause</b> – the sensor does not drain the battery while the app is in the background:</p>
${SNIP(`class MainActivity : AppCompatActivity(), SensorEventListener {
    private lateinit var sm: SensorManager
    private var sensor: Sensor? = null
    // onCreate:
    //   sm = getSystemService(Context.SENSOR_SERVICE) as SensorManager
    //   sensor = sm.getDefaultSensor(Sensor.TYPE_LIGHT)     // null when there is no sensor
    override fun onResume() { super.onResume(); sm.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL) }
    override fun onPause() { super.onPause(); sm.unregisterListener(this) }
    override fun onSensorChanged(event: SensorEvent) {
        val lux = event.values[0]
    }
    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}
}`, `public class MainActivity extends AppCompatActivity implements SensorEventListener {
    private SensorManager sm;
    private Sensor sensor;
    // onCreate:
    //   sm = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
    //   sensor = sm.getDefaultSensor(Sensor.TYPE_LIGHT);   // null when there is no sensor
    @Override protected void onResume() { super.onResume(); sm.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL); }
    @Override protected void onPause() { super.onPause(); sm.unregisterListener(this); }
    @Override public void onSensorChanged(SensorEvent event) {
        float lux = event.values[0];
    }
    @Override public void onAccuracyChanged(Sensor sensor, int accuracy) {}
}`)}
${TIP('In the emulator set sensor values in <i>Extended Controls → Virtual sensors</i> (here: the sensor panel next to the screen).')}`),
      ex: [EX(T('Czujnik światła', 'The light sensor'), A11_LIGHT, { cap: T('Zmień natężenie światła w panelu czujników.', 'Change the light level in the sensor panel.'), steps: [['sensor', 'light', 20], ['text', 'tvStan', '«Ciemno|Dark»']] })],
      tasks: [
        QZ(1, T('Która usługa systemowa daje dostęp do czujników?', 'Which system service gives access to sensors?'), ['SensorManager', 'LocationManager', 'AudioManager', 'PackageManager'], T('getSystemService(Context.SENSOR_SERVICE).', 'getSystemService(Context.SENSOR_SERVICE).')),
        QZ(1, T('Który czujnik zmierzy natężenie światła?', 'Which sensor measures light level?'), ['Sensor.TYPE_LIGHT', 'Sensor.TYPE_PROXIMITY', 'Sensor.TYPE_GYROSCOPE', 'Sensor.TYPE_PRESSURE'], T('Wynik w luksach (lx).', 'The result is in lux (lx).')),
        QZ(2, T('Gdzie najlepiej wyrejestrować słuchacza czujnika?', 'Where is the best place to unregister a sensor listener?'), ['onPause', 'onCreate', 'onSensorChanged', T('nigdzie', 'nowhere')], T('Rejestracja w onResume, wyrejestrowanie w onPause – oszczędność baterii.', 'Register in onResume, unregister in onPause – saves battery.')),
        QZ(2, T('Co zwraca getDefaultSensor, gdy urządzenie nie ma danego czujnika?', 'What does getDefaultSensor return when the device lacks the sensor?'), ['null', '0', T('czujnik zastępczy', 'a fallback sensor'), T('wyjątek', 'an exception')], T('Dlatego aplikacja powinna to sprawdzić.', 'That is why the app should check it.')),
        QZ(3, T('Do czego służy czujnik zbliżeniowy w aplikacji Telefon?', 'What is the proximity sensor used for in the Phone app?'), [T('wygasza ekran przy uchu podczas rozmowy', 'it turns the screen off next to the ear during a call'), T('mierzy odległość do GPS', 'it measures the distance to GPS'), T('wykrywa światło', 'it detects light'), T('liczy kroki', 'it counts steps')], T('Zapobiega przypadkowym dotknięciom policzkiem.', 'It prevents accidental cheek touches.')),
        QZ(1, T('Jaka jednostka ma odczyt czujnika światła?', 'What unit is the light sensor reading in?'), [T('luks (lx)', 'lux (lx)'), 'm/s²', 'hPa', 'cm'], T('Pochmurny dzień to ok. 1000 lx, pokój – 100–300 lx.', 'A cloudy day is about 1000 lx, a room – 100–300 lx.')),
        QZ(2, T('Którą stałą wybierzesz, gdy chcesz częstych odczytów do gry?', 'Which constant do you choose for frequent readings in a game?'), ['SensorManager.SENSOR_DELAY_GAME', 'SensorManager.SENSOR_DELAY_NORMAL', 'Sensor.TYPE_GAME', 'SensorManager.FAST'], T('Są też SENSOR_DELAY_UI i SENSOR_DELAY_FASTEST.', 'There are also SENSOR_DELAY_UI and SENSOR_DELAY_FASTEST.')),
        OUT(1, T('Co pokaże tvStan przy natężeniu 30 lx?', 'What does tvStan show at 30 lx?'), A11_LIGHT, [['sensor', 'light', 30]], 'tvStan', ['«Jasno|Bright»', '30 lx', '…'], T('30 < 50 – ciemno.', '30 < 50 – dark.')),
        OUT(2, T('Co pokaże tvX po zmianie światła na 400, a potem na 49,7?', 'What does tvX show after the light changes to 400 and then to 49.7?'), A11_LIGHT, [['sensor', 'light', 400], ['sensor', 'light', 49.7]], 'tvX', ['400 lx', '50 lx', '49.7 lx'], T('Wartość jest obcinana do liczby całkowitej: 49.', 'The value is truncated to an integer: 49.')),
        FILL(1, T('Uzupełnij typ czujnika światła.', 'Fill in the light sensor type.'), APP({ xml: X11, kt: A11_LIGHT.kt['MainActivity.kt'].replace('Sensor.TYPE_LIGHT', 'Sensor.__{TYPE_LIGHT}__'), java: A11_LIGHT.java['MainActivity.java'].replace('Sensor.TYPE_LIGHT', 'Sensor.__{TYPE_LIGHT}__') }),
          T('TYPE_LIGHT – czujnik światła.', 'TYPE_LIGHT – the light sensor.'), { steps: [['sensor', 'light', 10], ['text', 'tvStan', '«Ciemno|Dark»']] }),
        FILL(2, T('Uzupełnij metodę, która dostaje nowe odczyty czujnika.', 'Fill in the method that receives new sensor readings.'), APP({ xml: X11, kt: A11_LIGHT.kt['MainActivity.kt'].replace('override fun onSensorChanged', 'override fun __{onSensorChanged}__'), java: A11_LIGHT.java['MainActivity.java'].replace('public void onSensorChanged', 'public void __{onSensorChanged}__') }),
          T('onSensorChanged(event) – event.values to odczyty.', 'onSensorChanged(event) – event.values are the readings.'), { steps: [['sensor', 'light', 200], ['text', 'tvStan', '«Jasno|Bright»']] }),
        BUG(2, T('Kliknij linię z błędem: tekst na ekranie nigdy się nie zmienia.', 'Click the buggy line: the screen text never changes.'), A11_LIGHT,
          { kt: ['    sm.registerListener(this, czujnik, SensorManager.SENSOR_DELAY_NORMAL)', '    sm.unregisterListener(this)'], java: ['    sm.registerListener(this, czujnik, SensorManager.SENSOR_DELAY_NORMAL);', '    sm.unregisterListener(this);'] }, T('W onResume słuchacz musi być zarejestrowany, a nie wyrejestrowany.', 'In onResume the listener must be registered, not unregistered.'), { steps: [['sensor', 'light', 10], ['text', 'tvStan', '«Ciemno|Dark»']] }),
        CODE(2, T('W onSensorChanged ustaw w tvStan „Noc”, gdy natężenie < 10 lx, „Dzień” w przeciwnym razie.', 'In onSensorChanged set tvStan to “Night” when the level < 10 lx, “Day” otherwise.'), APP({ xml: X11, kt: LIGHT_K('⟦val lux = event.values[0]\nfindViewById<TextView>(R.id.tvStan).text = if (lux < 10) "«Noc|Night»" else "«Dzień|Day»"⟧'), java: LIGHT_J('⟦float lux = event.values[0];\nTextView tvStan = findViewById(R.id.tvStan);\ntvStan.setText(lux < 10 ? "«Noc|Night»" : "«Dzień|Day»");⟧') }),
          [['sensor', 'light', 5], ['text', 'tvStan', '«Noc|Night»'], ['sensor', 'light', 10], ['text', 'tvStan', '«Dzień|Day»']]),
      ],
    }),
    LES('cz-ruch', T('Akcelerometr: pochylenie i potrząśnięcie', 'Accelerometer: tilt and shake'), {
      theory: T(`<p><b>Akcelerometr</b> mierzy przyspieszenie w trzech osiach (m/s²). Gdy telefon leży płasko ekranem do góry, grawitacja daje ok. <b>9,81</b> w osi z, a x i y są bliskie 0:</p>
${TABLE(['Oś', 'Kierunek', 'Przykład'], [['x', 'w lewo / w prawo', 'pochylenie w lewo → x > 0'], ['y', 'w dół / w górę ekranu', 'telefon pionowo → y ≈ 9,81'], ['z', 'prostopadle do ekranu', 'leży płasko → z ≈ 9,81']])}
<p><b>Potrząśnięcie</b> rozpoznasz po dużej wypadkowej sile: <code>√(x² + y² + z²)</code> wyraźnie większej od 9,81 (np. &gt; 15). Czujnik wysyła odczyty wiele razy na sekundę, więc jedno potrząśnięcie liczymy raz – w chwili przekroczenia progu (pole <code>wstrzas</code>).</p>
${SNIP(SHAKE_K, SHAKE_J)}
${TIP('Słuchacza nie musi implementować aktywność – może to być osobny obiekt (' + KJ('<code>object : SensorEventListener { … }</code>', 'klasa anonimowa <code>new SensorEventListener() { … }</code>') + ').')}`,
      `<p>The <b>accelerometer</b> measures acceleration on three axes (m/s²). When the phone lies flat, screen up, gravity gives about <b>9.81</b> on z, and x and y are close to 0:</p>
${TABLE(['Axis', 'Direction', 'Example'], [['x', 'left / right', 'tilted left → x > 0'], ['y', 'down / up the screen', 'phone upright → y ≈ 9.81'], ['z', 'perpendicular to the screen', 'lying flat → z ≈ 9.81']])}
<p>A <b>shake</b> is recognised by a large resulting force: <code>√(x² + y² + z²)</code> clearly above 9.81 (e.g. &gt; 15). The sensor sends readings many times a second, so one shake is counted once – when the threshold is crossed (the <code>shaking</code> field).</p>
${SNIP(SHAKE_K, SHAKE_J)}
${TIP('The listener does not have to be the activity – it can be a separate object (' + KJ('<code>object : SensorEventListener { … }</code>', 'an anonymous class <code>new SensorEventListener() { … }</code>') + ').')}`),
      ex: [EX(T('Poziomica', 'A spirit level'), A11_TILT, { cap: T('Zmień oś x akcelerometru w panelu czujników.', 'Change the accelerometer x axis in the sensor panel.'), steps: [['sensor', 'accel', [5, 8, 2]], ['text', 'tvStan', '«Pochylony w lewo|Tilted left»']] }), EX(T('Licznik potrząśnięć', 'A shake counter'), A11_SHAKE, { steps: [['sensor', 'accel', [12, 14, 3]], ['text', 'tvStan', '«Potrząśnięcia|Shakes»: 1']] })],
      tasks: [
        QZ(1, T('Ile wynosi odczyt osi z akcelerometru, gdy telefon leży płasko na stole?', 'What is the accelerometer z reading when the phone lies flat on a table?'), [T('około 9,81', 'about 9.81'), '0', '-1', '100'], T('Grawitacja: 9,81 m/s².', 'Gravity: 9.81 m/s².')),
        QZ(2, T('Ile wartości ma event.values dla akcelerometru?', 'How many values does event.values have for the accelerometer?'), ['3', '1', '2', '6'], T('x, y, z.', 'x, y, z.')),
        QZ(3, T('Jak rozpoznać potrząśnięcie telefonem?', 'How do you recognise a shake?'), [T('wypadkowa siła √(x²+y²+z²) znacznie większa niż 9,81', 'the resulting force √(x²+y²+z²) far above 9.81'), T('x = 0', 'x = 0'), T('czujnik światła < 10', 'light sensor < 10'), T('z = 9,81', 'z = 9.81')], T('Spokojny telefon daje ok. 9,81 niezależnie od położenia.', 'A still phone gives about 9.81 whatever its position.')),
        OUT(1, T('Co pokaże tvStan dla odczytu x = -5, y = 8, z = 2?', 'What does tvStan show for x = -5, y = 8, z = 2?'), A11_TILT, [['sensor', 'accel', [-5, 8, 2]]], 'tvStan', ['«Pochylony w lewo|Tilted left»', '«Prosto|Level»', '-5'], T('x < -3 – pochylony w prawo.', 'x < -3 – tilted right.')),
        OUT(2, T('Co pokaże tvStan po odczytach (1, 9, 2), a potem (2, 3, 9)?', 'What does tvStan show after readings (1, 9, 2) and then (2, 3, 9)?'), A11_TILT, [['sensor', 'accel', [1, 9, 2]], ['sensor', 'accel', [2, 3, 9]]], 'tvStan', ['«Pochylony w lewo|Tilted left»', '«Pochylony w prawo|Tilted right»', '…'], T('Oba odczyty mają |x| ≤ 3 – prosto.', 'Both readings have |x| ≤ 3 – level.')),
        OUT(3, T('Co pokaże tvStan po odczytach (12, 14, 3), (0, 9.8, 0), (15, 10, 5)?', 'What does tvStan show after readings (12, 14, 3), (0, 9.8, 0), (15, 10, 5)?'), A11_SHAKE, [['sensor', 'accel', [12, 14, 3]], ['sensor', 'accel', [0, 9.8, 0]], ['sensor', 'accel', [15, 10, 5]]], 'tvStan', ['«Potrząśnięcia|Shakes»: 3', '«Potrząśnięcia|Shakes»: 1', '…'], T('Środkowy odczyt to spokojny telefon (≈ 9,8) – liczą się 2 potrząśnięcia.', 'The middle reading is a still phone (≈ 9.8) – 2 shakes count.')),
        FILL(2, T('Uzupełnij typ czujnika ruchu.', 'Fill in the motion sensor type.'), APP({ xml: X11, kt: A11_TILT.kt['MainActivity.kt'].replace('Sensor.TYPE_ACCELEROMETER', 'Sensor.__{TYPE_ACCELEROMETER}__'), java: A11_TILT.java['MainActivity.java'].replace('Sensor.TYPE_ACCELEROMETER', 'Sensor.__{TYPE_ACCELEROMETER}__') }),
          T('Akcelerometr mierzy przyspieszenie (też grawitację).', 'The accelerometer measures acceleration (including gravity).'), { steps: [['sensor', 'accel', [6, 7, 1]], ['text', 'tvStan', '«Pochylony w lewo|Tilted left»']] }),
        BUG(3, T('Kliknij linię z błędem: licznik potrząśnięć rośnie nawet, gdy telefon leży spokojnie.', 'Click the buggy line: the shake counter grows even when the phone lies still.'), A11_SHAKE,
          { kt: ['if (sila > 15 && !wstrzas) {', 'if (sila > 5 && !wstrzas) {'], java: ['if (sila > 15 && !wstrzas) {', 'if (sila > 5 && !wstrzas) {'] }, T('Spokojny telefon ma siłę ≈ 9,81 – próg musi być wyraźnie wyższy.', 'A still phone has a force of ≈ 9.81 – the threshold must be clearly higher.'), { steps: [['sensor', 'accel', [0, 9.8, 0]], ['sensor', 'accel', [0, 0, 9.8]], ['text', 'tvStan', '…']] }),
        CODE(2, T('W słuchaczu akcelerometru wpisz do tvX wartość osi y jako liczbę całkowitą (np. „9”).', 'In the accelerometer listener write the y axis value to tvX as an integer (e.g. “9”).'), ACC('⟦findViewById<TextView>(R.id.tvX).text = event.values[1].toInt().toString()⟧', '⟦TextView tvX = findViewById(R.id.tvX);\ntvX.setText(String.valueOf((int) event.values[1]));⟧'),
          [['sensor', 'accel', [0, 9.8, 0.5]], ['text', 'tvX', '9'], ['sensor', 'accel', [0, -4.2, 8]], ['text', 'tvX', '-4']]),
        CODE(3, T('Rozpoznaj położenie: z > 8 → „Leży ekranem do góry”, z < -8 → „Leży ekranem w dół”, inaczej „Trzymany w ręce” (tvStan).', 'Recognise the position: z > 8 → “Face up”, z < -8 → “Face down”, otherwise “In hand” (tvStan).'), ACC('⟦val z = event.values[2]\nfindViewById<TextView>(R.id.tvStan).text = when {\n    z > 8 -> "«Leży ekranem do góry|Face up»"\n    z < -8 -> "«Leży ekranem w dół|Face down»"\n    else -> "«Trzymany w ręce|In hand»"\n}⟧', '⟦float z = event.values[2];\nTextView tvStan = findViewById(R.id.tvStan);\nif (z > 8) tvStan.setText("«Leży ekranem do góry|Face up»");\nelse if (z < -8) tvStan.setText("«Leży ekranem w dół|Face down»");\nelse tvStan.setText("«Trzymany w ręce|In hand»");⟧'),
          [['sensor', 'accel', [0, 0.3, 9.8]], ['text', 'tvStan', '«Leży ekranem do góry|Face up»'], ['sensor', 'accel', [0, 0, -9.8]], ['text', 'tvStan', '«Leży ekranem w dół|Face down»'], ['sensor', 'accel', [0, 9.8, 0.5]], ['text', 'tvStan', '«Trzymany w ręce|In hand»']]),
      ],
    }),
    LES('cz-gps', T('Lokalizacja GPS', 'GPS location'), {
      theory: T(`<p>Pozycję (szerokość i długość geograficzną) daje <code>LocationManager</code> z dostawcy <b>GPS_PROVIDER</b> (satelity) albo <b>NETWORK_PROVIDER</b> (sieci Wi-Fi i komórkowe). Lokalizacja to dane wrażliwe, dlatego potrzebne jest <b>uprawnienie</b>:</p>
${XML('<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />')}
<p>…a od Androida 6.0 także <b>zgoda użytkownika w czasie działania</b> – zanim zaczniesz pobierać pozycję, sprawdź uprawnienie i ewentualnie o nie poproś:</p>
${SNIP(GPS_K.replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\)\n/, '').replace(/\n}\n$/, '').replace(/^ {8}/gm, '').replace(/^ {4}/gm, '').trim(), GPS_J.replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\);\n/, '').replace(/\n}\n$/, '').replace(/^ {8}/gm, '').replace(/^ {4}/gm, '').trim())}
${TABLE(['Właściwość Location', 'Znaczenie'], [[KJ('latitude', 'getLatitude()'), 'szerokość geograficzna (−90…90)'], [KJ('longitude', 'getLongitude()'), 'długość geograficzna (−180…180)'], [KJ('accuracy', 'getAccuracy()'), 'dokładność w metrach'], [KJ('speed', 'getSpeed()'), 'prędkość w m/s']])}
${TIP('W emulatorze pozycję ustawisz w Extended Controls → Location (tu: panel lokalizacji). Domyślnie: Warszawa.')}`,
      `<p>The position (latitude and longitude) comes from <code>LocationManager</code> via <b>GPS_PROVIDER</b> (satellites) or <b>NETWORK_PROVIDER</b> (Wi-Fi and cell networks). Location is sensitive data, so a <b>permission</b> is required:</p>
${XML('<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />')}
<p>…and since Android 6.0 also the <b>user’s consent at runtime</b> – before getting the position check the permission and ask for it if needed:</p>
${SNIP(GPS_K.replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\)\n/, '').replace(/\n}\n$/, '').replace(/^ {8}/gm, '').replace(/^ {4}/gm, '').trim(), GPS_J.replace(/^[\s\S]*?setContentView\(R\.layout\.activity_main\);\n/, '').replace(/\n}\n$/, '').replace(/^ {8}/gm, '').replace(/^ {4}/gm, '').trim())}
${TABLE(['Location property', 'Meaning'], [[KJ('latitude', 'getLatitude()'), 'latitude (−90…90)'], [KJ('longitude', 'getLongitude()'), 'longitude (−180…180)'], [KJ('accuracy', 'getAccuracy()'), 'accuracy in metres'], [KJ('speed', 'getSpeed()'), 'speed in m/s']])}
${TIP('In the emulator set the position in Extended Controls → Location (here: the location panel). Default: Warsaw.')}`),
      ex: [EX(T('Gdzie jestem?', 'Where am I?'), A11_GPS, { cap: T('Kliknij przycisk – emulator zapyta o zgodę na lokalizację.', 'Click the button – the emulator asks for location consent.'), steps: [['click', 'btnGps'], ['wait', 400], ['textHas', 'tvPozycja', '52.2297']] })],
      tasks: [
        QZ(1, T('Które uprawnienie pozwala na dokładną lokalizację GPS?', 'Which permission allows precise GPS location?'), ['ACCESS_FINE_LOCATION', 'INTERNET', 'CAMERA', 'ACCESS_WIFI_STATE'], T('COARSE_LOCATION daje lokalizację przybliżoną.', 'COARSE_LOCATION gives an approximate location.')),
        QZ(2, T('Dlaczego samo wpisanie uprawnienia do manifestu nie wystarcza?', 'Why is declaring the permission in the manifest not enough?'), [T('lokalizacja to uprawnienie niebezpieczne – użytkownik musi wyrazić zgodę w czasie działania', 'location is a dangerous permission – the user must consent at runtime'), T('bo GPS jest płatny', 'GPS costs money'), T('bo manifest jest ignorowany', 'the manifest is ignored'), T('wystarcza', 'it is enough')], T('Od Androida 6.0 (API 23).', 'Since Android 6.0 (API 23).')),
        QZ(2, T('Który dostawca lokalizacji korzysta z satelitów?', 'Which location provider uses satellites?'), ['LocationManager.GPS_PROVIDER', 'LocationManager.NETWORK_PROVIDER', 'LocationManager.PASSIVE_PROVIDER', 'LocationManager.WIFI'], T('GPS działa najlepiej pod otwartym niebem.', 'GPS works best under the open sky.')),
        QZ(2, T('Które pole przechowuje szerokość geograficzną w obiekcie Location?', 'Which field holds the latitude in a Location object?'), [KJ('latitude', 'getLatitude()'), KJ('longitude', 'getLongitude()'), KJ('altitude', 'getAltitude()'), KJ('bearing', 'getBearing()')], T('Szerokość: północ–południe, długość: wschód–zachód.', 'Latitude: north–south, longitude: east–west.')),
        QZ(3, T('Co zrobi aplikacja, gdy użytkownik odmówi zgody na lokalizację?', 'What should the app do when the user denies location consent?'), [T('działać dalej bez lokalizacji i wyjaśnić, czego brakuje', 'keep working without location and explain what is missing'), T('zamknąć się', 'close itself'), T('pytać w pętli bez końca', 'ask endlessly in a loop'), T('pobrać lokalizację mimo to', 'get the location anyway')], T('Wynik prośby przychodzi do onRequestPermissionsResult.', 'The request result arrives in onRequestPermissionsResult.')),
        OUT(2, T('Co pokaże tvPozycja po kliknięciu (zgoda już udzielona) przy pozycji emulatora 50.0614, 19.9366 (Kraków)?', 'What does tvPozycja show after clicking (consent already given) with the emulator at 50.0614, 19.9366 (Cracow)?'), A11_GPS, [['location', 50.0614, 19.9366], ['click', 'btnGps'], ['wait', 400]], 'tvPozycja', ['52.2297, 21.0122', '19.9366, 50.0614', ''], T('Najpierw szerokość, potem długość.', 'Latitude first, then longitude.')),
        CODE(3, T('W pokazPozycje wpisz do tvPozycja tekst „Szer: <szerokość>” (pozycję podaje słuchacz lokalizacji).', 'In pokazPozycje write “Lat: <latitude>” to tvPozycja (the location listener gives the position).'), APP({ xml: X11_GPS, kt: GPS_K.replace('findViewById<TextView>(R.id.tvPozycja).text = "${location.latitude}, ${location.longitude}"', '⟦findViewById<TextView>(R.id.tvPozycja).text = "«Szer|Lat»: ${location.latitude}"⟧'), java: GPS_J.replace(/TextView tvPozycja = findViewById\(R\.id\.tvPozycja\);\n(\s*)tvPozycja\.setText\(location\.getLatitude\(\) \+ ", " \+ location\.getLongitude\(\)\);/, (m, sp) => '⟦TextView tvPozycja = findViewById(R.id.tvPozycja);\n' + sp + 'tvPozycja.setText("«Szer|Lat»: " + location.getLatitude());⟧') }),
          [['location', 54.352, 18.6466], ['click', 'btnGps'], ['wait', 400], ['text', 'tvPozycja', '«Szer|Lat»: 54.352']]),
      ],
    }),
  ],
});
