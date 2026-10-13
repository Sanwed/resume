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
  year: string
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
  name: 'Alexander Kozyukov',
  initials: 'AK',
  role: 'Middle Frontend Developer',
  tagline: 'I build web applications with Vue, Nuxt, and TypeScript, and mentor frontend students.',
  location: 'Moscow, Russia',
  timezone: '[Time zone]',
  availability: 'Open to opportunities',
  workPreference: 'Remote · Full-time, part-time, or project work',
  email: 'kozyuckov.alex@gmail.com',
  phone: { label: '+7 (965) 696-90-66', number: '+79656969066', preferred: true },
  photo: {
    src: '/',
    alt: 'Portrait of Alexander Kozyukov',
    objectPosition: 'center 30%',
  },
  links: [
    { label: 'GitHub', url: 'https://github.com/Sanwed/', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sanwed', icon: 'linkedin' },
    { label: 'Telegram', url: 'https://t.me/AlexandrKozyuckov', icon: 'telegram' },
  ],
  // Site navigation is independent of the spoken languages listed in the PDF.
  siteLanguages: [{ code: 'en', label: 'English', url: '/frontend', current: true }],
  summary:
    'I am a Middle Frontend Developer with over two years of commercial experience, focused on Vue 3, Nuxt 3, and TypeScript. At QSOFT, I work across complex web applications for major clients, from an automotive marketplace built from scratch to redesigned customer accounts. My strongest experience is in e-commerce and EdTech. I am comfortable switching between project architectures, setting priorities, and collaborating with designers and backend developers. Alongside development, I mentor aspiring frontend developers at HTML Academy.',
  details: [
    { label: 'Full name', value: 'Kozyukov Alexander Vyacheslavovich' },
    { label: 'Date of birth', value: '14 June 2005' },
    { label: 'Gender', value: 'Male' },
    { label: 'Citizenship', value: 'Russia' },
    { label: 'Work authorization', value: 'Russia' },
    { label: 'Desired salary', value: 'RUB 150,000' },
    { label: 'Employment', value: 'Full-time, part-time, or project / one-off work' },
    { label: 'Work format', value: 'Remote; Office; available for business trips' },
    { label: 'Time zone', value: 'UTC+3 | MSK' },
    { label: 'Current company website', value: 'qsoft.ru' },
  ],
  highlights: [
    { value: '1.5+', label: 'Years of commercial experience', detail: '' },
    { value: '5', label: 'Concurrent commercial projects', detail: '' },
  ],
  experience: [
    {
      id: 'qsoft',
      role: 'Middle Frontend Developer',
      company: 'QSOFT',
      logo: { src: '/images/qsoft_logo.svg', alt: 'QSOFT logo' },
      period: 'December 2024 — March 2026',
      location: 'Moscow, Russia',
      type: 'Full time',
      current: true,
      description:
        'Develop and maintain high-load web applications with Vue 3 Composition API, Nuxt 3, TypeScript, JavaScript, and Pinia. Work with major clients including KIA, BI-BI, Teamly, a SberTech intranet portal, and an automotive marketplace under NDA.',
      achievements: [
        'Worked on five commercial projects simultaneously, bringing an average of 10–15 tasks per sprint through to release.',
        'Built the frontend and architecture of an automotive marketplace from project initialization through final releases, including a catalog, filters, loan calculations, trade-in, a configurator, and backend and third-party API integrations. The project continued into ongoing support.',
        'Rebuilt the KIA customer account after a redesign, rewriting the section’s codebase and improving usability and accessibility.',
        'Fixed a substantial share of BI-BI release bugs and improved the customer-facing interface and admin experience.',
        'Developed a corporate website frontend that improved the company’s presentation and attracted new client traffic.',
        'Build cross-browser, semantic, accessible interfaces from Figma with HTML5, CSS3, Sass / SCSS, Tailwind, Shadcn, and PrimeVue.',
        'Review and refactor code for performance and scalability, integrate APIs and libraries, write frontend documentation, and contribute to task planning and prioritization.',
        'Write Vitest unit tests, configure GitLab CI/CD and Webpack / Vite builds, and apply SEO improvements.',
      ],
      technologies: [
        'Vue.js',
        'Nuxt',
        'TypeScript',
        'JavaScript',
        'Pinia',
        'Tailwind',
        'Vitest',
        'GitLab',
      ],
    },
  ],
  projects: [
    {
      id: 'kia-marketplace',
      name: 'KIA Marketplace',
      category: 'E-commerce',
      year: '2025-2026',
      image: {
        src: '/images/projects/kia.png',
        alt: 'KIA',
      },
      media: [
        {
          type: 'image',
          src: '/images/projects/kia_1.png',
          alt: 'Updated design and sections of personal account',
          caption: 'Updated design of main page of personal account',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_2.png',
          alt: 'Updated design and sections of personal account',
          caption: 'Updated design of car detail page of personal account',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_3.png',
          alt: 'Updated design and sections of personal account',
          caption: 'Updated design of product page of personal account',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_4.png',
          alt: 'Updated design and sections of personal account',
          caption: 'Updated design of dealer page of personal account',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_5.png',
          alt: 'Loan calculator modal window',
          caption: 'Created new loan calculator modal',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_6.png',
          alt: 'Service booking',
          caption: 'Fully updated and redesigned Service Booking page',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/images/projects/kia_7.png',
          alt: 'Collage of landing pages',
          caption: 'These and a lot more new and redesigned landing pages',
          placeholder: true,
        },
      ],
      description:
        'An automotive website featuring a vehicle catalog, model configurations, pricing, special offers, and dealer services.',
      role: 'Frontend developer at QSOFT',
      problem:
        'The website required a complete redesign, improvements to the core page logic and UI kit, as well as ongoing maintenance and bug fixing.',
      contribution:
        'Resolved numerous client-facing issues, including visual bugs and logic errors, developed responsive layouts for new landing pages, redesigned the UI kit for interactive components, overhauled all Personal Account pages, and improved the functionality and design of the Service Booking section.',
      technologies: ['Vue', 'Nuxt', 'JavaScript', 'Pinia', 'SCSS', 'Figma'],
      liveUrl: 'https://www.kia.ru/',
      sourceUrl: null,
    },
    {
      id: 'kia',
      name: 'KIA Customer Account',
      category: 'Automotive · Customer portal',
      year: '[Project year]',
      media: [
        {
          type: 'video',
          src: '/media/project-walkthrough.mp4',
          poster: '/media/project-walkthrough-poster.jpg',
          caption: 'Project walkthrough placeholder',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-desktop.svg',
          alt: 'Desktop project screenshot placeholder',
          caption: 'Desktop screenshot placeholder',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-mobile.svg',
          alt: 'Mobile project screenshot placeholder',
          caption: 'Mobile screenshot placeholder',
          placeholder: true,
        },
      ],
      description:
        'A rebuilt customer account for KIA, implementing a redesign and improving the existing codebase.',
      role: 'Frontend developer at QSOFT',
      problem:
        'The customer account needed to be updated after a redesign, including a rewrite of the section’s existing pages.',
      contribution:
        'I implemented the redesigned customer account and rewrote and improved the codebase across its pages.',
      outcome:
        'The updated account improved the user experience and accessibility of the customer-facing section.',
      technologies: ['[Frontend stack]'],
      liveUrl: null,
      sourceUrl: null,
      skillEvidence: {
        Accessibility:
          'I improved accessibility while implementing the redesigned KIA customer account.',
      },
    },
    {
      id: 'learning-platform',
      name: 'Online Learning Platform',
      category: 'EdTech · Learning platform',
      year: '2024',
      media: [
        {
          type: 'video',
          src: '/media/project-walkthrough.mp4',
          poster: '/media/project-walkthrough-poster.jpg',
          caption: 'Project walkthrough placeholder',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-desktop.svg',
          alt: 'Desktop project screenshot placeholder',
          caption: 'Desktop screenshot placeholder',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-mobile.svg',
          alt: 'Mobile project screenshot placeholder',
          caption: 'Mobile screenshot placeholder',
          placeholder: true,
        },
      ],
      description:
        'A new version of an online learning platform, with responsive interfaces for mentors and students.',
      role: 'Frontend developer at Online University',
      problem:
        'The new platform version needed an interactive interface that worked across devices and supported mentor–student interactions.',
      contribution:
        'I built and maintained components using Vue 3 Composition API, Nuxt 3, Pinia, JavaScript, and TypeScript. I translated Figma layouts into accessible interfaces, integrated backend APIs, and debugged critical issues after release.',
      outcome:
        'The updated interface improved mentor–student interactions across devices. Post-release fixes helped stabilize the platform.',
      technologies: ['Vue.js', 'Nuxt', 'TypeScript', 'Pinia', 'CSS / Sass', 'REST APIs'],
      liveUrl: null,
      sourceUrl: null,
      skillEvidence: {
        'Vue.js':
          'I developed the learning platform with Vue 3 Composition API and reusable components.',
        Nuxt: 'I built and maintained the learning platform using Nuxt 3.',
        'Responsive design':
          'I implemented the new platform interface so mentors and students could use it across devices.',
        Accessibility:
          'I created semantic, accessible, cross-browser layouts from the platform’s Figma designs.',
        Figma:
          'I translated Figma designs into the platform’s responsive HTML, CSS, and Sass layouts.',
      },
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
    { name: 'Russian', proficiency: 'Native' },
    { name: 'English', proficiency: 'B2 — Upper intermediate' },
  ],
}
