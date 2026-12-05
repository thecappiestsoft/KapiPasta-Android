// Dział 6: Elementy sterujące UI – listy
DICT_ADD({ lvLista: 'lvList', etNowy: 'etNew', btnDodaj: 'btnAdd', tvWybrane: 'tvSelected', spMiasto: 'spCity', miasta: 'cities', owoce: 'fruits', adapter: 'adapter', zakupy: 'shopping', pozycja: 'position', position: 'position', rvLista: 'rvList', tvNazwa: 'tvName', tvOpis2: 'tvInfo2', item_kapi: 'item_kapi', KapiAdapter: 'KapiAdapter', dane: 'data', Uchwyt: 'Holder', uchwyt: 'holder', notatki: 'notes', Notatka: 'Note', tytul: 'title', tresc: 'content', licznikNotatek: 'noteCounter', etTytul: 'etTitle', parent: 'parent', view: 'view', idx: 'idx', tekst: 'text' });
const X6_LIST = COL([V('LinearLayout', { w: 'm', orientation: 'horizontal' }, [V('EditText', { id: 'etNowy', w: '0dp', layout_weight: '1', hint: '«Nowa pozycja|New item»' }), V('Button', { id: 'btnDodaj', text: '«DODAJ|ADD»' })]), V('TextView', { id: 'tvWybrane', text: '' }), V('ListView', { id: 'lvLista', w: 'm', h: '0dp', layout_weight: '1' })]);
const A6_LIST = APP({ xml: X6_LIST,
  kt: KACT({ fields: 'private val zakupy = mutableListOf("«chleb|bread»", "«mleko|milk»", "«jabłka|apples»")', create: `val adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, zakupy)
val lvLista = findViewById<ListView>(R.id.lvLista)
lvLista.adapter = adapter
val etNowy = findViewById<EditText>(R.id.etNowy)
findViewById<Button>(R.id.btnDodaj).setOnClickListener {
    val tekst = etNowy.text.toString()
    if (tekst.isNotEmpty()) {
        zakupy.add(tekst)
        adapter.notifyDataSetChanged()
        etNowy.setText("")
    }
}
val tvWybrane = findViewById<TextView>(R.id.tvWybrane)
lvLista.setOnItemClickListener { parent, view, position, id ->
    tvWybrane.text = "«Wybrano|Selected»: \${zakupy[position]}"
}` }),
  java: JACT({ fields: 'private ArrayList<String> zakupy = new ArrayList<>();', create: `zakupy.add("«chleb|bread»");
zakupy.add("«mleko|milk»");
zakupy.add("«jabłka|apples»");
ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, zakupy);
ListView lvLista = findViewById(R.id.lvLista);
lvLista.setAdapter(adapter);
EditText etNowy = findViewById(R.id.etNowy);
Button btnDodaj = findViewById(R.id.btnDodaj);
btnDodaj.setOnClickListener(v -> {
    String tekst = etNowy.getText().toString();
    if (!tekst.isEmpty()) {
        zakupy.add(tekst);
        adapter.notifyDataSetChanged();
        etNowy.setText("");
    }
});
TextView tvWybrane = findViewById(R.id.tvWybrane);
lvLista.setOnItemClickListener((parent, view, position, id) -> {
    tvWybrane.setText("«Wybrano|Selected»: " + zakupy.get(position));
});` }) });
const X6_SP = COL([V('Spinner', { id: 'spMiasto', w: 'm' }), V('TextView', { id: 'tvWybrane', text: '', textSize: '20sp' })]);
const A6_SP = APP({ xml: X6_SP,
  kt: KACT({ create: `val miasta = arrayOf("Warszawa", "Kraków", "Gdańsk", "Poznań")
val spMiasto = findViewById<Spinner>(R.id.spMiasto)
spMiasto.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, miasta)
val tvWybrane = findViewById<TextView>(R.id.tvWybrane)
spMiasto.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
    override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
        tvWybrane.text = miasta[position]
    }
    override fun onNothingSelected(parent: AdapterView<*>?) {}
}` }),
  java: JACT({ create: `String[] miasta = {"Warszawa", "Kraków", "Gdańsk", "Poznań"};
Spinner spMiasto = findViewById(R.id.spMiasto);
spMiasto.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, miasta));
TextView tvWybrane = findViewById(R.id.tvWybrane);
spMiasto.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
    @Override
    public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
        tvWybrane.setText(miasta[position]);
    }
    @Override
    public void onNothingSelected(AdapterView<?> parent) {}
});` }) });
const X6_ITEM = LAYOUT(V('LinearLayout', { w: 'm', orientation: 'vertical', padding: '12dp' }, [V('TextView', { id: 'tvNazwa', text: '', textSize: '18sp', textStyle: 'bold' }), V('TextView', { id: 'tvOpis2', text: '' })]));
const X6_RV = COL([V('TextView', { id: 'tvWybrane', text: '«Kapibary|Capybaras»', textSize: '22sp' }), V('androidx.recyclerview.widget.RecyclerView', { id: 'rvLista', w: 'm', h: '0dp', layout_weight: '1' })]);
const RV_KT = `class KapiAdapter(private val dane: List<String>) : RecyclerView.Adapter<KapiAdapter.Uchwyt>() {
    class Uchwyt(view: View) : RecyclerView.ViewHolder(view) {
        val tvNazwa: TextView = view.findViewById(R.id.tvNazwa)
        val tvOpis2: TextView = view.findViewById(R.id.tvOpis2)
    }
    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): Uchwyt {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_kapi, parent, false)
        return Uchwyt(view)
    }
    override fun onBindViewHolder(uchwyt: Uchwyt, position: Int) {
        uchwyt.tvNazwa.text = dane[position]
        uchwyt.tvOpis2.text = "«Pozycja|Position» \${position + 1}"
    }
    override fun getItemCount(): Int = dane.size
}`;
const RV_J = `class KapiAdapter extends RecyclerView.Adapter<KapiAdapter.Uchwyt> {
    private List<String> dane;
    KapiAdapter(List<String> dane) { this.dane = dane; }

    static class Uchwyt extends RecyclerView.ViewHolder {
        TextView tvNazwa;
        TextView tvOpis2;
        Uchwyt(View view) {
            super(view);
            tvNazwa = view.findViewById(R.id.tvNazwa);
            tvOpis2 = view.findViewById(R.id.tvOpis2);
        }
    }

    @Override
    public Uchwyt onCreateViewHolder(ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_kapi, parent, false);
        return new Uchwyt(view);
    }

    @Override
    public void onBindViewHolder(Uchwyt uchwyt, int position) {
        uchwyt.tvNazwa.setText(dane.get(position));
        uchwyt.tvOpis2.setText("«Pozycja|Position» " + (position + 1));
    }

    @Override
    public int getItemCount() { return dane.size(); }
}`;
const A6_RV = (kt, java) => APP({ xml: X6_RV, files: { 'layout/item_kapi.xml': X6_ITEM },
  kt: KACT({ create: kt || `val rvLista = findViewById<RecyclerView>(R.id.rvLista)\nrvLista.layoutManager = LinearLayoutManager(this)\nrvLista.adapter = KapiAdapter(listOf("Kapi", "Pasta", "Bombel", "Ruda"))` }),
  java: JACT({ create: java || `RecyclerView rvLista = findViewById(R.id.rvLista);\nrvLista.setLayoutManager(new LinearLayoutManager(this));\nrvLista.setAdapter(new KapiAdapter(Arrays.asList("Kapi", "Pasta", "Bombel", "Ruda")));` }),
  ktFiles: { 'KapiAdapter.kt': fileK(RV_KT) }, javaFiles: { 'KapiAdapter.java': fileJ(RV_J) } });
CH({
  id: 'listy', icon: { neutral: '📋', robot: '📋', mechanik: '📋', profesor: '📋' },
  name: { neutral: T('Listy', 'Lists'), robot: T('Pamięć listowa robota', 'The robot’s list memory'), mechanik: T('Lista części w magazynie', 'The parts list in the store'), profesor: T('Listy i adaptery', 'Lists and adapters') },
  topic: T('ListView, ArrayAdapter, notifyDataSetChanged, kliknięcie pozycji, Spinner, RecyclerView, Adapter i ViewHolder', 'ListView, ArrayAdapter, notifyDataSetChanged, item clicks, Spinner, RecyclerView, Adapter and ViewHolder'),
  ek: ['2.4', '2.6', '2.7'],
  lessons: [
    LES('li-listview', T('ListView i ArrayAdapter', 'ListView and ArrayAdapter'), {
      theory: T(`<p><b>ListView</b> pokazuje przewijaną listę. Dane nie trafiają do niej bezpośrednio – pośredniczy <b>adapter</b>, który z każdego elementu tworzy wiersz. Dla prostych tekstów wystarczy <code>ArrayAdapter</code> z gotowym układem wiersza <code>android.R.layout.simple_list_item_1</code>:</p>
${SNIP(`private val zakupy = mutableListOf("chleb", "mleko")      // pole klasy

val adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, zakupy)
lvLista.adapter = adapter
// dodawanie:
zakupy.add("ser")
adapter.notifyDataSetChanged()          // odśwież listę na ekranie
// kliknięcie pozycji:
lvLista.setOnItemClickListener { parent, view, position, id ->
    tvWybrane.text = zakupy[position]
}`, `private ArrayList<String> zakupy = new ArrayList<>();     // pole klasy

ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, zakupy);
lvLista.setAdapter(adapter);
// dodawanie:
zakupy.add("ser");
adapter.notifyDataSetChanged();         // odśwież listę na ekranie
// kliknięcie pozycji:
lvLista.setOnItemClickListener((parent, view, position, id) -> {
    tvWybrane.setText(zakupy.get(position));
});`)}
${KEY('Po zmianie danych (add, remove) wywołaj adapter.notifyDataSetChanged() – inaczej lista na ekranie się nie zmieni.')}
${EXAM('Arkusze INF.04 z listą (np. notatki, lista zadań): pole tekstowe + przycisk DODAJ dopisuje pozycję na koniec listy, pole jest potem czyszczone; kliknięcie pozycji pokazuje ją w napisie. Sprawdzane jest też, czy <b>pusty tekst nie jest dodawany</b>.')}`,
      `<p>A <b>ListView</b> shows a scrollable list. Data does not go into it directly – an <b>adapter</b> sits in between and turns each element into a row. For plain texts an <code>ArrayAdapter</code> with the ready row layout <code>android.R.layout.simple_list_item_1</code> is enough:</p>
${SNIP(`private val shopping = mutableListOf("bread", "milk")      // class field

val adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, shopping)
lvList.adapter = adapter
// adding:
shopping.add("cheese")
adapter.notifyDataSetChanged()          // refresh the list on screen
// clicking an item:
lvList.setOnItemClickListener { parent, view, position, id ->
    tvSelected.text = shopping[position]
}`, `private ArrayList<String> shopping = new ArrayList<>();     // class field

ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, shopping);
lvList.setAdapter(adapter);
// adding:
shopping.add("cheese");
adapter.notifyDataSetChanged();         // refresh the list on screen
// clicking an item:
lvList.setOnItemClickListener((parent, view, position, id) -> {
    tvSelected.setText(shopping.get(position));
});`)}
${KEY('After changing the data (add, remove) call adapter.notifyDataSetChanged() – otherwise the on-screen list does not change.')}
${EXAM('INF.04 sheets with a list (e.g. notes, a to-do list): a text field + an ADD button appends an item at the end, then the field is cleared; clicking an item shows it in a label. The key also checks that <b>empty text is not added</b>.')}`),
      ex: [EX(T('Lista zakupów', 'A shopping list'), A6_LIST, { cap: T('Dopisz pozycję i kliknij ją na liście.', 'Add an item and click it in the list.'), steps: [['type', 'etNowy', '«ser|cheese»'], ['click', 'btnDodaj'], ['count', 'lvLista', 4], ['item', 'lvLista', 3], ['text', 'tvWybrane', '«Wybrano|Selected»: «ser|cheese»']] })],
      tasks: [
        QZ(1, T('Co łączy dane (listę napisów) z widokiem ListView?', 'What connects the data (a list of strings) with a ListView?'), [T('adapter', 'an adapter'), 'Toast', 'Intent', 'Bundle'], T('Adapter tworzy wiersze z elementów danych.', 'The adapter creates rows from data elements.')),
        QZ(1, T('Który gotowy układ wiersza ma jeden tekst?', 'Which ready row layout has a single text?'), ['android.R.layout.simple_list_item_1', 'R.layout.activity_main', 'android.R.layout.list', 'R.id.lvLista'], T('simple_list_item_1 to systemowy układ z jednym TextView.', 'simple_list_item_1 is a system layout with one TextView.')),
        QZ(2, T('Co trzeba wywołać po dodaniu elementu do listy danych?', 'What must you call after adding an element to the data list?'), ['adapter.notifyDataSetChanged()', 'lvLista.refresh()', 'setContentView()', 'adapter.show()'], T('Adapter musi dowiedzieć się o zmianie danych.', 'The adapter must learn the data changed.')),
        QZ(2, T('Co oznacza parametr position w setOnItemClickListener?', 'What does the position parameter mean in setOnItemClickListener?'), [T('numer klikniętego wiersza, od 0', 'the clicked row index, from 0'), T('współrzędną y kliknięcia', 'the y coordinate of the click'), T('liczbę elementów', 'the number of items'), T('id widoku', 'the view id')], T('Pierwszy wiersz ma pozycję 0.', 'The first row has position 0.')),
        OUT(1, T('Co pokaże tvWybrane po kliknięciu drugiej pozycji listy?', 'What does tvWybrane show after clicking the second item?'), A6_LIST, [['item', 'lvLista', 1]], 'tvWybrane', ['«Wybrano|Selected»: «chleb|bread»', '«Wybrano|Selected»: «jabłka|apples»', '«Wybrano|Selected»: 1'], T('Pozycja 1 to drugi element: mleko.', 'Position 1 is the second element: milk.')),
        OUT(2, T('Co pokaże tvWybrane po dodaniu „ser”, kliknięciu DODAJ (z pustym polem) i kliknięciu ostatniej pozycji?', 'What does tvWybrane show after adding “cheese”, clicking ADD (with an empty field) and clicking the last item?'), A6_LIST, [['type', 'etNowy', '«ser|cheese»'], ['click', 'btnDodaj'], ['click', 'btnDodaj'], ['item', 'lvLista', 3]], 'tvWybrane', ['«Wybrano|Selected»: ', '«Wybrano|Selected»: «jabłka|apples»', '«Wybrano|Selected»: 4'], T('Pusty tekst nie jest dodawany, więc ostatnia (czwarta) pozycja to ser.', 'Empty text is not added, so the last (fourth) item is cheese.')),
        FILL(1, T('Uzupełnij przypisanie adaptera do listy.', 'Fill in assigning the adapter to the list.'), APP({ xml: X6_LIST, kt: A6_LIST.kt['MainActivity.kt'].replace('lvLista.adapter = adapter', 'lvLista.__{adapter}__ = adapter'), java: A6_LIST.java['MainActivity.java'].replace('lvLista.setAdapter(adapter);', 'lvLista.__{setAdapter}__(adapter);') }),
          T('Bez adaptera lista jest pusta.', 'Without an adapter the list is empty.'), { steps: [['count', 'lvLista', 3]] }),
        FILL(2, T('Uzupełnij odświeżenie listy po dodaniu pozycji.', 'Fill in refreshing the list after adding an item.'), APP({ xml: X6_LIST, kt: A6_LIST.kt['MainActivity.kt'].replace('adapter.notifyDataSetChanged()', 'adapter.__{notifyDataSetChanged}__()'), java: A6_LIST.java['MainActivity.java'].replace('adapter.notifyDataSetChanged();', 'adapter.__{notifyDataSetChanged}__();') }),
          T('notifyDataSetChanged przerysowuje wiersze.', 'notifyDataSetChanged redraws the rows.'), { steps: [['type', 'etNowy', 'X'], ['click', 'btnDodaj'], ['count', 'lvLista', 4]] }),
        BUG(2, T('Kliknij linię z błędem: po kliknięciu DODAJ pozycja nie pojawia się na liście.', 'Click the buggy line: the item does not appear after clicking ADD.'), A6_LIST,
          { kt: ['        adapter.notifyDataSetChanged()', '        etNowy.hint = ""'], java: ['        adapter.notifyDataSetChanged();', '        etNowy.setHint("");'] }, T('Dane się zmieniły, ale adapter nie został o tym powiadomiony.', 'The data changed but the adapter was not notified.'), { steps: [['type', 'etNowy', 'X'], ['click', 'btnDodaj'], ['count', 'lvLista', 4]] }),
        BUG(3, T('Kliknij linię z błędem: kliknięcie DODAJ z pustym polem dodaje pusty wiersz.', 'Click the buggy line: clicking ADD with an empty field adds an empty row.'), A6_LIST,
          { kt: ['    if (tekst.isNotEmpty()) {', '    if (tekst != null) {'], java: ['    if (!tekst.isEmpty()) {', '    if (tekst != null) {'] }, T('Tekst z pola nigdy nie jest null – trzeba sprawdzić, czy nie jest pusty.', 'The field text is never null – check that it is not empty.'), { steps: [['click', 'btnDodaj'], ['count', 'lvLista', 3]] }),
        CODE(1, T('Podłącz listę: utwórz ArrayAdapter z listą zakupy (simple_list_item_1) i ustaw go w lvLista.', 'Connect the list: create an ArrayAdapter with zakupy (simple_list_item_1) and set it on lvLista.'), APP({ xml: X6_LIST,
          kt: KACT({ fields: 'private val zakupy = mutableListOf("«chleb|bread»", "«mleko|milk»", "«jabłka|apples»")', create: 'val lvLista = findViewById<ListView>(R.id.lvLista)\n⟦lvLista.adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, zakupy)⟧' }),
          java: JACT({ fields: 'private ArrayList<String> zakupy = new ArrayList<>();', create: 'zakupy.add("«chleb|bread»");\nzakupy.add("«mleko|milk»");\nzakupy.add("«jabłka|apples»");\nListView lvLista = findViewById(R.id.lvLista);\n⟦lvLista.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, zakupy));⟧' }) }),
          [['count', 'lvLista', 3], ['itemText', 'lvLista', 2, '«jabłka|apples»']]),
        CODE(2, T('Kliknięcie pozycji listy ma pokazać Toast z jej tekstem.', 'Clicking a list item shows a Toast with its text.'), APP({ xml: X6_LIST,
          kt: KACT({ fields: 'private val zakupy = mutableListOf("«chleb|bread»", "«mleko|milk»", "«jabłka|apples»")', create: 'val lvLista = findViewById<ListView>(R.id.lvLista)\nlvLista.adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, zakupy)\n⟦lvLista.setOnItemClickListener { parent, view, position, id ->\n    Toast.makeText(this, zakupy[position], Toast.LENGTH_SHORT).show()\n}⟧' }),
          java: JACT({ fields: 'private ArrayList<String> zakupy = new ArrayList<>();', create: 'zakupy.add("«chleb|bread»");\nzakupy.add("«mleko|milk»");\nzakupy.add("«jabłka|apples»");\nListView lvLista = findViewById(R.id.lvLista);\nlvLista.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, zakupy));\n⟦lvLista.setOnItemClickListener((parent, view, position, id) -> {\n    Toast.makeText(this, zakupy.get(position), Toast.LENGTH_SHORT).show();\n});⟧' }) }),
          [['item', 'lvLista', 2], ['toast', '«jabłka|apples»'], ['item', 'lvLista', 0], ['toast', '«chleb|bread»']]),
        CODE(3, T('Styl INF.04: DODAJ dopisuje tekst z etNowy na koniec listy (pustego nie dodaje) i czyści pole; kliknięcie pozycji ją usuwa.', 'INF.04 style: ADD appends etNowy’s text to the list (not when empty) and clears the field; clicking an item removes it.'), APP({ xml: X6_LIST,
          kt: KACT({ fields: 'private val zakupy = mutableListOf<String>()', create: 'val adapter = ArrayAdapter(this, android.R.layout.simple_list_item_1, zakupy)\nval lvLista = findViewById<ListView>(R.id.lvLista)\nlvLista.adapter = adapter\nval etNowy = findViewById<EditText>(R.id.etNowy)\n⟦findViewById<Button>(R.id.btnDodaj).setOnClickListener {\n    val tekst = etNowy.text.toString()\n    if (tekst.isNotEmpty()) {\n        zakupy.add(tekst)\n        adapter.notifyDataSetChanged()\n        etNowy.setText("")\n    }\n}\nlvLista.setOnItemClickListener { parent, view, position, id ->\n    zakupy.removeAt(position)\n    adapter.notifyDataSetChanged()\n}⟧' }),
          java: JACT({ fields: 'private ArrayList<String> zakupy = new ArrayList<>();', create: 'ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, zakupy);\nListView lvLista = findViewById(R.id.lvLista);\nlvLista.setAdapter(adapter);\nEditText etNowy = findViewById(R.id.etNowy);\nButton btnDodaj = findViewById(R.id.btnDodaj);\n⟦btnDodaj.setOnClickListener(v -> {\n    String tekst = etNowy.getText().toString();\n    if (!tekst.isEmpty()) {\n        zakupy.add(tekst);\n        adapter.notifyDataSetChanged();\n        etNowy.setText("");\n    }\n});\nlvLista.setOnItemClickListener((parent, view, position, id) -> {\n    zakupy.remove(position);\n    adapter.notifyDataSetChanged();\n});⟧' }) }),
          [['click', 'btnDodaj'], ['count', 'lvLista', 0], ['type', 'etNowy', 'A'], ['click', 'btnDodaj'], ['type', 'etNowy', 'B'], ['click', 'btnDodaj'], ['type', 'etNowy', 'C'], ['click', 'btnDodaj'], ['text', 'etNowy', ''], ['count', 'lvLista', 3], ['item', 'lvLista', 1], ['count', 'lvLista', 2], ['itemText', 'lvLista', 1, 'C']]),
        LAY(1, T('Dodaj pod polem tvWybrane listę ListView o id lvLista, szerokości match_parent.', 'Add a ListView with id lvLista, width match_parent, below tvWybrane.'), APP({ xml: COL([V('TextView', { id: 'tvWybrane', text: 'Lista' }), '⟦' + V('ListView', { id: 'lvLista', w: 'm', h: 'm' }) + '⟧']), kt: KACT({}), java: JACT({}) }),
          [['viewType', 'lvLista', 'ListView'], ['xml', 'ListView', { id: 'lvLista', layout_width: 'match_parent' }]]),
      ],
    }),
    LES('li-spinner', T('Lista rozwijana: Spinner', 'A drop-down list: Spinner'), {
      theory: T(`<p><b>Spinner</b> to lista rozwijana – pokazuje jedną wybraną pozycję, a po dotknięciu całą listę. Też używa adaptera, a wybór obsługuje słuchacz <code>OnItemSelectedListener</code> z dwiema metodami:</p>
${SNIP(`val miasta = arrayOf("Warszawa", "Kraków", "Gdańsk")
spMiasto.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, miasta)
spMiasto.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
    override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
        tvWybrane.text = miasta[position]
    }
    override fun onNothingSelected(parent: AdapterView<*>?) {}
}
// odczyt w dowolnej chwili: spMiasto.selectedItem, spMiasto.selectedItemPosition`, `String[] miasta = {"Warszawa", "Kraków", "Gdańsk"};
spMiasto.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, miasta));
spMiasto.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
    @Override
    public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
        tvWybrane.setText(miasta[position]);
    }
    @Override
    public void onNothingSelected(AdapterView<?> parent) {}
});
// odczyt w dowolnej chwili: spMiasto.getSelectedItem(), spMiasto.getSelectedItemPosition()`)}
${WARN('onItemSelected jest wywoływane także od razu po ustawieniu adaptera – dla pozycji 0.')}
${TIP('Pozycje Spinnera można też podać w zasobach: <code>android:entries="@array/miasta"</code> (string-array w strings.xml).')}`,
      `<p>A <b>Spinner</b> is a drop-down list – it shows the selected item, and the whole list on touch. It also uses an adapter, and the choice is handled by an <code>OnItemSelectedListener</code> with two methods:</p>
${SNIP(`val cities = arrayOf("Warsaw", "Cracow", "Gdansk")
spCity.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, cities)
spCity.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
    override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
        tvSelected.text = cities[position]
    }
    override fun onNothingSelected(parent: AdapterView<*>?) {}
}
// read at any time: spCity.selectedItem, spCity.selectedItemPosition`, `String[] cities = {"Warsaw", "Cracow", "Gdansk"};
spCity.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, cities));
spCity.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
    @Override
    public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
        tvSelected.setText(cities[position]);
    }
    @Override
    public void onNothingSelected(AdapterView<?> parent) {}
});
// read at any time: spCity.getSelectedItem(), spCity.getSelectedItemPosition()`)}
${WARN('onItemSelected is also called right after setting the adapter – for position 0.')}
${TIP('Spinner items can also come from resources: <code>android:entries="@array/cities"</code> (a string-array in strings.xml).')}`),
      ex: [EX(T('Wybór miasta', 'Choosing a city'), A6_SP, { steps: [['select', 'spMiasto', 2], ['text', 'tvWybrane', 'Gdańsk']] })],
      tasks: [
        QZ(1, T('Która kontrolka to lista rozwijana?', 'Which control is a drop-down list?'), ['Spinner', 'ListView', 'SeekBar', 'RadioGroup'], T('Spinner pokazuje jedną wybraną pozycję.', 'A Spinner shows one selected item.')),
        QZ(2, T('Ile metod ma OnItemSelectedListener?', 'How many methods does OnItemSelectedListener have?'), ['2', '1', '3', '4'], T('onItemSelected i onNothingSelected.', 'onItemSelected and onNothingSelected.')),
        QZ(2, T('Który atrybut XML wypełni Spinner pozycjami z zasobów?', 'Which XML attribute fills a Spinner with items from resources?'), ['android:entries="@array/miasta"', 'android:items="miasta"', 'android:text="@array/miasta"', 'android:adapter="@array/miasta"'], T('string-array w res/values.', 'A string-array in res/values.')),
        QZ(1, T('Jaki adapter wystarczy, by pokazać tablicę napisów w Spinnerze?', 'Which adapter is enough to show a string array in a Spinner?'), ['ArrayAdapter', 'RecyclerView.Adapter', 'CursorAdapter', T('żaden', 'none')], T('ArrayAdapter działa ze Spinnerem i ListView.', 'ArrayAdapter works with Spinner and ListView.')),
        QZ(3, KJ(T('Jak odczytać wybrany element Spinnera poza słuchaczem?', 'How do you read the Spinner’s selected item outside the listener?'), T('Jak odczytać wybrany element Spinnera poza słuchaczem?', 'How do you read the Spinner’s selected item outside the listener?')), [KJ('spMiasto.selectedItem', 'spMiasto.getSelectedItem()'), KJ('spMiasto.text', 'spMiasto.getText()'), KJ('spMiasto.value', 'spMiasto.getValue()'), KJ('spMiasto[0]', 'spMiasto.get(0)')], T('Jest też numer: selectedItemPosition.', 'There is also the index: selectedItemPosition.')),
        OUT(1, T('Co pokaże tvWybrane zaraz po uruchomieniu (bez dotykania)?', 'What does tvWybrane show right after start (without touching)?'), A6_SP, [], 'tvWybrane', ['', 'Kraków', 'Poznań'], T('Spinner od razu zgłasza wybór pozycji 0.', 'The Spinner immediately reports position 0.')),
        OUT(2, T('Co pokaże tvWybrane po wybraniu ostatniej pozycji?', 'What does tvWybrane show after choosing the last item?'), A6_SP, [['select', 'spMiasto', 3]], 'tvWybrane', ['Gdańsk', 'Warszawa', '3'], T('Ostatnia (indeks 3) to Poznań.', 'The last one (index 3) is Poznań.')),
        FILL(2, T('Uzupełnij metodę wywoływaną po wyborze pozycji.', 'Fill in the method called after choosing an item.'), APP({ xml: X6_SP, kt: A6_SP.kt['MainActivity.kt'].replace('override fun onItemSelected', 'override fun __{onItemSelected}__'), java: A6_SP.java['MainActivity.java'].replace('public void onItemSelected', 'public void __{onItemSelected}__') }),
          T('onItemSelected dostaje numer wybranej pozycji.', 'onItemSelected receives the chosen position.'), { steps: [['select', 'spMiasto', 1], ['text', 'tvWybrane', 'Kraków']] }),
        BUG(3, T('Kliknij linię z błędem: po wybraniu miasta pokazuje się miasto o jeden dalej (lub awaria dla ostatniego).', 'Click the buggy line: choosing a city shows the next one (or crashes for the last).'), A6_SP,
          { kt: ['        tvWybrane.text = miasta[position]', '        tvWybrane.text = miasta[position + 1]'], java: ['        tvWybrane.setText(miasta[position]);', '        tvWybrane.setText(miasta[position + 1]);'] }, T('position już liczy się od 0 – nie trzeba nic dodawać.', 'position already counts from 0 – nothing needs adding.'), { steps: [['select', 'spMiasto', 3], ['text', 'tvWybrane', 'Poznań']] }),
        CODE(2, T('Wypełnij spMiasto tablicą miasta (simple_spinner_dropdown_item).', 'Fill spMiasto with the miasta array (simple_spinner_dropdown_item).'), APP({ xml: X6_SP,
          kt: KACT({ create: 'val miasta = arrayOf("Warszawa", "Kraków", "Gdańsk", "Poznań")\nval spMiasto = findViewById<Spinner>(R.id.spMiasto)\n⟦spMiasto.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_dropdown_item, miasta)⟧' }),
          java: JACT({ create: 'String[] miasta = {"Warszawa", "Kraków", "Gdańsk", "Poznań"};\nSpinner spMiasto = findViewById(R.id.spMiasto);\n⟦spMiasto.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, miasta));⟧' }) }),
          [['select', 'spMiasto', 2], ['text', 'spMiasto', 'Gdańsk']]),
      ],
    }),
    LES('li-recycler', T('RecyclerView: własny wygląd wiersza', 'RecyclerView: a custom row'), {
      theory: T(`<p><b>RecyclerView</b> to nowocześniejsza i wydajniejsza lista: wiersze, które zniknęły z ekranu, są <b>ponownie używane</b> (recykling). Potrzebuje trzech rzeczy:</p>
<ol><li><b>układ wiersza</b> – własny plik XML, np. <code>res/layout/item_kapi.xml</code>,</li>
<li><b>ViewHolder</b> – klasa trzymająca widoki jednego wiersza,</li>
<li><b>Adapter</b> z metodami <code>onCreateViewHolder</code> (tworzy wiersz), <code>onBindViewHolder</code> (wpisuje dane do wiersza nr <code>position</code>) i <code>getItemCount</code> (liczba wierszy),</li></ol>
<p>oraz <b>LayoutManager</b>, który układa wiersze (<code>LinearLayoutManager</code> – pod sobą, <code>GridLayoutManager</code> – w siatce).</p>
${SNIP(RV_KT.split('\n').slice(0, 13).join('\n') + '\n    …\n}\n// w aktywności:\nrvLista.layoutManager = LinearLayoutManager(this)\nrvLista.adapter = KapiAdapter(listOf("Kapi", "Pasta"))', RV_J.split('\n').slice(0, 24).join('\n') + '\n    …\n}\n// w aktywności:\nrvLista.setLayoutManager(new LinearLayoutManager(this));\nrvLista.setAdapter(new KapiAdapter(Arrays.asList("Kapi", "Pasta")));')}
${KEY('Bez LayoutManagera RecyclerView nic nie pokaże.')}`,
      `<p><b>RecyclerView</b> is a more modern and efficient list: rows that left the screen are <b>reused</b> (recycled). It needs three things:</p>
<ol><li>a <b>row layout</b> – your own XML file, e.g. <code>res/layout/item_kapi.xml</code>,</li>
<li>a <b>ViewHolder</b> – a class holding one row’s views,</li>
<li>an <b>Adapter</b> with <code>onCreateViewHolder</code> (creates a row), <code>onBindViewHolder</code> (puts data into row <code>position</code>) and <code>getItemCount</code> (number of rows),</li></ol>
<p>plus a <b>LayoutManager</b> placing the rows (<code>LinearLayoutManager</code> – one under another, <code>GridLayoutManager</code> – in a grid).</p>
${SNIP(RV_KT.split('\n').slice(0, 13).join('\n') + '\n    …\n}\n// in the activity:\nrvList.layoutManager = LinearLayoutManager(this)\nrvList.adapter = KapiAdapter(listOf("Kapi", "Pasta"))', RV_J.split('\n').slice(0, 24).join('\n') + '\n    …\n}\n// in the activity:\nrvList.setLayoutManager(new LinearLayoutManager(this));\nrvList.setAdapter(new KapiAdapter(Arrays.asList("Kapi", "Pasta")));')}
${KEY('Without a LayoutManager a RecyclerView shows nothing.')}`),
      ex: [EX(T('Lista kapibar', 'A list of capybaras'), A6_RV(), { cap: T('Zobacz pliki: KapiAdapter i item_kapi.xml.', 'See the files: KapiAdapter and item_kapi.xml.'), steps: [['count', 'rvLista', 4], ['itemText', 'rvLista', 2, 'Bombel']] })],
      tasks: [
        QZ(1, T('Która metoda adaptera RecyclerView zwraca liczbę wierszy?', 'Which RecyclerView adapter method returns the number of rows?'), ['getItemCount', 'onBindViewHolder', 'onCreateViewHolder', 'size'], T('getItemCount mówi, ile wierszy ma lista.', 'getItemCount says how many rows there are.')),
        QZ(2, T('Do czego służy onBindViewHolder?', 'What is onBindViewHolder for?'), [T('wpisuje dane z pozycji position do widoków wiersza', 'puts the data at position into the row’s views'), T('tworzy plik XML', 'creates an XML file'), T('usuwa wiersz', 'removes a row'), T('ustawia LayoutManager', 'sets the LayoutManager')], T('Wywoływana dla każdego widocznego wiersza.', 'Called for each visible row.')),
        QZ(2, T('Czego brakuje, gdy RecyclerView z adapterem jest pusty?', 'What is missing when a RecyclerView with an adapter is empty?'), ['LayoutManager', 'Toast', T('uprawnienia', 'a permission'), 'Intent'], T('LayoutManager układa wiersze na ekranie.', 'The LayoutManager places rows on the screen.')),
        QZ(3, T('Dlaczego RecyclerView jest wydajniejszy od tworzenia widoku dla każdego elementu?', 'Why is RecyclerView more efficient than a view per element?'), [T('ponownie używa wierszy, które zniknęły z ekranu', 'it reuses rows that left the screen'), T('bo nie używa XML', 'it does not use XML'), T('bo działa tylko na tabletach', 'it only works on tablets'), T('bo nie ma adaptera', 'it has no adapter')], T('Przy 1000 elementów tworzonych jest tylko kilkanaście wierszy.', 'With 1000 elements only a dozen rows are created.')),
        OUT(1, T('Jaki tekst ma drugi wiersz (tvOpis2) listy?', 'What text does the second row (tvOpis2) have?'), A6_RV(), [], 'rvLista#1/tvOpis2', ['«Pozycja|Position» 1', '«Pozycja|Position» 0', 'Pasta'], T('position + 1 dla pozycji 1 daje 2.', 'position + 1 for position 1 gives 2.')),
        FILL(2, T('Uzupełnij menedżer układu wierszy.', 'Fill in the row layout manager.'), A6_RV(`val rvLista = findViewById<RecyclerView>(R.id.rvLista)\nrvLista.layoutManager = __{LinearLayoutManager}__(this)\nrvLista.adapter = KapiAdapter(listOf("Kapi", "Pasta", "Bombel", "Ruda"))`, `RecyclerView rvLista = findViewById(R.id.rvLista);\nrvLista.setLayoutManager(new __{LinearLayoutManager}__(this));\nrvLista.setAdapter(new KapiAdapter(Arrays.asList("Kapi", "Pasta", "Bombel", "Ruda")));`),
          T('LinearLayoutManager układa wiersze jeden pod drugim.', 'LinearLayoutManager stacks rows vertically.'), { steps: [['count', 'rvLista', 4]] }),
        CODE(2, T('Pokaż w rvLista trzy kapibary: „Kapi”, „Pasta”, „Ruda” (LinearLayoutManager + KapiAdapter).', 'Show three capybaras in rvLista: “Kapi”, “Pasta”, “Ruda” (LinearLayoutManager + KapiAdapter).'), A6_RV(`val rvLista = findViewById<RecyclerView>(R.id.rvLista)\n⟦rvLista.layoutManager = LinearLayoutManager(this)\nrvLista.adapter = KapiAdapter(listOf("Kapi", "Pasta", "Ruda"))⟧`, `RecyclerView rvLista = findViewById(R.id.rvLista);\n⟦rvLista.setLayoutManager(new LinearLayoutManager(this));\nrvLista.setAdapter(new KapiAdapter(Arrays.asList("Kapi", "Pasta", "Ruda")));⟧`),
          [['count', 'rvLista', 3], ['itemText', 'rvLista', 2, 'Ruda']]),
      ],
    }),
  ],
});
