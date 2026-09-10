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
  skillEvidence?: Record<string, string>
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
  tagline:
    'I build websites and web apps with Vue and TypeScript. I care about clear layouts, fast pages, and the small details that make a product easy to use.',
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
    'Most of my work sits between design and development: turning Figma files into working screens, connecting APIs, and making sure the result works on a small phone as well as a big monitor. I like asking questions early, keeping components simple, and leaving the code a little easier for the next person to understand.',
  highlights: [
    {
      value: '[X]+',
      label: 'Years of experience',
      detail: '',
    },
    { value: '[X]', label: 'Projects delivered', detail: '' },
    { value: '[X]%', label: 'Performance improvement', detail: '' },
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
        'Worked on a reporting product that helps small teams keep track of sales and customer activity. Owned the frontend for dashboards, account settings, and the shared component library.',
      achievements: [
        'Rebuilt the reporting tables with saved filters, shareable URLs, and clear loading and error states.',
        'Made forms and dialogs work with a keyboard, then documented the patterns so the team could reuse them.',
        'Added component tests around billing and account settings to catch regressions before a release.',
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
        'Built customer-facing pages for an online shop, working with a designer and two backend developers. Took features from the first layout through testing and release.',
      achievements: [
        'Built product filters that kept their state when customers opened a product and went back to the results.',
        'Split large pages into smaller bundles and resized product images to reduce unnecessary downloads.',
        'Fixed checkout errors that were hard to understand and added tests for empty carts and failed payments.',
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
      description:
        'A reporting dashboard with saved views, useful filters, and tables that work on smaller screens.',
      role: 'Frontend developer · Worked with a designer and an API developer',
      problem:
        'The team was exporting spreadsheets to answer routine questions. The existing dashboard had the data, but comparing time periods meant opening several pages and remembering the numbers.',
      contribution:
        'I built a comparison view with shared date filters and put the filter state in the URL. I also added keyboard navigation, empty states, and a table view for the chart data so the numbers were available without relying on color.',
      outcome:
        'The result is a single view for comparing periods and sharing a report with a teammate. The main lesson was to agree on the meaning of each metric before designing the charts.',
      technologies: ['Vue.js', 'TypeScript', 'Chart.js'],
      // Replace example.com with the deployed project URL.
      liveUrl: 'https://example.com/#orbit-analytics',
      sourceUrl: null,
      skillEvidence: {
        'Vue.js':
          'I built the reporting views with shared date filters and saved the filter state in the URL.',
        Accessibility:
          'I added keyboard navigation and a table alternative so chart data could be read without relying on color.',
        'Responsive design':
          'I built a reporting table that keeps the dashboard usable on smaller screens.',
      },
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
      description:
        'A small homewares store with quick product browsing and a straightforward mobile checkout.',
      role: 'Frontend developer · Built with a freelance designer',
      problem:
        'On mobile, shoppers lost their filters after viewing a product. Checkout also showed a generic error whenever a payment failed, leaving people unsure whether they had been charged.',
      contribution:
        'I kept search and filters in the URL, added responsive product images, and built a cart that survives a page refresh. For checkout, I wrote clear messages for each payment state and made sure the form kept the details people had already entered.',
      outcome:
        'The finished flow lets shoppers move between results, products, and their cart without starting over. Testing failed payments was as useful as testing a successful order.',
      technologies: ['Nuxt', 'Pinia', 'Stripe'],
      liveUrl: 'https://example.com/#forma-store',
      sourceUrl: null,
      skillEvidence: {
        Nuxt: 'I built the storefront in Nuxt, keeping product filters in the URL and the cart available after a refresh.',
        Testing:
          'I tested failed payment flows to check that errors were clear and checkout kept the details shoppers had entered.',
        'Web performance':
          'I added responsive product images to avoid downloading unnecessarily large assets on mobile.',
      },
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
      description:
        'A Vue component library that gives forms, dialogs, and navigation a consistent starting point.',
      role: 'Component library maintainer · Partnered with the product design team',
      problem:
        'Each feature had its own buttons and form fields. Fixing a validation or keyboard issue meant finding several versions of the same component and updating them separately.',
      contribution:
        'I started with the most repeated components, agreed on their states with the designer, and documented them in Storybook. The examples cover labels, errors, focus, and loading states, with tests for the interactions that are easy to break.',
      outcome:
        'A smaller shared set of components made fixes easier to apply across the product. Starting with real screens helped keep the API practical; a component only went into the library once it was useful in more than one place.',
      technologies: ['Vue.js', 'Storybook', 'Figma'],
      liveUrl: 'https://example.com/#prism-ui',
      sourceUrl: null,
      skillEvidence: {
        'Vue.js':
          'I built shared Vue components for repeated form fields, dialogs, and navigation patterns.',
        Accessibility:
          'I documented labels, validation errors, and focus states so the team could reuse accessible interaction patterns.',
        Testing:
          'I added interaction tests for shared components to catch regressions in behavior that is easy to break.',
        'Design systems':
          'I turned repeated interface patterns into a shared component library documented in Storybook.',
        Figma:
          'I agreed component states with the product designer before building and documenting the shared library.',
      },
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
      items: ['Testing', 'Vitest', 'Playwright', 'Git', 'CI / CD', 'Web performance'],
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
      description: '',
    },
  ],
  certifications: [
    {
      title: '[Certification name]',
      organization: '[Issuing organization]',
      period: '[Year]',
      description: '',
    },
  ],
  additional: [
    {
      title: 'Open source & community',
      items: [
        {
          title: 'Open-source contributions',
          detail: '',
        },
        {
          title: 'Sharing what I learn',
          detail: '',
        },
      ],
    },
    {
      title: 'Recognition',
      items: [
        {
          title: '[Award or professional membership]',
          detail: '',
        },
      ],
    },
  ],
  languages: [{ name: '[Language]', proficiency: '[Proficiency level]' }],
  interests: ['[A hobby you enjoy]', '[Something you are learning]'],
}
