# Technical Projects Website — Project Brief

## Summary

Create a public, English-language website presenting the technical projects developed as part of the role **“Coordinator of IPHES-CERCA Collections Digitisation.”** The website will provide a central, accessible overview of the work, explain how each project operates and where it is going, and link to its GitHub repository for authorised readers who want technical depth.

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
- a single overview of all 11 projects;
- one card per project with its name, logo, one-sentence description, a compact project-type badge (`collection`, `tool`, or `side project`), and a compact version badge (`alpha version`, `beta version`, or `stable version`);
- a link from each card to the corresponding project page.

### Project pages

Each project will have a dedicated page containing:

1. Scientific context
2. Problem
3. Solution
4. How it works
5. Current state
6. Next steps
7. Technical section covering architecture and technologies
8. License, shown only when the repository contains a verified licence file

The title area will use one project image as a full-width background banner. The GitHub repository will be linked through a compact badge beside the project introduction rather than through a separate repository section.

When applicable, the licence will appear as a conditional bento card after the technical material. It will show the full licence name without an additional action or link. Projects without a verified licence will not show an empty card, provisional copy, or an inferred licence.

The accessible, non-technical explanation will come before the technical section.

Each project must have at least:

- one logo, using a placeholder when no logo is currently available;
- one header banner image, using the approved banner placeholder when no suitable image is currently available.

### Projects included at launch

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
11. [EasyLog](https://github.com/blebrun001/EasyLog)

## Out of Scope

The first version will not include:

- a contact form;
- a news or blog section;
- a search engine;
- direct application downloads;
- visitor analytics;
- automatic synchronisation with GitHub;
- a content-management interface;
- translations or languages other than English.

## Constraints

- The site must be public and hosted on GitHub Pages.
- The default GitHub Pages address will be used; no custom domain is planned.
- The website content must be written in English.
- It must work on desktop and mobile screens.
- Project status and next-step information will be updated manually.
- Detailed text must be based only on information found in repository READMEs and repository contents.
- Missing factual information must be omitted rather than invented or represented by provisional copy.
- Placeholders are permitted only for missing logos and header banner images.
- Some repositories are private. Their links will remain visible, but only colleagues with the required GitHub permissions will be able to open them.
- The project starts from an empty workspace, with no existing technical stack or site structure.

## Decisions Already Made

- Include all 11 projects in the initial release.
- Use a two-level information structure: project overview cards and dedicated detail pages.
- Write for scientific non-developers first, with technical material clearly separated later on each page.
- Draft initial project content from the corresponding repositories.
- Maintain content manually.
- Create a visual identity distinct from the official IPHES-CERCA identity.
- Use a restrained, minimalist visual direction inspired by the International Typographic Style / Swiss Style.
- Use a light, black-and-white interface with Roboto loaded from Google Fonts.
- Use **“website”** as both the website name and browser title.
- Order the 11 projects alphabetically from A to Z on the home page.
- Retrieve project logos from their GitHub repositories and use a placeholder only when a logo is unavailable.
- Use the approved placeholder treatment for all project header banners in the initial version.
- Keep project-page title areas restrained: place the logo beside the title, avoid oversized promotional typography, omit project numbering and the word “Project,” and do not include an on-page table of contents.
- Present architecture and technologies with the same visual treatment as the other project sections.
- Present verified project licences as a conditional eighth bento card after the technical section.
- Use the same discreet footer on the home page and project pages, limited to authorship and the role in which the projects were developed.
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

- identify all 11 projects from the home page;
- quickly understand each project’s objective, operation, current state, and planned next steps;
- move easily between the project overview and project detail pages;
- distinguish accessible scientific explanations from technical information;
- access each GitHub link, subject to the visitor’s existing repository permissions;
- see at least one logo and one header banner image or approved visual placeholder for every project.

## Next Steps

1. Inspect the README, source structure, documentation, logos, and screenshots of all 11 repositories.
2. Create a verified content inventory and identify missing visual assets.
3. Draft the one-sentence summaries and structured detail-page content using only repository evidence.
4. Define the information architecture, navigation, project order, and reusable page schema.
5. Create the minimalist visual system: typography, colour palette, spacing, compact cards, header-banner treatment, and placeholders.
6. Select a static implementation compatible with GitHub Pages.
7. Build the responsive home page and reusable project-page layout.
8. Review factual accuracy and project roadmaps with the project owner.
9. Test usability, responsive behaviour, accessibility, and repository links before publication.
