# website

Public English-language catalogue of the technical projects developed by the Coordinator of IPHES-CERCA Collections Digitisation.

## Local development

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

`npm run dev` generates the local preview in `_site-dev/`. `npm run build` generates the production site separately in `_site/` with the `/digiphes/` GitHub Pages project path applied to every internal URL.

## Project front matter

Each archived file in `archive/projects/` uses the same small schema:

- `title`, `summary`, `order`, and `slug` describe and sort the project;
- `projectType` classifies it as `collection`, `tool`, or `side project`, while `status` records its version stage as `alpha version`, `beta version`, or `stable version`;
- `logo`, `logoAlt`, and `logoPlaceholder` control the card logo; optional `cardImage` and `cardImageAlt` replace it with a full-width photograph;
- `repository` and `repositoryPrivate` describe the GitHub destination;
- `downloadRelease: true` adds a Download link to the repository's latest GitHub release;
- the optional `projectUrl` provides an Access link to the project itself;
- the optional `licenseName` field records a licence only when the repository contains a verified licence file;
- `tags: projects` adds the page to the generated home-page collection; omit it to retain a project in the archive without showing it on the site (as with EasyLog);
- `permalink: false` keeps the detailed page unpublished; the original layout is retained with the archive;
- `technical` contains the project-specific architecture paragraph shown after the accessible project sections.
- `banner` may point to a project header image; when it is absent, the shared approved placeholder treatment is used.

Substantive accessible copy remains semantic HTML in each project file. Generated `_site/` files must not be edited.
Licence metadata is maintained manually from repository evidence. Omit `licenseName` when no licence file is documented; never add an empty card or infer a licence.

## Implementation decisions

- Node.js 22 and Eleventy 3.1.6 are pinned for the initial implementation.
- DaisyUI uses its `lofi` theme; Tailwind CSS compiles the component stylesheet during each Eleventy build. Edit `styles/daisy.css` for the integration and `assets/css/site.css` for site-specific layout and styling; do not edit the generated stylesheet in `_site/`.
- Project pages are archived and excluded from publication. Their front matter powers the overview and navigation.
- Roboto is loaded from Google Fonts, as specified in the project brief, with Arial and Helvetica fallbacks.

## Home-page 3D volumes

The hero uses the four GLB files in `assets/models/` and precomputed signed-distance fields in `assets/models/volumes/`. Three.js reconstructs a blended surface during each transition; the original textured models are shown between transitions. The fields are source assets and do not need to be regenerated for a normal site build.

If a GLB changes, regenerate the fields from the project root using an isolated Python environment with `numpy==2.5.5`, `scipy==1.18.1` and `trimesh==5.2.2`, then run `python scripts/generate-volumes.py` (or pass a model name, such as `python scripts/generate-volumes.py slide`, to regenerate just that field). Review the result in the browser before publishing.

## Contact form

Create a dedicated Formspree form configured to send notifications to `blebrun@iphes.cat`, then set its `https://formspree.io/f/...` URL as `formspreeEndpoint` in `_data/contact.json`. The contact page shows an email link until an endpoint is set. Verify delivery after configuration.
