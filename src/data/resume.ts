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
  theme: 'analytics' | 'commerce' | 'system'
  image?: { src: string; alt: string }
  media: ProjectMedia[]
  description: string
  role: string
  problem: string
  contribution: string
  outcome: string
  technologies: string[]
  liveUrl: string | null
  sourceUrl: string | null
}

export interface Credential {
  title: string
  organization: string
  period: string
  description: string
  url?: string
}

export interface AdditionalSection {
  title: string
  items: { title: string; detail: string; url?: string }[]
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
  photo: { src: string; alt: string; objectPosition: string }
  links: { label: string; url: string | null; icon: 'github' | 'linkedin' }[]
  summary: string
  highlights: { value: string; label: string; detail: string }[]
  experience: Experience[]
  projects: Project[]
  skills: { title: string; description: string; items: string[] }[]
  education: Credential[]
  certifications: Credential[]
  additional: AdditionalSection[]
  languages: { name: string; proficiency: string }[]
  interests: string[]
}

// Personalize this file. All names, roles, projects, and results below are examples.
// Put your portrait in public/images/ and set photo.src to '/images/your-photo.webp'.
// Empty URLs are deliberately not rendered as links. Remove any optional array to hide it.
export const resume: Resume = {
  isTemplate: true,
  name: 'Your Name',
  initials: 'YN',
  role: 'Frontend Developer',
  tagline: 'I build fast, accessible web apps with Vue and TypeScript.',
  location: '[City, Country]',
  timezone: '[Time zone]',
  availability: 'Open to opportunities',
  workPreference: 'Remote / Hybrid',
  email: 'you@example.com',
  photo: { src: '', alt: 'Portrait of Your Name', objectPosition: 'center 30%' },
  links: [
    { label: 'GitHub', url: null, icon: 'github' },
    { label: 'LinkedIn', url: null, icon: 'linkedin' },
  ],
  summary:
    'I turn Figma designs into responsive interfaces, connect APIs, and build reusable components. I work closely with designers and backend developers, with a focus on accessibility, performance, and reliable releases.',
  highlights: [
    {
      value: '[X]+',
      label: 'Years of experience',
      detail: 'Add your years in frontend development',
    },
    { value: '[X]', label: 'Projects delivered', detail: 'Add projects you can talk through' },
    { value: '[X]%', label: 'Performance improvement', detail: 'Replace with a verified result' },
  ],
  experience: [
    {
      id: 'current-role',
      role: 'Senior Frontend Developer',
      company: '[Company name]',
      logo: { src: '', alt: 'Company logo' },
      period: '[2023] — Present',
      location: '[Location]',
      type: 'Full-time',
      current: true,
      description:
        'Owned the frontend of a reporting product: dashboards, account settings, and a shared component library.',
      achievements: [
        'Built reporting tables with saved filters and shareable views.',
        'Made forms and dialogs keyboard accessible and reusable.',
        'Added component tests for billing and account settings.',
      ],
      technologies: ['Vue.js', 'TypeScript', 'Nuxt', 'Vitest'],
    },
    {
      id: 'previous-role',
      role: 'Frontend Developer',
      company: '[Company name]',
      logo: { src: '', alt: 'Company logo' },
      period: '[2021] — [2023]',
      location: '[Location]',
      type: 'Full-time',
      description:
        'Built an online store with a designer and two backend developers, from layout to release.',
      achievements: [
        'Kept product filters intact when shoppers returned to results.',
        'Reduced downloads with smaller bundles and responsive images.',
        'Clarified checkout errors and tested failed payments.',
      ],
      technologies: ['JavaScript', 'Vue.js', 'CSS / Sass', 'REST APIs'],
    },
  ],
  projects: [
    {
      id: 'orbit',
      name: 'Orbit Analytics',
      category: 'SaaS dashboard',
      year: '[2025]',
      theme: 'analytics',
      media: [
        {
          type: 'video',
          src: '/media/project-walkthrough.mp4',
          poster: '/media/project-walkthrough-poster.jpg',
          caption: 'A quick walkthrough of Orbit Analytics',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-desktop.svg',
          alt: 'Desktop screenshot placeholder with a browser window and chart',
          caption: 'The reporting dashboard',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-mobile.svg',
          alt: 'Mobile screenshot placeholder with two phone layouts',
          caption: 'Reports on a smaller screen',
          placeholder: true,
        },
      ],
      description: 'A responsive dashboard with saved filters and shareable reports.',
      role: 'Frontend developer · Team of three',
      problem: 'Comparing reporting periods required several pages and spreadsheet exports.',
      contribution:
        'Built a comparison view with shared date filters, URL state, keyboard navigation, and accessible data tables.',
      outcome: 'Teams can compare periods and share a report from one view.',
      technologies: ['Vue.js', 'TypeScript', 'Chart.js'],
      liveUrl: null,
      sourceUrl: null,
    },
    {
      id: 'forma',
      name: 'Forma Store',
      category: 'E-commerce experience',
      year: '[2024]',
      theme: 'commerce',
      media: [
        {
          type: 'video',
          src: '/media/project-walkthrough.mp4',
          poster: '/media/project-walkthrough-poster.jpg',
          caption: 'A quick walkthrough of Forma Store',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-desktop.svg',
          alt: 'Desktop screenshot placeholder with a browser window and chart',
          caption: 'Browsing the collection',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-mobile.svg',
          alt: 'Mobile screenshot placeholder with two phone layouts',
          caption: 'The mobile shopping experience',
          placeholder: true,
        },
      ],
      description: 'A homewares store with fast browsing and a simple mobile checkout.',
      role: 'Frontend developer · Partnered with a designer',
      problem:
        'Mobile shoppers lost their filters, and unclear payment errors made checkout confusing.',
      contribution:
        'Added persistent filters and cart state, responsive images, and clear payment messages that preserve entered details.',
      outcome: 'Shoppers can move between products, results, and checkout without starting over.',
      technologies: ['Nuxt', 'Pinia', 'Stripe'],
      liveUrl: null,
      sourceUrl: null,
    },
    {
      id: 'prism',
      name: 'Prism UI',
      category: 'Design system',
      year: '[2024]',
      theme: 'system',
      media: [
        {
          type: 'video',
          src: '/media/project-walkthrough.mp4',
          poster: '/media/project-walkthrough-poster.jpg',
          caption: 'A quick walkthrough of Prism UI',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-desktop.svg',
          alt: 'Desktop screenshot placeholder with a browser window and chart',
          caption: 'Components in a real screen',
          placeholder: true,
        },
        {
          type: 'image',
          src: '/media/project-mobile.svg',
          alt: 'Mobile screenshot placeholder with two phone layouts',
          caption: 'Responsive component layouts',
          placeholder: true,
        },
      ],
      description: 'Reusable Vue components for accessible forms, dialogs, and navigation.',
      role: 'Component library maintainer · Product design team',
      problem:
        'Duplicated buttons and form fields made accessibility fixes difficult to apply consistently.',
      contribution:
        'Built shared components with the design team, documented their states in Storybook, and tested keyboard and form interactions.',
      outcome:
        'One shared component set keeps the interface consistent and makes fixes easier to roll out.',
      technologies: ['Vue.js', 'Storybook', 'Figma'],
      liveUrl: null,
      sourceUrl: null,
    },
  ],
  skills: [
    {
      title: 'Frontend engineering',
      description: 'Components, routing, state, and the browser.',
      items: ['JavaScript (ESNext)', 'TypeScript', 'Vue.js', 'Nuxt', 'HTML & CSS'],
    },
    {
      title: 'Interface & interaction',
      description: 'Layouts that work with a mouse, keyboard, or touch.',
      items: ['Responsive design', 'Accessibility', 'Motion', 'Design systems', 'Figma'],
    },
    {
      title: 'Quality & delivery',
      description: 'Testing changes and keeping pages fast.',
      items: ['Vitest', 'Playwright', 'Git', 'CI / CD', 'Web performance'],
    },
    {
      title: 'Beyond the browser',
      description: 'APIs, data, and getting a site online.',
      items: ['Node.js', 'REST APIs', 'GraphQL', 'PostgreSQL', 'Vercel'],
    },
  ],
  education: [
    {
      title: '[Degree or qualification]',
      organization: '[University or institution]',
      period: '[2017] — [2021]',
      description:
        'Example coursework: data structures, databases, and human–computer interaction.',
    },
  ],
  certifications: [
    {
      title: '[Certification name]',
      organization: '[Issuing organization]',
      period: '[Year]',
      description: '[Course focus and credential link]',
    },
  ],
  additional: [
    {
      title: 'Open source & community',
      items: [
        {
          title: 'Open-source contributions',
          detail: 'Example: fixed a keyboard navigation bug and documented the reproduction.',
        },
        {
          title: 'Sharing what I learn',
          detail: 'Example: a practical guide to testing Vue forms.',
        },
      ],
    },
    {
      title: 'Recognition',
      items: [
        {
          title: '[Award or professional membership]',
          detail: '[Organization, year, and reason for recognition]',
        },
      ],
    },
  ],
  languages: [{ name: '[Language]', proficiency: '[Proficiency level]' }],
  interests: ['[A hobby you enjoy]', '[Something you are learning]'],
}
