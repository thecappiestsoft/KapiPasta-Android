// Dział 13: Multimedia
DICT_ADD({ odtwarzacz: 'player', btnGraj: 'btnPlay', btnPauza: 'btnPause', btnStop: 'btnStop', tvStatus: 'tvStatus', dzwonek: 'bell', muzyka: 'music', film: 'film', vvFilm: 'vvFilm', btnFilm: 'btnFilm', btnWibruj: 'btnVibrate', btnSygnal: 'btnTone', wibrator: 'vibrator', ton: 'tone', zakonczono: 'finished', btnPetla: 'btnLoop' });
const RAW = (ms) => `duration=${ms}ms\n(«symulowany plik dźwiękowy – w prawdziwym projekcie to plik MP3/OGG|a simulated sound file – in a real project an MP3/OGG file»)`;
const F13 = { 'raw/dzwonek.ogg': RAW(800), 'raw/muzyka.mp3': RAW(60000) };
const X13 = COL([V('Button', { id: 'btnGraj', text: '«GRAJ|PLAY»' }), V('Button', { id: 'btnPauza', text: '«PAUZA|PAUSE»' }), V('Button', { id: 'btnStop', text: 'STOP' }), V('TextView', { id: 'tvStatus', text: '«Zatrzymany|Stopped»', textSize: '20sp' })]);
const MP_K = (o) => KACT({ fields: 'private var odtwarzacz: MediaPlayer? = null', create: `odtwarzacz = MediaPlayer.create(this, R.raw.${(o && o.raw) || 'muzyka'})
val tvStatus = findViewById<TextView>(R.id.tvStatus)
findViewById<Button>(R.id.btnGraj).setOnClickListener {
${(o && o.mark) ? '⟦' : ''}    odtwarzacz?.start()
    tvStatus.text = "«Gra|Playing»"${(o && o.mark) ? '⟧' : ''}
}
findViewById<Button>(R.id.btnPauza).setOnClickListener {
    odtwarzacz?.pause()
    tvStatus.text = "«Pauza|Paused»"
}
findViewById<Button>(R.id.btnStop).setOnClickListener {
    if (odtwarzacz?.isPlaying == true) odtwarzacz?.pause()
    odtwarzacz?.seekTo(0)
    tvStatus.text = "«Zatrzymany|Stopped»"
}${(o && o.extraK) ? '\n' + o.extraK : ''}`, methods: `override fun onDestroy() {
    super.onDestroy()
    odtwarzacz?.release()
    odtwarzacz = null
}` });
const MP_J = (o) => JACT({ fields: 'private MediaPlayer odtwarzacz;', create: `odtwarzacz = MediaPlayer.create(this, R.raw.${(o && o.raw) || 'muzyka'});
TextView tvStatus = findViewById(R.id.tvStatus);
Button btnGraj = findViewById(R.id.btnGraj);
Button btnPauza = findViewById(R.id.btnPauza);
Button btnStop = findViewById(R.id.btnStop);
btnGraj.setOnClickListener(v -> {
${(o && o.mark) ? '⟦' : ''}    odtwarzacz.start();
    tvStatus.setText("«Gra|Playing»");${(o && o.mark) ? '⟧' : ''}
});
btnPauza.setOnClickListener(v -> {
    odtwarzacz.pause();
    tvStatus.setText("«Pauza|Paused»");
});
btnStop.setOnClickListener(v -> {
    if (odtwarzacz.isPlaying()) odtwarzacz.pause();
    odtwarzacz.seekTo(0);
    tvStatus.setText("«Zatrzymany|Stopped»");
});${(o && o.extraJ) ? '\n' + o.extraJ : ''}`, methods: `@Override
protected void onDestroy() {
    super.onDestroy();
    if (odtwarzacz != null) {
        odtwarzacz.release();
        odtwarzacz = null;
    }
}` });
const A13 = APP({ xml: X13, files: F13, kt: MP_K(), java: MP_J() });
// dzwonek z informacją o końcu odtwarzania
const DONE_K = `odtwarzacz?.setOnCompletionListener {\n    tvStatus.text = "«Zakończono|Finished»"\n}`;
const DONE_J = `odtwarzacz.setOnCompletionListener(mp -> tvStatus.setText("«Zakończono|Finished»"));`;
const A13_DONE = APP({ xml: X13, files: F13, kt: MP_K({ raw: 'dzwonek', extraK: DONE_K }), java: MP_J({ raw: 'dzwonek', extraJ: DONE_J }) });
// wideo
const X13_VID = COL([V('VideoView', { id: 'vvFilm', w: 'm', h: '200dp' }), V('Button', { id: 'btnFilm', text: '«ODTWÓRZ FILM|PLAY VIDEO»' }), V('TextView', { id: 'tvStatus', text: '' })]);
const VID_K = `val vvFilm = findViewById<VideoView>(R.id.vvFilm)
vvFilm.setVideoURI(Uri.parse("android.resource://" + packageName + "/" + R.raw.film))
vvFilm.setOnCompletionListener { findViewById<TextView>(R.id.tvStatus).text = "«Koniec filmu|End of video»" }
findViewById<Button>(R.id.btnFilm).setOnClickListener {
    if (vvFilm.isPlaying) vvFilm.pause() else vvFilm.start()
    findViewById<TextView>(R.id.tvStatus).text = if (vvFilm.isPlaying) "«Odtwarzanie|Playing»" else "«Pauza|Paused»"
}`;
const VID_J = `VideoView vvFilm = findViewById(R.id.vvFilm);
vvFilm.setVideoURI(Uri.parse("android.resource://" + getPackageName() + "/" + R.raw.film));
TextView tvStatus = findViewById(R.id.tvStatus);
vvFilm.setOnCompletionListener(mp -> tvStatus.setText("«Koniec filmu|End of video»"));
Button btnFilm = findViewById(R.id.btnFilm);
btnFilm.setOnClickListener(v -> {
    if (vvFilm.isPlaying()) vvFilm.pause(); else vvFilm.start();
    tvStatus.setText(vvFilm.isPlaying() ? "«Odtwarzanie|Playing»" : "«Pauza|Paused»");
});`;
const A13_VID = APP({ xml: X13_VID, files: { 'raw/film.mp4': RAW(1200) }, kt: KACT({ create: VID_K }), java: JACT({ create: VID_J }) });
// wibracje i sygnał
const X13_FX = COL([V('Button', { id: 'btnWibruj', text: '«WIBRUJ|VIBRATE»' }), V('Button', { id: 'btnSygnal', text: '«SYGNAŁ|BEEP»' }), V('TextView', { id: 'tvStatus', text: '' })]);
const FX_K = `val wibrator = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
findViewById<Button>(R.id.btnWibruj).setOnClickListener {
    wibrator.vibrate(VibrationEffect.createOneShot(300, VibrationEffect.DEFAULT_AMPLITUDE))
}
val ton = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100)
findViewById<Button>(R.id.btnSygnal).setOnClickListener {
    ton.startTone(ToneGenerator.TONE_PROP_BEEP, 200)
}`;
const FX_J = `Vibrator wibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
Button btnWibruj = findViewById(R.id.btnWibruj);
btnWibruj.setOnClickListener(v -> wibrator.vibrate(VibrationEffect.createOneShot(300, VibrationEffect.DEFAULT_AMPLITUDE)));
ToneGenerator ton = new ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100);
Button btnSygnal = findViewById(R.id.btnSygnal);
btnSygnal.setOnClickListener(v -> ton.startTone(ToneGenerator.TONE_PROP_BEEP, 200));`;
const A13_FX = APP({ xml: X13_FX, kt: KACT({ create: FX_K }), java: JACT({ create: FX_J }) });
CH({
  id: 'multimedia', icon: { neutral: '🎵', robot: '🎵', mechanik: '🎵', profesor: '🎵' },
  name: { neutral: T('Multimedia', 'Multimedia'), robot: T('Głos i ruch robota', 'The robot’s voice and motion'), mechanik: T('Klakson i wibracje', 'The horn and vibrations'), profesor: T('Dźwięk, obraz i wibracje', 'Sound, video and vibration') },
  topic: T('zasoby res/raw, MediaPlayer (create, start, pause, seekTo, isPlaying, release), słuchacz końca odtwarzania, pętla, VideoView i Uri, Vibrator, ToneGenerator, cykl życia odtwarzacza', 'res/raw resources, MediaPlayer (create, start, pause, seekTo, isPlaying, release), the completion listener, looping, VideoView and Uri, Vibrator, ToneGenerator, the player lifecycle'),
  ek: ['2.4', '2.6', '2.7'],
  lessons: [
    LES('mm-dzwiek', T('Dźwięk: MediaPlayer', 'Sound: MediaPlayer'), {
      theory: T(`<p>Pliki dźwiękowe (MP3, OGG, WAV) umieszczasz w folderze <code>res/raw</code> (nazwy jak w drawable: małe litery, cyfry, _). Odtwarza je <b>MediaPlayer</b>:</p>
${SNIP(`private var odtwarzacz: MediaPlayer? = null
// onCreate:
odtwarzacz = MediaPlayer.create(this, R.raw.muzyka)   // tworzy i przygotowuje
odtwarzacz?.start()                                   // graj
odtwarzacz?.pause()                                   // pauza (start() wznawia)
odtwarzacz?.seekTo(0)                                 // przewiń na początek (ms)
val gra = odtwarzacz?.isPlaying                       // czy gra
// onDestroy:
odtwarzacz?.release()                                 // zwolnij zasoby
odtwarzacz = null`, `private MediaPlayer odtwarzacz;
// onCreate:
odtwarzacz = MediaPlayer.create(this, R.raw.muzyka);  // tworzy i przygotowuje
odtwarzacz.start();                                   // graj
odtwarzacz.pause();                                   // pauza (start() wznawia)
odtwarzacz.seekTo(0);                                 // przewiń na początek (ms)
boolean gra = odtwarzacz.isPlaying();                 // czy gra
// onDestroy:
odtwarzacz.release();                                 // zwolnij zasoby
odtwarzacz = null;`)}
${TABLE(['Metoda / właściwość', 'Znaczenie'], [['duration, currentPosition', 'długość i bieżąca pozycja w milisekundach'], ['isLooping = true', 'odtwarzanie w pętli'], ['setOnCompletionListener', 'kod wykonywany po zakończeniu utworu'], ['stop()', 'zatrzymuje; przed kolejnym start() trzeba wywołać prepare()'], ['release()', 'zwalnia odtwarzacz – po nim obiektu nie wolno używać']])}
${WARN('Odtwarzacz zajmuje pamięć i sprzęt audio. Zwolnij go w onDestroy (albo onStop) – inaczej muzyka może grać dalej po zamknięciu ekranu.')}
${TIP('W tym emulatorze pliki dźwiękowe są symulowane: pierwsza linia pliku „duration=…ms” podaje długość utworu.')}`,
      `<p>Sound files (MP3, OGG, WAV) go into the <code>res/raw</code> folder (names as in drawable: lowercase, digits, _). They are played by <b>MediaPlayer</b>:</p>
${SNIP(`private var player: MediaPlayer? = null
// onCreate:
player = MediaPlayer.create(this, R.raw.music)       // creates and prepares
player?.start()                                       // play
player?.pause()                                       // pause (start() resumes)
player?.seekTo(0)                                     // rewind to the start (ms)
val playing = player?.isPlaying                       // is it playing
// onDestroy:
player?.release()                                     // free the resources
player = null`, `private MediaPlayer player;
// onCreate:
player = MediaPlayer.create(this, R.raw.music);      // creates and prepares
player.start();                                       // play
player.pause();                                       // pause (start() resumes)
player.seekTo(0);                                     // rewind to the start (ms)
boolean playing = player.isPlaying();                 // is it playing
// onDestroy:
player.release();                                     // free the resources
player = null;`)}
${TABLE(['Method / property', 'Meaning'], [['duration, currentPosition', 'length and current position in milliseconds'], ['isLooping = true', 'loop playback'], ['setOnCompletionListener', 'code run when the track ends'], ['stop()', 'stops; prepare() is needed before the next start()'], ['release()', 'frees the player – the object must not be used afterwards']])}
${WARN('A player holds memory and audio hardware. Release it in onDestroy (or onStop) – otherwise music may keep playing after the screen closes.')}
${TIP('In this emulator sound files are simulated: the file’s first line “duration=…ms” gives the track length.')}`),
      ex: [EX(T('Odtwarzacz muzyki', 'A music player'), A13, { cap: T('GRAJ, PAUZA i STOP sterują jednym obiektem MediaPlayer.', 'PLAY, PAUSE and STOP control one MediaPlayer object.'), steps: [['click', 'btnGraj'], ['media', 'muzyka', 'playing', true], ['click', 'btnPauza'], ['media', 'muzyka', 'playing', false]] }), EX(T('Dzwonek z końcem odtwarzania', 'A bell with an end-of-playback event'), A13_DONE, { steps: [['click', 'btnGraj'], ['wait', 1000], ['text', 'tvStatus', '«Zakończono|Finished»']] })],
      tasks: [
        QZ(1, T('W którym folderze umieszczasz pliki MP3 z dźwiękami aplikacji?', 'Which folder holds the app’s MP3 sound files?'), ['res/raw', 'res/drawable', 'res/values', 'res/sound'], T('Do pliku res/raw/muzyka.mp3 odwołujesz się przez R.raw.muzyka.', 'You refer to res/raw/music.mp3 as R.raw.music.')),
        QZ(1, T('Która klasa odtwarza dźwięk z pliku?', 'Which class plays sound from a file?'), ['MediaPlayer', 'SoundBox', 'AudioView', 'Toast'], T('MediaPlayer.create(kontekst, R.raw.…).', 'MediaPlayer.create(context, R.raw.…).')),
        QZ(2, T('Co robi pause() w porównaniu ze stop()?', 'What does pause() do compared to stop()?'), [T('pause zatrzymuje z zachowaniem pozycji – start() wznawia; po stop trzeba prepare()', 'pause stops keeping the position – start() resumes; after stop prepare() is needed'), T('to samo', 'the same'), T('pause zwalnia pamięć', 'pause frees memory'), T('stop przewija do przodu', 'stop fast-forwards')], T('Najprostszy „stop”: pause() + seekTo(0).', 'The simplest “stop”: pause() + seekTo(0).')),
        QZ(2, T('Gdzie zwolnisz odtwarzacz metodą release()?', 'Where do you release the player with release()?'), [T('w onDestroy (lub onStop)', 'in onDestroy (or onStop)'), T('w onCreate', 'in onCreate'), T('po każdym start()', 'after every start()'), T('nigdzie', 'nowhere')], T('Brak release to wyciek zasobów.', 'No release means a resource leak.')),
        QZ(3, T('Jakiej jednostki używa seekTo?', 'What unit does seekTo use?'), [T('milisekund', 'milliseconds'), T('sekund', 'seconds'), T('procent', 'percent'), T('klatek', 'frames')], T('seekTo(30000) = 30. sekunda.', 'seekTo(30000) = second 30.')),
        QZ(1, T('Co zwraca właściwość duration odtwarzacza?', 'What does the player’s duration property return?'), [T('długość utworu w milisekundach', 'the track length in milliseconds'), T('głośność', 'the volume'), T('liczbę odtworzeń', 'the play count'), T('nazwę pliku', 'the file name')], T('currentPosition – bieżąca pozycja w ms.', 'currentPosition – the current position in ms.')),
        QZ(2, T('Co się stanie przy wywołaniu start() po release()?', 'What happens when start() is called after release()?'), [T('wyjątek IllegalStateException', 'an IllegalStateException'), T('utwór zagra od początku', 'the track plays from the start'), T('nic', 'nothing'), T('odtwarzacz się odtworzy sam', 'the player recreates itself')], T('Po release trzeba utworzyć nowy odtwarzacz.', 'After release a new player must be created.')),
        OUT(3, T('Co pokaże tvStatus po: GRAJ, STOP, GRAJ, PAUZA?', 'What does tvStatus show after: PLAY, STOP, PLAY, PAUSE?'), A13, [['click', 'btnGraj'], ['click', 'btnStop'], ['click', 'btnGraj'], ['click', 'btnPauza']], 'tvStatus', ['«Zatrzymany|Stopped»', '«Gra|Playing»', 'STOP'], T('Ostatnia akcja to pauza.', 'The last action is pause.')),
        OUT(1, T('Co pokaże tvStatus po: GRAJ, PAUZA?', 'What does tvStatus show after: PLAY, PAUSE?'), A13, [['click', 'btnGraj'], ['click', 'btnPauza']], 'tvStatus', ['«Gra|Playing»', '«Zatrzymany|Stopped»', 'muzyka'], T('Ostatnia akcja to pauza.', 'The last action is pause.')),
        OUT(2, T('Co pokaże tvStatus 1 s po kliknięciu GRAJ (dzwonek trwa 0,8 s)?', 'What does tvStatus show 1 s after clicking PLAY (the bell lasts 0.8 s)?'), A13_DONE, [['click', 'btnGraj'], ['wait', 1000]], 'tvStatus', ['«Gra|Playing»', '«Zatrzymany|Stopped»', '0'], T('Po końcu odtwarzania słuchacz ustawia „Zakończono”.', 'After playback ends the listener sets “Finished”.')),
        FILL(1, T('Uzupełnij metodę rozpoczynającą odtwarzanie.', 'Fill in the method that starts playback.'), APP({ xml: X13, files: F13, kt: MP_K().replace('odtwarzacz?.start()', 'odtwarzacz?.__{start}__()'), java: MP_J().replace('odtwarzacz.start();', 'odtwarzacz.__{start}__();') }),
          T('start() rozpoczyna albo wznawia odtwarzanie.', 'start() starts or resumes playback.'), { steps: [['click', 'btnGraj'], ['media', 'muzyka', 'playing', true]] }),
        FILL(2, T('Uzupełnij folder zasobu z dźwiękiem w kodzie.', 'Fill in the resource folder of the sound in code.'), APP({ xml: X13, files: F13, kt: MP_K().replace('R.raw.muzyka', 'R.__{raw}__.muzyka'), java: MP_J().replace('R.raw.muzyka', 'R.__{raw}__.muzyka') }),
          T('res/raw → R.raw.', 'res/raw → R.raw.'), { steps: [['click', 'btnGraj'], ['media', 'muzyka', 'starts', 1]] }),
        BUG(2, T('Kliknij linię z błędem: PAUZA nie zatrzymuje muzyki.', 'Click the buggy line: PAUSE does not stop the music.'), A13,
          { kt: ['    odtwarzacz?.pause()', '    odtwarzacz?.isLooping = true'], java: ['    odtwarzacz.pause();', '    odtwarzacz.setLooping(true);'] }, T('Pętla nie zatrzymuje odtwarzania – potrzebne pause().', 'Looping does not stop playback – pause() is needed.'), { steps: [['click', 'btnGraj'], ['click', 'btnPauza'], ['media', 'muzyka', 'playing', false]] }),
        CODE(1, T('Po kliknięciu GRAJ uruchom odtwarzacz i ustaw tvStatus na „Gra”.', 'When PLAY is clicked start the player and set tvStatus to “Playing”.'), APP({ xml: X13, files: F13, kt: MP_K({ mark: true }), java: MP_J({ mark: true }) }),
          [['click', 'btnGraj'], ['media', 'muzyka', 'playing', true], ['text', 'tvStatus', '«Gra|Playing»']]),
        CODE(2, T('Gdy dzwonek się skończy (setOnCompletionListener), ustaw tvStatus na „Zakończono”.', 'When the bell ends (setOnCompletionListener) set tvStatus to “Finished”.'), APP({ xml: X13, files: F13, kt: MP_K({ raw: 'dzwonek', extraK: '⟦' + DONE_K + '⟧' }), java: MP_J({ raw: 'dzwonek', extraJ: '⟦' + DONE_J + '⟧' }) }),
          [['click', 'btnGraj'], ['text', 'tvStatus', '«Gra|Playing»'], ['wait', 1000], ['text', 'tvStatus', '«Zakończono|Finished»'], ['media', 'dzwonek', 'completions', 1]]),
        CODE(3, T('Dopisz w onCreate, że muzyka ma grać w pętli (po końcu zaczyna od nowa).', 'In onCreate make the music loop (it restarts after the end).'), APP({ xml: X13, files: { 'raw/dzwonek.ogg': RAW(500) }, kt: MP_K({ raw: 'dzwonek', extraK: '⟦odtwarzacz?.isLooping = true⟧' }), java: MP_J({ raw: 'dzwonek', extraJ: '⟦odtwarzacz.setLooping(true);⟧' }) }),
          [['click', 'btnGraj'], ['wait', 1200], ['media', 'dzwonek', 'playing', true], ['media', 'dzwonek', 'completions', 0]]),
      ],
    }),
    LES('mm-wideo', T('Wideo: VideoView', 'Video: VideoView'), {
      theory: T(`<p><b>VideoView</b> to widok odtwarzający film – z pliku w <code>res/raw</code> albo z adresu w internecie. Źródło podajesz jako <b>Uri</b>:</p>
${SNIP(VID_K, VID_J)}
<p>Film z internetu: <code>Uri.parse("https://…/film.mp4")</code> – wymaga uprawnienia INTERNET. Przyciski odtwarzania, przewijania i paski daje <code>MediaController</code> (<code>vvFilm.setMediaController(MediaController(this))</code>).</p>
${TIP('Do bardziej rozbudowanych odtwarzaczy (strumienie, listy) służy biblioteka Media3 ExoPlayer.')}`,
      `<p><b>VideoView</b> is a view playing a video – from a file in <code>res/raw</code> or from an internet address. You give the source as a <b>Uri</b>:</p>
${SNIP(VID_K, VID_J)}
<p>A video from the internet: <code>Uri.parse("https://…/film.mp4")</code> – needs the INTERNET permission. Play, seek buttons and bars come from <code>MediaController</code> (<code>vvFilm.setMediaController(MediaController(this))</code>).</p>
${TIP('For richer players (streams, playlists) use the Media3 ExoPlayer library.')}`),
      ex: [EX(T('Odtwarzanie filmu', 'Playing a video'), A13_VID, { steps: [['click', 'btnFilm'], ['text', 'tvStatus', '«Odtwarzanie|Playing»']] })],
      tasks: [
        QZ(1, T('Który widok odtwarza film?', 'Which view plays a video?'), ['VideoView', 'ImageView', 'MovieText', 'SurfaceText'], T('VideoView + Uri źródła.', 'VideoView + a source Uri.')),
        QZ(2, T('Jak zbudujesz Uri do pliku res/raw/film.mp4?', 'How do you build a Uri for res/raw/film.mp4?'), ['Uri.parse("android.resource://" + packageName + "/" + R.raw.film)', 'Uri.parse("res/raw/film.mp4")', 'R.raw.film.toUri()', 'Uri("film")'], T('Schemat android.resource:// + pakiet + identyfikator zasobu.', 'The android.resource:// scheme + package + resource id.')),
        QZ(2, T('Co dodaje MediaController do VideoView?', 'What does MediaController add to VideoView?'), [T('przyciski odtwarzania i pasek przewijania', 'play buttons and a seek bar'), T('napisy', 'subtitles'), T('filtr kolorów', 'a colour filter'), T('pobieranie filmu', 'downloading')], T('Pojawia się po dotknięciu filmu.', 'It appears when the video is touched.')),
        OUT(1, T('Co pokaże tvStatus po dwóch kliknięciach przycisku?', 'What does tvStatus show after two button clicks?'), A13_VID, [['click', 'btnFilm'], ['click', 'btnFilm']], 'tvStatus', ['«Odtwarzanie|Playing»', '«Koniec filmu|End of video»', ''], T('Drugie kliknięcie pauzuje film.', 'The second click pauses the video.')),
        OUT(2, T('Co pokaże tvStatus 1,5 s po kliknięciu (film trwa 1,2 s)?', 'What does tvStatus show 1.5 s after the click (the video lasts 1.2 s)?'), A13_VID, [['click', 'btnFilm'], ['wait', 1500]], 'tvStatus', ['«Odtwarzanie|Playing»', '«Pauza|Paused»', ''], T('Po końcu filmu słuchacz ustawia „Koniec filmu”.', 'At the end the listener sets “End of video”.')),
        FILL(2, T('Uzupełnij sprawdzenie, czy film jest odtwarzany.', 'Fill in checking whether the video is playing.'), APP({ xml: X13_VID, files: { 'raw/film.mp4': RAW(1200) }, kt: KACT({ create: VID_K.replace('if (vvFilm.isPlaying) vvFilm.pause()', 'if (vvFilm.__{isPlaying}__) vvFilm.pause()') }), java: JACT({ create: VID_J.replace('if (vvFilm.isPlaying()) vvFilm.pause()', 'if (vvFilm.__{isPlaying}__()) vvFilm.pause()') }) }),
          T('isPlaying – true, gdy film gra.', 'isPlaying – true while the video plays.'), { steps: [['click', 'btnFilm'], ['click', 'btnFilm'], ['text', 'tvStatus', '«Pauza|Paused»']] }),
        BUG(3, T('Kliknij linię z błędem: przycisk tylko startuje film, nigdy go nie pauzuje.', 'Click the buggy line: the button only starts the video, never pauses it.'), A13_VID,
          { kt: ['    if (vvFilm.isPlaying) vvFilm.pause() else vvFilm.start()', '    vvFilm.start()'], java: ['    if (vvFilm.isPlaying()) vvFilm.pause(); else vvFilm.start();', '    vvFilm.start();'] }, T('Przycisk przełącza: gdy gra – pauza, gdy nie – start.', 'The button toggles: playing – pause, not playing – start.'), { steps: [['click', 'btnFilm'], ['click', 'btnFilm'], ['text', 'tvStatus', '«Pauza|Paused»']] }),
      ],
    }),
    LES('mm-efekty', T('Wibracje i sygnały', 'Vibration and tones'), {
      theory: T(`<p>Krótką informację zwrotną dają <b>wibracje</b> (np. przy błędzie w grze) i <b>sygnały dźwiękowe</b>:</p>
${SNIP(FX_K, FX_J)}
${TABLE(['Element', 'Wymaga'], [['Vibrator', 'uprawnienia <code>android.permission.VIBRATE</code> w manifeście'], ['ToneGenerator', 'nic – krótkie, wbudowane sygnały'], ['MediaPlayer', 'pliku w res/raw (albo adresu i uprawnienia INTERNET)']])}
${KEY('VibrationEffect.createOneShot(ms, amplituda) – jedno drgnięcie; createWaveform – wzór drgań.')}`,
      `<p>Short feedback comes from <b>vibration</b> (e.g. on a mistake in a game) and <b>tones</b>:</p>
${SNIP(FX_K, FX_J)}
${TABLE(['Element', 'Needs'], [['Vibrator', 'the <code>android.permission.VIBRATE</code> permission in the manifest'], ['ToneGenerator', 'nothing – short built-in tones'], ['MediaPlayer', 'a file in res/raw (or an address and the INTERNET permission)']])}
${KEY('VibrationEffect.createOneShot(ms, amplitude) – one buzz; createWaveform – a pattern.')}`),
      ex: [EX(T('Wibracja i sygnał', 'Vibration and a tone'), A13_FX, { steps: [['click', 'btnWibruj'], ['media', 'vibrator', 'count', 1], ['click', 'btnSygnal'], ['media', 'tone', 'count', 1]] })],
      tasks: [
        QZ(1, T('Które uprawnienie jest potrzebne do wibracji?', 'Which permission is needed for vibration?'), ['android.permission.VIBRATE', 'android.permission.SOUND', 'android.permission.INTERNET', T('żadne', 'none')], T('Uprawnienie „normalne” – wystarczy wpis w manifeście.', 'A “normal” permission – a manifest entry is enough.')),
        QZ(2, T('Co oznacza 300 w VibrationEffect.createOneShot(300, …)?', 'What does 300 mean in VibrationEffect.createOneShot(300, …)?'), [T('czas wibracji w milisekundach', 'the vibration time in milliseconds'), T('siłę w procentach', 'the strength in percent'), T('liczbę powtórzeń', 'the number of repeats'), T('częstotliwość', 'the frequency')], T('Drugi argument to amplituda.', 'The second argument is the amplitude.')),
        QZ(3, T('Kiedy wybierzesz ToneGenerator zamiast MediaPlayer?', 'When do you choose ToneGenerator over MediaPlayer?'), [T('do krótkich, standardowych sygnałów bez pliku dźwiękowego', 'for short standard tones without a sound file'), T('do muzyki', 'for music'), T('do filmów', 'for videos'), T('do nagrywania', 'for recording')], T('ToneGenerator ma wbudowane tony (TONE_PROP_BEEP…).', 'ToneGenerator has built-in tones (TONE_PROP_BEEP…).')),
        QZ(1, T('Który obiekt daje dostęp do wibracji telefonu?', 'Which object gives access to the phone’s vibration?'), ['Vibrator', 'SensorManager', 'MediaPlayer', 'Toast'], T('getSystemService(Context.VIBRATOR_SERVICE).', 'getSystemService(Context.VIBRATOR_SERVICE).')),
        OUT(2, T('Ile razy telefon zawibruje po: WIBRUJ, SYGNAŁ, WIBRUJ? (tvStatus nie zmienia się – odczytaj licznik wibracji)', 'How many times will the phone vibrate after: VIBRATE, BEEP, VIBRATE? (tvStatus does not change – read the vibration count)'), A13_FX, [['click', 'btnWibruj'], ['click', 'btnSygnal'], ['click', 'btnWibruj']], 'media:vibrator.count', ['1', '3', '0'], T('Sygnał nie wibruje – dwie wibracje.', 'The tone does not vibrate – two vibrations.')),
        CODE(2, T('Po kliknięciu WIBRUJ uruchom wibrację 500 ms.', 'When VIBRATE is clicked vibrate for 500 ms.'), APP({ xml: X13_FX, kt: KACT({ create: `val wibrator = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator\nfindViewById<Button>(R.id.btnWibruj).setOnClickListener {\n⟦    wibrator.vibrate(VibrationEffect.createOneShot(500, VibrationEffect.DEFAULT_AMPLITUDE))⟧\n}` }), java: JACT({ create: `Vibrator wibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);\nButton btnWibruj = findViewById(R.id.btnWibruj);\nbtnWibruj.setOnClickListener(v -> {\n⟦    wibrator.vibrate(VibrationEffect.createOneShot(500, VibrationEffect.DEFAULT_AMPLITUDE));⟧\n});` }) }),
          [['click', 'btnWibruj'], ['click', 'btnWibruj'], ['media', 'vibrator', 'count', 2]]),
        CODE(3, T('Przycisk SYGNAŁ: odtwórz krótki sygnał (TONE_PROP_BEEP, 150 ms) i ustaw tvStatus na liczbę kliknięć.', 'The BEEP button: play a short tone (TONE_PROP_BEEP, 150 ms) and set tvStatus to the click count.'), APP({ xml: X13_FX, kt: KACT({ fields: 'private var licznik = 0', create: `val ton = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100)\nval tvStatus = findViewById<TextView>(R.id.tvStatus)\nfindViewById<Button>(R.id.btnSygnal).setOnClickListener {\n⟦    ton.startTone(ToneGenerator.TONE_PROP_BEEP, 150)\n    licznik++\n    tvStatus.text = licznik.toString()⟧\n}` }), java: JACT({ fields: 'private int licznik = 0;', create: `ToneGenerator ton = new ToneGenerator(AudioManager.STREAM_NOTIFICATION, 100);\nTextView tvStatus = findViewById(R.id.tvStatus);\nButton btnSygnal = findViewById(R.id.btnSygnal);\nbtnSygnal.setOnClickListener(v -> {\n⟦    ton.startTone(ToneGenerator.TONE_PROP_BEEP, 150);\n    licznik++;\n    tvStatus.setText(String.valueOf(licznik));⟧\n});` }) }),
          [['click', 'btnSygnal'], ['click', 'btnSygnal'], ['click', 'btnSygnal'], ['text', 'tvStatus', '3'], ['media', 'tone', 'count', 3]]),
      ],
    }),
  ],
});
