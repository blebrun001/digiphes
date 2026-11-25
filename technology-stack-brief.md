# Technology Stack Brief

## Summary

Build the website as a statically generated collection of plain HTML pages using Eleventy. The source will contain one editable HTML file for the home page and one editable HTML file for each of the 11 projects. Eleventy will apply shared layouts and generate the final site for deployment to GitHub Pages.

The browser-facing website will use semantic HTML and native CSS only. It will contain no client-side JavaScript, animations, CMS, database, or application framework.

## Objective

Use the smallest technical stack that keeps the website easy to understand, edit, build, and maintain while avoiding repeated layout code across 12 pages.

## Problem to Solve

Writing 12 completely independent HTML documents would be simple initially, but shared elements such as navigation, metadata, headers, and footers would be duplicated. A small static build step is needed to keep those elements in one place without introducing unnecessary client-side technology.

## Target Users

### Website users

- The project owner's supervisor and other IPHES-CERCA colleagues.
- A scientific audience without assumed software-development knowledge.
- External visitors interested in the public project portfolio.

### Website maintainer

- A single maintainer who wants to edit project text directly in HTML files.
- Codex may assist with image integration, structural changes, and maintenance tasks.

## Scope

- One source HTML file for the home page.
- One source HTML file for each of the 11 project pages.
- A shared project-page layout.
- Shared site-level elements such as the document shell, navigation, header, and footer.
- A small front matter block at the start of each project file for structured metadata.
- Native CSS shared by every page.
- Static asset folders for project logos and header banner images.
- An Eleventy build that produces deployable HTML and assets.
- Automatic build and deployment to GitHub Pages through GitHub Actions.
- Local development commands for previewing and building the site.

## Out of Scope

- Client-side JavaScript.
- Animations and transitions that require scripting.
- React, Vue, Svelte, Astro, or another browser/component framework.
- Tailwind CSS, Bootstrap, Sass, or another CSS framework or preprocessor.
- A CMS, database, server, API, or authentication layer.
- Automatic GitHub repository synchronisation.
- Multilingual content.
- Editing the generated output by hand.

## Constraints

- The deployed website must consist only of static files compatible with GitHub Pages.
- All public content will remain in English.
- Text must be easy to edit in individual HTML source files.
- Images will be stored in project-specific asset directories.
- Common presentation and structural code must not be unnecessarily duplicated.
- The generated site must work without JavaScript enabled.
- Source paths and generated URLs must work under the default GitHub Pages project-site subpath.
- Dependencies must be kept few, explicit, and pinned through the package lockfile.

## Decisions Already Made

### Static site generator: Eleventy

Eleventy will provide the compilation layer. It is selected because it:

- accepts HTML as a source template format;
- supports shared layouts and reusable includes;
- generates ordinary static HTML;
- adds no client-side JavaScript by default;
- requires substantially less abstraction than a component framework for this project.

### Content format

Each project will have its own editable `.html` source file. The main body will contain semantic HTML for the project's sections.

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

The optional `banner` field identifies the project-page header image and is omitted while the shared approved placeholder is used. The optional `licenseName` field is included only when a repository licence file has been verified; it generates the conditional licence card after the technical section. The exact fields will be defined once and used consistently across all projects. The home page will use this metadata to build the project overview, avoiding a second manually maintained project list.

### Front-end stack

- Semantic HTML for structure and content.
- Native CSS with custom properties for colours, spacing, typography, widths, and other design tokens.
- No client-side JavaScript.
- No CSS framework or preprocessor.
- Roboto loaded from Google Fonts, as established in the main project brief, with an appropriate system sans-serif fallback.
- A conditional licence card in the project bento layout, sourced from manually maintained project metadata and omitted when no licence file is verified.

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
├── projects/
│   └── project-slug.html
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
- Eleven project pages plus the home page remain a small enough content set for file-based maintenance.

## Open Questions

These questions are non-blocking and can be resolved during implementation:

- Which supported Node.js version and exact Eleventy release will be pinned at implementation time?
- Should the generated project URLs use `/projects/project-slug/` or `/projects/project-slug.html`? Clean directory-style URLs are the default recommendation.
- Should Roboto remain remotely loaded from Google Fonts or be self-hosted to remove the external runtime request?

## Success Criteria

The technology choice is successful when:

- a maintainer can find and edit each project's text in one clearly named HTML source file;
- shared site elements can be changed once and propagated to every generated page;
- the home-page project list is generated from project metadata rather than duplicated manually;
- `npm run build` produces the complete static website without warnings or manual post-processing;
- the generated website contains no client-side JavaScript;
- all pages remain usable with JavaScript disabled;
- a push to the default branch automatically builds and deploys the site through GitHub Actions;
- the deployed site works at the default GitHub Pages project URL on desktop and mobile;
- a new project can be added by creating one HTML file and its asset directory, without changing application code.

## Next Steps

1. Confirm the remaining non-blocking URL and font-delivery choices during implementation.
2. Scaffold the minimal Eleventy project and pin its dependencies.
3. Implement the shared base and project layouts.
4. Define and document the final front matter schema.
5. Create the native CSS design system and responsive page structure.
6. Add the home page and 11 project HTML source files.
7. Configure asset copying and GitHub Pages subpath handling.
8. Add and test the GitHub Actions deployment workflow.
9. Verify the generated HTML, links, accessibility, and responsive behaviour before publishing.
