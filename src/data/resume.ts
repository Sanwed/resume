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
  role: 'Middle Frontend-разработчик',
  tagline: 'Разрабатываю веб-приложения на Vue, Nuxt и TypeScript',
  location: 'Москва, Россия',
  availability: 'Открыт к предложениям',
  workPreference:
    'Удалённый, гибридный или офисный формат · Полная, частичная или проектная занятость',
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
    'Frontend-разработчик с опытом работы на Vue 3, Nuxt 3/4 и TypeScript. В QSOFT разрабатывал e-commerce-проекты KIA, «Москвич» и Би-Би, а также клиентскую часть сайта компании. В личном проекте ResumAI создал клиентскую и серверную части сервиса анализа резюме: от загрузки файлов и фонового анализа с помощью ИИ до покупки токенов.',
  details: [
    { label: 'Полное имя', value: 'Козюков Александр Вячеславович' },
    { label: 'Дата рождения', value: '14 июня 2005' },
    { label: 'Пол', value: 'Мужской' },
    { label: 'Гражданство', value: 'Россия' },
    { label: 'Желаемая зарплата', value: '150 000 ₽' },
    { label: 'Вид занятости', value: 'Полная, частичная или проектная занятость' },
    { label: 'Формат работы', value: 'Удалённый, офисный или гибридный' },
    { label: 'Часовой пояс', value: 'UTC+3 | MSK' },
  ],
  highlights: [
    { value: '1,5', label: 'Года коммерческой разработки', detail: '' },
    { value: '4', label: 'Одновременных коммерческих проектов', detail: '' },
  ],
  experience: [
    {
      id: 'qsoft',
      role: 'Frontend-разработчик',
      company: 'QSOFT',
      logo: { src: '/images/qsoft_logo.svg', alt: 'Логотип QSOFT' },
      period: 'Декабрь 2024 — Июнь 2026',
      location: 'Москва, Россия',
      type: 'Полная занятость',
      description:
        'Разрабатывал и поддерживал веб-приложения на Vue 3 Composition API, Nuxt 3, TypeScript и Pinia. Работал над e-commerce-проектами KIA, «Москвич» и Би-Би, а также над клиентской частью сайта QSOFT.',
      achievements: [
        'Одновременно вёл задачи в четырёх коммерческих проектах.',
        'С нуля разработал клиентскую архитектуру нового сайта «Москвич»: каталог и фильтры, конфигуратор, расчёт кредита и трейд-ин, запись на тест-драйв и карту дилеров.',
        'Переработал страницы личного кабинета KIA, исправив визуальные и функциональные ошибки.',
        'Устранил критические ошибки перед релизом, доработал поиск запчастей и сценарий выбора магазина на карте.',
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
        'Git',
        'GitLab',
        'HTML',
        'CSS',
        'SCSS',
        'JavaScript',
        'Webpack',
        'Vite',
        'Figma',
        'PrimeVue',
        'Shadcn',
        'Zod',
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
          alt: 'Обновил дизайн раздела дилеров в личном кабинете',
          caption: 'Обновил дизайн раздела дилеров в личном кабинете',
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
          alt: 'Сверстал и обновил дизайн более 10 лендингов',
          caption: 'Сверстал и обновил дизайн более 10 лендингов',
        },
      ],
      description:
        'Автомобильный сайт с каталогом моделей, ценами, специальными предложениями и сервисами для поиска автомобилей и взаимодействия с дилерами.',
      role: 'Frontend-разработчик · QSOFT',
      problem:
        'Требовались полный редизайн сайта, улучшение логики ключевых страниц и обновление UI-kit, а также дальнейшая техническая поддержка и исправление ошибок.',
      contribution:
        'Исправлял визуальные дефекты и ошибки бизнес-логики, адаптировал новые лендинги, переработал UI-kit интерактивных компонентов и обновил страницы личного кабинета и записи на сервис.',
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
          caption: 'Создал анимированные страницы моделей автомобилей',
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
        'Официальный сайт бренда «Москвич» с каталогом автомобилей, конфигуратором, сервисом трейд-ин, записью на тест-драйв и кредитным калькулятором.',
      role: 'Frontend-разработчик · QSOFT',
      problem: 'Требовалось разработать сайт в новом дизайне для линейки автомобилей «Москвич».',
      contribution:
        'С нуля разработал клиентскую архитектуру сайта и UI-компоненты, сверстал лендинги, реализовал каталог, фильтры и сортировку. Разработал логику записи на тест-драйв, расчёта трейд-ин и кредита, конфигуратора, а также интегрировал API Яндекс Карт для поиска дилеров.',
      outcome:
        'Реализован frontend/backend сайта с каталогом, конфигуратором, сервисом трейд-ин, записью на тест-драйв, кредитным калькулятором и картой дилеров. Со всем разработанным функционалом сайт был успешно запущен.',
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
          alt: 'Обновил окно выбора города, магазина или пункта выдачи — на карте или в списке',
          caption: 'Обновил окно выбора города, магазина или пункта выдачи — на карте или в списке',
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
        'Требовалось выпустить новую версию сайта с обновлённым дизайном и улучшенным пользовательским опытом.',
      contribution:
        'Подключился к проекту на этапе разработки. Доработал поиск по артикулу, коду, категории и VIN, создал клиентскую часть схемы подбора запчастей и сверстал окно выбора города и магазина с API Яндекс Карт.',
      outcome:
        'Доработаны поиск запчастей по нескольким параметрам и подбор по схеме; добавлен выбор магазина на карте или в списке, исправлены предрелизные ошибки после исправления которых, сайт был успешно запущен.',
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
      id: 'qsoft',
      name: 'QSOFT',
      category: 'Корпоративный сайт',
      image: {
        src: '/images/projects/qsoft.png',
        alt: 'Корпоративный сайт QSOFT',
      },
      media: [
        {
          type: 'image',
          src: '/images/projects/qsoft_1.png',
          alt: 'Сверстал главную страницу корпоративного сайта и добавил анимации',
          caption: 'Сверстал главную страницу корпоративного сайта и добавил анимации',
        },
        {
          type: 'image',
          src: '/images/projects/qsoft_2.png',
          alt: 'Создал анимированное меню для перехода по разделам и фильтрации кейсов по категориям',
          caption: 'Создал анимированное меню для перехода по разделам и фильтрации кейсов по категориям',
        },
        {
          type: 'image',
          src: '/images/projects/qsoft_3.png',
          alt: 'Сверстал страницу кейсов с фильтрацией и подгрузкой новых кейсов при прокрутке',
          caption: 'Сверстал страницу кейсов с фильтрацией и подгрузкой новых кейсов при прокрутке',
        },
        {
          type: 'image',
          src: '/images/projects/qsoft_4.png',
          alt: 'Сверстал и анимировал более 30 компонентов для шаблонов детальных страниц кейсов',
          caption: 'Сверстал и анимировал более 30 компонентов для шаблонов детальных страниц кейсов',
        },
        {
          type: 'image',
          src: '/images/projects/qsoft_5.png',
          alt: 'Сверстал более 20 внутренних страниц сайта',
          caption: 'Сверстал более 20 внутренних страниц сайта',
        },
      ],
      liveUrl: 'https://qsoft.ru/',
      sourceUrl: null,
      description:
        'Корпоративный сайт QSOFT, цифрового интегратора. На сайте представлены услуги и решения компании, направления работы, реализованные кейсы и экспертные материалы; предусмотрены формы обратной связи.',
      role: 'Frontend-разработчик · QSOFT',
      problem:
        'Нужно было разработать клиентскую часть корпоративного сайта QSOFT: страницы и шаблоны с интерактивными элементами и анимациями. Серверная часть проекта создавалась на Bitrix.',
      contribution:
        'Разработал клиентскую часть сайта: сверстал страницы и шаблоны, добавил анимации и настроил сборку с помощью Webpack. Участвовал в доработке дизайна и адаптировал интерфейсы к его изменениям. Выполнил SEO-настройки и сверял вёрстку с макетами с помощью PixelPerfect.',
      outcome:
        'Клиентская часть корпоративного сайта реализована и запущена; она включает анимированные страницы, фильтрацию кейсов и шаблоны детальных страниц.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Webpack', 'GitLab', 'SEO'],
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
          alt: 'Сверстал лендинг сервиса',
          caption: 'Сверстал лендинг сервиса',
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
          alt: 'Разработал интерфейс анализа резюме: проекты, вакансии, загрузка файлов, результаты анализа и обработка ошибок',
          caption:
            'Разработал интерфейс анализа резюме: проекты, вакансии, загрузка файлов, результаты анализа и обработка ошибок',
        },
        {
          type: 'image',
          src: '/images/projects/resumai_5.png',
          alt: 'Разработал интерфейс анализа резюме: проекты, вакансии, загрузка файлов, результаты анализа и обработка ошибок',
          caption:
            'Разработал интерфейс анализа резюме: проекты, вакансии, загрузка файлов, результаты анализа и обработка ошибок',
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
        'Личный проект. Веб-приложение ResumAI для рекрутеров и соискателей: создание проектов по вакансиям, загрузка и управление резюме, автоматический анализ кандидатов с помощью ИИ и экспорт результатов в PDF или CSV. Сервис также включает управление аккаунтом и покупку токенов через Stripe.',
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
        'VueUse',
        'PostgreSQL',
        'Vercel Blob',
        'REST API',
        'GitHub',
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
        'Адаптивная вёрстка',
        'Доступность интерфейсов',
      ],
    },
    {
      title: 'Fullstack и интеграции',
      description:
        'Серверная разработка, работа с данными, фоновыми задачами, авторизацией и внешними API.',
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
        'API Яндекс Карт',
      ],
    },
    {
      title: 'Качество кода',
      description: 'Контроль версий, тестирование, сборка и командная разработка.',
      items: ['Git', 'GitLab', 'Webpack', 'Vite', 'Vitest', 'Код-ревью', 'SEO'],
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
      description: 'Английский: B2 — выше среднего.',
    },
    {
      title: 'Профессия «Фронтенд-разработчик»',
      organization: 'HTML Academy',
      period: '2023',
      description: 'Курс по frontend-разработке: HTML, CSS, JavaScript, сборщики и Git.',
    },
    // {
    //   title: 'Frontend-разработка на React',
    //   organization: 'Нетология',
    //   period: '2025',
    //   description: 'Проектирование и разработка SPA на React.',
    // },
  ],
  teaching: [
    {
      id: 'html-academy',
      role: 'Преподаватель и наставник по frontend-разработке',
      company: 'HTML Academy',
      period: 'Ноябрь 2024 — настоящее время',
      location: 'Удалённо',
      type: 'Преподавание и наставничество',
      current: true,
      description:
        'В качестве дополнительного направления преподаю frontend-разработку и наставляю начинающих разработчиков: помогаю освоить HTML, CSS и JavaScript, писать поддерживаемый код и доводить учебные проекты до защиты.',
      achievements: [
        'Помог студентам завершить проекты по HTML и JavaScript и успешно пройти итоговую аттестацию.',
        'Провёл десятки индивидуальных и групповых созвонов и код-ревью.',
        'Подготовил студентов к защите выпускных проектов.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Код-ревью'],
      responsibilities: [],
      focus: [
        {
          title: 'Занятия и наставничество',
          description:
            'Помогаю начинающим разработчикам изучать HTML, CSS и JavaScript на индивидуальных и групповых занятиях.',
        },
        {
          title: 'Код-ревью и обратная связь',
          description: 'Проверяю задания и объясняю, как писать понятный и поддерживаемый код.',
        },
        {
          title: 'Учебные проекты',
          description: 'Оцениваю выпускные проекты и помогаю подготовиться к их защите.',
        },
      ],
    },
  ],
  languages: [
    { name: 'Русский', proficiency: 'Родной' },
    { name: 'Английский', proficiency: 'B2 — выше среднего' },
  ],
}
