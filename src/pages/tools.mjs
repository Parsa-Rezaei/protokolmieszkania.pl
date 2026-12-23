// Trzy statyczne strony tematyczne. Wszystkie liczby i przepisy pochodzą z oficjalnych tekstów
// (api.sejm.gov.pl, odczyt 23.12.2026). Kalkulatory działają na stronie głównej (/#notariusz, /#najem).
import { SRC } from './layout.mjs';

const T = (rows, head) => `<div class="tablewrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const TOOLS = [
  {
    file: 'kalkulator-taksy-notarialnej-pcc.html',
    path: '/kalkulator-taksy-notarialnej-pcc',
    title: 'Taksa notarialna i PCC przy zakupie mieszkania 2026',
    description: 'Ile kosztuje zakup mieszkania u notariusza: taksa maksymalna (połowa stawki dla lokalu), VAT, PCC 2%, opłaty sądowe i wypisy – stawki od 5.11.2026.',
    h1: 'Taksa notarialna i PCC przy zakupie mieszkania – koszty 2026',
    crumb: 'Taksa notarialna i PCC',
    published: '2026-12-23',
    lead: 'Przy zakupie mieszkania na rynku wtórnym zapłacisz notariuszowi taksę (maksymalnie połowę stawki z § 3 rozporządzenia o taksie notarialnej) powiększoną o VAT, do tego PCC 2% od ceny, chyba że kupujesz pierwsze mieszkanie, oraz opłaty sądowe za wpisy w księdze wieczystej. Poniżej wyliczenia ze stawkami obowiązującymi od 5 listopada 2026 r. i ze wskazaniem przepisów.',
    answer: `<ul>
        <li><strong>Taksa:</strong> przy sprzedaży lokalu mieszkalnego maksymalna stawka to połowa stawki z § 3 (§ 6 pkt 19) – dla 500 000 zł: 1 385 zł netto.</li>
        <li><strong>VAT od taksy:</strong> obecnie 23% (stawka czasowa, art. 146ef ustawy o VAT).</li>
        <li><strong>PCC:</strong> 2% przy sprzedaży mieszkania z rynku wtórnego; zakup pierwszego mieszkania jest zwolniony (art. 9 pkt 17).</li>
        <li><strong>Sąd:</strong> wpis własności 200 zł, wpis hipoteki 200 zł.</li>
        <li><strong>Wypisy:</strong> od 5.11.2026 do 12 zł netto za stronę (strony 1–10); wniosek do księgi wieczystej do 300 zł netto.</li>
      </ul>`,
    body: `
      <h2>Z czego składają się koszty u notariusza</h2>
      <p>Koszt zakupu mieszkania poza ceną składa się z kilku pozycji, które płacisz przy podpisaniu aktu notarialnego albo w krótkim czasie po nim:</p>
      <ol>
        <li><strong>taksa notarialna</strong> – wynagrodzenie notariusza za sporządzenie aktu; rozporządzenie określa wyłącznie stawki <em>maksymalne</em> (§ 2 ust. 1), więc kancelaria może zażądać mniej,</li>
        <li><strong>VAT</strong> od taksy i od innych czynności notariusza,</li>
        <li><strong>podatek od czynności cywilnoprawnych (PCC)</strong> – przy akcie notarialnym podatek pobiera notariusz jako płatnik,</li>
        <li><strong>opłaty sądowe</strong> za wniosek o wpis własności i ewentualnie hipoteki do księgi wieczystej,</li>
        <li><strong>wypisy aktu</strong> – po jednym dla stron, banku, sądu i urzędu, liczone od strony,</li>
        <li><strong>wniosek wieczystoksięgowy</strong> – gdy notariusz składa go w Twoim imieniu.</li>
      </ol>

      <h2>Maksymalna taksa notarialna – tabela</h2>
      <p>Stawki z § 3 rozporządzenia zależą od wartości przedmiotu czynności. Przy sprzedaży lokalu mieszkalnego maksymalna stawka wynosi <strong>połowę stawki przewidzianej w § 3</strong> (§ 6 pkt 19), dlatego w drugiej kolumnie podajemy połowę każdej składowej. Kwoty netto, bez VAT.</p>
      ${T(
        [
          ['do 3 000 zł', '100 zł', '50 zł'],
          ['od 3 000 zł do 10 000 zł', '100 zł + 3% od nadwyżki ponad 3 000 zł', '50 zł + 1,5% od nadwyżki ponad 3 000 zł'],
          ['od 10 000 zł do 30 000 zł', '310 zł + 2% od nadwyżki ponad 10 000 zł', '155 zł + 1% od nadwyżki ponad 10 000 zł'],
          ['od 30 000 zł do 60 000 zł', '710 zł + 1% od nadwyżki ponad 30 000 zł', '355 zł + 0,5% od nadwyżki ponad 30 000 zł'],
          ['od 60 000 zł do 1 000 000 zł', '1 010 zł + 0,4% od nadwyżki ponad 60 000 zł', '505 zł + 0,2% od nadwyżki ponad 60 000 zł'],
          ['od 1 000 000 zł do 2 000 000 zł', '4 770 zł + 0,2% od nadwyżki ponad 1 000 000 zł', '2 385 zł + 0,1% od nadwyżki ponad 1 000 000 zł'],
          ['od 2 000 000 zł do 5 000 000 zł', '6 770 zł + 0,25% od nadwyżki ponad 2 000 000 zł', '3 385 zł + 0,125% od nadwyżki ponad 2 000 000 zł'],
          ['powyżej 5 000 000 zł', '14 270 zł + 0,15% od nadwyżki ponad 5 000 000 zł, nie więcej niż 25 000 zł (15 000 zł między osobami z I grupy podatkowej)', '7 135 zł + 0,075% od nadwyżki ponad 5 000 000 zł, nie więcej niż 12 500 zł (7 500 zł między osobami z I grupy podatkowej)']
        ],
        ['Wartość mieszkania', 'Maksymalna stawka z § 3', 'Maksimum przy sprzedaży lokalu mieszkalnego (½, § 6 pkt 19)']
      )}
      <p>Od 5 listopada 2026 r. zmieniła się górna część skali: dawny próg „powyżej 2 000 000 zł” podzielono na dwa, a dotychczasowy limit taksy 10 000 zł (7 500 zł dla I grupy podatkowej) zastąpiono limitem 25 000 zł (15 000 zł) obowiązującym dla wartości powyżej 5 mln zł; dla wartości od 2 do 5 mln zł limitu już nie ma (Dz.U. 2026 poz. 1370).</p>

      <h2>PCC przy zakupie mieszkania</h2>
      <p>Sprzedaż nieruchomości, w tym lokalu, opodatkowana jest stawką <strong>2%</strong> (art. 7 ust. 1 pkt 1 lit. a ustawy o PCC). Zwolniony jest zakup, którego przedmiotem jest prawo własności lokalu mieszkalnego stanowiącego odrębną nieruchomość lub domu jednorodzinnego, jeżeli kupującym jest osoba fizyczna lub osoby fizyczne, którym w dniu sprzedaży i przed tym dniem nie przysługiwało żadne z tych praw ani udział w nich; wyjątek: udział nieprzekraczający 50%, nabyty w drodze dziedziczenia (art. 9 pkt 17).</p>
      <p>PCC nie płaci się od czynności opodatkowanych podatkiem VAT (art. 2 pkt 4 lit. a), czyli co do zasady przy zakupie mieszkania od dewelopera. Szczególna stawka 6% dotyczy kupującego co najmniej sześć lokali w jednym lub kilku budynkach na jednej nieruchomości (art. 7a) – nie dotyczy to typowego zakupu jednego mieszkania.</p>

      <h2>Opłaty sądowe i wypisy</h2>
      <ul>
        <li>wniosek o wpis własności albo ograniczonego prawa rzeczowego (np. hipoteki) – <strong>200 zł</strong> od każdego wpisywanego prawa (art. 42 ust. 1 i art. 45 ust. 2 ustawy o kosztach sądowych w sprawach cywilnych),</li>
        <li>założenie nowej księgi wieczystej – <strong>100 zł</strong> (art. 44 ust. 1 pkt 1), pobierane niezależnie od opłaty za wpis własności (art. 45 ust. 1); dotyczy głównie rynku pierwotnego,</li>
        <li>wypis aktu – od 5.11.2026 do <strong>12 zł</strong> netto za każdą rozpoczętą stronę od 1 do 10, 10 zł za strony 11–20 i 8 zł od strony 21 (§ 12 ust. 1 rozporządzenia),</li>
        <li>złożenie wniosku o wpis w księdze wieczystej przez notariusza – do <strong>300 zł</strong> netto (§ 15c rozporządzenia).</li>
      </ul>
      <p>Oprócz tego notariusz może pobrać wynagrodzenie za akt ustanowienia hipoteki; dla hipoteki zabezpieczającej kredyt na zakup mieszkania maksymalna stawka to 1/4 stawki z § 3 (§ 7 ust. 1 pkt 1). Kalkulator na stronie głównej nie wlicza tej pozycji – zapytaj kancelarię o wycenę.</p>

      <h2>Przykład 1: mieszkanie za 500 000 zł z rynku wtórnego, bez kredytu</h2>
      <p>Akt na 10 stron, 3 wypisy, notariusz składa wniosek do księgi wieczystej:</p>
      ${T(
        [
          ['Taksa notarialna (½ z 2 770 zł)', '1 385,00 zł'],
          ['VAT 23% od taksy', '318,55 zł'],
          ['Wypisy: 3 × 10 stron × 12 zł = 360 zł + VAT', '442,80 zł'],
          ['Wniosek do księgi wieczystej: 300 zł + VAT', '369,00 zł'],
          ['PCC 2% od 500 000 zł', '10 000,00 zł'],
          ['Opłata sądowa – wpis własności', '200,00 zł'],
          ['<strong>Razem</strong>', '<strong>12 715,35 zł</strong>']
        ],
        ['Pozycja', 'Kwota']
      )}
      <h2>Przykład 2: pierwsze mieszkanie za 400 000 zł</h2>
      <p>Kupujący spełnia warunki art. 9 pkt 17, więc PCC wynosi 0 zł (gdyby zwolnienia nie było – 8 000 zł). Przy tych samych założeniach co wyżej: taksa 1 185 zł + VAT 272,55 zł, wypisy 442,80 zł, wniosek do księgi wieczystej 369 zł, wpis własności 200 zł – razem <strong>2 469,35 zł</strong>.</p>
      <p>Wyliczysz to samo dla własnych danych w <a href="/#notariusz">kalkulatorze taksy notarialnej i PCC</a>, który stosuje te stawki.</p>

      <h2>Źródła i stan prawny</h2>
      <ul class="sources">
        <li>${SRC.taksa}, § 2, 3, 6 pkt 19, 7, 12, 15c.</li>
        <li>${SRC.taksa2026}.</li>
        <li>${SRC.pcc}: art. 2 pkt 4, art. 7, art. 7a, art. 9 pkt 17.</li>
        <li>${SRC.uksc}: art. 42, 44, 45.</li>
        <li>${SRC.vat} – stawka 23% jest stawką czasową; koniec jej obowiązywania ogłasza minister właściwy do spraw finansów publicznych w Monitorze Polskim, dlatego przy czynnościach w 2027 r. sprawdź aktualną stawkę.</li>
      </ul>`,
    faq: [
      { q: 'Ile wynosi PCC przy zakupie mieszkania z rynku wtórnego?', a: 'Stawka PCC od umowy sprzedaży nieruchomości wynosi 2% (art. 7 ust. 1 pkt 1 lit. a ustawy o podatku od czynności cywilnoprawnych). Przy akcie notarialnym podatek pobiera notariusz jako płatnik.' },
      { q: 'Czy taksa notarialna jest stała?', a: 'Nie. Rozporządzenie określa stawki maksymalne (§ 2 ust. 1), więc notariusz może pobrać mniej. Przy sprzedaży lokalu mieszkalnego maksymalna stawka to połowa stawki z § 3 (§ 6 pkt 19).' },
      { q: 'Kiedy kupno mieszkania jest zwolnione z PCC?', a: 'Gdy kupującym jest osoba fizyczna, której w dniu sprzedaży i wcześniej nie przysługiwało prawo własności lokalu mieszkalnego ani domu jednorodzinnego, spółdzielcze własnościowe prawo do takiego lokalu lub domu, ani udział w tych prawach – z wyjątkiem udziału do 50% nabytego w spadku (art. 9 pkt 17 ustawy o PCC).' },
      { q: 'Czy przy zakupie od dewelopera płaci się PCC?', a: 'Co do zasady nie, bo czynności opodatkowane VAT nie podlegają PCC (art. 2 pkt 4 lit. a). Wyjątkiem jest zakup szóstego i kolejnego lokalu w jednym kompleksie, opodatkowany stawką 6% (art. 7a).' },
      { q: 'Ile kosztuje wpis do księgi wieczystej?', a: 'Wniosek o wpis własności kosztuje 200 zł, a wpis hipoteki, jako ograniczonego prawa rzeczowego, kolejne 200 zł; opłatę pobiera się odrębnie od wniosku o wpis każdego prawa (art. 42 ust. 1 i art. 45 ust. 2 ustawy o kosztach sądowych w sprawach cywilnych).' }
    ]
  },
  {
    file: 'kalkulator-ryczaltu-od-najmu.html',
    path: '/kalkulator-ryczaltu-od-najmu',
    title: 'Ryczałt od najmu prywatnego 2026 i 2027 – stawki, limity',
    description: 'Ryczałt od najmu prywatnego: 8,5% do 100 000 zł i 12,5% od nadwyżki, limit dla małżonków, termin płatności i zmiana od 2027 r. dla podmiotów powiązanych.',
    h1: 'Ryczałt od najmu prywatnego: stawki 8,5% i 12,5%, limity i zmiany od 2027',
    crumb: 'Ryczałt od najmu',
    published: '2026-12-23',
    lead: 'Przychody z najmu prywatnego opodatkowane ryczałtem od przychodów ewidencjonowanych podlegają stawce 8,5% do kwoty 100 000 zł rocznie i 12,5% od nadwyżki ponad tę kwotę. Poniżej limity, zasady dla małżonków, terminy oraz zmiana obowiązująca od przychodów uzyskanych od 1 stycznia 2027 r.',
    answer: `<ul>
        <li><strong>Stawki:</strong> 8,5% przychodów do 100 000 zł i 12,5% od nadwyżki (art. 12 ust. 1 pkt 4).</li>
        <li><strong>Małżonkowie ze wspólnością:</strong> przychód dzieli się między nich (zasadniczo po połowie), a po oświadczeniu o opodatkowaniu całości przez jedno z nich jego limit wynosi 200 000 zł (art. 12 ust. 5, 6 i 13).</li>
        <li><strong>Oświadczenie:</strong> do 20. dnia miesiąca po miesiącu pierwszego przychodu (art. 12 ust. 7).</li>
        <li><strong>Płatność:</strong> do 20. dnia następnego miesiąca (art. 21 ust. 1).</li>
        <li><strong>Od 2027 r.:</strong> najem z podmiotem powiązanym – 17%.</li>
      </ul>`,
    body: `
      <h2>Stawki i limit</h2>
      <p>Ryczałt liczy się od przychodu, a nie od dochodu – w stawce nie uwzględnia się kosztów. Dla przychodów z najmu prywatnego (art. 6 ust. 1a ustawy o zryczałtowanym podatku dochodowym) obowiązują dwie stawki:</p>
      ${T(
        [
          ['do 100 000 zł', '8,5%', 'cały przychód roczny w tym przedziale'],
          ['powyżej 100 000 zł', '12,5%', 'tylko nadwyżka ponad 100 000 zł']
        ],
        ['Przychód roczny z najmu', 'Stawka ryczałtu', 'Do czego się stosuje']
      )}
      <p>Wysokość limitu 100 000 zł nie zmieniła się w ustawach przyjętych w 2026 r. dla najmu z podmiotami niepowiązanymi.</p>

      <h2>Małżonkowie</h2>
      <p>Jeżeli między małżonkami istnieje wspólność majątkowa, przychód z najmu dzieli się między nich – w razie braku przeciwnego dowodu po równo – i każdy z nich ma własny limit 100 000 zł. Małżonkowie mogą złożyć pisemne oświadczenie o opodatkowaniu całości przychodu przez jednego z nich; wtedy kwota, od której obowiązuje stawka 12,5%, wynosi dla tego małżonka 200 000 zł (art. 12 ust. 5, 6 i 13). Oświadczenie składa się właściwemu naczelnikowi urzędu skarbowego do 20. dnia miesiąca następującego po miesiącu, w którym uzyskano pierwszy przychód z najmu w roku podatkowym, albo do końca roku podatkowego, jeżeli pierwszy taki przychód osiągnięto w grudniu (art. 12 ust. 7).</p>

      <h2>Kiedy płacić ryczałt</h2>
      <p>Podatnicy obliczają ryczałt za każdy miesiąc i wpłacają go na rachunek urzędu skarbowego do 20. dnia następnego miesiąca, a za grudzień do 20 stycznia następnego roku (art. 21 ust. 1). Ustawa przewiduje też wpłacanie ryczałtu kwartalnie, ale tylko dla podatników spełniających warunki z art. 21 ust. 1a–1b – sprawdź je przed wyborem tej zasady.</p>

      <h2>Zmiana od przychodów uzyskanych od 1 stycznia 2027 r.</h2>
      <p>Ustawa z 5 listopada 2026 r. (Dz.U. 2026 poz. 1585) wprowadza stawkę <strong>17%</strong> dla przychodów z umowy najmu, dzierżawy lub umowy o podobnym charakterze zawartej z podmiotem powiązanym, niezależnie od tego, czy kwalifikują się jako najem prywatny. Dla innych przychodów objętych stawką 8,5%/12,5% ustawa przewiduje 15% od nadwyżki ponad 100 000 zł, jeżeli przychody uzyskano od podmiotu powiązanego. Podmiot powiązany to podmiot powiązany w rozumieniu art. 23m ust. 1 pkt 4 ustawy o podatku dochodowym od osób fizycznych. Przepisy stosuje się do przychodów uzyskanych od 1 stycznia 2027 r. Wynajem osobie niepowiązanej nadal podlega stawkom 8,5% i 12,5%.</p>

      <h2>Przykład 1: jedno mieszkanie, 11 miesięcy najmu</h2>
      <p>Czynsz 3 000 zł przez 11 miesięcy daje 33 000 zł przychodu. Cały przychód mieści się w limicie, więc ryczałt wynosi 8,5% × 33 000 zł = <strong>2 805 zł</strong>.</p>
      <h2>Przykład 2: przychód ponad limit</h2>
      <p>Czynsz 10 000 zł przez 12 miesięcy to 120 000 zł. Ryczałt: 8,5% × 100 000 zł = 8 500 zł oraz 12,5% × 20 000 zł = 2 500 zł, razem <strong>11 000 zł</strong>.</p>
      <h2>Przykład 3: małżonkowie, 250 000 zł przychodu</h2>
      <p>Bez oświadczenia przychód dzieli się po 125 000 zł: każdy płaci 8 500 zł + 12,5% × 25 000 zł = 11 625 zł, razem 23 250 zł. Z oświadczeniem o opodatkowaniu całości przez jedno z małżonków: 8,5% × 200 000 zł = 17 000 zł plus 12,5% × 50 000 zł = 6 250 zł, również <strong>23 250 zł</strong>.</p>
      <p>Własne liczby podstawisz w <a href="/#najem">kalkulatorze ryczałtu i rentowności najmu</a>, który stosuje te same stawki i oblicza rentowność netto z uwzględnieniem kosztów właściciela.</p>

      <h2>Źródła i stan prawny</h2>
      <ul class="sources">
        <li>${SRC.rycz}: art. 6 ust. 1a, art. 12 ust. 1 pkt 4, ust. 5–7 i 13, art. 21 ust. 1 i 1a–1b.</li>
        <li>${SRC.rycz2027}: zmiany w art. 12 stosowane do przychodów uzyskanych od 1 stycznia 2027 r.</li>
      </ul>`,
    faq: [
      { q: 'Jaka jest stawka ryczałtu od najmu prywatnego?', a: '8,5% przychodów do 100 000 zł rocznie i 12,5% od nadwyżki ponad 100 000 zł (art. 12 ust. 1 pkt 4 ustawy o zryczałtowanym podatku dochodowym). Stawka dotyczy przychodu, a nie dochodu.' },
      { q: 'Czy małżonkowie mają wspólny limit 100 000 zł?', a: 'Gdy między małżonkami istnieje wspólność majątkowa, przychód z najmu dzieli się między nich i każdy ma własny limit 100 000 zł. Po oświadczeniu o opodatkowaniu całości przychodu przez jednego z małżonków jego limit wynosi 200 000 zł (art. 12 ust. 5, 6 i 13).' },
      { q: 'Do kiedy złożyć oświadczenie małżonków?', a: 'Do 20. dnia miesiąca następującego po miesiącu, w którym uzyskano pierwszy przychód z najmu w roku podatkowym, a jeżeli pierwszy przychód przyszedł w grudniu – do końca roku podatkowego (art. 12 ust. 7).' },
      { q: 'Do kiedy płacić ryczałt od najmu?', a: 'Co do zasady do 20. dnia następnego miesiąca za każdy miesiąc, a za grudzień do 20 stycznia (art. 21 ust. 1). Kwartalne wpłaty są możliwe wyłącznie dla podatników spełniających warunki z art. 21 ust. 1a–1b.' },
      { q: 'Co zmienia się w ryczałcie od najmu w 2027 roku?', a: 'Od przychodów uzyskanych od 1 stycznia 2027 r. najem zawarty z podmiotem powiązanym będzie opodatkowany stawką 17% (Dz.U. 2026 poz. 1585). Limit 100 000 zł i stawki 8,5% i 12,5% dla najmu osobom niepowiązanym pozostają bez zmian.' }
    ]
  },
  {
    file: 'protokol-najem-okazjonalny.html',
    path: '/protokol-najem-okazjonalny',
    title: 'Protokół w najmie okazjonalnym – dokumenty i terminy',
    description: 'Najem okazjonalny krok po kroku: oświadczenie u notariusza, drugi lokal, zgłoszenie w urzędzie w 14 dni, kaucja do 6 czynszów i protokół przekazania.',
    h1: 'Protokół w najmie okazjonalnym – dokumenty, zgłoszenie i kaucja',
    crumb: 'Protokół w najmie okazjonalnym',
    published: '2026-12-23',
    lead: 'Przy najmie okazjonalnym obowiązują dodatkowe formalności – oświadczenie najemcy w formie aktu notarialnego, wskazanie innego lokalu i zgłoszenie umowy w urzędzie skarbowym w ciągu 14 dni – ale przekazanie mieszkania dokumentuje się tak samo jak przy zwykłym najmie: protokołem z liczników, kluczy i stanu pomieszczeń. Poniżej wymogi wynikające z ustawy.',
    answer: `<ul>
        <li><strong>Kto:</strong> właściciel będący osobą fizyczną, niewynajmujący lokali w ramach działalności gospodarczej; umowa na czas oznaczony, najdłużej 10 lat (art. 19a ust. 1).</li>
        <li><strong>Forma:</strong> umowa na piśmie pod rygorem nieważności (art. 19a ust. 6).</li>
        <li><strong>Załączniki:</strong> oświadczenie najemcy w formie aktu notarialnego, wskazanie innego lokalu i zgoda jego właściciela (art. 19a ust. 2).</li>
        <li><strong>Urząd skarbowy:</strong> zgłoszenie umowy przez właściciela w 14 dni od rozpoczęcia najmu (art. 19b).</li>
        <li><strong>Kaucja:</strong> najwyżej 6-krotność czynszu, zwrot w ciągu miesiąca od opróżnienia lokalu (art. 19a ust. 4–5).</li>
      </ul>`,
    body: `
      <h2>Co musi mieć umowa najmu okazjonalnego</h2>
      <p>Umową najmu okazjonalnego lokalu jest umowa najmu lokalu mieszkalnego, którego właściciel, będący osobą fizyczną, nie prowadzi działalności gospodarczej w zakresie wynajmowania lokali, zawarta na czas oznaczony, nie dłuższy niż 10 lat (art. 19a ust. 1). Umowa i jej zmiany wymagają formy pisemnej pod rygorem nieważności (art. 19a ust. 6). Do umowy załącza się w szczególności dokumenty z poniższej tabeli.</p>
      ${T(
        [
          ['Oświadczenie najemcy w formie aktu notarialnego: poddanie się egzekucji i zobowiązanie do opróżnienia i wydania lokalu w terminie wskazanym w żądaniu właściciela', 'najemca', 'art. 19a ust. 2 pkt 1'],
          ['Wskazanie przez najemcę innego lokalu, w którym będzie mógł zamieszkać w razie egzekucji obowiązku opróżnienia lokalu', 'najemca', 'art. 19a ust. 2 pkt 2'],
          ['Oświadczenie właściciela lub osoby uprawnionej do tego innego lokalu o zgodzie na zamieszkanie najemcy i osób z nim zamieszkujących (na żądanie wynajmującego z notarialnie poświadczonym podpisem)', 'właściciel wskazanego lokalu', 'art. 19a ust. 2 pkt 3'],
          ['Zgłoszenie zawarcia umowy naczelnikowi urzędu skarbowego właściwemu ze względu na miejsce zamieszkania właściciela – w terminie 14 dni od dnia rozpoczęcia najmu', 'właściciel', 'art. 19b ust. 1']
        ],
        ['Dokument lub czynność', 'Kto', 'Podstawa']
      )}
      <p>Gdy najemca straci możliwość zamieszkania w lokalu wskazanym w oświadczeniu, ma 21 dni od powzięcia wiadomości na wskazanie innego lokalu i przedstawienie nowej zgody; w przeciwnym razie właściciel może wypowiedzieć umowę na piśmie z zachowaniem co najmniej siedmiodniowego okresu wypowiedzenia (art. 19a ust. 3, art. 19d ust. 5). Wynagrodzenie notariusza za sporządzenie oświadczenia najemcy nie może przekroczyć 1/10 minimalnego wynagrodzenia za pracę (art. 19a ust. 7).</p>

      <h2>Zgłoszenie w urzędzie skarbowym – dlaczego termin jest ważny</h2>
      <p>Właściciel zgłasza zawarcie umowy w terminie 14 dni od dnia rozpoczęcia najmu, a na żądanie najemcy musi przedstawić potwierdzenie zgłoszenia. Jeżeli właściciel nie dopełni tego obowiązku, nie stosuje się art. 19c i art. 19d (art. 19b ust. 2–3) – a to właśnie art. 19d reguluje żądanie opróżnienia lokalu i wniosek o klauzulę wykonalności aktu notarialnego, do którego dołącza się potwierdzenie zgłoszenia (art. 19d ust. 4 pkt 3).</p>

      <h2>Protokół zdawczo-odbiorczy w najmie okazjonalnym</h2>
      <p>Art. 19a ust. 2 wymienia załączniki do umowy „w szczególności”; protokołu przekazania wśród nich nie ma. Mimo to warto go sporządzić, bo od jego treści zależy rozliczenie kaucji: obowiązują te same zasady co przy zwykłym najmie – domniemanie wydania lokalu w stanie dobrym (art. 675 § 3 Kodeksu cywilnego) i roczny termin przedawnienia roszczeń o szkody od dnia zwrotu (art. 677 KC). Protokół powinien zawierać stany liczników z numerami, liczbę kluczy, opis pomieszczeń i zdjęcia – tak jak w <a href="/poradnik/co-wpisac-do-protokolu-zdawczo-odbiorczego">liście kontrolnej protokołu</a>. W generatorze wybierz rodzaj „Najem okazjonalny”.</p>

      <h2>Kaucja i opłaty</h2>
      <p>Zawarcie umowy może być uzależnione od wpłacenia kaucji zabezpieczającej należności właściciela z dnia opróżnienia lokalu oraz ewentualne koszty egzekucji obowiązku opróżnienia lokalu. Kaucja nie może przekraczać sześciokrotności miesięcznego czynszu z dnia zawarcia umowy i podlega zwrotowi w ciągu miesiąca od dnia opróżnienia lokalu, po potrąceniu tych należności (art. 19a ust. 4–5). Oprócz czynszu właściciel pobiera jedynie opłaty niezależne od właściciela, chyba że umowa stanowi inaczej, a czynsz może podwyższyć wyłącznie zgodnie z warunkami umowy (art. 19c).</p>

      <h2>Przykład: termin zgłoszenia i limit kaucji</h2>
      <p>Najem rozpoczyna się 1 marca 2027 r., czynsz wynosi 2 500 zł. Termin 14 dni liczy się od zdarzenia, więc dnia rozpoczęcia najmu nie wlicza się (art. 111 § 2 KC), a termin kończy się z upływem ostatniego dnia – <strong>15 marca 2027 r.</strong> (art. 111 § 1 KC). Maksymalna kaucja to 6 × 2 500 zł = <strong>15 000 zł</strong> (przy zwykłym najmie limit byłby dwunastokrotny, czyli 30 000 zł). Jeżeli lokal zostanie opróżniony 30 września 2027 r., zwrot kaucji po potrąceniach należy się do 30 października 2027 r. (art. 112 KC).</p>
      <p>Spisz protokół przekazania w <a href="/#krok-1">generatorze protokołu</a> – dane zostają w Twojej przeglądarce, a wersja do druku jest bezpłatna.</p>

      <h2>Źródła i stan prawny</h2>
      <ul class="sources">
        <li>${SRC.opl}: art. 19a–19d.</li>
        <li>${SRC.kc}: art. 111, 112, 675 § 3, art. 677.</li>
      </ul>`,
    faq: [
      { q: 'Kto może wynająć mieszkanie w najmie okazjonalnym?', a: 'Właściciel będący osobą fizyczną, który nie prowadzi działalności gospodarczej w zakresie wynajmowania lokali; umowa musi być zawarta na czas oznaczony, nie dłuższy niż 10 lat (art. 19a ust. 1 ustawy o ochronie praw lokatorów).' },
      { q: 'Jakie dokumenty załącza się do umowy najmu okazjonalnego?', a: 'W szczególności oświadczenie najemcy w formie aktu notarialnego o poddaniu się egzekucji i zobowiązaniu do opróżnienia lokalu, wskazanie innego lokalu, w którym najemca będzie mógł zamieszkać, oraz oświadczenie właściciela tego lokalu o zgodzie na zamieszkanie najemcy (art. 19a ust. 2).' },
      { q: 'W jakim terminie zgłosić najem okazjonalny w urzędzie skarbowym?', a: 'W terminie 14 dni od dnia rozpoczęcia najmu; zgłasza właściciel, do naczelnika urzędu skarbowego właściwego według miejsca jego zamieszkania (art. 19b ust. 1).' },
      { q: 'Ile może wynosić kaucja w najmie okazjonalnym?', a: 'Najwyżej sześciokrotność miesięcznego czynszu z dnia zawarcia umowy; zwrot następuje w ciągu miesiąca od opróżnienia lokalu, po potrąceniu należności właściciela i kosztów egzekucji (art. 19a ust. 4–5).' },
      { q: 'Co się stanie, jeśli właściciel nie zgłosi umowy w urzędzie?', a: 'Nie stosuje się wtedy art. 19c i art. 19d, w tym trybu żądania opróżnienia lokalu opartego na akcie notarialnym (art. 19b ust. 3 i art. 19d).' }
    ]
  }
];
