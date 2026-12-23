// Jedno źródło treści FAQ strony głównej: z tych danych powstaje widoczna sekcja FAQ
// i JSON-LD FAQPage (scripts/build-pages.mjs), więc obie wersje są zawsze identyczne.
export const FAQ = [
  {
    q: 'Czym jest protokół zdawczo-odbiorczy mieszkania?',
    a: 'To dokument sporządzany przy wydaniu lub zwrocie mieszkania – na początku i na końcu najmu albo przy sprzedaży. Strony zapisują w nim stany liczników, liczbę przekazanych kluczy oraz stan pomieszczeń i wyposażenia, a potem oboje go podpisują. Jest podstawowym dowodem przy rozliczaniu kaucji, mediów i szkód.'
  },
  {
    q: 'Co wpisać do protokołu zdawczo-odbiorczego?',
    a: 'Datę i adres, dane obu stron, numery i stany wszystkich liczników, liczbę kluczy, pilotów i chipów, stan każdego pomieszczenia i wyposażenia, opis usterek ze zdjęciami, kwotę kaucji oraz uwagi stron. Na końcu protokół podpisują obie strony.'
  },
  {
    q: 'Po co spisywać protokół zdawczo-odbiorczy?',
    a: 'Protokół jest dowodem stanu mieszkania w dniu przekazania. Kodeks cywilny domniemywa, że rzecz została wydana najemcy w stanie dobrym i przydatnym do umówionego użytku (art. 675 § 3 KC), dlatego protokół z wejścia chroni najemcę, a protokół ze zwrotu – wynajmującego.'
  },
  {
    q: 'Kiedy wynajmujący musi zwrócić kaucję?',
    a: 'W ciągu miesiąca od dnia opróżnienia lokalu, po potrąceniu należności z tytułu najmu (art. 6 ust. 4 ustawy o ochronie praw lokatorów; przy najmie okazjonalnym art. 19a ust. 5). Protokół zwrotu pokazuje, czy potrącenie za szkody jest uzasadnione.'
  },
  {
    q: 'Ile może wynosić kaucja za mieszkanie?',
    a: 'Przy zwykłym najmie najwyżej dwunastokrotność miesięcznego czynszu (art. 6 ust. 1 ustawy o ochronie praw lokatorów), a przy najmie okazjonalnym najwyżej sześciokrotność (art. 19a ust. 4). Liczy się czynsz obowiązujący w dniu zawarcia umowy.'
  },
  {
    q: 'Jakie liczniki spisać przy przekazaniu mieszkania?',
    a: 'Wszystkie, które są w lokalu: prąd (w taryfie G12 dwa odczyty – dzienny i nocny), wodę zimną i ciepłą (często po dwa liczniki: w kuchni i w łazience), gaz oraz podzielniki lub licznik ciepła. Zapisz numer seryjny, odczyt i zrób zdjęcie każdego licznika.'
  },
  {
    q: 'Ile czasu ma wynajmujący na roszczenia o zniszczenia mieszkania?',
    a: 'Rok od dnia zwrotu mieszkania. Po tym czasie roszczenie o naprawienie szkody przedawnia się; tyle samo ma najemca na żądanie zwrotu nakładów lub nadpłaconego czynszu (art. 677 KC).'
  },
  {
    q: 'Czy podpis złożony palcem na ekranie telefonu jest ważny?',
    a: 'Tak, jako zwykły podpis elektroniczny – nie jest to kwalifikowany podpis elektroniczny. Zgodnie z art. 25 ust. 1 rozporządzenia eIDAS podpisowi elektronicznemu nie można odmówić skutku prawnego ani dopuszczalności jako dowodu tylko dlatego, że ma postać elektroniczną. Jeżeli Wasza umowa wymaga formy pisemnej, wydrukujcie protokół i podpiszcie go odręcznie.'
  },
  {
    q: 'Czy moje dane i zdjęcia są wysyłane na serwer?',
    a: 'Nie. Protokół, zdjęcia i podpisy są przetwarzane wyłącznie w przeglądarce na Twoim urządzeniu. Przy płatnej pieczęci czasu do serwera trafia tylko 64-znakowy skrót SHA-256 dokumentu, z którego nie da się odtworzyć jego treści.'
  },
  {
    q: 'Ile wynosi maksymalna taksa notarialna przy zakupie mieszkania?',
    a: 'Stawka maksymalna zależy od wartości mieszkania (§ 3 rozporządzenia o maksymalnych stawkach taksy notarialnej), a przy sprzedaży lokalu mieszkalnego wynosi połowę tej stawki (§ 6 pkt 19). Dla 500 000 zł stawka z § 3 to 2770 zł, więc maksimum to 1385 zł netto, czyli 1703,55 zł z VAT 23%. Od 5 listopada 2026 r. wypis aktu kosztuje do 12 zł netto za stronę (strony 1–10), a wniosek do księgi wieczystej do 300 zł netto; dochodzą opłaty sądowe i – na rynku wtórnym – PCC 2%.'
  },
  {
    q: 'Kiedy nie płaci się PCC przy zakupie mieszkania?',
    a: 'Zwolniony z PCC jest zakup pierwszego mieszkania lub domu przez osobę fizyczną, która w dniu sprzedaży i wcześniej nie miała prawa własności lokalu mieszkalnego, domu ani udziału w nich, z wyjątkiem udziału do 50% nabytego w spadku (art. 9 pkt 17 ustawy o PCC). PCC nie dotyczy też sprzedaży opodatkowanej VAT, np. zakupu od dewelopera (art. 2 pkt 4 lit. a).'
  },
  {
    q: 'Jaki jest ryczałt od najmu prywatnego w 2026 roku?',
    a: '8,5% przychodu do 100 000 zł rocznie i 12,5% od nadwyżki, bez odliczania kosztów. Małżonkowie mają limit 100 000 zł każdy, a gdy złożą oświadczenie, że całość rozlicza jeden z nich, jego limit wynosi 200 000 zł.'
  }
];
