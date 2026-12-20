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
  },
  pl: {
    title: 'Dekart Neons | Neony na zamówienie',
    description: 'Neony LED na zamówienie do witryn, barów, na wesela i do domu, projektowane i wykonywane w naszej pracowni w Wejherowie.',
    words: 'Twój napis',
  },
  uk: {
    title: 'Dekart Neons | Неон на замовлення',
    description: 'Неонові вивіски на замовлення для вітрин, барів, весіль і дому, за вашим дизайном.',
    words: 'Ваш напис',
  },
};

/** Strings the script writes. `{name}` marks a value filled in at the time. */
const SCRIPT = {
  en: {
    size: 'About {w} × {h} cm ({wi} × {hi} in)',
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
    unconnected: 'This form is not connected yet. Add the shop email or a form address to SHOP at the top of src/main.js.',
    contactSoon: 'Contact details to come',
  },
  pl: {
    size: 'Około {w} × {h} cm',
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
    unconnected: 'Ten formularz nie jest jeszcze podłączony. Dodaj e-mail sklepu albo adres formularza w SHOP na początku src/main.js.',
    contactSoon: 'Dane kontaktowe wkrótce',
  },
  uk: {
    size: 'Приблизно {w} × {h} см',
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
    unconnected: 'Цю форму ще не підключено. Додайте пошту магазину або адресу форми в SHOP на початку src/main.js.',
    contactSoon: 'Контакти незабаром',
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
  document.documentElement.lang = lang;
  document.title = page.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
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
  return out
    .replace('<html lang="en">', `<html lang="${code}">`)
    .replace(`<title>${escapeHtml(en.title)}</title>`, `<title>${escapeHtml(page.title)}</title>`)
    .replace(`content="${en.description}"`, `content="${page.description}"`)
    .replace(`value="${en.words}"`, `value="${page.words}"`)
    .replace(/(<a[^<>]*hreflang="en"[^<>]*) aria-current="true"/, '$1')
    .replace(new RegExp(`(<a[^<>]*hreflang="${code}"[^<>]*)>`), '$1 aria-current="true">');
}
