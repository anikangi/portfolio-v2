# Portfolio V2 Skeleton Plan

## Goals

- Keep current live site ([https://anikangi.github.io/](https://anikangi.github.io/)) unchanged.
- Build the new site in separate repo `portfolio-v2`.
- Deploy preview to [https://anikangi.github.io/portfolio-v2/](https://anikangi.github.io/portfolio-v2/) via GitHub Pages.
- Implement the structural skeleton only (no final design, animations, or polish yet).
- Map exactly to your content blocks: Nav Bar, Home, Experience, Projects, About, Contact.

## Technical Approach

- Use Astro + TypeScript for page structure and static rendering.
- Keep all content in typed TS data during this phase for easy iteration.
- Configure Astro `site` + `base` for GitHub Pages subpath deployment.
- Deploy via GitHub Actions (Astro official Pages workflow pattern).

## Repo + Project Bootstrap

- Create a new GitHub repository `portfolio-v2`.
- Scaffold Astro project with React + TypeScript.
- Enable strict TypeScript checks.
- Add standard scripts (`dev`, `build`, `preview`).

Planned core files:

- `portfolio-v2/package.json`
- `portfolio-v2/astro.config.mjs`
- `portfolio-v2/tsconfig.json`
- `portfolio-v2/src/env.d.ts`

## Skeleton Information Architecture

Use a single-page structure with in-page anchor navigation.

Planned routes:

- `portfolio-v2/src/pages/index.astro` (all sections)
- `portfolio-v2/src/pages/404.astro` (fallback)

## Global Layout and Nav

- Nav Bar is a global component, not a section.

Nav order:

- Experience
- Projects
- About
- Contact
- Resume (button)

Resume button behavior:

- Opens provided Google Drive resume link in a new tab.

Section IDs on `index.astro`:

- `#home`
- `#experience`
- `#projects`
- `#about`
- `#contact`

Navigation behavior:

- Nav items link to hash anchors (`/#experience`, `/#projects`, `/#about`, `/#contact`).
- IDs remain stable so future design/CSS work does not break nav behavior.
- Anchor links are base-path safe for `/portfolio-v2` deployment.

Planned reusable components:

- `portfolio-v2/src/layouts/BaseLayout.astro`
- `portfolio-v2/src/components/site/Nav.astro`
- `portfolio-v2/src/components/site/Header.astro`
- `portfolio-v2/src/components/site/Footer.astro`
- `portfolio-v2/src/components/sections/LandingSection.astro`
- `portfolio-v2/src/components/sections/ExperienceSection.astro`
- `portfolio-v2/src/components/sections/ProjectsSection.astro`
- `portfolio-v2/src/components/sections/AboutSection.astro`
- `portfolio-v2/src/components/sections/ContactSection.astro`
- `portfolio-v2/src/components/cards/ProjectCard.astro` (or `.tsx` if interactive)
- `portfolio-v2/src/components/cards/ExperienceCard.astro` (or `.tsx` if interactive)

## Section-by-Section Content Mapping

### Landing

- Render `Hi, I'm Anika.`
- Render one-liner:
  - `I find meaning in demystifying complexity and automating the ordinary, empowering humans to imagine bigger.`

### Experience

Render five entries exactly as provided:

- Samsara (current SWE + prior SWE intern)
- University of Michigan DSA Instructional Aide
- University of Michigan DSA Peer Mentor
- Atlas Digital Consulting Club multi-role progression
- Auxano Technology Consultants SWE Intern

### Projects

Primary list:

- `anikangi.github.io`
- User-level Thread Library
- Static Router
- Keep one-liner field in schema even when currently empty.

### About

Render:

- intro paragraph (name, role, location)
- quote block: `Challenge is a vector. It needs magnitude and direction.`
- philosophy paragraphs
- interests list (electric guitar, writing, movement, etc.)

### Contact

- Render one-liner: `Let's imagine together`
- Render email: `anika.angi@gmail.com`
- Render external links: GitHub, LinkedIn, Instagram via icon links.

## Content Modeling for This Skeleton

Use typed TypeScript data (not markdown collections yet) so all provided content is centralized and strongly typed.

`portfolio-v2/src/types/content.ts`:

- `NavItem`
- `ExperienceItem`
- `ProjectItem`
- `AboutContent`
- `ContactContent`
- `SiteContent`

`portfolio-v2/src/data/siteContent.ts`:

- stores all final provided content
- includes `resumeUrl` for navbar button

## GitHub Pages Deployment Plan

Configure `portfolio-v2/astro.config.mjs`:

- `site: 'https://anikangi.github.io'`
- `base: '/portfolio-v2'`

Then:

- Add workflow `portfolio-v2/.github/workflows/deploy.yml` using Astro's GitHub Pages action flow.
- In GitHub repo settings, set Pages source to GitHub Actions.
- Push `main` and verify [https://anikangi.github.io/portfolio-v2/](https://anikangi.github.io/portfolio-v2/).

## Validation Checklist

- Local `astro build` and `astro preview` succeed.
- Navbar order matches exactly: Experience, Projects, About, Contact, Resume.
- Anchor nav scrolls to correct sections.
- Resume button opens external Google Drive link.
- View More reveals additional projects and can collapse/expand reliably.
- All links and assets resolve correctly under `/portfolio-v2`.
- `404` page renders for unknown routes.
- GitHub Actions deploy succeeds and public URL loads.

## Scope Guardrails (This Phase)

- No visual design system implementation.
- No advanced CSS styling or animation work.
- No CMS integration.
- Focus on stable layout, section structure, and typed content wiring.

