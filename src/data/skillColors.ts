export type SkillColors = readonly [string, string]

// Brand-inspired colors for tools, and related accents for broader capabilities.
// The second color softens the marker glow; labels keep their own readable color.
export const skillColors: Record<string, SkillColors> = {
  'JavaScript (ESNext)': ['#f0db4f', '#ffae42'],
  JavaScript: ['#f0db4f', '#ffae42'],
  'CSS / Sass': ['#cf649a', '#efa9ce'],
  TypeScript: ['#007acc', '#78c6ff'],
  'Vue.js': ['#41b883', '#90edba'],
  Nuxt: ['#00dc82', '#81f5bc'],
  'HTML & CSS': ['#e34f26', '#2965f1'],
  'Responsive design': ['#38bdf8', '#a5f3fc'],
  Accessibility: ['#9b8afb', '#ddd6fe'],
  Motion: ['#fff312', '#f7bb45'],
  'Design systems': ['#c084fc', '#f0abfc'],
  Figma: ['#f24e1e', '#a259ff'],
  Vitest: ['#a5ce4d', '#f8e472'],
  Playwright: ['#2ead33', '#e2574c'],
  Git: ['#f05032', '#ffad79'],
  'CI / CD': ['#61dafb', '#b1a2ff'],
  'Web performance': ['#ffae35', '#fff0a7'],
  'Node.js': ['#83cd29', '#c4ed92'],
  'REST APIs': ['#4dd0c8', '#a6ffef'],
  GraphQL: ['#e535ab', '#f8a1df'],
  PostgreSQL: ['#336791', '#9aceed'],
  Vercel: ['#f0f3fa', '#91a8cd'],
  'Chart.js': ['#ff6384', '#ffb0c0'],
  Pinia: ['#ffd859', '#b6de70'],
  Stripe: ['#635bff', '#b9b4ff'],
  Storybook: ['#ff4785', '#ffacd0'],
}

const fallbackColors: SkillColors[] = [
  ['#b49af2', '#e0ceff'],
  ['#62bde6', '#b7e9fa'],
  ['#70cfa9', '#bbf0d6'],
  ['#e9ae76', '#f8d8a8'],
]

export function colorsForSkill(name: string): SkillColors {
  if (skillColors[name]) return skillColors[name]
  let hash = 0
  for (let index = 0; index < name.length; index++)
    hash = (hash * 31 + name.charCodeAt(index)) >>> 0
  return fallbackColors[hash % fallbackColors.length]!
}
