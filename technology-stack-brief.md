# Technology Stack Brief

## Summary

Build the website as a statically generated collection of plain HTML pages using Eleventy. The source will contain one editable HTML file for the home page and one archived HTML file for each of the 11 projects. Eleventy will use the front matter of the 10 files tagged `projects` for the overview, apply a shared layout and generate the final site for deployment to GitHub Pages.

The browser-facing website will use semantic HTML and CSS, with client-side JavaScript permitted for useful interactions and component-library behaviour. A maintained CSS framework and component library may be used to standardise the design, with any necessary processing performed at build time. The site will contain no CMS, database, or browser application framework.

## Objective

Use a maintainable technical stack that supports a consistent, professional, accessible interface and keeps the website easy to edit and build while avoiding repeated layout code across the site. Established, maintained dependencies are welcome when they improve consistency or maintainability.

## Problem to Solve

The project overview needs a single source for project metadata. A small static build step is needed to keep that information in one place without introducing unnecessary client-side technology.

## Target Users

### Website users

- The project owner's supervisor and other IPHES-CERCA colleagues.
- A scientific audience without assumed software-development knowledge.
- External visitors interested in the public project portfolio.

### Website maintainer

- A single maintainer who wants to edit project text directly in HTML files.
- Codex may assist with image integration, structural changes, and maintenance tasks.

## Scope

- One source HTML template for the home page, generated in four languages.
- One source HTML template each for the About and contact pages, generated in four languages using the shared layout.
- One unpublished archived HTML file for each of the 11 former project pages; EasyLog is retained without the `projects` tag and excluded from the overview.
- Shared site-level elements such as the document shell, navigation, header, and footer.
- A small front matter block at the start of each project file for structured metadata.
- Shared CSS and a consistent component system across every page, potentially based on a maintained CSS framework and component library.
- Static asset folders for project logos and header banner images.
- An Eleventy build that produces deployable HTML and assets.
- Automatic build and deployment to GitHub Pages through GitHub Actions.
- Local development commands for previewing and building the site.

## Out of Scope

- React, Vue, Svelte, Astro, or another browser/component framework.
- A CMS, database, application server, or authentication layer.
- Automatic GitHub repository synchronisation.

- Editing the generated output by hand.

## Constraints

- The deployed website must consist only of static files compatible with GitHub Pages.
- Public content is available in Catalan, Spanish, English and French.
- Text must be easy to edit in individual HTML source files.
- Images will be stored in project-specific asset directories.
- Common presentation and structural code must not be unnecessarily duplicated.
- Core content and navigation should remain accessible without JavaScript where practical; interactive enhancements may require JavaScript.
- Source paths and generated URLs must work under the default GitHub Pages project-site subpath.
- Dependencies must be justified, explicit, maintained, and pinned through the package lockfile. CSS build tooling and preprocessors are permitted when required by the selected solution.

## Decisions Already Made

### Static site generator: Eleventy

Eleventy remains the selected static site generator after considering Astro and the option of maintaining plain HTML without a generator. It is selected because it:

- accepts HTML as a source template format;
- supports shared layouts and reusable includes;
- generates ordinary static HTML;
- adds no client-side JavaScript by default;
- supports reusable templates without requiring a browser application framework;
- already powers the site's shared project layout and generated project overview, avoiding a migration without a demonstrated need.

Client-side JavaScript and a component library can be integrated with Eleventy. Revisit the generator if concrete future requirements make the cost of integrating or maintaining components materially greater than the cost of migration.

### Content format

Each project has an archived `.html` source file with `permalink: false` so it is not published. The main body will contain semantic HTML for the project's sections.

Each file may begin with a small YAML front matter block containing reusable metadata, for example:

```yaml
---
title: MetadataGenerator
summary: One-sentence project description.
logo: /assets/projects/metadata-generator/logo.svg
banner: /assets/projects/metadata-generator/banner.jpg
order: 7
projectType: tool
status: alpha version
repository: https://github.com/blebrun001/MetadataGenerator
licenseName: GNU General Public License v3.0
layout: project.html
---
```

The optional `cardImage` and `cardImageAlt` fields replace a card logo with a full-width photograph and its alternative text. The optional `banner` field identifies the project-page header image and is omitted while the shared approved placeholder is used. The optional `licenseName` field is included only when a repository licence file has been verified; it records the verified licence in the archived source. The exact fields will be defined once and used consistently across all projects. The home page will use metadata from files tagged `projects` to build the project overview, avoiding a second manually maintained project list.

Translations of shared interface text, project summaries and About content live in `_data/translations.json`; English project summaries remain in project front matter. English URLs stay at the site root and other languages use `/ca/`, `/es/`, and `/fr/`. The language menu links to the corresponding page.

The optional `downloadRelease` field adds a link to the latest GitHub release using the project's repository URL. It is enabled for COR-IPHES Offline, Dataverse Uploader, EasyPhotogrammetry, and Integrated Photogrammetry Assistant.

### Front-end stack

- Semantic HTML for structure and content.
- CSS with custom properties for colours, spacing, typography, widths, and other design tokens; a maintained CSS framework and component library may supply the shared component styles.
- Client-side JavaScript is permitted for useful functionality and component-library behaviour; dependencies and interactions must be maintainable and accessible.
- Use DaisyUI with the built-in `lofi` theme, compiled with Tailwind CSS during the Eleventy build. Keep the site's existing design customisations focused on its layout and identity.
- Prefer documented, supported component-library customisation over ad hoc component implementations. Check components and their interactions for accessibility in their actual context.
- Roboto loaded from Google Fonts, as established in the main project brief, with an appropriate system sans-serif fallback.
- Verified licence metadata remains in the archived project sources.

### Contact form

A dedicated Formspree endpoint handles contact form submissions and must be configured to notify blebrun@iphes.cat. Set the endpoint in `_data/contact.json`; do not display the coordinator’s email address on the contact page. The static form supports native submission without JavaScript.

### Deployment

GitHub Actions will:

1. run when changes are pushed to the default branch;
2. install the pinned Node.js dependencies;
3. run the Eleventy production build;
4. upload the generated static directory as a GitHub Pages artifact;
5. deploy that artifact to GitHub Pages.

Generated files will be build artifacts and will not be edited manually.

### Proposed source structure

```text
website/
├── _includes/
│   ├── layouts/
│   │   ├── base.html
│   │   └── project.html
│   └── partials/
│       ├── header.html
│       └── footer.html
├── assets/
│   ├── css/
│   │   └── site.css
│   └── projects/
│       └── project-slug/
│           ├── logo.*
│           └── banner.*
├── archive/
│   └── projects/
│       └── project-slug.html
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── index.html
├── eleventy.config.js
├── package.json
└── package-lock.json
```

The generated output directory will be excluded from normal source editing.

## Assumptions

- The maintainer is comfortable running a small number of Node.js commands when working locally.
- GitHub Actions will be allowed to deploy to the repository's GitHub Pages environment.
- All page content can be represented with HTML and CSS alone.
- Codex can be used when a layout-wide change or image integration would otherwise be repetitive.
- Eleven archived project files remain a small enough content set for file-based maintenance.

## Open Questions

These questions are non-blocking and can be resolved during implementation:

- Which supported Node.js version and exact Eleventy release will be pinned at implementation time?
- Should Roboto remain remotely loaded from Google Fonts or be self-hosted to remove the external runtime request?

## Success Criteria

The technology choice is successful when:

- a maintainer can edit each project’s overview metadata in one clearly named archived HTML file;
- shared site elements can be changed once and propagated to every generated page;
- the home-page project list is generated from project metadata rather than duplicated manually;
- `npm run build` produces the complete static website without warnings or manual post-processing;
- JavaScript-powered interactions work as intended and are accessible by keyboard;
- core content and navigation remain accessible without JavaScript where practical;
- a push to the default branch automatically builds and deploys the site through GitHub Actions;
- the deployed site works at the default GitHub Pages project URL on desktop and mobile;
- a new project can be added by creating one unpublished archived HTML file and its asset directory, without changing application code.

## Next Steps

1. Confirm the remaining non-blocking URL and font-delivery choices during implementation.
2. Scaffold the minimal Eleventy project and pin its dependencies.
3. Implement the shared base and project layouts.
4. Define and document the final front matter schema.
5. Select and document the component approach, then establish the shared design tokens and responsive page structure.
6. Add the home page and 11 project HTML source files.
7. Configure asset copying and GitHub Pages subpath handling.
8. Add and test the GitHub Actions deployment workflow.
9. Verify the generated HTML, links, accessibility, and responsive behaviour before publishing.
