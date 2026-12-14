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
    q: 'Czy protokół zdawczo-odbiorczy jest obowiązkowy?',
    a: 'Nie, przepisy go nie wymagają, ale bez niego trudno udowodnić stan lokalu. Kodeks cywilny domniemywa, że rzecz została wydana najemcy w stanie dobrym i przydatnym do umówionego użytku (art. 675 § 3 KC), dlatego protokół chroni obie strony.'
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
    q: 'Kto płaci za drobne naprawy w wynajmowanym mieszkaniu?',
    a: 'Najemca. Drobne nakłady połączone ze zwykłym używaniem obciążają najemcę (art. 662 § 2 KC), np. drobne naprawy podłóg, drzwi i okien oraz malowanie ścian (art. 681 KC). Za zużycie wynikające z prawidłowego używania najemca nie odpowiada (art. 675 § 1 KC).'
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
    a: 'Przy wartości od 60 000 zł do 1 000 000 zł maksymalnie 1010 zł plus 0,4% od nadwyżki ponad 60 000 zł, netto. Przy cenie 500 000 zł to 2770 zł netto, czyli 3407,10 zł z 23% VAT. Od 5 listopada 2026 r. wypis aktu kosztuje do 12 zł netto za stronę (strony 1–10), a złożenie wniosku do księgi wieczystej do 300 zł netto; dochodzą opłaty sądowe i – na rynku wtórnym – PCC 2%.'
  },
  {
    q: 'Jaki jest ryczałt od najmu prywatnego w 2026 roku?',
    a: '8,5% przychodu do 100 000 zł rocznie i 12,5% od nadwyżki, bez odliczania kosztów. Małżonkowie mają limit 100 000 zł każdy, a gdy złożą oświadczenie, że całość rozlicza jeden z nich, jego limit wynosi 200 000 zł.'
  }
];
