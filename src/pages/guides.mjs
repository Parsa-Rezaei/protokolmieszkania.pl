// Treść poradników. Źródła sprawdzone w ISAP (api.sejm.gov.pl) 14.12.2026 r.
import { SRC } from './layout.mjs';

export const GUIDES = [
  {
    file: 'poradnik/co-wpisac-do-protokolu-zdawczo-odbiorczego.html',
    path: '/poradnik/co-wpisac-do-protokolu-zdawczo-odbiorczego',
    title: 'Co wpisać do protokołu zdawczo-odbiorczego – lista',
    description: 'Lista kontrolna protokołu zdawczo-odbiorczego mieszkania: co wpisać, jak spisać stan liczników, co sfotografować i jak opisać usterki, żeby odzyskać kaucję.',
    h1: 'Co wpisać do protokołu zdawczo-odbiorczego i co sfotografować',
    published: '2026-12-14',
    lead: 'Dobry protokół zdawczo-odbiorczy mieszkania zawiera dane stron, numery i stany wszystkich liczników, liczbę kluczy, opis stanu każdego pomieszczenia oraz zdjęcia usterek – i jest podpisany przez obie strony w dniu przekazania. Poniżej znajdziesz listę kontrolną, którą możesz przejść punkt po punkcie, stojąc w mieszkaniu.',
    body: `
      <h2>Dlaczego to takie ważne</h2>
      <p>Przepisy nie wymagają protokołu, ale bez niego trudno cokolwiek udowodnić. Kodeks cywilny przyjmuje, że mieszkanie zostało wydane najemcy w stanie dobrym i przydatnym do umówionego użytku (art. 675 § 3 KC). Jeśli przy wprowadzeniu się nie zapiszesz rysy na blacie czy pękniętej płytki, przy wyprowadzce domniemanie działa na Twoją niekorzyść. Z drugiej strony najemca nie odpowiada za zużycie wynikające z prawidłowego używania (art. 675 § 1 KC) – a odróżnić zużycie od szkody najłatwiej, porównując dwa protokoły: z wejścia i z wyjścia.</p>

      <h2>1. Dane podstawowe</h2>
      <ul>
        <li>data i miejscowość przekazania, dokładny adres lokalu (z numerem mieszkania i kodem pocztowym),</li>
        <li>rodzaj przekazania: wydanie najemcy, zwrot wynajmującemu albo przekazanie kupującemu,</li>
        <li>data umowy, której dotyczy protokół (najmu, najmu okazjonalnego, sprzedaży),</li>
        <li>dane stron: imię i nazwisko, telefon, e-mail; numer dokumentu tylko wtedy, gdy strony tego potrzebują – PESEL nie jest konieczny.</li>
      </ul>

      <h2>2. Stan liczników – najczęstsze źródło sporów</h2>
      <p>Przy każdym liczniku zapisz trzy rzeczy: <strong>rodzaj</strong>, <strong>numer seryjny</strong> i <strong>odczyt</strong>, a potem zrób zdjęcie, na którym widać jednocześnie numer i cyfry odczytu.</p>
      <ul>
        <li><strong>Prąd</strong> – w taryfie G11 jeden odczyt, w G12 dwa (strefa dzienna i nocna); odczyt podaj w kWh bez części ułamkowej, jeśli licznik jej nie pokazuje.</li>
        <li><strong>Woda zimna i ciepła</strong> – w wielu mieszkaniach są po dwa wodomierze (kuchnia i łazienka); każdy wpisz osobno, w m³.</li>
        <li><strong>Gaz</strong> – odczyt w m³.</li>
        <li><strong>Ciepło</strong> – licznik ciepła (GJ) albo podzielniki kosztów na grzejnikach; przy podzielnikach wpisz numer i wskazanie każdego z nich.</li>
      </ul>
      <p>Stany liczników z dnia przekazania pozwalają rozliczyć media co do jednostki: poprzedni lokator nie płaci za nowego, a wynajmujący nie dopłaca z kaucji za cudze zużycie.</p>

      <h2>3. Klucze i urządzenia dostępowe</h2>
      <p>Wpisz liczbę sztuk: klucze do drzwi wejściowych, do skrzynki pocztowej, do piwnicy lub komórki, piloty do bramy i garażu, chipy lub pastylki domofonu. Dopisz uwagi, np. „pilot wymaga nowej baterii” albo „jeden klucz dorobiony”. Brakujący klucz przy zwrocie to częsty powód potrącenia z kaucji – lista z wejścia rozstrzyga, ile ich było.</p>

      <h2>4. Pomieszczenia i wyposażenie</h2>
      <p>Przejdź mieszkanie pokój po pokoju. Dla każdego elementu wybierz jedną z ocen: nowy, bardzo dobry, dobry (normalne ślady zużycia) albo uszkodzony – i przy uszkodzeniach dopisz konkretny opis:</p>
      <ul>
        <li><strong>ściany i podłogi</strong> – rysy, przebarwienia, zacieki, odklejone listwy,</li>
        <li><strong>okna i drzwi</strong> – czy się domykają, stan uszczelek i klamek, pęknięcia szyb,</li>
        <li><strong>sprzęt AGD</strong> – lodówka, pralka, płyta, piekarnik, zmywarka: czy działa, model, widoczne uszkodzenia,</li>
        <li><strong>meble</strong> – zarysowania, wyłamane zawiasy, plamy na tapicerce,</li>
        <li><strong>armatura</strong> – baterie, odpływy, WC, kabina prysznicowa, fugi i silikony.</li>
      </ul>
      <p>Opis „zarysowanie 15 cm na blacie przy zlewie” jest dużo lepszy niż „blat do poprawy”. Konkret pozwala potem porównać stan z wejścia i z wyjścia.</p>

      <h2>5. Co sfotografować</h2>
      <ul>
        <li>każdy licznik (numer i odczyt na jednym zdjęciu),</li>
        <li>każdą usterkę z bliska oraz z dalszej perspektywy, żeby było widać, gdzie się znajduje,</li>
        <li>ogólne ujęcie każdego pomieszczenia,</li>
        <li>wnętrze lodówki, piekarnika i pralki, jeśli są częścią wyposażenia,</li>
        <li>klucze i piloty położone razem na stole.</li>
      </ul>
      <p>Zdjęcia powinny mieć datę. W naszym generatorze każde zdjęcie dostaje znacznik daty i godziny, jest zmniejszane do rozsądnego rozmiaru, a dane GPS z aparatu są usuwane.</p>

      <h2>6. Kaucja, uwagi i podpisy</h2>
      <p>Wpisz kwotę kaucji i wszystkie ustalenia stron, np. termin naprawy uszczelki albo to, że najemca zgłasza usterkę istniejącą przed wprowadzeniem się. Jeżeli strony się nie zgadzają, każda może wpisać swoje zastrzeżenie – podpis pod protokołem z uwagami jest lepszy niż brak protokołu. Podpis złożony palcem na ekranie jest zwykłym podpisem elektronicznym; zgodnie z ${SRC.eidas} nie można mu odmówić skutku prawnego tylko dlatego, że ma postać elektroniczną. Jeśli umowa wymaga formy pisemnej, wydrukuj protokół i podpiszcie go odręcznie.</p>

      <h2>Źródła</h2>
      <ul class="sources">
        <li>${SRC.kc}: art. 675 § 1 i § 3.</li>
        <li>${SRC.eidas}.</li>
      </ul>`
  },
  {
    file: 'poradnik/zwrot-kaucji-za-mieszkanie.html',
    path: '/poradnik/zwrot-kaucji-za-mieszkanie',
    title: 'Zwrot kaucji za mieszkanie – termin, potrącenia, protokół',
    description: 'Kiedy wynajmujący musi zwrócić kaucję za mieszkanie, ile może jej pobrać i co może potrącić. Przepisy ustawy o ochronie praw lokatorów i Kodeksu cywilnego.',
    h1: 'Zwrot kaucji za mieszkanie – terminy, potrącenia i rola protokołu',
    published: '2026-12-14',
    lead: 'Wynajmujący musi zwrócić kaucję w ciągu miesiąca od dnia opróżnienia mieszkania, po potrąceniu należności z tytułu najmu (art. 6 ust. 4 ustawy o ochronie praw lokatorów; przy najmie okazjonalnym art. 19a ust. 5). To, co może potrącić za szkody, w praktyce rozstrzyga porównanie protokołu zdawczo-odbiorczego z wejścia i z wyjścia.',
    body: `
      <h2>Ile może wynosić kaucja</h2>
      <ul>
        <li><strong>Najem zwykły</strong> – kaucja nie może przekraczać dwunastokrotności miesięcznego czynszu za dany lokal, liczonego według stawki z dnia zawarcia umowy (art. 6 ust. 1).</li>
        <li><strong>Najem okazjonalny</strong> – najwyżej sześciokrotność miesięcznego czynszu; kaucja zabezpiecza także ewentualne koszty egzekucji obowiązku opróżnienia lokalu (art. 19a ust. 4).</li>
      </ul>
      <p>Przykład: przy czynszu 2 500 zł kaucja w zwykłym najmie może wynieść najwyżej 30 000 zł, a w najmie okazjonalnym najwyżej 15 000 zł. W praktyce zwykle jest to jedno- lub dwukrotność czynszu.</p>

      <h2>Kiedy kaucja musi zostać zwrócona</h2>
      <p>Termin to <strong>miesiąc od dnia opróżnienia lokalu</strong> – nie od dnia wygaśnięcia umowy. Liczy się więc dzień, w którym najemca faktycznie się wyprowadził i oddał klucze; dlatego datę przekazania warto zapisać w protokole zwrotu. Termin miesięczny kończy się w dniu, który datą odpowiada dniowi początkowemu, a jeśli takiego dnia w danym miesiącu nie ma – w ostatnim dniu miesiąca (art. 112 Kodeksu cywilnego). Opróżnienie 31 marca oznacza więc termin zwrotu do 30 kwietnia.</p>

      <h2>Ile trzeba zwrócić – waloryzacja</h2>
      <p>Ustawa mówi o zwrocie kaucji zwaloryzowanej: kwota zwrotu to iloczyn czynszu obowiązującego w dniu zwrotu i krotności czynszu przyjętej przy pobraniu kaucji, ale nie mniej niż kaucja pobrana (art. 6 ust. 3). Jeżeli więc kaucja wynosiła dwa czynsze, a czynsz wzrósł z 2 500 zł do 2 700 zł, do zwrotu jest 5 400 zł (przed potrąceniami). Jeśli czynsz się nie zmienił albo spadł, zwraca się co najmniej kwotę wpłaconą.</p>

      <h2>Co wynajmujący może potrącić</h2>
      <p>Kaucja zabezpiecza „należności z tytułu najmu lokalu, przysługujące wynajmującemu w dniu opróżnienia lokalu” (art. 6 ust. 1). W praktyce chodzi o:</p>
      <ul>
        <li>zaległy czynsz i niezapłacone opłaty za media – tu decydują stany liczników zapisane w protokole,</li>
        <li>koszt naprawy szkód, za które odpowiada najemca, czyli pogorszenia stanu ponad normalne zużycie (art. 675 § 1 KC),</li>
        <li>koszt drobnych napraw, które obciążały najemcę, a nie zostały wykonane – np. drobne naprawy podłóg, drzwi i okien, malowanie ścian (art. 662 § 2 i art. 681 KC),</li>
        <li>przy najmie okazjonalnym – także koszty egzekucji opróżnienia lokalu (art. 19a ust. 4).</li>
      </ul>
      <p><strong>Czego nie można potrącić:</strong> kosztu usunięcia zwykłego zużycia (wytarte panele w ciągu kilkuletniego najmu, wyblakła farba), napraw obciążających wynajmującego oraz szkód, które istniały już przy wydaniu mieszkania. Te ostatnie trzeba jednak umieć wykazać – i do tego służy protokół z wejścia ze zdjęciami.</p>

      <h2>Rola protokołu przy rozliczeniu kaucji</h2>
      <p>Bez protokołu działa domniemanie, że mieszkanie zostało wydane najemcy w stanie dobrym i przydatnym do umówionego użytku (art. 675 § 3 KC). Najemca, który chce zakwestionować potrącenie za rysę lub pękniętą płytkę, musi wtedy udowodnić, że usterka była wcześniej. Protokół z wejścia z opisem i zdjęciami odwraca tę sytuację: wynajmujący widzi, że szkoda istniała, a najemca nie płaci za cudze zniszczenia. Protokół zwrotu z kolei dokumentuje, co faktycznie zostało uszkodzone w trakcie najmu.</p>

      <h2>Jak rozliczyć kaucję krok po kroku</h2>
      <ol>
        <li>Przy zwrocie mieszkania sporządźcie protokół: stany liczników, klucze, stan pomieszczeń, zdjęcia – i podpiszcie go oboje.</li>
        <li>Porównajcie go z protokołem z wejścia; różnice ponad zwykłe zużycie to podstawa do potrąceń.</li>
        <li>Wynajmujący zbiera dowody kosztów (faktury, rachunki, wyliczenie mediów).</li>
        <li>W ciągu miesiąca od opróżnienia lokalu wynajmujący zwraca kaucję pomniejszoną o udokumentowane należności i przekazuje rozliczenie na piśmie lub e-mailem.</li>
      </ol>

      <h2>Gdy dochodzi do sporu</h2>
      <p>Najpierw napiszcie do siebie wiadomość z wyliczeniem i zdjęciami – wiele sporów kończy się na tym etapie. Jeśli to nie pomoże, pozostaje wezwanie do zapłaty i pozew. Pamiętaj o terminie: roszczenia wynajmującego o naprawienie szkody z powodu uszkodzenia lub pogorszenia mieszkania przedawniają się z upływem roku od dnia zwrotu (art. 677 KC). Ten sam roczny termin dotyczy roszczeń najemcy o zwrot nakładów i nadpłaconego czynszu.</p>

      <h2>Źródła</h2>
      <ul class="sources">
        <li>${SRC.opl}: art. 6 ust. 1, 3 i 4; art. 19a ust. 4 i 5.</li>
        <li>${SRC.kc}: art. 112, art. 662 § 2, art. 675, art. 677, art. 681.</li>
      </ul>`
  },
  {
    file: 'poradnik/protokol-przy-zakonczeniu-najmu.html',
    path: '/poradnik/protokol-przy-zakonczeniu-najmu',
    title: 'Protokół przy zakończeniu najmu – jak oddać mieszkanie',
    description: 'Jak przygotować i spisać protokół zdawczo-odbiorczy przy zakończeniu najmu: przygotowanie mieszkania, liczniki, klucze, zużycie a szkody, podpisy i kaucja.',
    h1: 'Protokół przy zakończeniu najmu – jak oddać mieszkanie krok po kroku',
    published: '2026-12-14',
    lead: 'Przy zakończeniu najmu najemca oddaje mieszkanie, a strony spisują protokół zwrotu: stany liczników, zwrócone klucze i stan pomieszczeń w porównaniu z protokołem z wejścia. Od dnia opróżnienia lokalu biegnie miesięczny termin na zwrot kaucji i roczny termin na roszczenia o szkody.',
    body: `
      <h2>Przed spotkaniem</h2>
      <ul>
        <li>Znajdź protokół z wejścia (i zdjęcia) – to punkt odniesienia dla oceny stanu.</li>
        <li>Wykonaj drobne naprawy, które obciążają najemcę: drobne naprawy podłóg, drzwi i okien, malowanie ścian, drobne naprawy instalacji (art. 662 § 2 i art. 681 KC), chyba że umowa stanowi inaczej.</li>
        <li>Posprzątaj i wynieś swoje rzeczy – mieszkanie powinno być opróżnione, bo od dnia opróżnienia liczy się termin zwrotu kaucji (art. 6 ust. 4 ustawy o ochronie praw lokatorów).</li>
        <li>Przygotuj wszystkie klucze, piloty i chipy z listy z protokołu wejścia.</li>
      </ul>

      <h2>Podczas przekazania – kolejność, która działa</h2>
      <ol>
        <li><strong>Liczniki.</strong> Spiszcie numery i odczyty wszystkich liczników (prąd – w G12 dwa odczyty, woda zimna i ciepła, gaz, ciepło lub podzielniki) i zróbcie zdjęcia. Te odczyty zamykają rozliczenie mediów najemcy.</li>
        <li><strong>Klucze.</strong> Policzcie klucze i urządzenia dostępowe i porównajcie z listą z wejścia.</li>
        <li><strong>Pomieszczenia.</strong> Przejdźcie razem pokój po pokoju. Przy każdym elemencie oceńcie stan i porównajcie z protokołem z wejścia.</li>
        <li><strong>Zdjęcia.</strong> Fotografujcie każdą różnicę – z bliska i z daleka.</li>
        <li><strong>Uwagi i podpisy.</strong> Wpiszcie ustalenia (np. kto i do kiedy naprawi uszczelkę) oraz zastrzeżenia każdej strony, a potem podpiszcie protokół.</li>
      </ol>

      <h2>Zużycie czy szkoda?</h2>
      <p>Najemca zwraca mieszkanie w stanie niepogorszonym, ale nie odpowiada za zużycie będące następstwem prawidłowego używania (art. 675 § 1 KC). Przykłady:</p>
      <ul>
        <li><strong>zużycie</strong> – lekko wytarte panele w ciągu kilkuletniego najmu, ślady po meblach na ścianie, wyblakła farba, naturalnie zużyta uszczelka;</li>
        <li><strong>szkoda</strong> – dziura w drzwiach, wypalony blat, pęknięta płytka, zniszczona tapicerka, plamy po zalaniu z winy najemcy.</li>
      </ul>
      <p>Jeżeli usterka jest opisana w protokole z wejścia, nie jest szkodą wyrządzoną przez najemcę. Jeżeli protokołu z wejścia nie ma, Kodeks cywilny przyjmuje, że mieszkanie zostało wydane w stanie dobrym (art. 675 § 3 KC) – i najemca musi wtedy udowodnić, że usterka była wcześniej.</p>

      <h2>Gdy strony się nie zgadzają</h2>
      <p>Nie odmawiajcie podpisu. Lepiej spisać protokół z uwagą „Najemca nie zgadza się z oceną stanu drzwi w łazience – według niego uszkodzenie istniało przy wydaniu” niż nie mieć żadnego dokumentu. Uwaga przy podpisie pokazuje, czego dotyczy spór, a reszta ustaleń (liczniki, klucze) pozostaje bezsporna.</p>

      <h2>Po przekazaniu: kaucja i terminy</h2>
      <ul>
        <li><strong>Kaucja</strong> – zwrot w ciągu miesiąca od dnia opróżnienia lokalu, po potrąceniu należności z tytułu najmu (art. 6 ust. 4; przy najmie okazjonalnym art. 19a ust. 5). Szczegóły w poradniku <a href="/poradnik/zwrot-kaucji-za-mieszkanie">Zwrot kaucji za mieszkanie</a>.</li>
        <li><strong>Media</strong> – rozliczenie według stanów liczników z protokołu zwrotu; niedopłata może zostać potrącona z kaucji jako należność z tytułu najmu.</li>
        <li><strong>Roszczenia</strong> – wynajmujący ma rok od dnia zwrotu mieszkania na roszczenia o naprawienie szkody; najemca tyle samo na roszczenia o zwrot nakładów i nadpłaconego czynszu (art. 677 KC).</li>
      </ul>

      <h2>Najem okazjonalny</h2>
      <p>Przy najmie okazjonalnym zasady protokołu są takie same. Różnice dotyczą kaucji: może wynosić najwyżej sześciokrotność czynszu i zabezpiecza także koszty egzekucji obowiązku opróżnienia lokalu (art. 19a ust. 4); zwraca się ją w ciągu miesiąca od opróżnienia lokalu (art. 19a ust. 5).</p>

      <h2>Źródła</h2>
      <ul class="sources">
        <li>${SRC.kc}: art. 662 § 2, art. 675, art. 677, art. 681.</li>
        <li>${SRC.opl}: art. 6 ust. 4, art. 19a ust. 4 i 5.</li>
      </ul>`
  }
];
