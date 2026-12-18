export interface Experience {
  id: string
  role: string
  company: string
  logo?: { src: string; alt: string }
  period: string
  location: string
  type: string
  current?: boolean
  description: string
  achievements: string[]
  responsibilities: string[]
  technologies: string[]
}

export type ProjectMedia = {
  src: string
  caption: string
  placeholder?: boolean
} & (
  | { type: 'image'; alt: string }
  | {
      type: 'video'
      poster?: string
      captions?: { src: string; language: string; label: string }
    }
)

export interface Project {
  id: string
  name: string
  category: string
  image?: { src: string; alt: string }
  media: ProjectMedia[]
  description: string
  role: string
  problem: string
  contribution: string
  outcome?: string
  technologies: string[]
  liveUrl: string | null
  sourceUrl: string | null
  skillEvidence?: Record<string, string>
}

export interface Credential {
  title: string
  organization: string
  period: string
  description: string
  url?: string
  sample?: boolean
}

export interface Resume {
  isTemplate: boolean
  name: string
  initials: string
  role: string
  tagline: string
  location: string
  timezone: string
  availability: string
  workPreference: string
  email: string
  phone: { label: string; number: string | null; preferred?: boolean }
  photo: { src: string; alt: string; objectPosition: string }
  links: { label: string; url: string | null; icon: 'github' | 'linkedin' | 'telegram' | 'globe' }[]
  siteLanguages: { code: string; label: string; url: string | null; current?: boolean }[]
  summary: string
  details?: { label: string; value: string }[]
  highlights: { value: string; label: string; detail: string }[]
  experience: Experience[]
  projects: Project[]
  skills: { title: string; description: string; items: string[] }[]
  education: Credential[]
  certifications: Credential[]
  teaching: (Experience & { focus: { title: string; description: string }[] })[]
  languages: { name: string; proficiency: string }[]
}

// Imported from the supplied resume PDF. Bracketed values, empty URLs, and media
// marked as placeholders still need information that the PDF did not provide.
export const resume: Resume = {
  isTemplate: true,
  name: 'Александр Козюков',
  initials: 'AK',
  role: 'Middle Frontend Разработчик',
  tagline: 'Я проектирую и разрабатываю проекты на Vue, Nuxt и TypeScript',
  location: 'Москва, Россия',
  timezone: '[Time zone]',
  availability: 'Открыт к предложениям',
  workPreference: 'Remote · Full-time, part-time, or project work',
  email: 'kozyuckov.alex@gmail.com',
  phone: { label: '+7 (965) 696-90-66', number: '+79656969066', preferred: true },
  photo: {
    src: '/images/avatar.png',
    alt: 'Фото Александра Козюкова',
    objectPosition: 'center 30%',
  },
  links: [
    { label: 'GitHub', url: 'https://github.com/Sanwed/', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sanwed', icon: 'linkedin' },
    { label: 'Telegram', url: 'https://t.me/alex__kozyukov', icon: 'telegram' },
  ],
  // Site navigation is independent of the spoken languages listed in the PDF.
  siteLanguages: [
    { code: 'рус', label: 'Русский', url: '/frontend', current: true },
    { code: 'eng', label: 'English', url: null },
  ],
  summary:
    'Я Middle Frontend разработчик, имеющий 1.5 года опыта в коммерческой разработке. Основной стек — Vue 3, Nuxt 3-4 и TypeScript. <br><br> В QSOFT я работаю над сложными веб-приложениями для крупных клиентов: KIA, Би-Би, Teamly. Больше всего я работал в сфере Ecommerce. <br><br> Умею быстро адаптироваться к разным архитектурам проектов, расставлять приоритеты и эффективно взаимодействовать с дизайнерами и backend-разработчиками.',
  details: [
    { label: 'Полное имя', value: 'Козюков Александр Вячеславович' },
    { label: 'Дата рождения', value: '14 Июня 2005' },
    { label: 'Пол', value: 'Мужской' },
    { label: 'Гражданство', value: 'Россия' },
    { label: 'Желаемая зарплата', value: '150 000 руб' },
    { label: 'Вид занятости', value: 'Fulltime, part-time, or project/contract' },
    { label: 'Формат работы', value: 'Удаленный, офисный, гибридный' },
    { label: 'Часовой пояс', value: 'UTC+3 | MSK' },
  ],
  highlights: [
    { value: '1.5', label: 'Лет в коммерческой разработке', detail: '' },
    { value: '5', label: 'Одновременных коммерческих проектов', detail: '' },
  ],
  experience: [
    {
      id: 'qsoft',
      role: 'Frontend разработчик',
      company: 'QSOFT',
      logo: { src: '/images/qsoft_logo.svg', alt: 'QSOFT логотип' },
      period: 'Декабрь 2024 — Март 2026',
      location: 'Москва, Россия',
      type: 'Полная занятость',
      description:
        'Разработка и поддержка высоконагруженных веб-приложений с использованием Vue 3 Composition API, Nuxt 3, TypeScript и Pinia. Участие в проектах крупных заказчиков, включая KIA, Би-Би, Teamly, корпоративный интранет-портал СберТех, а также автомобильный маркетплейс под NDA.',
      achievements: [
        'Одновременно разрабатывал 5 коммерческих проектов, успешно завершая все поставленные задачи.',
        'Разработал Frontend архитектуру автомобильного маркетплейса с нуля до финальных релизов. Реализовал каталог, фильтры, расчёт кредита, Trade-in, конфигуратор, интеграции с backend и сторонними API. После запуска продолжил участвовать в развитии и поддержке проекта.',
        'Провел полный редизайн и оптимизацию всех страниц личного кабинета KIA, улучшив удобство использования и доступность интерфейса.',
        'Устранил все баги Би-Би, выявленные перед релизом, а также улучшил взаимодействие с пользовательским интерфейсом и административной панелью.',
        'Разработал с нуля клиентскую часть нового сайта компании QSOFT (по новому дизайну, включая различные анимации), способствуя привлечению новых клиентов.',
      ],
      responsibilities: [
        'Создаю кроссбраузерные, семантически корректные и доступные интерфейсы по макетам Figma с использованием HTML5, CSS3, SCSS, Tailwind',
        'Провожу код-ревью и рефакторинг для повышения производительности и масштабируемости приложений. Интегрирую API и сторонние библиотеки, веду frontend-документацию, участвую в планировании и приоритизации задач.',
        'Пишу unit-тесты на Vitest, а также занимаюсь SEO-оптимизацией.',
      ],
      technologies: [
        'Vue 3',
        'Nuxt 3',
        'TypeScript',
        'Pinia',
        'Tailwind',
        'Vitest',
        'GitLab',
        'HTML',
        'CSS',
        'SCSS',
        'JavaScript',
      ],
    },
  ],
  projects: [
    {
      id: 'kia-marketplace',
      name: 'KIA автомаркетплейс',
      category: 'E-commerce',
      image: {
        src: '/images/projects/kia.png',
        alt: 'KIA',
      },
      media: [
        {
          type: 'image',
          src: '/images/projects/kia_1.png',
          alt: 'Полностью переработал UI и дизайн ЛК, обновил главная страница, добавил "истории" на сайт',
          caption:
            'Полностью переработал дизайн ЛК, обновил главная страница, добавил "истории" на сайт',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_2.png',
          alt: 'Переделал страницу просмотра имеющихся автомобилей',
          caption: 'Переделал страницу просмотра имеющихся автомобилей',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_3.png',
          alt: 'Улучшил дизайн страницы разводящей и детальных страниц заказов',
          caption: 'Улучшил дизайн страницы разводящей и детальных страниц заказов',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_4.png',
          alt: 'Обновил дизайн страницы дилеров ЛК',
          caption: 'Обновил дизайн страницы дилеров ЛК',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_5.png',
          alt: 'Разработал быстрый и продвинутый расчет автокредита',
          caption: 'Разработал быстрый и продвинутый расчет автокредита',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_6.png',
          alt: 'Улучшил дизайн и сделал проще и удобнее страницу Онлайн-запись на сервис',
          caption: 'Улучшил дизайн и сделал проще и удобнее страницу Онлайн-запись на сервис',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_7.png',
          alt: 'Сверстал и обновил дизайн более 10 лендинг-страниц',
          caption: 'Сверстал и обновил дизайн более 10 лендинг-страниц',
          placeholder: true,
        },
      ],
      description:
        'Автомобильный сайт с каталогом автомобилей, конфигураторами моделей, ценами, специальными предложениями и сервисами для поиска и взаимодействия с дилерами.',
      role: 'Frontend разработчик | QSOFT',
      problem:
        'Требовался полный редизайн сайта, улучшение логики ключевых страниц и UI Kit, а также дальнейшая техническая поддержка и исправление ошибок.',
      contribution:
        'Устранил многочисленные проблемы, с которыми сталкивались пользователи, включая визуальные дефекты и ошибки бизнес-логики. Разрабатывал адаптивную верстку новых лендингов, переработал UI-kit интерактивных компонентов, полностью обновил все страницы Личного кабинета, а также улучшил функциональность и дизайн раздела Запись на сервис.',
      technologies: ['Vue', 'JavaScript', 'Pinia', 'SCSS', 'Figma', 'GitLab', 'HTML'],
      liveUrl: 'https://www.kia.ru/',
      sourceUrl: null,
    },
    {
      id: 'moskvich',
      name: 'Москвич автомаркетплейс',
      category: 'E-commerce',
      image: {
        src: '/images/projects/moskvich.png',
        alt: 'Moskvich',
      },
      media: [
        {
          type: 'video',
          src: '/images/projects/moskvich_1.mp4',
          caption: 'Реализовал продуктовые анимированные страницы моделей',
          placeholder: true,
        },
        {
          type: 'video',
          src: '/images/projects/moskvich_2.mp4',
          caption:
            'Реализовал сложный функционал вкладок с функционалом тест-драйва, конфигуратора, трейд-ин и кредитного калькулятора с сохранением состояния',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_3.png',
          alt: 'Разработал каталог с сортировкой и фильтрами автомобилей',
          caption: 'Разработал каталог с сортировкой и фильтрами автомобилей',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_4.png',
          alt: 'Разработал каталог с сортировкой и фильтрами автомобилей',
          caption: 'Разработал каталог с сортировкой и фильтрами автомобилей',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_5.png',
          alt: 'Создал детальную страницу автомобиля с просмотром 360 экстерьера и панорамой интерьера',
          caption:
            'Создал детальную страницу автомобиля с просмотром 360 экстерьера и панорамой интерьера',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_6.png',
          alt: 'Добавил карту дилеров с помощью API Яндекс карт',
          caption: 'Добавил карту дилеров с помощью API Яндекс карт',
          placeholder: true,
        },
        {
          type: 'video',
          src: '/images/projects/moskvich_7.mp4',
          caption: 'Разработал функционал пошагового конфигуратора с сохранением состояния',
          placeholder: true,
        },
        {
          type: 'video',
          src: '/images/projects/moskvich_8.mp4',
          caption: 'С нуля создал функционал пошагового расчета автокредита',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_9.png',
          alt: 'Разработал все остальные страницы веб-сайта: более 10 лендингов с анимациями и все функциональные страницы',
          caption:
            'Разработал все остальные страницы веб-сайта: более 10 лендингов с анимациями и все функциональные страницы',
          placeholder: true,
        },
      ],
      description:
        'Официальный сайт бренда «Москвич» с каталогом автомобилей, конфигуратор, трейд-ин, запись на тест-драйв и кредитный калькулятор',
      role: 'Frontend разработчик | QSOFT',
      problem:
        'Требовалось разработать новый сайт с обновленным дизайном под новую линейку моделей "Москвич"',
      contribution:
        'С нуля разработал frontend-архитектуру веб-сайта, создал все UI-компоненты, сверстал все лендинг-страницы, реализовал каталог и работу фильтров и сортировки, проработал и реализовал бизнез логику функциональных компонентов: Запись на тест-драйв, расчет трейд-ина, конфигуратор, расчет автокредита, внедрил API Яндекс карт для работы с дилерами по всей России',
      technologies: [
        'Nuxt 3',
        'Vue',
        'TypeScript',
        'Pinia',
        'Tailwind',
        'Shadcn UI',
        'Figma',
        'GitLab',
        'Zod',
      ],
      liveUrl: 'https://moskvich-m.ru',
      sourceUrl: null,
    },
    {
      id: 'bibi',
      name: 'БИ-БИ',
      category: 'Ecommerce',
      image: {
        src: '/images/projects/bibi.png',
        alt: 'БИ-БИ',
      },
      media: [
        {
          type: 'image',
          src: '/images/projects/bibi_1.png',
          alt: 'Разработал удобную систему поиска по разным параметрам: vin-номер, артикул, название, категория',
          caption:
            'Разработал удобную систему поиска по разным параметрам: vin-номер, артикул, название, категория',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/bibi_2.png',
          alt: 'Реализовал удобный поиск необходимой детали с помощью наглядной схемы',
          caption: 'Реализовал удобный поиск необходимой детали с помощью наглядной схемы',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/bibi_3.png',
          alt: 'Обновил и улучшил модальное окно выбора города и магазина/ПВЗ с помощью карты или списка',
          caption:
            'Обновил и улучшил модальное окно выбора города и магазина/ПВЗ с помощью карты или списка',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/bibi_4.png',
          alt: 'Исправил множество других мелких визуальных и функциональных багов',
          caption: 'Исправил множество других мелких визуальных и функциональных багов',
          placeholder: true,
        },
      ],
      description:
        'Интернет-магазин автомобильных товаров и запчастей БИ-БИ с каталогом автозапчастей для отечественных и иностранных автомобилей, маслами, шинами, дисками, автоаксессуарами, инструментами и автохимией, а также сервисами подбора товаров по автомобилю и VIN.',
      role: 'Frontend разработчик | QSOFT',
      problem:
        'Разработать новую версию сайта с новым дизайном и улучшенным функционалом для привлечения новых клиентов и улучшения пользовательского опыта',
      contribution:
        'Подключился к проекту на середине его реализации. Доработал умную систему поиска по артикулу, коду, категории, вин-номеру и прочим параметрам. Разработал клиентскую часть схемы для более удобного и легкого поиска запчастей, сверстал модальное окно выбора города и магазина с использованием API Яндекс карт',
      technologies: ['Nuxt 3', 'Vue', 'TypeScript', 'Pinia', 'SCSS', 'PrimeVue', 'Zod'],
      liveUrl: 'https://bi-bi.ru/',
      sourceUrl: null,
    },
    {
      id: 'resumai',
      name: 'ResumAI',
      category: 'AI SaaS',
      image: {
        src: '/images/projects/resumai.png',
        alt: 'ResumAI',
      },
      media: [
        {
          type: 'image',
          src: '/images/projects/resumai_1.png',
          alt: 'Сверстал лендинг страницу, описывающую работу сайта и привлекающую новых клиентов',
          caption:
            'Сверстал лендинг страницу, описывающую работу сайта и привлекающую новых клиентов',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_2.png',
          alt: 'Создал все необходимые юридические страницы с удобной навигацией с помощью nuxt/content модуля',
          caption:
            'Создал все необходимые юридические страницы с удобной навигацией с помощью nuxt/content модуля',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_3.png',
          alt: 'Добавил форму регистрации/авторизации разными методами (почти, соц-сети) с помощью BetterAuth',
          caption:
            'Добавил форму регистрации/авторизации разными методами (почта, соц-сети) с помощью BetterAuth',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_4.png',
          alt: 'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
          caption:
            'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_5.png',
          alt: 'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
          caption:
            'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_6.png',
          alt: 'Добавил систему уведомлений при получение результатов анализов',
          caption: 'Добавил систему уведомлений при получение результатов анализов',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_7.png',
          alt: 'Реализовал возможность редактировать имя, почту, аватар аккаунта, а также способы входа и удаление аккаунта',
          caption:
            'Реализовал возможность редактировать имя, почту, аватар аккаунта, а также способы входа и удаление аккаунта',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_8.png',
          alt: 'Сверстал страницу покупки токенов и интегрировал Stripe для совершения транзакций',
          caption:
            'Сверстал страницу покупки токенов и интегрировал Stripe для совершения транзакций',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/resumai_9.png',
          alt: 'Добавил возможность сброса пароля для восстановления доступа к аккаунту',
          caption: 'Добавил возможность сброса пароля для восстановления доступа к аккаунту',
          placeholder: true,
        },
      ],
      liveUrl: 'https://resumai-hr.vercel.app/',
      sourceUrl: '',
      description:
        'Личный проект. Веб-приложение ResumAI для рекрутеров и соискателей: создание проектов по вакансиям, загрузка и управление резюме, автоматический анализ кандидатов с помощью ИИ и экспорт результатов в PDF или CSV. Сервис также включает управление аккаунтом и тарифами с оплатой через Stripe.',
      role: 'Fullstack разработчик',
      problem:
        'Разработать удобное и простое веб-приложение для быстрой проверки большого количества резюме под конкретную вакансию с помощью ИИ. Добавить систему токенов для совершения операций.',
      contribution:
        'С нуля создал frontend и backend структуры веб-приложения. Сверстал все страницы и разработал функциональные модули. Использовал Claude API в качестве ИИ-агента, добавил возможно отслеживать прогресс в формате реального времени и выполнение задач на фоне с помощью Inngest. Разработал многофункциональную регистрацию/авторизацию с помощью BetterAuth. Создал систему оповещений внутри приложения. Внедрил простую систему покупки токенов с помощью Stripe. Добавил светлую и темную тему сайта.',
      technologies: [
        'Nuxt 4',
        'Vue 3',
        'TypeScript',
        'Tailwind',
        'Prisma ORM',
        'Nuxt UI',
        'Zod',
        'Stripe',
        'Inngest',
        'AI SDK',
      ],
    },
  ],
  skills: [
    {
      title: 'Frontend engineering',
      description: 'Core stack: Vue 3 and Nuxt 3. Intermediate knowledge of React and Next.js.',
      items: [
        'JavaScript (ESNext)',
        'TypeScript',
        'Vue.js',
        'Nuxt',
        'React',
        'Next.js',
        'SSR',
        'SPA',
      ],
    },
    {
      title: 'Interface & interaction',
      description: 'Responsive, semantic, accessible interfaces built from Figma designs.',
      items: [
        'HTML & CSS',
        'CSS / Sass',
        'Tailwind',
        'BEM',
        'Shadcn',
        'PrimeVue',
        'Figma',
        'Responsive design',
        'Accessibility',
        'UI / UX',
      ],
    },
    {
      title: 'Quality & delivery',
      description: 'Code review, testing, build tooling, and production support.',
      items: [
        'Jest',
        'Git',
        'GitLab',
        'CI / CD',
        'Webpack',
        'Vite',
        'Code review',
        'Web performance',
        'SEO',
      ],
    },
    {
      title: 'Application architecture',
      description: 'State management, backend integration, and complex business logic.',
      items: ['Pinia', 'Vuex', 'REST APIs'],
    },
  ],
  education: [
    {
      title: 'Secondary education',
      organization: 'ОГБПОУ ДТК',
      period: '2026',
      description: '[Program / specialization]',
    },
    {
      title: 'Frontend Development with React',
      organization: 'Netology',
      period: '2025',
      description: 'Frontend developer training focused on React.',
    },
    {
      title: 'Frontend Developer Professional Program',
      organization: 'HTML Academy',
      period: '2023',
      description: 'Professional training in frontend development.',
    },
  ],
  certifications: [
    {
      title: 'EF SET English Certificate',
      organization: 'EF SET',
      period: '2024',
      description: 'English: B2 — Upper intermediate.',
    },
    {
      title: 'Frontend Developer Professional Program',
      organization: 'HTML Academy',
      period: '2023',
      description: 'Electronic certificate for the frontend developer program.',
    },
  ],
  teaching: [
    {
      id: 'html-academy',
      role: 'Frontend Development Teacher & Mentor',
      company: 'HTML Academy',
      period: 'November 2024 — Present',
      location: 'Saint Petersburg, Russia · Online',
      type: '[Employment type]',
      current: true,
      description:
        'Alongside commercial development, I mentor beginners in HTML, CSS, and JavaScript, helping them build maintainable code and complete their course projects.',
      achievements: [
        'Guided HTML and JavaScript students through project completion and successful final assessments.',
        'Delivered dozens of individual and group calls and code reviews.',
        'Helped students prepare for their final project presentations.',
      ],
      technologies: ['HTML & CSS', 'JavaScript', 'Code review'],
      focus: [
        {
          title: 'Mentoring & lessons',
          description:
            'Support beginner developers learning HTML, CSS, and JavaScript through individual and group calls.',
        },
        {
          title: 'Code review & feedback',
          description: 'Review assignments and explain how to write clean, maintainable code.',
        },
        {
          title: 'Student projects',
          description:
            'Assess final projects and help students prepare their work for the final presentation and successful completion.',
        },
      ],
    },
  ],
  languages: [
    { name: 'Русский', proficiency: 'Родной' },
    { name: 'English', proficiency: 'B2 — Upper intermediate' },
  ],
}
