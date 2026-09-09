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
import IconGlyph from '@/components/IconGlyph.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectDetails from '@/components/ProjectDetails.vue'
import ExperienceTimeline from '@/components/ExperienceTimeline.vue'
import SkillsSpotlight from '@/components/SkillsSpotlight.vue'
import RevealBlock from '@/components/RevealBlock.vue'
import SpacePortrait from '@/components/SpacePortrait.vue'
import SpaceCursor from '@/components/SpaceCursor.vue'
import AmbientSpace from '@/components/AmbientSpace.vue'
import { provideResumeMotion } from '@/composables/useResumeMotion'
import { resume, type Project } from '@/data/resume'
import { downloadResume } from '@/utils/downloadResume'

const { paused, reducedMotion, motionEnabled } = provideResumeMotion()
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
const year = new Date().getFullYear()
const additionalSections = resume.additional.filter((section) => section.items.length)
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

async function saveResume() {
  if (downloading.value) return
  downloading.value = true
  try {
    await downloadResume(resume)
    announce('Your resume PDF is ready.')
  } catch {
    announce('The PDF could not be created. Please try again, or use your browser’s Print option.')
  } finally {
    downloading.value = false
  }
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
function downloadFromMenu() {
  closeMenu()
  void saveResume()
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
    <SpaceCursor />
    <a class="skip-link" href="#main-content">Skip to content</a>
    <motion.div class="reading-progress" :style="{ scaleX: scrollYProgress }" aria-hidden="true" />

    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#home" aria-label="Back to introduction" @click="closeMenu">
          <svg
            class="brand-symbol"
            width="27"
            height="27"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M6.8 25.2 25.2 6.8"
              stroke="currentColor"
              stroke-width="2.5"
            />
          </svg>
          <span>{{ resume.name }}<span class="brand-period">.</span></span>
        </a>
        <nav class="desktop-navigation" aria-label="Main navigation">
          <a
            v-for="item in navigation"
            :key="item.id"
            :href="`#${item.id}`"
            :aria-current="activeSection === item.id ? 'location' : undefined"
            @click="onNavigationClick(item.id)"
            >{{ item.label }}</a
          >
        </nav>
        <div class="header-actions">
          <button
            class="motion-toggle icon-button"
            :aria-label="
              reducedMotion
                ? 'Reduced motion is enabled by your system'
                : paused
                  ? 'Enable animations'
                  : 'Pause animations'
            "
            :title="
              reducedMotion
                ? 'System reduced motion is enabled'
                : paused
                  ? 'Enable animations'
                  : 'Pause animations'
            "
            :aria-pressed="!motionEnabled"
            :disabled="reducedMotion"
            @click="paused = !paused"
          >
            <IconGlyph :name="motionEnabled ? 'pause' : 'play'" :size="15" />
          </button>
          <button class="header-contact" :disabled="downloading" @click="saveResume">
            {{ downloading ? 'Preparing…' : 'Resume' }}<IconGlyph name="download" :size="15" />
          </button>
          <button
            ref="menuButton"
            class="mobile-menu-button icon-button"
            :aria-label="navOpen ? 'Close menu' : 'Open menu'"
            :aria-expanded="navOpen"
            aria-controls="mobile-navigation"
            @click="navOpen = !navOpen"
          >
            <IconGlyph :name="navOpen ? 'close' : 'menu'" />
          </button>
        </div>
      </div>
      <nav
        v-if="navOpen"
        id="mobile-navigation"
        class="mobile-navigation"
        aria-label="Mobile navigation"
      >
        <a
          v-for="item in navigation"
          :key="item.id"
          :href="`#${item.id}`"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          @click="onNavigationClick(item.id)"
          >{{ item.label }}<IconGlyph name="arrow" :size="18" /></a
        ><button class="mobile-resume-link" :disabled="downloading" @click="downloadFromMenu">
          {{ downloading ? 'Preparing PDF…' : 'Download resume'
          }}<IconGlyph name="download" :size="18" />
        </button>
      </nav>
    </header>

    <main id="main-content" tabindex="-1">
      <section
        id="home"
        ref="hero"
        class="hero-section"
        :class="{ 'hero-parallax-active': motionEnabled && heroVisible }"
      >
        <div class="hero-atmosphere" aria-hidden="true">
          <motion.div class="starfield" :style="{ y: motionEnabled ? heroStarsY : '0%' }">
            <i
              v-for="star in starfield"
              :key="star.id"
              :style="{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
              }"
            />
          </motion.div>
          <div class="hero-nebula" />
          <div class="hero-coordinate">PORTFOLIO / {{ year }}</div>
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
              <span v-if="roleStart">{{ roleStart }}</span
              ><span class="hero-role-end">{{ roleEnd }}<span class="hero-period">.</span></span>
            </h1>
            <p class="hero-description" data-hero-reveal>{{ resume.tagline }}</p>
            <div class="hero-actions" data-hero-reveal>
              <a
                class="button button-primary"
                :href="resume.experience.length ? '#experience' : '#work'"
                >{{ resume.experience.length ? 'View experience' : 'View projects'
                }}<IconGlyph name="arrow" :size="18" /></a
              ><button class="button button-secondary" :disabled="downloading" @click="saveResume">
                <IconGlyph name="download" :size="17" />{{
                  downloading ? 'Preparing PDF…' : 'Download resume'
                }}
              </button>
            </div>
            <div class="hero-socials" data-hero-reveal>
              <a :href="`mailto:${resume.email}`" aria-label="Send an email"
                ><IconGlyph name="mail" :size="19" /></a
              ><template v-for="link in resume.links" :key="link.label"
                ><a
                  v-if="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="link.label"
                  ><IconGlyph :name="link.icon" :size="18" /></a
                ><span
                  v-else
                  class="unconfigured-social"
                  role="img"
                  :aria-label="`${link.label} profile not added yet`"
                  :title="`${link.label} profile not added yet`"
                  ><IconGlyph :name="link.icon" :size="18" /></span></template
              ><span class="social-divider" /><span>Let’s talk about your team.</span>
            </div>
            <p v-if="resume.isTemplate" class="hero-template-note">
              Sample resume · Ready for your details
            </p>
          </motion.div>
          <div class="hero-visual">
            <SpacePortrait
              :photo="resume.photo"
              :initials="resume.initials"
              :name="resume.name"
              :scroll-progress="heroProgress"
            />
          </div>
        </div>
        <div class="hero-footer container">
          <div class="hero-location">
            <IconGlyph name="pin" :size="14" /><span>{{ resume.location }}</span
            ><span class="location-separator" aria-hidden="true">/</span
            ><span>{{ resume.workPreference }}</span>
          </div>
          <a class="scroll-cue" href="#about"
            ><span>MORE ABOUT ME</span><IconGlyph name="down" :size="16" /></a
          ><span class="hero-edition">RESUME / {{ year }}</span>
        </div>
      </section>

      <section id="about" class="about-section section container">
        <RevealBlock class="about-layout"
          ><div class="section-label"><span class="section-marker" />ABOUT ME</div>
          <div class="about-content">
            <h2>I like making things<br /><span class="muted-heading">easier to use.</span></h2>
            <p class="summary-copy">{{ resume.summary }}</p>
            <div v-if="resume.highlights.length" class="highlights">
              <div v-for="highlight in resume.highlights" :key="highlight.label" class="highlight">
                <strong>{{ highlight.value }}</strong
                ><span>{{ highlight.label }}</span
                ><small>{{ highlight.detail }}</small>
              </div>
            </div>
          </div></RevealBlock
        >
      </section>

      <section
        v-if="resume.experience.length"
        id="experience"
        class="experience-section section container"
      >
        <RevealBlock class="section-heading"
          ><div>
            <p class="section-label"><span class="section-marker" />EXPERIENCE</p>
            <h2>Work experience<span class="accent-period">.</span></h2>
          </div>
          <p>The teams I’ve worked with<br />and what I helped ship.</p></RevealBlock
        >
        <ExperienceTimeline :jobs="resume.experience" />
      </section>

      <section v-if="resume.projects.length" id="work" class="work-section section container">
        <RevealBlock class="section-heading"
          ><div>
            <p class="section-label"><span class="section-marker" />SELECTED WORK</p>
            <h2>Selected projects<span class="accent-period">.</span></h2>
          </div>
          <p>What I built, why I built it,<br />and what I learned.</p></RevealBlock
        >
        <div class="projects-grid">
          <div
            v-for="(project, index) in resume.projects"
            :key="project.id"
            class="project-grid-item"
          >
            <ProjectCard
              :project="project"
              :index="index"
              :opened="selectedProject?.id === project.id"
              @open="openProject"
            />
          </div>
        </div>
        <p v-if="resume.isTemplate" class="template-note">
          <span class="tiny-cross" aria-hidden="true">+</span> These are example projects. Replace
          them with your own work before sharing.
        </p>
      </section>

      <section v-if="resume.skills.length" id="skills" class="skills-section section container">
        <RevealBlock class="section-heading"
          ><div>
            <p class="section-label"><span class="section-marker" />TOOLS & CAPABILITIES</p>
            <h2>Skills & tools<span class="accent-period">.</span></h2>
          </div>
          <p>Tools I use to build,<br />test, and ship websites.</p></RevealBlock
        >
        <SkillsSpotlight :groups="resume.skills" />
      </section>

      <section
        v-if="resume.education.length || resume.certifications.length"
        id="education"
        class="education-section section container"
      >
        <RevealBlock class="section-heading"
          ><div>
            <p class="section-label"><span class="section-marker" />EDUCATION & CERTIFICATIONS</p>
            <h2>Education & learning<span class="accent-period">.</span></h2>
          </div>
          <p>Formal study and<br />learning along the way.</p></RevealBlock
        >
        <div class="education-grid">
          <RevealBlock v-if="resume.education.length" class="credential-group"
            ><div class="credential-group-label">
              <IconGlyph name="book" :size="20" />
              <h3>Education</h3>
            </div>
            <article v-for="item in resume.education" :key="item.title" class="credential">
              <span class="credential-period">{{ item.period }}</span>
              <h4>{{ item.title }}</h4>
              <p class="credential-organization">{{ item.organization }}</p>
              <p>{{ item.description }}</p>
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link"
                >View qualification <IconGlyph name="arrow" :size="15"
              /></a></article></RevealBlock
          ><RevealBlock v-if="resume.certifications.length" :delay="0.1" class="credential-group"
            ><div class="credential-group-label">
              <IconGlyph name="star" :size="20" />
              <h3>Certifications</h3>
            </div>
            <article v-for="item in resume.certifications" :key="item.title" class="credential">
              <span class="credential-period">{{ item.period }}</span>
              <h4>{{ item.title }}</h4>
              <p class="credential-organization">{{ item.organization }}</p>
              <p>{{ item.description }}</p>
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link"
                >Verify credential <IconGlyph name="arrow" :size="15"
              /></a></article
          ></RevealBlock>
        </div>
      </section>

      <section
        v-if="additionalSections.length || resume.languages.length || resume.interests.length"
        id="beyond"
        class="beyond-section section container"
      >
        <RevealBlock class="section-heading"
          ><div>
            <p class="section-label"><span class="section-marker" />BEYOND THE DAY JOB</p>
            <h2>A little more about me<span class="accent-period">.</span></h2>
          </div></RevealBlock
        >
        <div class="beyond-grid">
          <RevealBlock
            v-for="section in additionalSections"
            :key="section.title"
            class="beyond-group"
            ><h3>{{ section.title }}</h3>
            <div v-for="item in section.items" :key="item.title" class="additional-item">
              <a
                v-if="item.url"
                :href="item.url"
                class="text-link"
                target="_blank"
                rel="noopener noreferrer"
                >{{ item.title }}<IconGlyph name="arrow" :size="15"
              /></a>
              <h4 v-else>{{ item.title }}</h4>
              <p>{{ item.detail }}</p>
            </div></RevealBlock
          ><RevealBlock
            v-if="resume.languages.length || resume.interests.length"
            class="beyond-group"
            ><template v-if="resume.languages.length"
              ><h3>Languages</h3>
              <p v-for="language in resume.languages" :key="language.name" class="language-row">
                <span>{{ language.name }}</span
                ><span>{{ language.proficiency }}</span>
              </p></template
            ><template v-if="resume.interests.length"
              ><h3 class="interests-heading">Outside the screen</h3>
              <p class="interests-list">{{ resume.interests.join(' · ') }}</p></template
            ></RevealBlock
          >
        </div>
      </section>

      <section id="contact" class="contact-section">
        <div class="contact-orbit" aria-hidden="true">
          <div />
          <span>✦</span>
        </div>
        <div class="container contact-inner">
          <RevealBlock
            ><div class="availability"><span class="status-dot" />{{ resume.availability }}</div>
            <p class="section-label">GET IN TOUCH</p>
            <h2>
              Have a role<br /><span>in mind?</span
              ><svg class="contact-spark" viewBox="0 0 60 60" fill="none" aria-hidden="true">
                <path
                  d="M30 2v56M2 30h56M10 10l40 40M10 50 50 10"
                  stroke="currentColor"
                  stroke-width="2"
                />
              </svg>
            </h2>
            <p class="contact-description">
              Tell me a little about your team and what you’re building.<br />I’d be happy to talk.
            </p>
            <div class="contact-actions">
              <a :href="`mailto:${resume.email}`" class="contact-email"
                >{{ resume.email }}<IconGlyph name="arrow" :size="27" /></a
              ><button
                class="copy-button icon-button"
                aria-label="Copy email address"
                title="Copy email address"
                @click="copyEmail"
              >
                <IconGlyph name="copy" :size="18" />
              </button>
            </div>
            <div class="contact-details">
              <span><IconGlyph name="pin" :size="14" />{{ resume.location }}</span
              ><span>{{ resume.timezone }}</span
              ><span>{{ resume.workPreference }}</span>
            </div>
            <div class="contact-secondary">
              <template v-for="link in resume.links" :key="link.label"
                ><a
                  v-if="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-link"
                  >{{ link.label }}<IconGlyph name="arrow" :size="15" /></a
                ><span v-else class="profile-placeholder"
                  >{{ link.label }}<small>Profile not added</small></span
                ></template
              ><button class="text-link" :disabled="downloading" @click="saveResume">
                {{ downloading ? 'Preparing PDF…' : 'Download resume'
                }}<IconGlyph name="download" :size="16" />
              </button></div
          ></RevealBlock>
        </div>
      </section>
    </main>

    <footer class="site-footer container">
      <a class="brand footer-brand" href="#home"
        ><span class="footer-star" aria-hidden="true">✳</span>{{ resume.name }}.</a
      >
      <p>{{ resume.role }} · {{ year }}</p>
      <a href="#home" class="back-to-top">BACK TO TOP<IconGlyph name="arrow" :size="15" /></a>
      <p v-if="resume.isTemplate" class="footer-template-note">
        Sample resume · The experience and projects are examples. Add your own details before
        sharing.
      </p>
    </footer>
    <div class="notice" :class="{ 'notice-visible': notice }" role="status" aria-live="polite">
      {{ notice }}
    </div>

    <ProjectDetails
      :project="selectedProject"
      :is-template="resume.isTemplate"
      @close="selectedProject = null"
    />
  </div>
</template>
