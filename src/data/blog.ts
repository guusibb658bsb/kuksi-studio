import type { Locale } from '../types/content';

type L = Record<Locale, string>;

export interface BlogSection {
  heading: L;
  paragraphs: L[];
  list?: L[];
}

export interface BlogPost {
  slug: string;
  date: string;
  readingMinutes: number;
  title: L;
  excerpt: L;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'skolko-stoit-sait-2026',
    date: '2026-12-20',
    readingMinutes: 4,
    title: {
      ru: 'Сколько стоит сайт в Казахстане в 2026 году',
      en: 'How much a website costs in Kazakhstan in 2026',
      kk: '2026 жылы Қазақстанда сайт қанша тұрады',
    },
    excerpt: {
      ru: 'Из чего складывается цена, какие суммы считать нормальными и как не переплатить.',
      en: 'What makes up the price, which amounts are normal and how not to overpay.',
      kk: 'Баға неден құралады, қандай сомалар қалыпты және артық төлемеу үшін не істеу керек.',
    },
    sections: [
      {
        heading: {
          ru: 'Из чего складывается стоимость',
          en: 'What the price includes',
          kk: 'Баға неден құралады',
        },
        paragraphs: [
          {
            ru: 'Цена сайта — это не только «страницы». В неё входят структура, тексты, дизайн, вёрстка, подключение форм и проверка на разных устройствах.',
            en: 'The price of a website is not just pages. It includes structure, copy, design, layout, connecting forms and checking on different devices.',
            kk: 'Сайт бағасы тек «беттер» емес. Оған құрылым, мәтіндер, дизайн, вёрстка, нысандарды қосу және әртүрлі құрылғыларда тексеру кіреді.',
          },
          {
            ru: 'Чем больше уникальных сценариев — каталог, личный кабинет, электронный журнал, оплата — тем больше работы. Поэтому лендинг и цифровой продукт не могут стоить одинаково.',
            en: 'The more unique scenarios — a catalogue, dashboard, electronic journal, payments — the more work. That is why a landing page and a digital product cannot cost the same.',
            kk: 'Бірегей сценарийлер — каталог, жеке кабинет, электрондық журнал, төлем — көбірек болса, жұмыс та көп. Сондықтан лендинг пен цифрлық өнім бірдей бағада бола алмайды.',
          },
        ],
        list: [
          {
            ru: 'Структура и прототип: какие блоки нужны и в каком порядке',
            en: 'Structure and prototype: which blocks you need and in what order',
            kk: 'Құрылым және прототип: қандай блоктар керек және қандай ретпен',
          },
          {
            ru: 'Дизайн: типографика, цвета, сетка, мобильная версия',
            en: 'Design: typography, colours, grid, mobile version',
            kk: 'Дизайн: қаріп, түс, тор, мобильді нұсқа',
          },
          {
            ru: 'Разработка: вёрстка, анимации, формы и интеграции',
            en: 'Development: layout, animation, forms and integrations',
            kk: 'Әзірлеу: вёрстка, анимация, нысандар мен интеграциялар',
          },
          {
            ru: 'Проверка: устройства, скорость, доступность',
            en: 'Testing: devices, speed, accessibility',
            kk: 'Тексеру: құрылғылар, жылдамдық, қолжетімділік',
          },
        ],
      },
      {
        heading: {
          ru: 'Средние цены в 2026 году',
          en: 'Average prices in 2026',
          kk: '2026 жылғы орташа бағалар',
        },
        paragraphs: [
          {
            ru: 'Ориентиры по рынку Казахстана такие: лендинг — от 100 000 до 250 000 ₸, сайт для бизнеса — от 250 000 до 600 000 ₸, интерфейс — от 150 000 до 400 000 ₸.',
            en: 'Across the Kazakhstan market the guides look like this: a landing page — from 100 000 to 250 000 ₸, a business website — from 250 000 to 600 000 ₸, an interface — from 150 000 to 400 000 ₸.',
            kk: 'Қазақстан нарығындағы бағдарлар: лендинг — 100 000–250 000 ₸, бизнес сайты — 250 000–600 000 ₸, интерфейс — 150 000–400 000 ₸.',
          },
          {
            ru: 'Цифровые решения вроде электронного журнала или каталога с личными кабинетами начинаются от 500 000 ₸. Поддержка сайта — в среднем от 30 000 ₸ в месяц.',
            en: 'Digital solutions such as an electronic journal or a catalogue with dashboards start from 500 000 ₸. Website support averages from 30 000 ₸ per month.',
            kk: 'Электрондық журнал немесе жеке кабинеті бар каталог сияқты цифрлық шешімдер 500 000 ₸ басталады. Сайтты қолдау орташа алғанда айына 30 000 ₸ бастап.',
          },
        ],
      },
      {
        heading: {
          ru: 'Почему точную цену не называют сразу',
          en: 'Why the exact price is not named at once',
          kk: 'Неге нақты баға бірден айтылмайды',
        },
        paragraphs: [
          {
            ru: 'Одна и та же «страница» может быть простым блоком с текстом или сложным каталогом с фильтрами. Пока не понятна задача, любая цифра — угадывание.',
            en: 'The same page can be a simple text block or a complex catalogue with filters. Until the task is clear, any number is a guess.',
            kk: 'Бір «бет» қарапайым мәтін блогы да, сүзгілері бар күрделі каталог та болуы мүмкін. Міндет түсінікті болмайынша, кез келген сан — болжам.',
          },
          {
            ru: 'Поэтому сначала я уточняю объём, а затем присылаю понятное предложение с этапами и сроками.',
            en: 'So I first clarify the scope and then send a clear offer with stages and timelines.',
            kk: 'Сондықтан алдымен көлемді нақтылап, кейін кезеңдері мен мерзімдері көрсетілген ұсыныс жіберемін.',
          },
        ],
      },
      {
        heading: {
          ru: 'Как сэкономить без потери качества',
          en: 'How to save without losing quality',
          kk: 'Сапаны жоғалтпай қалай үнемдеуге болады',
        },
        paragraphs: [
          {
            ru: 'Подготовьте тексты и материалы заранее. Так работа идёт быстрее, а бюджет не уходит на поиск информации.',
            en: 'Prepare copy and materials in advance. Work goes faster, and the budget does not go into searching for information.',
            kk: 'Мәтіндер мен материалдарды алдын ала дайындаңыз. Жұмыс тезірек жүреді, бюджет ақпарат іздеуге кетпейді.',
          },
          {
            ru: 'Начните с главного: если сайт нужен срочно, сначала запустите основную версию, а остальные разделы добавьте позже.',
            en: 'Start with what matters: if the website is urgent, launch the core version first and add other sections later.',
            kk: 'Ең маңыздысынан бастаңыз: сайт шұғыл болса, алдымен негізгі нұсқаны іске қосып, қалған бөлімдерді кейін қосыңыз.',
          },
        ],
      },
    ],
  },
  {
    slug: 'zachem-biznesu-sait',
    date: '2026-12-10',
    readingMinutes: 3,
    title: {
      ru: 'Зачем бизнесу сайт и что на нём должно быть',
      en: 'Why a business needs a website and what it should contain',
      kk: 'Бизнеске сайт не үшін керек және онда не болуы керек',
    },
    excerpt: {
      ru: 'Сайт как витрина 24/7: что показать клиенту и какие ошибки встречаются чаще всего.',
      en: 'A website as a 24/7 storefront: what to show customers and which mistakes happen most often.',
      kk: 'Тәулік бойы жұмыс істейтін витрина: клиентке нені көрсету керек және қандай қателер жиі кездеседі.',
    },
    sections: [
      {
        heading: {
          ru: 'Сайт — это витрина, которая работает круглосуточно',
          en: 'A website is a storefront that works around the clock',
          kk: 'Сайт — тәулік бойы жұмыс істейтін витрина',
        },
        paragraphs: [
          {
            ru: 'Клиент ищет вас в интернете до звонка. Если сайта нет, он видит только карточку на карте или чужой отзыв.',
            en: 'People search for you online before they call. Without a website, they see only a map listing or someone else\'s review.',
            kk: 'Клиент қоңырау шалмай тұрып интернеттен іздейді. Сайт болмаса, ол тек картадағы белгіні немесе біреудің пікірін көреді.',
          },
          {
            ru: 'Хороший сайт отвечает на три вопроса: кто вы, что предлагаете и как с вами связаться.',
            en: 'A good website answers three questions: who you are, what you offer and how to reach you.',
            kk: 'Жақсы сайт үш сұраққа жауап береді: сіз кімсіз, нені ұсынасыз және сізбен қалай байланысуға болады.',
          },
        ],
      },
      {
        heading: {
          ru: 'Что должно быть на сайте',
          en: 'What the website should have',
          kk: 'Сайтта не болуы керек',
        },
        paragraphs: [
          {
            ru: 'Этого достаточно, чтобы клиент решился написать или позвонить. Всё остальное — вторично.',
            en: 'That is enough for a customer to decide to write or call. Everything else comes next.',
            kk: 'Клиенттің хабарласуына немесе қоңырау шалуына осы жеткілікті. Қалғаны кейін.',
          },
        ],
        list: [
          {
            ru: 'Понятное описание услуг и цен или ориентиров',
            en: 'A clear description of services and prices or price ranges',
            kk: 'Қызметтердің айқын сипаттамасы және баға немесе бағдар',
          },
          {
            ru: 'Примеры работ или фото',
            en: 'Examples of work or photos',
            kk: 'Жұмыс үлгілері немесе фотосуреттер',
          },
          {
            ru: 'Контакты и быстрая связь: Telegram, WhatsApp, телефон',
            en: 'Contacts and quick messaging: Telegram, WhatsApp, phone',
            kk: 'Байланыс және жылдам хабарласу: Telegram, WhatsApp, телефон',
          },
          {
            ru: 'Адрес и часы работы, если есть офис',
            en: 'Address and opening hours if you have an office',
            kk: 'Кеңсе болса, мекенжай мен жұмыс уақыты',
          },
        ],
      },
      {
        heading: {
          ru: 'Частые ошибки',
          en: 'Common mistakes',
          kk: 'Жиі кездесетін қателер',
        },
        paragraphs: [],
        list: [
          {
            ru: 'Сайт не адаптирован под телефон, а большинство открывает его с телефона',
            en: 'The website is not mobile-friendly, and most people open it on a phone',
            kk: 'Сайт телефонға бейімделмеген, ал көпшілік оны телефоннан ашады',
          },
          {
            ru: 'Много текста о себе и мало о пользе для клиента',
            en: 'Too much text about the company and little about the benefit for the customer',
            kk: 'Өзі туралы мәтін көп, клиентке пайдасы туралы аз',
          },
          {
            ru: 'Связаться можно только через форму, которая не работает',
            en: 'The only way to get in touch is a form that does not work',
            kk: 'Тек жұмыс істемейтін нысан арқылы байланысуға болады',
          },
        ],
      },
      {
        heading: {
          ru: 'С чего начать',
          en: 'Where to start',
          kk: 'Неден бастау керек',
        },
        paragraphs: [
          {
            ru: 'Опишите в двух-трёх предложениях, что вы делаете и для кого. Затем посмотрите, какие вопросы чаще всего задают клиенты — это и есть будущая структура сайта.',
            en: 'Describe in two or three sentences what you do and for whom. Then look at the questions customers ask most often — that is the future structure of your website.',
            kk: 'Екі-үш сөйлеммен нені және кім үшін жасайтыныңызды сипаттаңыз. Сосын клиенттер жиі қоятын сұрақтарды қараңыз — бұл сайттың болашақ құрылымы.',
          },
          {
            ru: 'Если нужен сайт, но не знаете, с чего начать, напишите мне. Отвечу и подскажу первый шаг.',
            en: 'If you need a website but do not know where to start, message me. I will reply and suggest the first step.',
            kk: 'Сайт керек, бірақ неден бастарыңызды білмесеңіз, маған жазыңыз. Жауап беріп, алғашқы қадамды ұсынамын.',
          },
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string | undefined): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatBlogDate(date: string, locale: Locale): string {
  const intlLocale = locale === 'ru' ? 'ru-RU' : locale === 'kk' ? 'kk-KZ' : 'en-US';
  try {
    return new Intl.DateTimeFormat(intlLocale, { day: 'numeric', month: 'long', year: 'numeric' }).format(
      new Date(`${date}T00:00:00`),
    );
  } catch {
    return date;
  }
}
