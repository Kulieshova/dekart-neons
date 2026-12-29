// English is written straight into index.html. This file holds the Polish and Ukrainian for every
// marked element (data-i18n="key"), the strings the script itself writes in each language, and the
// helpers that apply them: in the browser on /pl/ and /uk/, and at build time to write a
// ready-translated page for each.

/** Polish for elements in index.html, by their data-i18n key. */
const PL = {
  skip: 'Przejdź do projektowania neonu',
  lights: 'Światło',
  cta: 'Zaprojektuj swój neon',
  heroLabel: 'Neony na zamówienie',
  contactLabel: 'Kontakt',
  contactTitle: 'Masz logo albo pomysł?',
  contactText: 'Napisz, co masz na myśli. Odpowiemy z rysunkiem i ceną, a nic nie powstanie, dopóki go nie zaakceptujesz.',
  contactAbout: 'Do czego ma służyć?',
  aboutBusiness: 'Dla firmy',
  aboutEvent: 'Na wesele lub wydarzenie',
  aboutHome: 'Do domu',
  aboutOther: 'Coś innego',
  contactIdea: 'Co ma być napisane albo pokazane?',
  contactWhen: 'Rozmiar i termin, jeśli je znasz',
  contactSend: 'Wyślij wiadomość',

  heroA: 'Powiedz to',
  heroB: 'światłem.',
  lede: 'Neony LED na zamówienie do witryn, barów, na wesela i do domu, projektowane i wykonywane w naszej pracowni w Wejherowie.',
  switchOn: 'Włącz neon',
  switchOff: 'Wyłącz neon',

  bizA: 'Dla',
  bizB: 'firmy',
  bizText: 'Bary, kawiarnie, salony, witryny sklepowe. Twoja nazwa widoczna z całej ulicy.',
  dayA: 'Na ten',
  dayB: 'wielki dzień',
  dayText: 'Imiona, data, kilka słów. Tło, które trafi na każde zdjęcie.',
  kidsA: 'Do pokoju',
  kidsB: 'dziecka',
  kidsText: 'Imię albo ulubione słowo. Lampka nocna, którą chce się włączać.',
  homeA: 'Do',
  homeB: 'domu',
  homeText: 'Twoje ulubione powiedzenie, świecące nad kanapą, biurkiem albo barkiem.',

  designA: 'Teraz',
  designB: 'Twój',
  tabWords: 'Napis',
  tabColour: 'Kolor',
  tabBoard: 'Podkład',
  tabRoom: 'Wnętrze',
  next: 'Dalej',
  fieldText: 'Jaki ma być napis?',
  logoUpload: 'Albo wgraj logo (SVG)',
  logoRemove: 'Usuń',
  logoOwn: 'Zachowaj kolory logo',
  fieldFont: 'Krój liter',
  fontScript: 'Ozdobny',
  fontHand: 'Odręczny',
  fontClean: 'Prosty',
  fontWide: 'Szeroki',
  fieldColor: 'Kolor neonu',
  colorWhite: 'Biały',
  colorWarm: 'Biały ciepły',
  colorYellow: 'Żółty',
  colorOrange: 'Pomarańczowy',
  colorRed: 'Czerwony',
  colorPink: 'Różowy',
  colorViolet: 'Fiolet',
  colorSky: 'Niebieski',
  colorNavy: 'Granatowy',
  colorGreen: 'Zielony',
  fieldBacking: 'Podkład',
  backClear: 'Przezroczysty',
  backBlack: 'Czarny',
  backWhite: 'Biały',
  fieldShape: 'Kształt podkładu',
  shapeContour: 'Gładki kontur',
  shapeTight: 'Cięty do kształtu',
  shapeRect: 'Prostokątny',
  fieldMount: 'Montaż',
  mountStandoffs: 'Dystanse',
  mountWires: 'Stalowe linki',
  mountStand: 'Podstawka',
  catalogOpen: 'Zobacz wszystkie 40 krojów',
  catalogTitle: 'Katalog czcionek neonowych',
  catalogPick: 'Numer z katalogu',
  catalogNote: 'Podgląd pokazuje najbliższy z naszych czterech krojów. Rysunek, który wyślemy, będzie w kroju wybranym tutaj.',
  catalogClose: 'Zamknij',
  fieldWidth: 'Szerokość',
  fieldPlace: 'Zobacz neon',
  placeShowroom: 'w showroomie',
  placeBar: 'w barze',
  placeWedding: 'na weselu',
  placeKids: 'w pokoju dziecka',
  placeHome: 'w salonie',
  quote: 'Poproś o wycenę',

  back: 'Wróć do projektu',
  fieldName: 'Imię i nazwisko',
  fieldEmail: 'E-mail',
  fieldPhone: 'Telefon, jeśli wolisz rozmowę',
  fieldLocation: 'Gdzie będzie wisiał?',
  indoors: 'Wewnątrz',
  outdoors: 'Na zewnątrz',
  fieldNotes: 'Coś jeszcze powinniśmy wiedzieć?',
  fieldFile: 'Logo lub szkic, jeśli masz',
  send: 'Wyślij zapytanie',
  sentTitle: 'Zapytanie wysłane',
  again: 'Zaprojektuj kolejny neon',

  howTitle: 'Od Twoich słów do Twojej ściany',
  howText: 'Cztery kroki, a rysunek widzisz, zanim cokolwiek powstanie.',
  step1: 'Powiedz nam, jaki ma być napis',
  step1Text: 'Wpisz słowa w kreatorze albo wyślij logo lub szkic.',
  step2: 'Przygotowujemy rysunek',
  step2Text: 'Dostajesz bezpłatny projekt w skali, z wymiarami i kolorami. Nic nie powstaje, dopóki go nie zaakceptujesz.',
  step3: 'Wykonujemy neon',
  step3Text: 'Twój neon powstaje ręcznie w naszej pracowni w Wejherowie, od taśmy LED po gotowy napis.',
  step4: 'Przyjeżdża gotowy do włączenia',
  step4Text: 'Wysyłamy w ciągu 10 dni roboczych od akceptacji projektu, w całej Polsce, z kompletem do montażu.',
  kitTitle: 'W każdym zestawie',
  kit1: 'Bezpłatny projekt do akceptacji, zanim cokolwiek powstanie',
  kit2: 'Zasilacz z przewodem',
  kit3: 'Ściemniacz z pilotem',
  kit4: 'Zestaw montażowy i gotowe otwory',
  factVolt: 'Napięcie',
  factVoltV: 'Bezpieczne 12 V',
  factSeal: 'Szczelność',
  factBack: 'Podkład',
  factBackV: 'Przezroczysty akryl',
  factLife: 'Żywotność diod',
  factLifeV: 'Do 30 000 godzin',
  priceLabel: 'Cena orientacyjna',
  priceNote: 'Dokładną cenę podamy z bezpłatnym projektem.',
  faqTitle: 'Pytania',
  faqText: 'Nie ma tu Twojego pytania? Zadzwoń albo napisz, chętnie odpowiemy.',
  faq1: 'Ile kosztuje neon?',
  faq1A: 'Cena zależy głównie od rozmiaru. Orientacyjnie, jak w naszym sklepie na Allegro: imię około 50 × 20 cm od 350 zł, napis lub proste logo około 60 × 40 cm od 460 zł, a neon około 140 × 60 cm od 1400 zł. Ceny zawierają VAT, dostawa jest liczona osobno. Projektant powyżej pokazuje cenę orientacyjną dla wybranej szerokości, a dokładną cenę podajemy razem z bezpłatnym projektem.',
  faq2: 'Czy zobaczę projekt, zanim powstanie neon?',
  faq2A: 'Tak. Wysyłamy bezpłatny projekt w skali, z wymiarami i kolorami, i nic nie powstaje, dopóki go nie zaakceptujesz. Jeśli kupisz na Allegro i nie zaakceptujesz projektu, zwracamy całą kwotę.',
  faq3: 'Ile trwa realizacja?',
  faq3A: 'Wysyłamy neon w ciągu 10 dni roboczych od akceptacji projektu, w całej Polsce. Jeśli masz konkretną datę, na przykład wesele albo otwarcie lokalu, napisz o niej w zapytaniu.',
  faq4: 'Czy wykonacie neon z mojego logo?',
  faq4A: 'Tak. Odwzorowujemy znak, firmowy krój pisma i kolory marki. Najlepiej sprawdzi się plik SVG, PDF lub AI, ale wystarczy też wyraźne zdjęcie albo szkic. Plik SVG możesz od razu wgrać do projektanta i zobaczyć, jak świeci.',
  faq5: 'Czy neon może wisieć na zewnątrz?',
  faq5A: 'Tak. Taśma LED ma szczelność IP67 i działa od −20 °C do +40 °C. W zapytaniu wybierz „Na zewnątrz”.',
  faq6: 'Jak go powiesić i co jest w zestawie?',
  faq6A: 'Neon przychodzi z gotowymi otworami i kompletem do montażu: na dystansach na ścianie, na linkach albo na podstawce. W zestawie są też zasilacz i ściemniacz z pilotem. Wystarczy powiesić i podłączyć.',
  faq7: 'Czy może świecić cały dzień i ile zużywa prądu?',
  faq7A: 'Neon działa na bezpiecznym napięciu 12 V, a nowoczesne diody LED zużywają bardzo mało prądu, więc może świecić cały dzień i noc. Diody wytrzymują do 30 000 godzin.',
  faq8: 'Czy wystawiacie fakturę VAT?',
  faq8A: 'Tak, wystawiamy faktury VAT dla firm.',
  faq9: 'Czy mogę kupić neon na Allegro?',
  faq9A: 'Tak. W naszym sklepie na Allegro są standardowe rozmiary, z Ochroną Kupujących Allegro. Treść napisu, numer czcionki, kolor, podkład i montaż wpisz w uwagach do zakupu.',
  faq9Link: 'DEK-ART na Allegro',
  workMore: 'Więcej realizacji i filmy z pracowni:',

  workTitle: 'Ostatnie realizacje',
  tagWorkshop: 'W pracowni',
  tagSalon: 'Salon beauty',
  tagFood: 'Gastronomia',
  tagCafe: 'Kawiarnia',
  tagNames: 'Imiona',
  tagVenue: 'Lokal',
  tagBarber: 'Barber',
  tagCounter: 'Napisy nad ladą',
  tagHome: 'Do domu',

  footTitle: 'Gotowi, kiedy tylko zechcesz',
  footOn: 'Włącz światło',
  footOff: 'Zgaś światło, wychodząc',

  // The laser page.
  lzSkip: 'Przejdź do formularza zapytania',
  lzNeon: 'Neony',
  lzCta: 'Zapytaj o wycenę',
  lzLabel: 'Cięcie i grawerowanie laserowe',
  lzHeroA: 'Cięte',
  lzHeroB: 'światłem.',
  lzLede: 'Drewno i akryl, cięte i grawerowane laserem w naszej pracowni w Wejherowie. Prezenty z imieniem lub logo, dekoracje świąteczne i ekspozytory dla Twojej firmy.',
  lzSeeWork: 'Zobacz realizacje',
  lzMakeTitle: 'Co robimy',
  lzMake1: 'Prezenty firmowe',
  lzMake1Text: 'Twoje logo lub hasło wygrawerowane na drewnianych gwiazdach, choinkach i skrzynkach prezentowych, dla klientów i zespołu. Jedno z ostatnich zamówień pojechało do firmy nieruchomości w Niemczech.',
  lzMake2: 'Prezenty osobiste',
  lzMake2Text: 'Imię, data albo cała rodzina: bombki z inicjałem, rodzinne choinki, pamiątka pierwszych świąt.',
  lzMake3: 'Dekoracje',
  lzMake3Text: 'Ażurowe anioły, śnieżynki 3D, renifery, bałwanki i choinki, w rozmiarze, jakiego potrzebujesz.',
  lzMake4: 'Dla firmy',
  lzMake4Text: 'Stojaki z kodem QR do opinii Google, Instagrama i WiFi, ekspozytory z akrylu, tablice, oznakowanie magnetyczne na pojazdy i pełnokolorowy druk UV. Stojaki QR na Allegro od 35 zł, a duże serie dostarczamy na czas.',
  lzMatTitle: 'Materiały i wykończenie',
  lzMat1: 'Sklejka brzozowa, gładko szlifowana, z ciemniejszym brzegiem po cięciu laserem',
  lzMat2: 'Akryl 3 mm: przezroczysty, czarny lub biały',
  lzMat3: 'Lustrzany akryl, złoty lub srebrny, na wypukłe elementy 3D',
  lzMat4: 'Dibond 3 mm: szczotkowane złoto, szczotkowane srebro lub antracyt',
  lzFactEngrave: 'Grawer',
  lzFactEngraveV: 'Matowy „szron” na akrylu, głęboki w drewnie',
  lzFactPrint: 'Druk UV',
  lzFactPrintV: 'Pełny kolor, odporny na ścieranie',
  lzFactSize: 'Rozmiar',
  lzFactSizeV: 'Na Twój wymiar',
  lzFactRun: 'Zamówienia',
  lzFactRunV: 'Od jednej sztuki po całą serię',
  lzTagDecor: 'Dekoracje',
  lzTagGift: 'Zestaw prezentowy',
  lzTagName: 'Z imieniem',
  lzTagWords: 'Twój napis',
  lzTagBox: 'Skrzynka prezentowa',
  lzTagFamily: 'Dla rodziny',
  lzTagAcrylic: 'Akryl i złoto',
  lzTagEngraved: 'Grawer',
  lzHowTitle: 'Od pomysłu do Twoich drzwi',
  lzStep1: 'Wyślij nam pomysł',
  lzStep1Text: 'Imię, logo albo szkic. Logo najlepiej w PDF, SVG lub AI albo jako wyraźny PNG.',
  lzStep2: 'Zobacz go najpierw',
  lzStep2Text: 'Wysyłamy wizualizację do akceptacji, zanim cokolwiek wytniemy.',
  lzStep3: 'Tniemy i grawerujemy',
  lzStep3Text: 'Ręcznie, w naszej pracowni w Wejherowie, jedną sztukę albo całą serię.',
  lzStep4: 'Jedzie do Ciebie',
  lzStep4Text: 'Starannie zapakowane na drogę, w całej Polsce i za granicę.',
  lzContactTitle: 'Coś do wycięcia lub wygrawerowania?',
  lzContactText: 'Napisz, co masz na myśli i ile sztuk potrzebujesz. Odpowiemy z wizualizacją i ceną.',
  lzAboutGift: 'Prezent osobisty',
  lzAboutBusiness: 'Dla mojej firmy',
  lzIdea: 'Co mamy zrobić?',
  lzWhen: 'Ile sztuk i na kiedy',
  lzFootTitle: 'Gotowi do cięcia',
  lzNeonMore: 'Robimy też neony na zamówienie',

  // Privacy: the note under each form, and the privacy page.
  privacyNote: 'Twoje dane wykorzystamy wyłącznie, aby odpowiedzieć na zapytanie.',
  privacyLink: 'Polityka prywatności',
  pvBack: 'Wróć na stronę',
  pvLabel: 'Prywatność',
  pvTitle: 'Polityka prywatności',
  pvIntro: 'Jak DEK-ART przetwarza dane osobowe, które przekazujesz przez tę stronę, zgodnie z ogólnym rozporządzeniem o ochronie danych (RODO). Dotyczy stron o neonach oraz o cięciu i grawerowaniu laserowym.',
  pvUpdated: 'Ostatnia aktualizacja: 29 grudnia 2026',
  pvWhoT: 'Kto odpowiada za Twoje dane',
  pvWho: 'Administratorem Twoich danych osobowych jest Oleksii Kulieshov, prowadzący działalność gospodarczą pod firmą DEK-ART Oleksii Kulieshov, ul. Ogrodnicza 19a, 84-252 Orle, NIP 588-24-88-241, REGON 523342394.',
  pvContact: 'We wszystkich sprawach dotyczących danych napisz na slavdekart@gmail.com lub zadzwoń pod numer +48 692 841 085.',
  pvWhatT: 'Jakie dane zbieramy, w jakim celu i na jakiej podstawie',
  pvAskT: 'Gdy prosisz o wycenę lub wysyłasz wiadomość',
  pvAsk: 'Otrzymujemy Twoje imię i nazwisko, adres e-mail, numer telefonu, jeśli go podasz, treść wiadomości, projekt przygotowany w projektancie oraz załączone pliki. Wykorzystujemy je, aby odpowiedzieć, przygotować projekt i wycenę, a jeśli złożysz zamówienie, aby wykonać i dostarczyć neon lub produkt.',
  pvAskBasis: 'Podstawa prawna: działania podejmowane na Twoje żądanie przed zawarciem umowy oraz wykonanie umowy (art. 6 ust. 1 lit. b RODO). W przypadku pytań, które nie prowadzą do zamówienia: nasz prawnie uzasadniony interes, jakim jest udzielenie odpowiedzi (art. 6 ust. 1 lit. f RODO).',
  pvAskHow: 'Formularze na tej stronie niczego nie wysyłają na serwer. Otwierają Twoją aplikację pocztową z wpisanym zapytaniem, a my otrzymujemy je jako zwykły e-mail, gdy klikniesz „Wyślij”.',
  pvOrderT: 'Gdy składasz zamówienie',
  pvOrder: 'Przechowujemy dane potrzebne do faktury oraz do ewidencji podatkowej i rachunkowej. Podstawa prawna: obowiązki wynikające z polskiego prawa podatkowego i rachunkowego (art. 6 ust. 1 lit. c RODO).',
  pvClaimT: 'W razie sporu',
  pvClaim: 'Możemy wykorzystać korespondencję i dane zamówienia do ustalenia, dochodzenia lub obrony roszczeń. Podstawa prawna: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).',
  pvVisitT: 'Gdy odwiedzasz stronę',
  pvVisit: 'Serwery naszego dostawcy hostingu przetwarzają Twój adres IP, rodzaj przeglądarki i czas każdego zapytania, aby wyświetlić stronę i chronić ją przed nadużyciami. Podstawa prawna: nasz prawnie uzasadniony interes w działającej i bezpiecznej stronie (art. 6 ust. 1 lit. f RODO).',
  pvCookiesT: 'Pliki cookie i pamięć przeglądarki',
  pvCookies: 'Ta strona nie używa plików cookie, narzędzi analitycznych ani narzędzi reklamowych czy śledzących. Zapisuje w pamięci lokalnej przeglądarki jedno ustawienie: wybrany język, aby następnym razem strona otworzyła się w nim. Nie opuszcza ono Twojego urządzenia i możesz je usunąć w ustawieniach przeglądarki. Czcionki są wczytywane z tej strony, więc jej otwarcie niczego nie wysyła do Google.',
  pvWhomT: 'Komu przekazujemy dane',
  pvWhom1: 'Vercel Inc. (USA), która hostuje tę stronę.',
  pvWhom2: 'Google (Google Ireland Limited i Google LLC), która dostarcza naszą pocztę e-mail, więc Twoje wiadomości do nas są przechowywane przez Google.',
  pvWhom3: 'Gdy jest to potrzebne do realizacji zamówienia: nasze biuro rachunkowe oraz firma kurierska lub operator pocztowy, który je dostarcza.',
  pvWhom4: 'Organy publiczne, gdy wymaga tego prawo.',
  pvTransfer: 'Vercel i Google mogą przetwarzać dane w Stanach Zjednoczonych. Takie przekazanie opiera się na Ramach ochrony danych UE–USA (Data Privacy Framework), w których obie firmy uczestniczą, oraz na standardowych klauzulach umownych Komisji Europejskiej. Nigdy nie sprzedajemy Twoich danych.',
  pvLinks: 'Strona zawiera linki do Allegro, Instagrama, TikToka, Facebooka i LinkedIna. Po przejściu pod link Twoje dane przetwarza dany serwis zgodnie z własną polityką prywatności. Jeśli kupujesz przez Allegro, Twoje dane jako administrator przetwarza także Allegro.pl sp. z o.o.',
  pvKeepT: 'Jak długo przechowujemy dane',
  pvKeep1: 'Wiadomości i zapytania, które nie prowadzą do zamówienia: do 12 miesięcy od naszego ostatniego kontaktu.',
  pvKeep2: 'Zamówienia i faktury: 5 lat od końca roku, w którym upłynął termin płatności podatku, zgodnie z polskim prawem podatkowym.',
  pvKeep3: 'Dane potrzebne do roszczeń: do ich przedawnienia.',
  pvKeep4: 'Zapisy serwera o odwiedzinach: przez krótki okres ustalony przez dostawcę hostingu.',
  pvRightsT: 'Twoje prawa',
  pvRights: 'Możesz zażądać dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania oraz przeniesienia danych. W każdej chwili możesz wnieść sprzeciw wobec przetwarzania opartego na naszym prawnie uzasadnionym interesie. Napisz na slavdekart@gmail.com, a odpowiemy w ciągu miesiąca.',
  pvComplain: 'Masz też prawo wnieść skargę do organu nadzorczego: Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.',
  pvMustT: 'Czy musisz podać dane?',
  pvMust: 'Nie, ale bez imienia oraz adresu e-mail lub numeru telefonu nie możemy odpowiedzieć. Przy zamówieniu dane potrzebne do faktury są wymagane przez prawo.',
  pvAutoT: 'Zautomatyzowane decyzje',
  pvAuto: 'Nie podejmujemy wobec Ciebie decyzji wyłącznie w sposób zautomatyzowany i nie profilujemy Cię.',
  pvChangeT: 'Zmiany polityki',
  pvChange: 'Jeśli sposób przetwarzania danych się zmieni, zaktualizujemy tę stronę i datę na górze.',
};

/** Ukrainian, same keys. */
const UK = {
  skip: 'Перейти до конструктора неону',
  lights: 'Світло',
  cta: 'Створіть свій неон',
  heroLabel: 'Неон на замовлення',
  contactLabel: 'Контакти',
  contactTitle: 'Маєте логотип чи ідею?',
  contactText: 'Напишіть, що ви задумали. Ми відповімо з ескізом і ціною, і нічого не виготовимо, доки ви його не затвердите.',
  contactAbout: 'Для чого вивіска?',
  aboutBusiness: 'Для бізнесу',
  aboutEvent: 'На весілля чи подію',
  aboutHome: 'Для дому',
  aboutOther: 'Щось інше',
  contactIdea: 'Що має бути написано чи зображено?',
  contactWhen: 'Розмір і термін, якщо знаєте',
  contactSend: 'Надіслати повідомлення',

  heroA: 'Скажіть це',
  heroB: 'світлом.',
  lede: 'Неонові LED-вивіски на замовлення для вітрин, барів, весіль і дому, які ми проєктуємо й виготовляємо у власній майстерні у Вейгерові.',
  switchOn: 'Увімкнути неон',
  switchOff: 'Вимкнути неон',

  bizA: 'Для',
  bizB: 'бізнесу',
  bizText: 'Бари, кав’ярні, салони, вітрини. Ваша назва, яку видно з усієї вулиці.',
  dayA: 'Для вашого',
  dayB: 'свята',
  dayText: 'Імена, дата, кілька слів. Фон, який буде на кожному фото.',
  kidsA: 'Для дитячої',
  kidsB: 'кімнати',
  kidsText: 'Ім’я або улюблене слово. Нічник, який хочеться вмикати.',
  homeA: 'Для',
  homeB: 'дому',
  homeText: 'Ваша улюблена фраза, що світиться над диваном, столом чи баром.',

  designA: 'Тепер',
  designB: 'ваш',
  tabWords: 'Напис',
  tabColour: 'Колір',
  tabBoard: 'Підкладка',
  tabRoom: 'Інтер’єр',
  next: 'Далі',
  fieldText: 'Що має бути написано?',
  logoUpload: 'Або завантажте логотип (SVG)',
  logoRemove: 'Прибрати',
  logoOwn: 'Зберегти кольори логотипа',
  fieldFont: 'Шрифт',
  fontScript: 'Декоративний',
  fontHand: 'Рукописний',
  fontClean: 'Простий',
  fontWide: 'Широкий',
  fieldColor: 'Колір неону',
  colorWhite: 'Білий',
  colorWarm: 'Теплий білий',
  colorYellow: 'Жовтий',
  colorOrange: 'Помаранчевий',
  colorRed: 'Червоний',
  colorPink: 'Рожевий',
  colorViolet: 'Фіолетовий',
  colorSky: 'Блакитний',
  colorNavy: 'Темно-синій',
  colorGreen: 'Зелений',
  fieldBacking: 'Підкладка',
  backClear: 'Прозора',
  backBlack: 'Чорна',
  backWhite: 'Біла',
  fieldShape: 'Форма підкладки',
  shapeContour: 'Плавний контур',
  shapeTight: 'По формі неону',
  shapeRect: 'Прямокутна',
  fieldMount: 'Кріплення',
  mountStandoffs: 'Дистанційні тримачі',
  mountWires: 'Сталеві троси',
  mountStand: 'Підставка',
  catalogOpen: 'Переглянути всі 40 шрифтів',
  catalogTitle: 'Каталог неонових шрифтів',
  catalogPick: 'Номер із каталогу',
  catalogNote: 'У попередньому перегляді показано найближчий із чотирьох наших шрифтів. Ескіз, який ми надішлемо, буде в шрифті, обраному тут.',
  catalogClose: 'Закрити',
  fieldWidth: 'Ширина',
  fieldPlace: 'Подивитися неон',
  placeShowroom: 'у шоурумі',
  placeBar: 'у барі',
  placeWedding: 'на весіллі',
  placeKids: 'у дитячій кімнаті',
  placeHome: 'у вітальні',
  quote: 'Запитати ціну',

  back: 'Назад до дизайну',
  fieldName: 'Ваше ім’я',
  fieldEmail: 'Електронна пошта',
  fieldPhone: 'Телефон, якщо зручніше подзвонити',
  fieldLocation: 'Де він висітиме?',
  indoors: 'У приміщенні',
  outdoors: 'Надворі',
  fieldNotes: 'Що ще нам варто знати?',
  fieldFile: 'Логотип або ескіз, якщо є',
  send: 'Надіслати запит',
  sentTitle: 'Запит надіслано',
  again: 'Створити ще один неон',

  howTitle: 'Від ваших слів до вашої стіни',
  howText: 'Чотири кроки, і ви бачите ескіз до початку роботи.',
  step1: 'Розкажіть, що має бути написано',
  step1Text: 'Введіть слова в конструкторі або надішліть логотип чи ескіз.',
  step2: 'Ми готуємо ескіз',
  step2Text: 'Ви отримуєте безкоштовний ескіз у масштабі, з розмірами й кольорами. Ми нічого не виготовляємо, доки ви його не затвердите.',
  step3: 'Ми виготовляємо неон',
  step3Text: 'Вашу вивіску виготовляємо вручну у своїй майстерні у Вейгерові, від LED-стрічки до готового виробу.',
  step4: 'Він приїжджає готовим до вмикання',
  step4Text: 'Надсилаємо протягом 10 робочих днів після затвердження, по всій Польщі, з усім потрібним для монтажу.',
  kitTitle: 'У кожному комплекті',
  kit1: 'Безкоштовний ескіз на затвердження, перш ніж щось буде виготовлено',
  kit2: 'Блок живлення з кабелем',
  kit3: 'Димер із пультом керування',
  kit4: 'Набір для монтажу й готові отвори',
  factVolt: 'Напруга',
  factVoltV: 'Безпечні 12 В',
  factSeal: 'Захист',
  factBack: 'Підкладка',
  factBackV: 'Прозорий акрил',
  factLife: 'Ресурс діодів',
  factLifeV: 'До 30 000 годин',
  priceLabel: 'Орієнтовна ціна',
  priceNote: 'Точну ціну назвемо разом із безкоштовним проєктом.',
  faqTitle: 'Питання',
  faqText: 'Не знайшли свого питання? Зателефонуйте або напишіть, ми охоче відповімо.',
  faq1: 'Скільки коштує неон?',
  faq1A: 'Ціна залежить переважно від розміру. Орієнтовно, як у нашому магазині на Allegro: ім’я приблизно 50 × 20 см від 350 zł, напис або простий логотип приблизно 60 × 40 см від 460 zł, а неон приблизно 140 × 60 см від 1400 zł. Ціни з ПДВ, доставка оплачується окремо. Конструктор вище показує орієнтовну ціну для обраної ширини, а точну ціну ми називаємо разом із безкоштовним проєктом.',
  faq2: 'Чи побачу я проєкт до виготовлення?',
  faq2A: 'Так. Ми надсилаємо безкоштовний проєкт у масштабі, з розмірами й кольорами, і нічого не виготовляємо, доки ви його не затвердите. Якщо ви купили на Allegro і не затвердили проєкт, ми повертаємо всю суму.',
  faq3: 'Скільки часу займає виготовлення?',
  faq3A: 'Ми відправляємо неон протягом 10 робочих днів після затвердження проєкту, по всій Польщі. Якщо у вас є конкретна дата, наприклад весілля чи відкриття закладу, напишіть про неї в запиті.',
  faq4: 'Чи зробите ви неон з мого логотипу?',
  faq4A: 'Так. Ми точно відтворюємо знак, фірмовий шрифт і кольори бренду. Найкраще підійде файл SVG, PDF або AI, але вистачить і чіткого фото чи ескізу. Файл SVG можна одразу завантажити в конструктор і побачити, як він світиться.',
  faq5: 'Чи можна повісити неон надворі?',
  faq5A: 'Так. LED-стрічка має захист IP67 і працює від −20 °C до +40 °C. У запиті оберіть «Надворі».',
  faq6: 'Як його повісити і що в комплекті?',
  faq6A: 'Неон приходить із готовими отворами та кріпленням: на дистанційних тримачах на стіні, на тросах або на підставці. У комплекті також блок живлення і диммер із пультом. Достатньо повісити й увімкнути в розетку.',
  faq7: 'Чи може він світити цілий день і скільки споживає?',
  faq7A: 'Неон працює від безпечної напруги 12 В, а сучасні світлодіоди споживають дуже мало електроенергії, тож він може світити вдень і вночі. Світлодіоди служать до 30 000 годин.',
  faq8: 'Чи виставляєте ви рахунок-фактуру VAT?',
  faq8A: 'Так, ми виставляємо фактури VAT для компаній.',
  faq9: 'Чи можна купити неон на Allegro?',
  faq9A: 'Так. У нашому магазині на Allegro є стандартні розміри із захистом покупців Allegro. Текст, номер шрифту, колір, підкладку й кріплення вкажіть у примітках до замовлення.',
  faq9Link: 'DEK-ART на Allegro',
  workMore: 'Більше робіт і відео з майстерні:',

  workTitle: 'Останні роботи',
  tagWorkshop: 'У майстерні',
  tagSalon: 'Салон краси',
  tagFood: 'Заклад харчування',
  tagCafe: 'Кав’ярня',
  tagNames: 'Імена',
  tagVenue: 'Заклад',
  tagBarber: 'Барбершоп',
  tagCounter: 'Написи над стійкою',
  tagHome: 'Для дому',

  footTitle: 'Готові, коли готові ви',
  footOn: 'Увімкнути світло',
  footOff: 'Виходячи, вимкніть світло',

  // The laser page.
  lzSkip: 'Перейти до форми запиту',
  lzNeon: 'Неон',
  lzCta: 'Дізнатися ціну',
  lzLabel: 'Лазерна різка і гравіювання',
  lzHeroA: 'Вирізано',
  lzHeroB: 'світлом.',
  lzLede: 'Дерево й акрил, вирізані й вигравірувані лазером у нашій майстерні у Вейгерові. Подарунки з ім’ям чи логотипом, новорічний декор і стійки для вашого бізнесу.',
  lzSeeWork: 'Наші роботи',
  lzMakeTitle: 'Що ми робимо',
  lzMake1: 'Корпоративні подарунки',
  lzMake1Text: 'Ваш логотип чи слоган, вигравіюваний на дерев’яних зірках, ялинках і подарункових скриньках, для клієнтів і команди. Одне з останніх замовлень поїхало до компанії з нерухомості в Німеччині.',
  lzMake2: 'Особисті подарунки',
  lzMake2Text: 'Ім’я, дата чи вся родина: кульки з ініціалом, родинні ялинки, пам’ять про перше Різдво.',
  lzMake3: 'Декор',
  lzMake3Text: 'Ажурні янголи, 3D-сніжинки, олені, сніговики та ялинки, у потрібному вам розмірі.',
  lzMake4: 'Для бізнесу',
  lzMake4Text: 'Стійки з QR-кодом для відгуків Google, Instagram і Wi-Fi, акрилові стійки, таблички, магнітне маркування для авто та повнокольоровий УФ-друк. Стійки з QR на Allegro від 35 zł, а великі серії ми робимо вчасно.',
  lzMatTitle: 'Матеріали й оздоблення',
  lzMat1: 'Березова фанера, гладко відшліфована, з темнішим краєм після лазера',
  lzMat2: 'Акрил 3 мм: прозорий, чорний або білий',
  lzMat3: 'Дзеркальний акрил, золотий чи срібний, для об’ємних 3D-деталей',
  lzMat4: 'Dibond 3 мм: шліфоване золото, шліфоване срібло або антрацит',
  lzFactEngrave: 'Гравіювання',
  lzFactEngraveV: 'Матове на прозорому акрилі, глибоке в дереві',
  lzFactPrint: 'УФ-друк',
  lzFactPrintV: 'Повний колір, не стирається',
  lzFactSize: 'Розмір',
  lzFactSizeV: 'За вашими мірками',
  lzFactRun: 'Замовлення',
  lzFactRunV: 'Від однієї штуки до цілої серії',
  lzTagDecor: 'Декор',
  lzTagGift: 'Подарунковий набір',
  lzTagName: 'З ім’ям',
  lzTagWords: 'Ваш напис',
  lzTagBox: 'Подарункова скринька',
  lzTagFamily: 'Для родини',
  lzTagAcrylic: 'Акрил і золото',
  lzTagEngraved: 'Гравіювання',
  lzHowTitle: 'Від ідеї до ваших дверей',
  lzStep1: 'Надішліть нам ідею',
  lzStep1Text: 'Ім’я, логотип або ескіз. Логотип найкраще у PDF, SVG чи AI або чіткий PNG.',
  lzStep2: 'Спершу погляньте',
  lzStep2Text: 'Ми надсилаємо візуалізацію на затвердження, перш ніж щось вирізати.',
  lzStep3: 'Ми ріжемо й гравіюємо',
  lzStep3Text: 'Вручну, у нашій майстерні у Вейгерові, одну штуку чи цілу серію.',
  lzStep4: 'Їде до вас',
  lzStep4Text: 'Дбайливо запаковане в дорогу, по всій Польщі й за кордон.',
  lzContactTitle: 'Маєте що вирізати чи вигравіювати?',
  lzContactText: 'Напишіть, що задумали і скільки штук потрібно. Ми відповімо з візуалізацією і ціною.',
  lzAboutGift: 'Особистий подарунок',
  lzAboutBusiness: 'Для мого бізнесу',
  lzIdea: 'Що нам зробити?',
  lzWhen: 'Скільки штук і на коли',
  lzFootTitle: 'Готові різати',
  lzNeonMore: 'Ми також робимо неонові вивіски',

  // Privacy: the note under each form, and the privacy page.
  privacyNote: 'Ваші дані ми використаємо лише для відповіді на запит.',
  privacyLink: 'Політика конфіденційності',
  pvBack: 'Повернутися на сайт',
  pvLabel: 'Конфіденційність',
  pvTitle: 'Політика конфіденційності',
  pvIntro: 'Як DEK-ART обробляє персональні дані, які ви передаєте через цей сайт, відповідно до Загального регламенту ЄС про захист даних (GDPR). Стосується сторінок про неон і про лазерну різку та гравіювання.',
  pvUpdated: 'Оновлено: 29 грудня 2026 року',
  pvWhoT: 'Хто відповідає за ваші дані',
  pvWho: 'Контролером ваших персональних даних є Олексій Кулєшов (Oleksii Kulieshov), який веде підприємницьку діяльність під назвою DEK-ART Oleksii Kulieshov, ul. Ogrodnicza 19a, 84-252 Orle, Польща, NIP 588-24-88-241, REGON 523342394.',
  pvContact: 'З усіх питань щодо ваших даних пишіть на slavdekart@gmail.com або телефонуйте: +48 692 841 085.',
  pvWhatT: 'Які дані ми збираємо, навіщо і на якій підставі',
  pvAskT: 'Коли ви просите розрахувати ціну або надсилаєте повідомлення',
  pvAsk: 'Ми отримуємо ваше ім’я, адресу електронної пошти, номер телефону, якщо ви його вкажете, текст повідомлення, дизайн із конструктора та вкладені файли. Ми використовуємо їх, щоб відповісти, підготувати проєкт і ціну, а якщо ви замовите, щоб виготовити й доставити неон чи виріб.',
  pvAskBasis: 'Правова підстава: дії на ваш запит до укладення договору та виконання договору (ст. 6(1)(b) GDPR). Для запитань, які не ведуть до замовлення: наш законний інтерес відповісти вам (ст. 6(1)(f) GDPR).',
  pvAskHow: 'Форми на цьому сайті нічого не надсилають на сервер. Вони відкривають ваш поштовий застосунок із заповненим запитом, і ми отримуємо його як звичайний лист, коли ви натиснете «Надіслати».',
  pvOrderT: 'Коли ви замовляєте',
  pvOrder: 'Ми зберігаємо дані, потрібні для рахунку-фактури та податкового й бухгалтерського обліку. Правова підстава: наші обов’язки за польським податковим і бухгалтерським законодавством (ст. 6(1)(c) GDPR).',
  pvClaimT: 'Якщо виникне спір',
  pvClaim: 'Ми можемо використати листування та дані замовлення, щоб встановити, пред’явити або захистити правові вимоги. Правова підстава: наш законний інтерес (ст. 6(1)(f) GDPR).',
  pvVisitT: 'Коли ви відвідуєте сайт',
  pvVisit: 'Сервери нашого хостинг-провайдера обробляють вашу IP-адресу, тип браузера і час кожного запиту, щоб показати сторінку і захистити її від зловживань. Правова підстава: наш законний інтерес у справному і безпечному сайті (ст. 6(1)(f) GDPR).',
  pvCookiesT: 'Файли cookie і пам’ять браузера',
  pvCookies: 'Цей сайт не використовує файлів cookie, аналітики, рекламних чи стежувальних інструментів. Він зберігає в локальній пам’яті браузера одне налаштування: обрану мову, щоб наступного разу сайт відкрився нею. Воно не залишає вашого пристрою, і ви можете видалити його в налаштуваннях браузера. Шрифти завантажуються з цього сайту, тож відкриття сторінки нічого не надсилає Google.',
  pvWhomT: 'Хто отримує ваші дані',
  pvWhom1: 'Vercel Inc. (США), яка розміщує цей сайт.',
  pvWhom2: 'Google (Google Ireland Limited і Google LLC), яка надає нашу пошту, тож ваші листи до нас зберігає Google.',
  pvWhom3: 'Коли це потрібно для замовлення: наш бухгалтер і кур’єрська служба чи поштовий оператор, що його доставляє.',
  pvWhom4: 'Державні органи, коли цього вимагає закон.',
  pvTransfer: 'Vercel і Google можуть обробляти дані у Сполучених Штатах. Така передача ґрунтується на Рамковій програмі захисту даних ЄС–США (Data Privacy Framework), в якій обидві компанії сертифіковані, і на стандартних договірних положеннях Європейської комісії. Ми ніколи не продаємо ваші дані.',
  pvLinks: 'Сайт містить посилання на Allegro, Instagram, TikTok, Facebook і LinkedIn. Коли ви переходите за посиланням, ваші дані обробляє відповідний сервіс за власною політикою конфіденційності. Якщо ви купуєте через Allegro, ваші дані як контролер обробляє також Allegro.pl sp. z o.o.',
  pvKeepT: 'Як довго ми зберігаємо дані',
  pvKeep1: 'Повідомлення і запити, які не ведуть до замовлення: до 12 місяців після нашого останнього контакту.',
  pvKeep2: 'Замовлення і рахунки-фактури: 5 років від кінця року, в якому сплив строк сплати податку, як вимагає польське податкове законодавство.',
  pvKeep3: 'Дані, потрібні для правових вимог: до спливу строку їх давності.',
  pvKeep4: 'Записи сервера про відвідування: протягом короткого строку, встановленого хостинг-провайдером.',
  pvRightsT: 'Ваші права',
  pvRights: 'Ви можете попросити копію своїх даних, їх виправлення, видалення, обмеження обробки або передачу у форматі, який можна взяти з собою. Ви можете будь-коли заперечити проти обробки на підставі нашого законного інтересу. Напишіть на slavdekart@gmail.com, і ми відповімо протягом місяця.',
  pvComplain: 'Ви також маєте право подати скаргу до наглядового органу: Голови Управління захисту персональних даних (Prezes Urzędu Ochrony Danych Osobowych), ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.',
  pvMustT: 'Чи обов’язково надавати дані?',
  pvMust: 'Ні, але без імені та адреси пошти чи номера телефону ми не зможемо відповісти. Для замовлення дані для рахунку-фактури вимагає закон.',
  pvAutoT: 'Автоматизовані рішення',
  pvAuto: 'Ми не ухвалюємо щодо вас рішень лише автоматизованим способом і не здійснюємо профілювання.',
  pvChangeT: 'Зміни політики',
  pvChange: 'Якщо спосіб обробки даних зміниться, ми оновимо цю сторінку і дату вгорі.',
};

/** Element text by language. English lives in index.html itself. */
export const TEXT = { pl: PL, uk: UK };

/** The languages, in the order the switcher shows them. `short` is what the switcher prints. */
export const LANGS = {
  en: { path: '/', short: 'EN', name: 'English' },
  pl: { path: '/pl/', short: 'PL', name: 'Polski' },
  uk: { path: '/uk/', short: 'UA', name: 'Українська' },
};

/** Parts of the page head and form that are attributes or values, not element text. */
export const PAGE = {
  en: {
    title: 'Dekart Neons | Custom neon signs',
    description: 'Custom LED neon signs for shopfronts, bars, weddings and homes, designed and made in our workshop in Wejherowo, Poland.',
    words: 'Your words',
    laserTitle: 'Dekart Laser | Laser cutting and engraving',
    laserDescription: 'Laser-cut and engraved gifts, decorations and business displays in wood and acrylic, made to order in our workshop in Wejherowo, Poland.',
    privacyTitle: 'Privacy notice | Dekart Neons',
    privacyDescription: 'How DEK-ART handles the personal data you share through this website, under the EU General Data Protection Regulation.',
  },
  pl: {
    title: 'Dekart Neons | Neony na zamówienie',
    description: 'Neony LED na zamówienie do witryn, barów, na wesela i do domu, projektowane i wykonywane w naszej pracowni w Wejherowie.',
    words: 'Twój napis',
    laserTitle: 'Dekart Laser | Cięcie i grawerowanie laserowe',
    laserDescription: 'Cięte i grawerowane laserowo prezenty, dekoracje i ekspozytory z drewna i akrylu, na zamówienie, z naszej pracowni w Wejherowie.',
    privacyTitle: 'Polityka prywatności | Dekart Neons',
    privacyDescription: 'Jak DEK-ART przetwarza dane osobowe przekazane przez tę stronę, zgodnie z RODO.',
  },
  uk: {
    title: 'Dekart Neons | Неон на замовлення',
    description: 'Неонові вивіски на замовлення для вітрин, барів, весіль і дому, за вашим дизайном.',
    words: 'Ваш напис',
    laserTitle: 'Dekart Laser | Лазерна різка і гравіювання',
    laserDescription: 'Подарунки, декор і рекламні стійки з дерева та акрилу, вирізані й вигравірувані лазером на замовлення в нашій майстерні у Вейгерові.',
    privacyTitle: 'Політика конфіденційності | Dekart Neons',
    privacyDescription: 'Як DEK-ART обробляє персональні дані, які ви передаєте через цей сайт, відповідно до GDPR (RODO).',
  },
};

/** Strings the script writes. `{name}` marks a value filled in at the time. */
const SCRIPT = {
  en: {
    size: 'About {w} × {h} cm ({wi} × {hi} in)',
    price: '{low}–{high} zł',
    summaryPrice: 'Guide price: {price}.',
    mailPrice: 'Guide price',
    summary: '“{words}” in {font} lettering, {color}, {w} cm wide. Shown in: {place}.',
    summaryLogo: 'Logo from the file “{name}”, {color}, {w} cm wide. Shown in: {place}.',
    ownColours: 'in its own colours',
    summaryBoard: ' Board: {backing}, {shape}. Mounting: {mount}.',
    summaryCatalog: ' Lettering no. {n} from the catalogue.',
    catalogChosen: 'No. {n} chosen',
    logoBig: 'That file is too large. SVG files up to 1 MB work here.',
    logoEmpty: 'No outlines could be read from that file. If it is an SVG with text, convert the text to outlines first.',
    needName: 'Add your name so we know who to reply to.',
    needEmail: 'Add an email address we can reply to.',
    badEmail: 'That email address looks incomplete.',
    sending: 'Sending your request…',
    sentTitle: 'Request sent',
    sentText: 'We will reply to {email} with a drawing and a price.',
    failed: 'The request did not send. Check your connection and try again.',
    failedEmail: 'The request did not send. Check your connection and try again, or email {email}.',
    mailTitle: 'One more step',
    mailText: 'Your email app has opened with the request filled in. Attach your logo there if you have one, and press send.',
    mailSubject: 'Neon sign quote request',
    mailSign: 'Sign',
    mailHangs: 'Hangs',
    mailName: 'Name',
    mailEmail: 'Email',
    mailPhone: 'Phone',
    mailNotes: 'Notes',
    mailAbout: 'For',
    mailIdea: 'Idea',
    mailWhen: 'Size and timing',
    unconnected: 'This form is not connected yet. Add the shop email or a form address to SHOP in src/i18n.js.',
    contactSoon: 'Contact details to come',
    lzEngraving: 'Engraving',
    lzCutting: 'Cutting',
    lzMoving: 'Moving',
    lzDone: 'Done',
    lzMailSubject: 'Laser cutting or engraving request',
    lzMailWhen: 'Quantity and timing',
  },
  pl: {
    size: 'Około {w} × {h} cm',
    price: '{low}–{high} zł',
    summaryPrice: 'Cena orientacyjna: {price}.',
    mailPrice: 'Cena orientacyjna',
    summary: '„{words}”: krój {font}, kolor {color}, szerokość {w} cm. Podgląd: {place}.',
    summaryLogo: 'Logo z pliku „{name}”, {color}, szerokość {w} cm. Podgląd: {place}.',
    ownColours: 'we własnych kolorach',
    summaryBoard: ' Podkład: {backing}, {shape}. Montaż: {mount}.',
    summaryCatalog: ' Krój nr {n} z katalogu.',
    catalogChosen: 'Wybrano nr {n}',
    logoBig: 'Ten plik jest za duży. Działają tu pliki SVG do 1 MB.',
    logoEmpty: 'Nie udało się odczytać konturów z tego pliku. Jeśli to SVG z tekstem, zamień najpierw tekst na krzywe.',
    needName: 'Podaj imię, żebyśmy wiedzieli, komu odpowiedzieć.',
    needEmail: 'Podaj adres e-mail, na który mamy odpowiedzieć.',
    badEmail: 'Ten adres e-mail wygląda na niepełny.',
    sending: 'Wysyłamy Twoje zapytanie…',
    sentTitle: 'Zapytanie wysłane',
    sentText: 'Odpowiemy na adres {email} z rysunkiem i ceną.',
    failed: 'Nie udało się wysłać zapytania. Sprawdź połączenie i spróbuj ponownie.',
    failedEmail: 'Nie udało się wysłać zapytania. Sprawdź połączenie i spróbuj ponownie albo napisz na {email}.',
    mailTitle: 'Jeszcze jeden krok',
    mailText: 'Otworzyła się Twoja aplikacja pocztowa z gotowym zapytaniem. Dołącz tam logo, jeśli je masz, i wyślij wiadomość.',
    mailSubject: 'Zapytanie o wycenę neonu',
    mailSign: 'Neon',
    mailHangs: 'Miejsce',
    mailName: 'Imię i nazwisko',
    mailEmail: 'E-mail',
    mailPhone: 'Telefon',
    mailNotes: 'Uwagi',
    mailAbout: 'Przeznaczenie',
    mailIdea: 'Pomysł',
    mailWhen: 'Rozmiar i termin',
    unconnected: 'Ten formularz nie jest jeszcze podłączony. Dodaj e-mail sklepu albo adres formularza w SHOP w src/i18n.js.',
    contactSoon: 'Dane kontaktowe wkrótce',
    lzEngraving: 'Grawerowanie',
    lzCutting: 'Cięcie',
    lzMoving: 'Przejazd',
    lzDone: 'Gotowe',
    lzMailSubject: 'Zapytanie o cięcie lub grawer laserowy',
    lzMailWhen: 'Ilość i termin',
  },
  uk: {
    size: 'Приблизно {w} × {h} см',
    price: '{low}–{high} zł',
    summaryPrice: 'Орієнтовна ціна: {price}.',
    mailPrice: 'Орієнтовна ціна',
    summary: '«{words}»: шрифт {font}, колір {color}, ширина {w} см. Перегляд: {place}.',
    summaryLogo: 'Логотип із файлу «{name}», {color}, ширина {w} см. Перегляд: {place}.',
    ownColours: 'у власних кольорах',
    summaryBoard: ' Підкладка: {backing}, {shape}. Кріплення: {mount}.',
    summaryCatalog: ' Шрифт № {n} з каталогу.',
    catalogChosen: 'Обрано № {n}',
    logoBig: 'Цей файл завеликий. Тут працюють файли SVG до 1 МБ.',
    logoEmpty: 'Не вдалося прочитати контури з цього файлу. Якщо це SVG з текстом, спершу перетворіть текст на криві.',
    needName: 'Вкажіть ім’я, щоб ми знали, кому відповісти.',
    needEmail: 'Вкажіть електронну пошту для відповіді.',
    badEmail: 'Схоже, адресу пошти введено не повністю.',
    sending: 'Надсилаємо ваш запит…',
    sentTitle: 'Запит надіслано',
    sentText: 'Ми відповімо на {email} з ескізом і ціною.',
    failed: 'Не вдалося надіслати запит. Перевірте з’єднання і спробуйте ще раз.',
    failedEmail: 'Не вдалося надіслати запит. Перевірте з’єднання і спробуйте ще раз або напишіть на {email}.',
    mailTitle: 'Ще один крок',
    mailText: 'Відкрився ваш поштовий застосунок із готовим запитом. Додайте там логотип, якщо він є, і надішліть лист.',
    mailSubject: 'Запит ціни на неонову вивіску',
    mailSign: 'Неон',
    mailHangs: 'Місце',
    mailName: 'Ім’я',
    mailEmail: 'Пошта',
    mailPhone: 'Телефон',
    mailNotes: 'Примітки',
    mailAbout: 'Призначення',
    mailIdea: 'Ідея',
    mailWhen: 'Розмір і термін',
    unconnected: 'Цю форму ще не підключено. Додайте пошту магазину або адресу форми в SHOP у src/i18n.js.',
    contactSoon: 'Контакти незабаром',
    lzEngraving: 'Гравіювання',
    lzCutting: 'Різка',
    lzMoving: 'Переїзд',
    lzDone: 'Готово',
    lzMailSubject: 'Запит на лазерну різку чи гравіювання',
    lzMailWhen: 'Кількість і термін',
  },
};

/** The page's language: /pl/ is Polish, /uk/ Ukrainian, everything else English. `?lang=uk` forces one, for previews. */
export const lang = (() => {
  if (typeof location === 'undefined') return 'en';
  const forced = new URLSearchParams(location.search).get('lang');
  if (forced in LANGS) return forced;
  const first = location.pathname.split('/')[1];
  return first in TEXT ? first : 'en';
})();

/** A script string in the page's language, with `{name}` values filled in. */
export function t(key, values = {}) {
  const text = SCRIPT[lang][key] ?? SCRIPT.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
}

/** In the browser: mark the current language in the switcher and translate the page. Safe to run twice. */
export function applyLanguage() {
  for (const link of document.querySelectorAll('.langs a')) {
    const code = link.hreflang;
    if (code === lang) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    // Remember a choice made by hand, so the first-visit language guess never overrides it.
    link.addEventListener('click', () => {
      try {
        localStorage.setItem('lang', code);
      } catch {}
    });
  }
  if (lang === 'en') return;
  const page = PAGE[lang];
  // Each page has its own title: the neon page's `title`, or `laserTitle`, `privacyTitle` for the others.
  const kind = document.body.dataset.page;
  document.documentElement.lang = lang;
  document.title = page[kind ? `${kind}Title` : 'title'];
  document.querySelector('meta[name="description"]')?.setAttribute('content', page[kind ? `${kind}Description` : 'description']);
  // Links within the site lead to the same page in this language.
  for (const a of document.querySelectorAll('a[data-local]')) {
    const href = a.getAttribute('href');
    if (!href.startsWith(`/${lang}/`)) a.setAttribute('href', `/${lang}${href}`);
  }
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const text = TEXT[lang][el.dataset.i18n];
    if (text) el.textContent = text;
  }
  const words = document.querySelector('input[name="text"]');
  if (words && Object.values(PAGE).some((p) => p.words === words.value)) words.value = page.words;
}

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** At build time: the built index.html in another language, as a string. */
export function translateHtml(html, code) {
  let out = html;
  for (const [key, text] of Object.entries(TEXT[code])) {
    const marked = new RegExp(`(<[^<>]*\\bdata-i18n="${key}"[^<>]*>)[^<]*(<)`, 'g');
    out = out.replace(marked, (_, open, close) => open + escapeHtml(text) + close);
  }
  const page = PAGE[code];
  const en = PAGE.en;
  // Whichever page this is: the neon page's title and description, or the laser or privacy page's.
  const kind = ['laser', 'privacy'].find((k) => out.includes(`<title>${escapeHtml(en[`${k}Title`])}</title>`));
  const [title, description] = kind ? [`${kind}Title`, `${kind}Description`] : ['title', 'description'];
  return out
    .replace(/(<a[^<>]*?href=")\/([^"]*)("[^<>]*\bdata-local\b)/g, `$1/${code}/$2$3`)
    .replace('<html lang="en">', `<html lang="${code}">`)
    .replace(`<title>${escapeHtml(en[title])}</title>`, `<title>${escapeHtml(page[title])}</title>`)
    .replace(`content="${en[description]}"`, `content="${page[description]}"`)
    .replace(`value="${en.words}"`, `value="${page.words}"`)
    .replace(/(<a[^<>]*hreflang="en"[^<>]*) aria-current="true"/, '$1')
    .replace(new RegExp(`(<a[^<>]*hreflang="${code}"[^<>]*)>`), '$1 aria-current="true">');
}

// ---------- The workshop: details, networks and requests, shared by both pages ----------

// Each network's mark as one 24 × 24 outline (from Simple Icons, CC0), drawn in the footer.
export const ICONS = {
  Instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  TikTok:
    "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  Facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  Allegro:
    "M4.59 7.981a.124.124 0 0 0-.122.124v5.917a.124.124 0 0 0 .124.124h.72a.124.124 0 0 0 .124-.124h-.002V8.105a.124.124 0 0 0-.124-.124Zm1.691 0a.124.124 0 0 0-.124.124v5.917a.124.124 0 0 0 .124.124h.72a.124.124 0 0 0 .123-.124V8.105a.124.124 0 0 0-.122-.124Zm12.667 1.776a1.868 1.868 0 0 0-1.317.532 1.674 1.674 0 0 0-.531 1.254v2.48a.124.124 0 0 0 .123.123h.72a.124.124 0 0 0 .124-.124v-2.427c0-.752.5-1.113 1.314-.946a.13.13 0 0 0 .168-.142v-.495c0-.13-.014-.18-.1-.208a2.794 2.794 0 0 0-.501-.047Zm-4.626 0a2.193 2.193 0 0 0-1.732.849 2.355 2.355 0 0 0 0 2.678 2.13 2.131 0 0 0 1.732.849 2.21 2.21 0 0 0 1.234-.372v.53c0 .717-.627.848-1.03.873a4.73 4.73 0 0 1-.826-.045c-.11-.017-.188 0-.188.119v.636a.109.109 0 0 0 .114.103c.933.08 1.56.064 2.032-.206a1.537 1.537 0 0 0 .69-.875 2.928 2.928 0 0 0 .117-.874v-2.077h.002a2.245 2.245 0 0 0-.412-1.34 2.193 2.193 0 0 0-1.733-.848Zm-12.255.002a2.903 2.903 0 0 0-1.465.39.092.092 0 0 0-.045.08l.038.63a.112.112 0 0 0 .185.065c.627-.387 1.38-.459 1.764-.265a.67.67 0 0 1 .335.605v.092H1.832c-.45 0-1.83.167-1.83 1.434v.014a1.229 1.229 0 0 0 .45 1.017 1.768 1.768 0 0 0 1.118.32h2.118a.124.124 0 0 0 .124-.125v-2.51l-.002.004c0-.57-.127-1.004-.402-1.303-.274-.3-.827-.45-1.34-.45zm7.707 0c-1.28 0-1.84.858-2.02 1.585a2.44 2.44 0 0 0-.074.6 2.277 2.277 0 0 0 .412 1.338 2.198 2.198 0 0 0 1.733.85c.691.024 1.153-.093 1.506-.294a.196.196 0 0 0 .084-.212v-.558c0-.114-.069-.167-.167-.098a2.185 2.185 0 0 1-1.393.334 1.14 1.14 0 0 1-1.118-1.016h2.845a.117.117 0 0 0 .117-.116c.05-.778-.175-2.413-1.925-2.413Zm12.08 0a2.193 2.193 0 0 0-1.731.848 2.275 2.275 0 0 0-.412 1.34 2.275 2.275 0 0 0 .412 1.339 2.193 2.193 0 0 0 3.465 0 2.277 2.277 0 0 0 .412-1.34 2.277 2.277 0 0 0-.412-1.339 2.193 2.193 0 0 0-1.733-.848Zm-7.532.833c1.157 0 1.196 1.18 1.196 1.351 0 .171-.039 1.351-1.196 1.351-.517 0-.89-.378-1.047-.849a1.552 1.552 0 0 1 0-1.004c.157-.47.53-.849 1.047-.849zm-4.546.004a.86.86 0 0 1 .91.922H8.754a.968.968 0 0 1 1.024-.922zm12.078 0c.515-.012.89.378 1.048.848a1.553 1.553 0 0 1 0 1.003v.002c-.158.47-.531.837-1.048.848-.518.012-.89-.378-1.047-.848a1.552 1.552 0 0 1 0-1.005c.158-.47.53-.837 1.047-.848zM1.89 12.121h.99v1.246H1.63a.773.773 0 0 1-.444-.156.492.492 0 0 1-.21-.412c0-.226.153-.678.914-.678z",
  LinkedIn:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

// The shop's details, used by both pages. Fill these in and the footers and forms start using them.
// `formEndpoint` is a form service address that accepts a POST (Formspree, Web3Forms, your own);
// without one, requests open the customer's email app addressed to `email`.
export const SHOP = {
  email: 'slavdekart@gmail.com',
  phone: '+48 692 841 085',
  city: 'Wejherowo',
  formEndpoint: '',
  // Where else the workshop is, in the order the footer lists them.
  links: [
    ['Instagram', 'https://www.instagram.com/dekart.neony/'],
    ['TikTok', 'https://www.tiktok.com/@oleksiikulieshov'],
    ['Facebook', 'https://www.facebook.com/people/Dek-Art-Neony-i-Reklama/100064206515602/'],
    ['Allegro', 'https://allegro.pl/uzytkownik/DEK-ART'],
    ['LinkedIn', 'https://www.linkedin.com/in/oleksii-kulieshov-3910b8132'],
  ],
};

/** Show or clear the note under a field that needs fixing. */
export function complain(input, message) {
  let note = input.parentElement.querySelector('.error');
  if (!message) {
    note?.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    return true;
  }
  if (!note) {
    note = document.createElement('span');
    note.className = 'error';
    note.id = `${input.form.id}-${input.name}-error`;
    input.after(note);
  }
  note.textContent = message;
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', note.id);
  return false;
}

/** A request needs a name and an email that looks like one. */
export function validate(form) {
  const { name, email } = form.elements;
  const okName = complain(name, name.value.trim() ? '' : t('needName'));
  const okEmail = complain(
    email,
    !email.value.trim() ? t('needEmail') : email.validity.valid ? '' : t('badEmail'),
  );
  if (!okName) name.focus();
  else if (!okEmail) email.focus();
  return okName && okEmail;
}

/**
 * Send a request the way the shop is set up: to its form service, or else by opening the
 * customer's email app with `lines` written in. `done(title, text)` shows the thank-you.
 */
export async function deliver({ data, lines, status, button, done, subject = t('mailSubject') }) {
  if (SHOP.formEndpoint) {
    button.disabled = true;
    status.textContent = t('sending');
    try {
      const response = await fetch(SHOP.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      status.textContent = '';
      done(t('sentTitle'), t('sentText', { email: data.get('email') }));
    } catch {
      status.textContent = SHOP.email ? t('failedEmail', { email: SHOP.email }) : t('failed');
    } finally {
      button.disabled = false;
    }
    return;
  }
  if (SHOP.email) {
    window.location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
    done(t('mailTitle'), t('mailText'));
    return;
  }
  status.textContent = t('unconnected');
}

/** The footer's phone, email, networks and town, and the same phone and email beside the contact form. */
export function fillContact() {
  const contact = document.getElementById('foot-contact');
  if (!contact) return;
  const outside = (text, href) => Object.assign(document.createElement('a'), { textContent: text, href, target: '_blank', rel: 'noopener' });
  const direct = () => [
    Object.assign(document.createElement('a'), { textContent: SHOP.phone, href: `tel:${SHOP.phone.replace(/[^+\d]/g, '')}` }),
    Object.assign(document.createElement('a'), { textContent: SHOP.email, href: `mailto:${SHOP.email}` }),
  ];
  // Phone and email as lines of text, then the networks as a row of their marks, then the town.
  const socials = document.createElement('span');
  socials.className = 'socials';
  for (const [name, href] of SHOP.links) {
    const link = outside('', href);
    link.setAttribute('aria-label', name);
    link.title = name;
    // Allegro's mark is its name, a wide strip in the middle of the square: show just the strip, wider.
    const wide = name === 'Allegro';
    link.innerHTML = `<svg viewBox="${wide ? '0 7.5 24 9' : '0 0 24 24'}" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
    link.classList.toggle('wide', wide);
    socials.append(link);
  }
  const rows = [...direct(), socials, Object.assign(document.createElement('span'), { textContent: SHOP.city })];
  for (const el of rows) {
    const li = document.createElement('li');
    li.append(el);
    contact.append(li);
  }
  // The same phone and email sit beside the contact form, and the gallery points to the social pages.
  document.getElementById('contact-direct')?.append(...direct());
  const more = document.getElementById('work-more');
  if (more) for (const name of ['Instagram', 'TikTok']) more.append(' ', outside(name, SHOP.links.find(([n]) => n === name)[1]));
}
