// Podstrona Gry: uruchamianie gry w ramce i przymierzalnia bluzy.
(function () {
  const jezyk = document.documentElement.lang === 'en' ? 'en' : 'pl';

  // Gra ładuje się dopiero po kliknięciu, żeby strona otwierała się szybko.
  const start = document.querySelector('.start');
  if (start) start.addEventListener('click', () => {
    // Gra czyta język z tego samego klucza co jej własny przełącznik.
    try { localStorage.setItem('hb-jezyk', jezyk); } catch (e) {}
    const f = document.createElement('iframe');
    f.src = start.dataset.src;
    f.title = 'Hulaj Brokuł';
    f.allow = 'fullscreen; autoplay';
    f.setAttribute('allowfullscreen', '');
    start.replaceWith(f);
    // Statystyki: kliknięcie „Graj” jako zdarzenie (gra w ramce liczy się też jako wejście na /gry/hulaj-brokul/).
    if (window.goatcounter && goatcounter.count) goatcounter.count({ path: 'klik-graj-' + jezyk, title: 'Kliknięcie Graj (' + jezyk + ')', event: true });
    f.focus();
  });

  // Bluza: kolor i strona (przód / tył), rozmiar.
  const ryc = document.querySelector('.bluza');
  if (!ryc) return;
  const baza = ryc.dataset.baza || '';
  const KOLORY = {
    jasna: { kolor: '#f2f2ee', jasna: true },
    ciemna: { kolor: '#1b1b22', jasna: false },
  };
  const stan = { kolor: 'jasna', strona: 'przod' };
  const rysuj = () => {
    const k = KOLORY[stan.kolor];
    ryc.innerHTML = bluza({
      kolor: k.kolor, jasna: k.jasna, strona: stan.strona,
      przod: `${baza}img/bluza/przod-${stan.kolor}.webp`,
      tyl: `${baza}img/bluza/tyl-${stan.kolor}.webp`,
    });
  };
  const grupa = (sel, klucz) => document.querySelectorAll(sel).forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll(sel).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (klucz) { stan[klucz] = b.dataset.v; rysuj(); }
  }));
  grupa('[data-grupa="strona"]', 'strona');
  grupa('[data-grupa="kolor"]', 'kolor');
  grupa('[data-grupa="rozmiar"]');
  rysuj();
})();
