<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { useEventListener } from '@vueuse/core'
import {
  animate,
  motion,
  stagger,
  useInView,
  useScroll,
  useTransform,
  type AnimationPlaybackControls,
} from 'motion-v'
import SitePopover from '@/components/SitePopover.vue'
import SkillTags from '@/components/SkillTags.vue'
import IconGlyph from '@/components/IconGlyph.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectDetails from '@/components/ProjectDetails.vue'
import ExperienceTimeline from '@/components/ExperienceTimeline.vue'
import SkillsSpotlight from '@/components/SkillsSpotlight.vue'
import RevealBlock from '@/components/RevealBlock.vue'
import SpacePortrait from '@/components/SpacePortrait.vue'
import SpaceCursor from '@/components/SpaceCursor.vue'
import AmbientSpace from '@/components/AmbientSpace.vue'
import FooterEarth from '@/components/FooterEarth.vue'
import { provideResumeMotion } from '@/composables/useResumeMotion'
import { resume, type Project } from '@/data/resume'

const { motionEnabled } = provideResumeMotion()
const { scrollYProgress } = useScroll()
const hero = useTemplateRef<HTMLElement>('hero')
const heroVisible = useInView(hero, { amount: 0 })
const { scrollYProgress: heroProgress } = useScroll({
  target: hero,
  offset: ['start start', 'end start'],
})
const heroStarsY = useTransform(heroProgress, [0, 1], ['0%', '18%'])
const heroCopyY = useTransform(heroProgress, [0, 1], ['0%', '5%'])
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const navOpen = ref(false)
const activeSection = ref('home')
const downloading = ref(false)
const notice = ref('')
const selectedProject = ref<Project | null>(null)
const roleStart = resume.role.split(' ').slice(0, -1).join(' ')
const roleEnd = resume.role.split(' ').at(-1)
const currentLanguage = resume.siteLanguages.find((language) => language.current)
const phoneHref = resume.phone.number ? `tel:${resume.phone.number.replace(/[^+\d]/g, '')}` : null
const navigation = computed(() =>
  [
    { id: 'about', label: 'About', visible: true },
    { id: 'experience', label: 'Experience', visible: resume.experience.length > 0 },
    { id: 'work', label: 'Work', visible: resume.projects.length > 0 },
    { id: 'skills', label: 'Skills', visible: resume.skills.length > 0 },
    { id: 'contact', label: 'Contact', visible: true },
  ].filter((item) => item.visible),
)
const starfield = Array.from({ length: 68 }, (_, index) => ({
  id: index,
  left: `${((index * 127.1 + 17) % 997) / 10}%`,
  top: `${((index * 83.7 + 29) % 971) / 10}%`,
  size: index % 9 === 0 ? '3px' : index % 3 === 0 ? '2px' : '1px',
  opacity: 0.15 + (index % 5) * 0.12,
}))
let sectionObserver: IntersectionObserver | undefined
let heroAnimation: AnimationPlaybackControls | undefined
let noticeTimeout: ReturnType<typeof setTimeout> | undefined

function announce(message: string) {
  clearTimeout(noticeTimeout)
  notice.value = message
  noticeTimeout = setTimeout(() => {
    notice.value = ''
  }, 5500)
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(resume.email)
    announce('Email address copied.')
  } catch {
    announce(`Copy this email address: ${resume.email}`)
  }
}

function openProject(project: Project) {
  selectedProject.value = project
}

function closeMenu() {
  navOpen.value = false
}

function onNavigationClick(id: string) {
  activeSection.value = id
  closeMenu()
}
useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape' && navOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
})
useEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu()
})

watch(motionEnabled, (enabled) => {
  if (!enabled) heroAnimation?.complete()
})

onMounted(() => {
  document.title = `${resume.name} — ${resume.role}`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', `${resume.name}, ${resume.role}. ${resume.tagline}`)
  if (hero.value && motionEnabled.value) {
    heroAnimation = animate(
      hero.value.querySelectorAll('[data-hero-reveal]'),
      {
        opacity: [0, 1],
        transform: ['translateY(22px)', 'translateY(0px)'],
      },
      { duration: 0.85, delay: stagger(0.1, { startDelay: 0.05 }), ease: [0.22, 1, 0.36, 1] },
    )
  }
  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) activeSection.value = entry.target.id
    },
    { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
  )
  document
    .querySelectorAll('main > section[id]')
    .forEach((section) => sectionObserver?.observe(section))
})

onUnmounted(() => {
  sectionObserver?.disconnect()
  heroAnimation?.stop()
  clearTimeout(noticeTimeout)
})
</script>

<template>
  <div class="resume-site" :class="{ 'motion-paused': !motionEnabled }">
    <AmbientSpace />
    <SpaceCursor :target="selectedProject ? '#project-dialog' : 'body'" />
    <a class="skip-link" href="#main-content">Skip to content</a>
    <motion.div class="reading-progress" :style="{ scaleX: scrollYProgress }" aria-hidden="true" />

    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#home" aria-label="Back to introduction" @click="closeMenu">
          <svg class="brand-symbol" width="27" height="27" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M6.8 25.2 25.2 6.8" stroke="currentColor" stroke-width="2.5" />
          </svg>
          <span>{{ resume.name }}</span>
        </a>
        <nav class="desktop-navigation" aria-label="Main navigation">
          <a v-for="item in navigation" :key="item.id" :href="`#${item.id}`"
            :aria-current="activeSection === item.id ? 'location' : undefined" @click="onNavigationClick(item.id)">{{
              item.label }}</a>
        </nav>
        <div class="header-actions">
          <SitePopover label="Website language" align="end" compact>
            <template #trigger="{ open, toggle, panelId }">
              <button type="button" class="language-toggle" aria-label="Choose website language" aria-haspopup="dialog"
                :aria-expanded="open" :aria-controls="open ? panelId : undefined" @click="toggle">
                <IconGlyph name="globe" :size="17" />
                <span>{{ currentLanguage?.code.toUpperCase() ?? 'EN' }}</span>
                <IconGlyph name="chevron" :size="12" />
              </button>
            </template>
            <template #default="{ close }">
              <p class="language-menu-title">Website language</p>
              <template v-for="language in resume.siteLanguages" :key="language.code">
                <button v-if="language.current" class="language-option" type="button" aria-current="true"
                  @click="close()">
                  <span :lang="language.code">{{ language.label }}</span>
                  <IconGlyph name="check" :size="17" />
                </button>
                <a v-else-if="language.url" :href="language.url" :hreflang="language.code" :lang="language.code"
                  class="language-option">{{ language.label }}</a>
                <span v-else class="language-option language-unavailable"><span :lang="language.code">{{ language.label
                }}</span><small>Coming soon</small></span>
              </template>
              <p class="language-menu-note">More languages coming soon.</p>
            </template>
          </SitePopover>
          <a href="/files/kozyukov_alexandr_vyacheslavovich_resume.pdf" download class="header-contact"
            :disabled="downloading">
            {{ downloading ? 'Preparing…' : 'Download' }}
            <IconGlyph name="download" :size="15" />
          </a>
          <button ref="menuButton" class="mobile-menu-button icon-button"
            :aria-label="navOpen ? 'Close menu' : 'Open menu'" :aria-expanded="navOpen"
            aria-controls="mobile-navigation" @click="navOpen = !navOpen">
            <IconGlyph :name="navOpen ? 'close' : 'menu'" />
          </button>
        </div>
      </div>
      <nav v-if="navOpen" id="mobile-navigation" class="mobile-navigation" aria-label="Mobile navigation">
        <a v-for="item in navigation" :key="item.id" :href="`#${item.id}`"
          :aria-current="activeSection === item.id ? 'location' : undefined" @click="onNavigationClick(item.id)">{{
            item.label
          }}
          <IconGlyph name="arrow" :size="18" />
        </a>
        <a href="/files/kozyukov_alexandr_vyacheslavovich_resume.pdf" download class="mobile-resume-link"
          :disabled="downloading">
          {{ downloading ? 'Preparing PDF…' : 'Download resume' }}
          <IconGlyph name="download" :size="18" />
        </a>
      </nav>
    </header>

    <main id="main-content" tabindex="-1">
      <section id="home" ref="hero" class="hero-section"
        :class="{ 'hero-parallax-active': motionEnabled && heroVisible }">
        <div class="hero-atmosphere" aria-hidden="true">
          <motion.div class="starfield" :style="{ y: motionEnabled ? heroStarsY : '0%' }">
            <i v-for="star in starfield" :key="star.id" :style="{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }" />
          </motion.div>
          <div class="hero-nebula" />
        </div>
        <div class="hero-inner container">
          <motion.div class="hero-copy" :style="{ y: motionEnabled ? heroCopyY : '0%' }">
            <div class="availability" data-hero-reveal>
              <span class="status-dot" />{{ resume.availability }}
            </div>
            <p class="hero-introduction" data-hero-reveal>
              HI, I’M <span>{{ resume.name }}</span>
            </p>
            <h1 data-hero-reveal>
              <span v-if="roleStart">{{ roleStart }}</span><span class="hero-role-end">{{ roleEnd }}<span
                  class="hero-period">.</span></span>
            </h1>
            <p class="hero-description" data-hero-reveal>{{ resume.tagline }}</p>
            <div class="hero-actions" data-hero-reveal>
              <a class="button button-primary" :href="resume.experience.length ? '#experience' : '#work'">{{
                resume.experience.length ? 'View experience' : 'View projects' }}
                <IconGlyph name="arrow" :size="18" />
              </a>
              <a href="/files/kozyukov_alexandr_vyacheslavovich_resume.pdf" download class="button button-secondary"
                :disabled="downloading">
                <IconGlyph name="download" :size="17" />{{
                  downloading ? 'Preparing PDF…' : 'Download resume'
                }}
              </a>
            </div>
            <div class="hero-socials" data-hero-reveal>
              <a :href="`mailto:${resume.email}`" aria-label="Send an email">
                <IconGlyph name="mail" :size="19" />
              </a><template v-for="link in resume.links" :key="link.label"><a v-if="link.url" :href="link.url"
                  target="_blank" rel="noopener noreferrer" :aria-label="link.label">
                  <IconGlyph :name="link.icon" :size="18" />
                </a><span v-else class="unconfigured-social" role="img"
                  :aria-label="`${link.label} profile not added yet`">
                  <IconGlyph :name="link.icon" :size="18" />
                </span></template>
              <span class="hero-location">
                <IconGlyph name="pin" :size="14" />{{ resume.location }}
              </span>
            </div>
          </motion.div>
          <div class="hero-visual">
            <SpacePortrait :photo="resume.photo" :initials="resume.initials" :name="resume.name"
              :scroll-progress="heroProgress" />
          </div>
        </div>
      </section>

      <section id="about" class="about-section section container">
        <RevealBlock class="about-layout">
          <div class="about-content">
            <h2>I like making things<br /><span class="muted-heading">easier to use.</span></h2>
            <div class="about-summary">
              <p class="summary-copy">{{ resume.summary }}</p>
              <details v-if="resume.details?.length" class="profile-details">
                <summary>Professional & personal details</summary>
                <dl>
                  <div v-for="detail in resume.details" :key="detail.label">
                    <dt>{{ detail.label }}</dt>
                    <dd>{{ detail.value }}</dd>
                  </div>
                </dl>
              </details>
              <div v-if="resume.languages.length" class="about-languages" aria-label="Spoken languages">
                <IconGlyph name="globe" :size="16" />
                <span v-for="language in resume.languages" :key="language.name">{{ language.name }}
                  <span class="language-proficiency">{{ language.proficiency }}</span></span>
              </div>
            </div>
          </div>
          <div v-if="resume.highlights.length" class="highlights">
            <div v-for="highlight in resume.highlights" :key="highlight.label" class="highlight">
              <strong>{{ highlight.value }}</strong><span>{{ highlight.label }}</span>
              <small v-if="highlight.detail">{{ highlight.detail }}</small>
            </div>
          </div>
        </RevealBlock>
      </section>

      <section v-if="resume.experience.length" id="experience" class="experience-section section container">
        <RevealBlock class="section-heading">
          <div>
            <h2>Work experience<span class="accent-period">.</span></h2>
          </div>
        </RevealBlock>
        <ExperienceTimeline :jobs="resume.experience" />
      </section>

      <section v-if="resume.projects.length" id="work" class="work-section section container">
        <RevealBlock class="section-heading">
          <div>
            <h2>Commercial projects<span class="accent-period">.</span></h2>
          </div>
        </RevealBlock>
        <div class="projects-grid">
          <div v-for="project in resume.projects" :key="project.id" class="project-grid-item">
            <ProjectCard :project="project" :opened="selectedProject?.id === project.id" @open="openProject" />
          </div>
        </div>
      </section>

      <section v-if="resume.skills.length" id="skills" class="skills-section section container">
        <RevealBlock class="section-heading">
          <div>
            <h2>Skills & tools<span class="accent-period">.</span></h2>
          </div>
        </RevealBlock>
        <SkillsSpotlight :groups="resume.skills" :projects="resume.projects" @open="openProject" />
      </section>

      <section v-if="resume.education.length || resume.certifications.length" id="education"
        class="education-section section container">
        <RevealBlock class="section-heading">
          <div>
            <h2>Education & learning<span class="accent-period">.</span></h2>
          </div>
        </RevealBlock>
        <div class="education-grid">
          <RevealBlock v-if="resume.education.length" class="credential-group">
            <div class="credential-group-label">
              <IconGlyph name="book" :size="20" />
              <h3>Education</h3>
            </div>
            <article v-for="item in resume.education" :key="item.title" class="credential">
              <div class="credential-meta">
                <span class="credential-period">{{ item.period }}</span><span v-if="resume.isTemplate && item.sample"
                  class="sample-label">Sample</span>
              </div>
              <h4>{{ item.title }}</h4>
              <p class="credential-organization">{{ item.organization }}</p>
              <p v-if="item.description">{{ item.description }}</p>
              <a v-if="item.url" :href="item.url" target="_blank" rel="noopener noreferrer" class="text-link">View
                qualification
                <IconGlyph name="arrow" :size="15" />
              </a>
            </article>
          </RevealBlock>
          <RevealBlock v-if="resume.certifications.length" :delay="0.1" class="credential-group">
            <div class="credential-group-label">
              <IconGlyph name="star" :size="20" />
              <h3>Certifications</h3>
            </div>
            <article v-for="item in resume.certifications" :key="item.title" class="credential">
              <div class="credential-meta">
                <span class="credential-period">{{ item.period }}</span><span v-if="resume.isTemplate && item.sample"
                  class="sample-label">Sample</span>
              </div>
              <h4>{{ item.title }}</h4>
              <p class="credential-organization">{{ item.organization }}</p>
              <p v-if="item.description">{{ item.description }}</p>
              <a v-if="item.url" :href="item.url" target="_blank" rel="noopener noreferrer" class="text-link">Verify
                credential
                <IconGlyph name="arrow" :size="15" />
              </a>
            </article>
          </RevealBlock>
        </div>
      </section>

      <section v-if="resume.teaching.length" id="teaching" class="teaching-section section container">
        <RevealBlock class="section-heading">
          <h2>Teaching<span class="accent-period">.</span></h2>
        </RevealBlock>
        <RevealBlock v-for="job in resume.teaching" :key="job.id" class="teaching-card">
          <div class="teaching-overview">
            <div class="teaching-icon">
              <IconGlyph name="book" :size="26" />
            </div>
            <p class="teaching-meta">{{ job.type }} <span>·</span> {{ job.location }}</p>
            <h3>{{ job.role }}</h3>
            <p class="teaching-school">{{ job.company }}</p>
            <p class="credential-period">{{ job.period }}</p>
            <p class="teaching-description">{{ job.description }}</p>
            <SkillTags v-if="job.technologies.length" :skills="job.technologies" />
          </div>
          <div class="teaching-focus">
            <article v-for="item in job.focus" :key="item.title">
              <h4>{{ item.title }}</h4>
              <p>{{ item.description }}</p>
            </article>
            <ul v-if="job.achievements.length" class="achievement-list">
              <li v-for="achievement in job.achievements" :key="achievement">{{ achievement }}</li>
            </ul>
          </div>
        </RevealBlock>
      </section>

      <section id="contact" class="contact-section">
        <div class="container contact-inner">
          <RevealBlock class="contact-layout">
            <div class="contact-copy">
              <div class="availability"><span class="status-dot" />{{ resume.availability }}</div>
              <h2>Let’s <span>connect.</span></h2>
              <p class="contact-description">
                Have a role or a project in mind?<br />Choose the easiest way to reach me.
              </p>
              <div class="contact-details">
                <span>
                  <IconGlyph name="pin" :size="14" />{{ resume.location }}
                </span>
                <span>{{ resume.workPreference }}</span>
              </div>
              <a href="/files/kozyukov_alexandr_vyacheslavovich_resume.pdf" download class="text-link contact-resume"
                :disabled="downloading">
                {{ downloading ? 'Preparing PDF…' : 'Download resume'
                }}
                <IconGlyph name="download" :size="16" />
              </a>
            </div>
            <div class="contact-methods">
              <div class="contact-method-row">
                <a :href="`mailto:${resume.email}`" class="contact-method">
                  <IconGlyph name="mail" :size="23" />
                  <span><small>Email</small><strong>{{ resume.email }}</strong></span>
                  <IconGlyph name="arrow" :size="19" class="contact-method-arrow" />
                </a>
                <button class="icon-button" aria-label="Copy email address" @click="copyEmail">
                  <IconGlyph name="copy" :size="16" />
                </button>
              </div>
              <div class="contact-method-row">
                <a v-if="phoneHref" :href="phoneHref" class="contact-method">
                  <IconGlyph name="phone" :size="23" />
                  <span><small>Phone{{ resume.phone.preferred ? ' · Preferred contact' : '' }}</small><strong>{{
                    resume.phone.label }}</strong></span>
                  <IconGlyph name="arrow" :size="19" class="contact-method-arrow" />
                </a>
                <div v-else class="contact-method contact-unavailable">
                  <IconGlyph name="phone" :size="23" />
                  <span><small>Phone</small><strong>{{ resume.phone.label }}</strong></span>
                </div>
              </div>
              <div class="contact-socials">
                <template v-for="link in resume.links" :key="link.label">
                  <a v-if="link.url" :href="link.url" target="_blank" rel="noopener noreferrer" class="contact-social">
                    <IconGlyph :name="link.icon" :size="21" /><span>{{ link.label }}</span>
                    <IconGlyph name="arrow" :size="13" />
                  </a>
                  <div v-else class="contact-social contact-unavailable">
                    <IconGlyph :name="link.icon" :size="21" /><span>{{ link.label }}<small>Profile coming
                        soon</small></span>
                  </div>
                </template>
              </div>
            </div>
          </RevealBlock>
        </div>
        <FooterEarth />
      </section>
    </main>

    <div class="notice" :class="{ 'notice-visible': notice }" role="status" aria-live="polite">
      {{ notice }}
    </div>

    <ProjectDetails :project="selectedProject" @close="selectedProject = null" />
  </div>
</template>
