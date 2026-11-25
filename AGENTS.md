# AGENTS.md

## Project purpose

Build and maintain **website**, a public English-language catalogue of the technical projects developed by the **Coordinator of IPHES-CERCA Collections Digitisation**.

The primary audience is the project owner's supervisor and other IPHES-CERCA colleagues. Write first for scientists who are not assumed to have a software-development background. The site is a presentation of the role's projects, not a personal portfolio, a product-download portal, or an official IPHES-CERCA website.

Before making a substantial product, content, architecture, or design decision, read:

- `technical-projects-website-brief.md`
- `technology-stack-brief.md`

These briefs are the source of truth. Do not silently expand the scope or contradict a decision recorded there.

## Non-negotiable requirements

- Publish static files to the default GitHub Pages project-site URL.
- Use Eleventy to generate plain HTML pages.
- Use semantic HTML and native CSS only in the browser-facing site.
- Do not add client-side JavaScript, a browser framework, a CSS framework, a preprocessor, a CMS, a database, a server, authentication, analytics, search, or automatic GitHub synchronisation.
- The complete site must remain usable with JavaScript disabled.
- Keep dependencies few, explicit, and locked in `package-lock.json`.
- Handle the GitHub Pages repository subpath correctly in all generated URLs and asset paths. Do not assume deployment at `/`.
- Do not hand-edit generated output. Change source files, layouts, includes, or assets and rebuild.
- Keep all public-facing copy in English.
- Support desktop and mobile layouts and follow accessible web practices.

## Information architecture

The initial release contains one home page and one detail page for each of these 11 projects:

- archiphes
- botaniphes
- COR-IPHES Offline
- COR-IPHES Viewer
- Dataverse Uploader
- EasyLog
- EasyPhotogrammetry
- Integrated Photogrammetry Assistant
- MetadataGenerator
- palynoIPHES
- tecnoteca

Display projects alphabetically from A to Z on the home page. Generate the overview from project front matter; do not maintain a second hard-coded project list.

Each home-page card must contain the project name, logo, one-sentence summary, and a link to its detail page.

Each project page must present its accessible explanation before its technical material, using this order:

1. Scientific context
2. Problem
3. Solution
4. How it works
5. Current state
6. Next steps
7. Technical section: architecture and technologies
8. License, shown only when the repository contains a verified licence file

The conditional licence block must display the full licence name without an additional action or link. Omit the block when no licence is verified; do not infer a licence or add provisional absence text.

Every project needs at least one logo and one header banner image. Use the shared approved placeholder treatment only when the corresponding image is unavailable. At initial release, header banners are expected to be placeholders. Do not add a dedicated gallery section. Present the GitHub repository as a compact badge near the project introduction rather than as a separate section.

## Content and evidence rules

- Treat each project's README, documentation, source tree, configuration, and repository assets as the only authoritative evidence for its initial copy.
- Inspect the repository before drafting or changing factual project content.
- Do not infer capabilities, maturity, architecture, status, roadmap, users, or scientific value that the repository does not support.
- Omit missing factual information. Never fill gaps with provisional copy, fabricated facts, or generic claims.
- Placeholders are allowed for missing logos and header banner images only, not for text.
- Keep scientific explanations concrete and understandable before introducing implementation terminology.
- Separate verified current behaviour from planned next steps.
- Preserve visible GitHub links for public and private repositories. Do not imply that every visitor can access a private repository.
- Do not add contact, blog/news, search, downloads, analytics, multilingual content, or biography sections unless the briefs are explicitly revised.

## Expected source structure

Follow this structure unless a brief-backed implementation need justifies a small change:

```text
_includes/
  layouts/
    base.html
    project.html
  partials/
    header.html
    footer.html
assets/
  css/
    site.css
  projects/
    project-slug/
      logo.*
      banner.*
projects/
  project-slug.html
.github/
  workflows/
    deploy-pages.yml
index.html
eleventy.config.js
package.json
package-lock.json
```

Use one editable HTML source file per project. Put shared document structure, navigation, header, footer, metadata, and repeated project-page presentation in layouts or includes rather than duplicating them.

Store project images under `assets/projects/<project-slug>/`. Use stable lowercase kebab-case slugs for directories and URLs.

## Project front matter

Define one small, documented schema and apply it consistently. At minimum, project metadata should cover:

```yaml
---
title: Project name
summary: Evidence-based one-sentence description.
logo: /assets/projects/project-slug/logo.svg
banner: /assets/projects/project-slug/banner.jpg
order: 1
projectType: collection
repository: https://github.com/blebrun001/repository
licenseName: GNU General Public License v3.0
layout: project.html
---
```

The `projectType` field must be `collection`, `tool`, or `side project`. The `banner` field is optional only while the shared approved header placeholder is in use. The optional `licenseName` field must appear only when supported by a verified repository licence file. Add fields only when they remove real duplication or enable a required feature. Keep substantive page copy in semantic HTML, not in a large metadata object.

## Visual direction

- Create a restrained, minimalist identity inspired by International Typographic Style / Swiss Style and distinct from the official IPHES-CERCA identity.
- Use a light, black-and-white interface.
- Use Roboto with an appropriate system sans-serif fallback.
- Centralise colours, spacing, type scale, widths, borders, and other recurring values as CSS custom properties.
- Prefer strong hierarchy, alignment, whitespace, and legibility over decoration.
- Do not add animation for its own sake. There must be no script-driven animation.
- Make placeholders visually consistent with the design system and clearly distinguishable from real project assets.

## Accessibility and HTML quality

- Use landmarks and a logical heading hierarchy.
- Provide meaningful alternative text for informative images; use empty `alt` text only for genuinely decorative images.
- Ensure keyboard-visible focus states, adequate colour contrast, and comfortably sized interactive targets.
- Do not use colour alone to communicate meaning.
- Include useful page titles and metadata through the shared base layout.
- Avoid unnecessary ARIA when native HTML expresses the correct semantics.
- Keep navigation consistent and make it easy to return from a project page to the overview.

## Local development and verification

Once the project is scaffolded, expose at least these conventional commands in `package.json`:

- `npm run dev` for local preview
- `npm run build` for a production build

Before considering a change complete:

1. Install dependencies with the lockfile-aware command appropriate to the task (`npm ci` for a clean verification run).
2. Run `npm run build` and resolve warnings or errors.
3. Confirm that generated pages contain no client-side JavaScript.
4. Check internal links and assets under the configured GitHub Pages subpath, not only at localhost root.
5. Inspect the home page and representative project pages at desktop and mobile widths.
6. Check semantic structure, keyboard navigation, focus visibility, contrast, image alternatives, and repository links.
7. Confirm that home-page metadata and detail-page content agree.

When changing shared layouts or CSS, inspect every page type. When changing project metadata or assets, inspect the affected home-page card and project page.

## Deployment

Use GitHub Actions to install the pinned Node.js dependencies, run the Eleventy production build, upload the generated directory as a GitHub Pages artifact, and deploy it. The workflow should run on pushes to the default branch and may support manual dispatch.

Do not commit or edit build artifacts unless the final deployment design explicitly requires tracked output. Never include secrets or repository credentials in site source or generated files.

## Change discipline

- Prefer the smallest implementation that satisfies the briefs.
- Reuse layouts, includes, CSS tokens, and front matter instead of copying structures between pages.
- Do not introduce abstractions for hypothetical growth beyond this 12-page site.
- Preserve unrelated user changes.
- If a request conflicts with the briefs, identify the conflict before implementing it.
- If repository evidence and existing site copy disagree, flag the discrepancy and favour verified repository evidence unless the project owner confirms otherwise.
- Update the relevant brief and this file when an approved decision changes project scope or technical constraints.

## Decisions still open

Do not treat these as settled until implementation resolves and documents them:

- the supported Node.js version and exact pinned Eleventy release;
- clean directory-style project URLs versus `.html` URLs (clean URLs are preferred);
- remote Google Fonts loading versus self-hosting Roboto.

Choose among them based on GitHub Pages reliability, maintainability, privacy, and simplicity, then keep configuration and documentation consistent with the decision.
