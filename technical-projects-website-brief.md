# Technical Projects Website — Project Brief

## Summary

Create a public website in Catalan, Spanish, English and French presenting the technical projects developed as part of the role **“Coordinator of IPHES-CERCA Collections Digitisation.”** The website will provide a central, accessible overview of the work, summarise each project and link to its GitHub repository for authorised readers who want technical depth.

## Objective

Enable the project owner’s supervisor and other IPHES-CERCA colleagues to understand, quickly and in one place:

- what each technical project does;
- why it exists;
- how it works;
- its current state;
- what is planned next;
- where its source repository can be consulted.

## Problem to Solve

Information about the technical work is currently distributed across multiple GitHub repositories and may be too technical or fragmented for a scientific, non-developer audience. There is no single public entry point that explains the complete project portfolio at an appropriate level of detail.

## Target Users

1. Primary user: the project owner’s supervisor at IPHES-CERCA.
2. Secondary users: other members of IPHES-CERCA.
3. Additional users: external visitors interested in the publicly accessible presentation of the work.

The editorial priority is a scientific audience without an assumed software-development background.

## Scope

### Home page

The home page will contain:

- the job title: **“Coordinator of IPHES-CERCA Collections Digitisation”**;
- a short introduction explaining that the site gathers the projects developed as part of this work;
- a single overview of all 10 projects;
- one card per project with its name, logo or collection photograph, one-sentence description, a compact project-type badge (`collection`, `tool`, or `side project`), and a compact version badge (`alpha version`, `beta version`, or `stable version`);
- a link from each card to its GitHub repository, with private access indicated when applicable.
- an Access link on the COR-IPHES Viewer card to its online viewer.
- a Download link to the latest GitHub release on the COR-IPHES Offline, Dataverse Uploader, EasyPhotogrammetry, and Integrated Photogrammetry Assistant cards.

### About page

Provide an About page explaining the institutional context, the reasons for digitising collections, and the approach and constraints, drawing on the available IPHES-CERCA documentation. The shared About navigation link points to this page.

### Contact page

Provide a contact form using Formspree, with messages sent to blebrun@iphes.cat. Do not display the coordinator’s email address on the contact page.

### Archived project pages

The site publishes a single project overview on the home page. The former detailed project pages are retained as unpublished source files in `archive/projects/`. The front matter of files tagged `projects` supplies the home-page cards. EasyLog is retained in the archive without that tag and is excluded from the site. Project banners and detailed content are retained in the archive for reference.

### Projects included

1. [MetadataGenerator](https://github.com/blebrun001/MetadataGenerator)
2. [botaniphes](https://github.com/blebrun001/botaniphes)
3. [tecnoteca](https://github.com/blebrun001/tecnoteca)
4. [Integrated Photogrammetry Assistant](https://github.com/blebrun001/Integrated-Photogrammetry-Assistant)
5. [COR-IPHES Viewer](https://github.com/blebrun001/COR-IPHES-viewer)
6. [COR-IPHES Offline](https://github.com/blebrun001/COR-IPHES-Offline)
7. [archiphes](https://github.com/blebrun001/archiphes)
8. [palynoIPHES](https://github.com/blebrun001/palynoIPHES)
9. [Dataverse Uploader](https://github.com/blebrun001/Dataverse-Uploader)
10. [EasyPhotogrammetry](https://github.com/blebrun001/EasyPhotogrammetry)

## Out of Scope

The first version will not include:

- a news or blog section;
- a search engine;
- direct application downloads;
- visitor analytics;
- automatic synchronisation with GitHub;
- a content-management interface;


## Constraints

- The site must be public and hosted on GitHub Pages.
- The default GitHub Pages address will be used; no custom domain is planned.
- Public content must be available in Catalan, Spanish, English and French.
- It must work on desktop and mobile screens.
- Project status and next-step information will be updated manually.
- Detailed text must be based only on information found in repository READMEs and repository contents.
- Missing factual information must be omitted rather than invented or represented by provisional copy.
- Placeholders are permitted only for missing logos and header banner images.
- Some repositories are private. Their links will remain visible, but only colleagues with the required GitHub permissions will be able to open them.
- The project starts from an empty workspace, with no existing technical stack or site structure.

## Decisions Already Made

- Include all 10 projects in the initial release.
- Use a single-page project overview; retain former project pages as unpublished archive sources.
- Write for scientific non-developers first, with technical material clearly separated later on each page.
- Draft initial project content from the corresponding repositories.
- Maintain content manually.
- Create a visual identity distinct from the official IPHES-CERCA identity.
- Use a restrained, minimalist visual direction inspired by the International Typographic Style / Swiss Style.
- Use a light, black-and-white interface with Roboto loaded from Google Fonts.
- Use a consistent, accessible interface based on DaisyUI and its `lofi` theme, with documented customisation where needed for the site's identity.
- Client-side JavaScript is permitted for useful interactions and component-library behaviour; the website remains statically generated and deployed to GitHub Pages.
- Use **“website”** as both the website name and browser title.
- Order the 10 projects alphabetically from A to Z on the home page.
- Use collection photographs on selected project cards and project logos on the other cards. Retrieve project logos from their GitHub repositories and use a placeholder only when a logo is unavailable.
- Use a shared header with DIGIPHES, links to the home and About pages, and a four-language menu. Contact links to a contact page with a Formspree form.
- Use a shared footer with the institutional logos, licence, authorship, IPHES-CERCA contact details and legal notices used on cor.iphes.cat, plus the María de Maeztu funding acknowledgement (CEX2024-001485-M).
- Keep GitHub links visible for both public and private repositories.
- Treat repository visibility and access permissions as unchanged from their current state at launch.

## Assumptions

- A static implementation compatible with GitHub Pages will be sufficient because no dynamic features are required.
- Repository READMEs and source contents are authoritative for the initial editorial draft.
- Existing project logos may be reused when they are suitable for public presentation.
- Visual placeholders will be consistent with the final design system and clearly distinguishable from real project assets.
- The website will identify the role rather than function as a broad personal portfolio or biography.

## Open Questions

No open questions remain at the brief stage.

## Success Criteria

The first version is successful when the project owner’s supervisor can, on both desktop and mobile:

- identify all 10 projects from the home page;
- access each GitHub link, subject to the visitor’s existing repository permissions;

## Next Steps

1. Inspect the README, source structure, documentation, logos, and screenshots of the 10 included repositories.
2. Create a verified content inventory and identify missing visual assets.
3. Draft the one-sentence summaries and structured detail-page content using only repository evidence.
4. Define the information architecture, navigation, project order, and reusable page schema.
5. Create the minimalist visual system: typography, colour palette, spacing, compact cards, header-banner treatment, and placeholders.
6. Select a static implementation compatible with GitHub Pages.
8. Review factual accuracy and project roadmaps with the project owner.
9. Test usability, responsive behaviour, accessibility, and repository links before publication.
