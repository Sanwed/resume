# Personal Orbit

A space-themed resume and portfolio template, built with Vue 3, TypeScript, Vite,
and Motion for Vue. Includes a centered portrait, a rotating spiral galaxy with cursor repulsion,
scroll reveals, project case studies, and a downloadable PDF resume.

## Run locally

```sh
npm install
npm run dev
```

Open the address printed by Vite. `/` redirects to `/frontend`.

## Make it yours

Resume details live in **`src/data/resume.ts`**.
The Skills hover colors are editable in **`src/data/skillColors.ts`**.

1. Replace the name, role, summary, location, availability, email, phone, and social URLs.
   Set `phone.number` to an international number to enable calling; leave it `null` for a placeholder.
2. Put your photo in `public/images/` and update `photo`:

   ```ts
   photo: {
     src: '/images/portrait.webp',
     alt: 'Portrait of Your Name',
     objectPosition: 'center 30%',
   },
   ```

   A portrait around 800 × 1000 px works well. Adjust `objectPosition` to keep
   your face in the frame. An empty or broken photo falls back to the placeholder.

3. Replace the example experience, projects, skills, education, and credentials.
   Use only achievements and metrics you can substantiate.
   Each experience entry has a company-logo slot on the spacecraft path:

   ```ts
   logo: { src: '/images/companies/my-company.svg', alt: 'My Company logo' },
   ```

   Add the image under `public/images/companies/`. Empty or broken paths show
   the logo placeholder. Logos keep their original proportions inside the frame.

4. Add project `liveUrl` and `sourceUrl` values. Empty links remain hidden.
   Add an optional project screenshot to replace its static image placeholder:

   ```ts
   image: { src: '/images/my-project.webp', alt: 'My project dashboard' },
   ```

   The modal has a separate `media` array. Its first slide is a muted, looping
   video, followed by screenshots. Local placeholders are included in
   `public/media/`. Replace their paths and captions, then remove `placeholder: true`:

   ```ts
   media: [
     {
       type: 'video',
       src: '/media/my-walkthrough.mp4',
       poster: '/images/my-video-poster.webp',
       caption: 'A quick walkthrough of the product',
       // For spoken content, add captions:
       // captions: { src: '/media/walkthrough.vtt', language: 'en', label: 'English' },
     },
     {
       type: 'image',
       src: '/images/my-project-desktop.webp',
       alt: 'Reporting dashboard with date filters and a comparison chart',
       caption: 'Comparing two reporting periods',
     },
   ],
   ```

   Images keep their proportions inside a fixed media frame. Set `media: []`
   to show just the case study.

5. Edit `teaching` with your school, subject, dates, and responsibilities. Remove an
   optional section by setting its array to `[]`. Education and certification samples
   are labeled while `isTemplate` is true; replace these with your own qualifications.
   Add translated page URLs to `siteLanguages` when available. The language button
   currently shows English; it does not translate the page automatically.
6. Set `isTemplate: false` after replacing all example content. This removes the
   template notices on the page and in the PDF.

The PDF is created from the same resume data when **Download resume** is clicked.
Its embedded Manrope fonts support Latin and Cyrillic text. The page also has a
print stylesheet for the browser's Print / Save as PDF command.

## Design and behavior

- Change colors, typography, spacing, and responsive styles in `src/assets/main.css`.
- The header language menu links to configured translations and identifies the current language.
- Motion respects system reduced motion and any previously saved pause preference.
- Background stars belong to the page, so native scrolling reveals new star fields without a separate scrolling animation. Each region has a unique mix of cool and warm stars, pinpoints, brighter flares, double stars, and sparse clusters. Visible regions drift and twinkle gently. Occasional comets cross from the upper left toward the lower right, with shorter trails on small screens.
- Stars, planets, and frontend technology logos scatter away from the cursor, then settle back into their orbits. The hero includes Vue, React, Nuxt, Next.js, TypeScript, and JavaScript; edit the `technologies` array in `src/components/ConstellationField.vue` to change the selection. The portrait moves gently opposite the pointer and returns to center when the pointer leaves.
- Technology logos share one orbital speed and evenly spaced positions. Their cursor movement is bounded, with a minimum gap between the discs.
- Scrolling moves the hero stars, text, and portrait at different speeds to create depth.
- A compact outlined pointer glows over links and contracts on click. Touch, text fields, dialogs, keyboard navigation, and forced-color mode retain the native cursor.
- Pausing animations or enabling system reduced motion disables the custom cursor, galaxy motion, pointer parallax, and hero scroll parallax.
- Pausing or enabling reduced motion stops star drift, twinkling, and comets. Background animation also pauses while the tab is hidden.
- Ambient orbital movement pauses when the hero is offscreen or the tab is hidden.
- Scroll remains native. Resume content is visible before reveal animations run.
- The Experience section has a spacecraft that follows a curved route as you scroll. Company-logo waypoints light up beside each role. The ship follows the forward tangent of the route, including when scrolling back up. The route adapts to the actual height of each job and becomes a narrow track on mobile. Pausing animations, requesting reduced motion, leaving the section, or hiding the tab stops the flight and ambient effects.
- Skills stay visible in four groups. Hovering a skill gently fades in its own colored background and a small glow around its marker. The effect stays fixed to the row. Keyboard focus and touch presses use the same highlight; Tab enters each group and arrow keys move through its skills. Skills with project evidence open an animated popover, with Escape, outside click, keyboard navigation, and focus restoration. Popovers also include projects that list a skill in their technology stack. The short fades respect reduced motion. Labels stay still and readable; printed skills remain a plain list.
- Project previews are static images, with a placeholder for empty or broken image paths. Preview buttons and project titles both open the case study. Experience, previews, and project dialogs share the same colored technology chips.
- Project dialogs fade and lift gently on opening, then fade out on closing. Card artwork and carousel media keep their dimensions. These transitions respect reduced motion. Each dialog has a video-first media carousel, previous/next buttons, direct slide selection, and arrow-key navigation. Slides only change when selected. The native dialog supports Escape and backdrop clicks, keeps its close button visible, and returns focus to the project card.
- Videos autoplay muted and inline, with native playback controls. Changing slides or closing the dialog stops playback; reopening starts at the first slide. Pausing animations or requesting reduced motion disables autoplay, and videos pause while the tab is hidden. Native video keyboard shortcuts remain available.
- Fonts are served locally; the page does not request third-party assets at runtime.

## Validate and build

```sh
npm run type-check
npm run lint
npm run build
npm run preview
```

The production files are written to `dist/`. Configure your static host to serve
`index.html` for `/frontend` because the project uses HTML5 history routing.

## Credits

[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and
[Manrope](https://fonts.google.com/specimen/Manrope) use the SIL Open Font License;
license files are included in `public/fonts/`. Animations use
[Motion for Vue](https://motion.dev/docs/vue-quick-start). Project covers use static, replaceable image placeholders.

Contact icons come from the [Tabler outline collection on Icônes](https://icones.js.org/collection/tabler).
Their MIT license is included in `public/licenses/tabler-icons.txt`.
Popover positioning uses [Floating UI for Vue](https://floating-ui.com/docs/vue).

Technology marks are served locally from `public/images/technologies/`.
The Nuxt mark comes from its [official design kit](https://nuxt.com/design-kit).
The other marks come from [Devicon](https://github.com/devicons/devicon);
its MIT license is included alongside the SVGs.
