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
  name: string
  initials: string
  role: string
  tagline: string
  location: string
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

export const resume: Resume = {
  name: 'Александр Козюков',
  initials: 'AK',
  role: 'Middle frontend-разработчик',
  tagline: 'Разрабатываю веб-приложения на Vue, Nuxt и TypeScript',
  location: 'Москва, Россия',
  availability: 'Открыт к предложениям',
  workPreference:
    'Удаленный, гибридный или офисный формат · Полная или частичная занятость, проектная деятельность',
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
    { label: 'Telegram', url: 'https://t.me/alex_kozyukov', icon: 'telegram' },
  ],
  siteLanguages: [{ code: 'ru', label: 'Русский', url: '/frontend', current: true }],
  summary:
    'Frontend-разработчик с опытом работы на Vue 3, Nuxt 3/4 и TypeScript. В QSOFT разрабатывал e-commerce проекты KIA, «Москвич» и Би-Би, а также клиентскую часть сайта компании. В личном проекте ResumAI создал frontend и backend сервиса анализа резюме: от загрузки, обработки файлов до фонового анализа с помощью ИИ, приобретения токенов.',
  details: [
    { label: 'Полное имя', value: 'Козюков Александр Вячеславович' },
    { label: 'Дата рождения', value: '14 Июня 2005' },
    { label: 'Пол', value: 'Мужской' },
    { label: 'Гражданство', value: 'Россия' },
    { label: 'Желаемая зарплата', value: '150 000 руб' },
    { label: 'Вид занятости', value: 'Полная, частичная или проектная занятость' },
    { label: 'Формат работы', value: 'Удаленный, офисный, гибридный' },
    { label: 'Часовой пояс', value: 'UTC+3 | MSK' },
  ],
  highlights: [
    { value: '1,5', label: 'Года коммерческой разработки', detail: '' },
    { value: '5', label: 'Одновременных коммерческих проектов', detail: '' },
  ],
  experience: [
    {
      id: 'qsoft',
      role: 'Frontend-разработчик',
      company: 'QSOFT',
      logo: { src: '/images/qsoft_logo.svg', alt: 'QSOFT логотип' },
      period: 'Декабрь 2024 — Март 2026',
      location: 'Москва, Россия',
      type: 'Полная занятость',
      description:
        'Разрабатывал и поддерживал веб-приложения на Vue 3 Composition API, Nuxt 3, TypeScript и Pinia. Работал над e-commerce проектами KIA, «Москвич» и Би-Би, а также над клиентской частью сайта QSOFT.',
      achievements: [
        'Одновременно вёл задачи в пяти коммерческих проектах.',
        'С нуля разработал frontend-архитектуру нового сайта «Москвич»: каталог и фильтры, конфигуратор, расчёт кредита и trade-in, запись на тест-драйв и карту дилеров.',
        'Полностью переработал страницы личного кабинета KIA; исправил множество различных визуальных и функциональных багов',
        'Исправил все ошибки, необходимые для релиза, и доработал страницу поиск запчастей и выбор магазина с картой.',
        'С нуля разработал клиентскую часть сайта QSOFT по новому дизайну и добавил анимации.',
      ],
      responsibilities: [
        'Разрабатывал кроссбраузерные, семантические и доступные интерфейсы по макетам Figma на HTML, CSS/SCSS и Tailwind.',
        'Интегрировал API и сторонние библиотеки, проводил код-ревью и рефакторинг, вёл frontend-документацию, участвовал в планировании и приоритизации задач.',
        'Писал unit-тесты на Vitest и занимался SEO-оптимизацией.',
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
          alt: 'Переработал интерфейс личного кабинета, обновил главную страницу и добавил истории на сайт',
          caption:
            'Переработал интерфейс личного кабинета, обновил главную страницу и добавил истории на сайт',
        },
        {
          type: 'image',
          src: '/images/projects/kia_2.png',
          alt: 'Переделал страницу просмотра имеющихся автомобилей',
          caption: 'Переделал страницу просмотра имеющихся автомобилей',
        },
        {
          type: 'image',
          src: '/images/projects/kia_3.png',
          alt: 'Обновил страницу списка заказов и страницы с деталями заказа',
          caption: 'Обновил страницу списка заказов и страницы с деталями заказа',
        },
        {
          type: 'image',
          src: '/images/projects/kia_4.png',
          alt: 'Обновил дизайн страницы дилеров ЛК',
          caption: 'Обновил дизайн страницы дилеров ЛК',
        },
        {
          type: 'image',
          src: '/images/projects/kia_5.png',
          alt: 'Разработал быстрый и подробный расчёт автокредита',
          caption: 'Разработал быстрый и подробный расчёт автокредита',
        },
        {
          type: 'image',
          src: '/images/projects/kia_6.png',
          alt: 'Упростил страницу онлайн-записи на сервис',
          caption: 'Упростил страницу онлайн-записи на сервис',
        },
        {
          type: 'image',
          src: '/images/projects/kia_7.png',
          alt: 'Сверстал и обновил дизайн более 10 лендинг-страниц',
          caption: 'Сверстал и обновил дизайн более 10 лендинг-страниц',
        },
      ],
      description:
        'Автомобильный сайт с каталогом автомобилей, конфигураторами моделей, ценами, специальными предложениями и сервисами для поиска и взаимодействия с дилерами.',
      role: 'Frontend-разработчик · QSOFT',
      problem:
        'Требовался полный редизайн сайта, улучшение логики ключевых страниц и UI Kit, а также дальнейшая техническая поддержка и исправление ошибок.',
      contribution:
        'Исправлял визуальные дефекты и ошибки бизнес-логики, адаптировал новые лендинги, переработал UI-kit интерактивных компонентов и обновил страницы личного кабинета и раздела записи на сервис.',
      outcome:
        'Переработаны страницы личного кабинета, UI-kit и пользовательские сценарии — от выбора дилера до записи на сервис.',
      technologies: ['Vue', 'JavaScript', 'Pinia', 'CSS', 'SCSS', 'Figma', 'GitLab', 'HTML', 'SEO'],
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
        },
        {
          type: 'video',
          src: '/images/projects/moskvich_2.mp4',
          caption:
            'Реализовал вкладки записи на тест-драйв, конфигуратора, трейд-ин и кредитного калькулятора с сохранением состояния',
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_3.png',
          alt: 'Разработал каталог с сортировкой и фильтрами автомобилей',
          caption: 'Разработал каталог с сортировкой и фильтрами автомобилей',
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_4.png',
          alt: 'Разработал каталог с сортировкой и фильтрами автомобилей',
          caption: 'Разработал каталог с сортировкой и фильтрами автомобилей',
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_5.png',
          alt: 'Создал страницу автомобиля с 360°-обзором экстерьера и панорамой салона',
          caption: 'Создал страницу автомобиля с 360°-обзором экстерьера и панорамой салона',
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_6.png',
          alt: 'Добавил карту дилеров через API Яндекс Карт',
          caption: 'Добавил карту дилеров через API Яндекс Карт',
        },
        {
          type: 'video',
          src: '/images/projects/moskvich_7.mp4',
          caption: 'Разработал функционал пошагового конфигуратора с сохранением состояния',
        },
        {
          type: 'video',
          src: '/images/projects/moskvich_8.mp4',
          caption: 'С нуля реализовал пошаговый расчёт автокредита',
        },
        {
          type: 'image',
          src: '/images/projects/moskvich_9.png',
          alt: 'Разработал все остальные страницы веб-сайта: более 10 лендингов с анимациями и все функциональные страницы',
          caption:
            'Разработал все остальные страницы веб-сайта: более 10 лендингов с анимациями и все функциональные страницы',
        },
      ],
      description:
        'Официальный сайт бренда «Москвич» с каталогом автомобилей, конфигуратор, трейд-ин, запись на тест-драйв и кредитный калькулятор',
      role: 'Frontend-разработчик · QSOFT',
      problem:
        'Требовалось разработать новый сайт с обновленным дизайном под новую линейку моделей "Москвич"',
      contribution:
        'С нуля разработал frontend-архитектуру сайта и UI-компоненты, сверстал лендинги, реализовал каталог, фильтры и сортировку. Разработал логику записи на тест-драйв, расчёта trade-in и кредита, конфигуратора, а также интегрировал API Яндекс Карт для поиска дилеров.',
      outcome:
        'Реализована клиентская часть сайта с каталогом, конфигуратором, trade-in, записью на тест-драйв, кредитным калькулятором и картой дилеров.',
      technologies: [
        'Nuxt 3',
        'Vue',
        'TypeScript',
        'Pinia',
        'CSS',
        'Tailwind',
        'Shadcn UI',
        'Figma',
        'GitLab',
        'Zod',
        'HTML',
        'SEO',
      ],
      liveUrl: 'https://moskvich-m.ru',
      sourceUrl: null,
    },
    {
      id: 'bibi',
      name: 'БИ-БИ',
      category: 'E-commerce',
      image: {
        src: '/images/projects/bibi.png',
        alt: 'БИ-БИ',
      },
      media: [
        {
          type: 'image',
          src: '/images/projects/bibi_1.png',
          alt: 'Разработал поиск по VIN, артикулу, названию и категории',
          caption: 'Разработал поиск по VIN, артикулу, названию и категории',
        },
        {
          type: 'image',
          src: '/images/projects/bibi_2.png',
          alt: 'Реализовал удобный поиск необходимой детали с помощью наглядной схемы',
          caption: 'Реализовал удобный поиск необходимой детали с помощью наглядной схемы',
        },
        {
          type: 'image',
          src: '/images/projects/bibi_3.png',
          alt: 'Обновил и улучшил модальное окно выбора города и магазина/ПВЗ с помощью карты или списка',
          caption:
            'Обновил и улучшил модальное окно выбора города и магазина/ПВЗ с помощью карты или списка',
        },
        {
          type: 'image',
          src: '/images/projects/bibi_4.png',
          alt: 'Исправил множество других мелких визуальных и функциональных багов',
          caption: 'Исправил множество других мелких визуальных и функциональных багов',
        },
      ],
      description:
        'Интернет-магазин автомобильных товаров и запчастей БИ-БИ с каталогом автозапчастей для отечественных и иностранных автомобилей, маслами, шинами, дисками, автоаксессуарами, инструментами и автохимией, а также сервисами подбора товаров по автомобилю и VIN.',
      role: 'Frontend-разработчик · QSOFT',
      problem:
        'Разработать новую версию сайта с новым дизайном и улучшенным функционалом для привлечения новых клиентов и улучшения пользовательского опыта',
      contribution:
        'Подключился к проекту на середине разработки. Доработал поиск по артикулу, коду, категории и VIN, создал клиентскую часть схемы подбора запчастей и сверстал окно выбора города и магазина с API Яндекс Карт.',
      outcome:
        'Доработаны поиск запчастей по нескольким параметрам и подбор по схеме; добавлен выбор магазина на карте или в списке, исправлены предрелизные ошибки.',
      technologies: [
        'Nuxt 3',
        'Vue',
        'TypeScript',
        'Pinia',
        'CSS',
        'SCSS',
        'PrimeVue',
        'Zod',
        'GitLab',
        'HTML',
        'Figma',
        'SEO',
      ],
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
          alt: 'Сверстал лендинг-страницу с описанием сервиса',
          caption: 'Сверстал лендинг-страницу с описанием сервиса',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_2.png',
          alt: 'Создал юридические страницы с навигацией на Nuxt Content',
          caption: 'Создал юридические страницы с навигацией на Nuxt Content',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_3.png',
          alt: 'Добавил регистрацию и авторизацию по почте и через социальные сети с Better Auth',
          caption:
            'Добавил регистрацию и авторизацию по почте и через социальные сети с Better Auth',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_4.png',
          alt: 'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
          caption:
            'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_5.png',
          alt: 'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
          caption:
            'Разработал интерфейс дашборда для анализа резюме: создание проектов, добавление текста вакансии, загрузка и управление файлами, результаты обработанных файлов, обработка ошибок',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_6.png',
          alt: 'Добавил уведомления о завершении анализа резюме',
          caption: 'Добавил уведомления о завершении анализа резюме',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_7.png',
          alt: 'Добавил редактирование данных профиля, способов входа и удаление аккаунта',
          caption: 'Добавил редактирование данных профиля, способов входа и удаление аккаунта',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_8.png',
          alt: 'Сверстал страницу покупки токенов и интегрировал Stripe для совершения транзакций',
          caption:
            'Сверстал страницу покупки токенов и интегрировал Stripe для совершения транзакций',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_9.png',
          alt: 'Добавил возможность сброса пароля для восстановления доступа к аккаунту',
          caption: 'Добавил возможность сброса пароля для восстановления доступа к аккаунту',
        },
      ],
      liveUrl: 'https://resumai-hr.vercel.app/',
      sourceUrl: 'https://github.com/Sanwed/resumai',
      description:
        'Личный проект. Веб-приложение ResumAI для рекрутеров и соискателей: создание проектов по вакансиям, загрузка и управление резюме, автоматический анализ кандидатов с помощью ИИ и экспорт результатов в PDF или CSV. Сервис также включает управление аккаунтом и тарифами с оплатой через Stripe.',
      role: 'Fullstack-разработчик',
      problem:
        'Нужно было упростить проверку резюме на соответствие вакансии и организовать обработку файлов, длительный AI-анализ и учёт платных операций.',
      contribution:
        'С нуля разработал клиентскую и серверную части. Спроектировал модели пользователей, проектов, файлов и результатов анализа в Prisma с PostgreSQL. Создал серверные API для проектов, загрузки файлов, анализа, уведомлений и оплаты; подключил авторизацию через Better Auth. Настроил фоновые задачи в Inngest: извлечение текста из PDF и DOCX, анализ через Claude API с Vercel AI SDK и передачу прогресса в реальном времени. Интегрировал Stripe для покупки токенов и добавил экспорт результатов.',
      outcome:
        'Реализован полный сценарий анализа: от создания проекта и загрузки резюме до фоновой обработки, отображения прогресса и просмотра или экспорта результата. Добавлены аккаунты, уведомления и покупка токенов.',
      technologies: [
        'Nuxt 4',
        'Vue',
        'TypeScript',
        'Tailwind',
        'Prisma ORM',
        'Nuxt UI',
        'Zod',
        'Stripe',
        'Inngest',
        'AI SDK',
        'Claude API',
        'Better Auth',
        'PostgreSQL',
        'Vercel Blob',
        'REST API',
        'Git',
        'CSS',
        'HTML',
        'Figma',
        'SEO',
      ],
    },
  ],
  skills: [
    {
      title: 'Frontend-разработка',
      description: 'Основной стек и экосистема Vue для разработки веб-приложений.',
      items: [
        'Nuxt 3',
        'Nuxt 4',
        'Vue',
        'Pinia',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Vue Router',
        'VueUse',
        'Swiper',
      ],
    },
    {
      title: 'Интерфейсы и взаимодействие',
      description:
        'Создание адаптивных, семантически корректных и доступных интерфейсов на основе макетов Figma.',
      items: [
        'HTML',
        'CSS',
        'SCSS',
        'Figma',
        'Tailwind',
        'PrimeVue',
        'Shadcn UI',
        'Nuxt UI',
        'БЭМ',
        'Responsive design',
        'Accessibility',
      ],
    },
    {
      title: 'Fullstack и интеграции',
      description: 'Backend, работа с данными, фоновыми задачами, авторизацией и внешними API.',
      items: [
        'Prisma ORM',
        'PostgreSQL',
        'Zod',
        'Better Auth',
        'Inngest',
        'AI SDK',
        'Claude API',
        'Stripe',
        'Vercel Blob',
        'REST API',
        'Яндекс карты API',
      ],
    },
    {
      title: 'Качество кода',
      description: 'Контроль версий, тестирование, сборка и командная разработка.',
      items: ['Git', 'GitLab', 'Webpack', 'Vite', 'Vitest', 'Code review', 'SEO'],
    },
  ],
  education: [
    {
      title: 'Среднее специальное',
      organization: 'ОГБПОУ ДТК',
      period: '2026',
      description: '09.02.07 Информационные системы и программирование',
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
      title: 'Frontend-разработчик',
      organization: 'HTML Academy',
      period: '2023',
      description: 'Курс по frontend-разработке: HTML, CSS, JavaScript, сборщики и Git.',
    },
    {
      title: 'Frontend-разработка на React',
      organization: 'Нетология',
      period: '2025',
      description: 'Проектирование и разработка SPA на React.',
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
      responsibilities: [],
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
