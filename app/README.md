# Longitude

A file-based, scroll-driven geospatial story viewer. An agent or a person authors
the files; Longitude handles the presentation. No editor, accounts, API, database or
environment variables are required. The application runs entirely in the browser.

## Run

Use Node.js 24 LTS (24.15+):

```sh
nvm use
npm ci
npm start
```

Open http://localhost:3000 to choose a journey from the story library:
Shackleton's Endurance expedition, Nellie Bly's world tour, Ibn Battuta's first
pilgrimage, Darwin's Beagle voyage, the Atlantic telegraph cables, the 1854 Soho
cholera investigation, Australia's Black Summer, Kilauea's 2018 eruption,
the Rhône Glacier's retreat through five GLAMOS inventories, or all 21 stages
of the 2025 Tour de France with stage winners and jersey leaders, plus
**Earth, at its extremes**, exploring eight natural wonders through their
shorelines, catchments, reef geometry and terrain.
Scroll the narrative to move the map, or use chapter buttons and arrow keys.
The bundled stories have 9-23 chapters. **Play** advances automatically every
20 seconds by default; change **Step time** or pause whenever you like.
Playback stops at the last chapter, on manual navigation or exploration, and
when the tab is hidden. Scroll or touch the narrative to return to manual reading.
Chapters choose the map style and camera; there are no map toolbars or style
selectors. You can still drag to explore, pinch to zoom, or rotate with
shift-alt dragging or two fingers. The next chapter restores its authored view.
The north arrow is an orientation indicator, not a button.
Reduced-motion preferences are respected.
Use **All stories** to return to the collection; browser back/forward works too.
Each historical story includes sources and a note explaining its schematic routes.

## Publish your own story

```text
my-story/
  story.md
  assets/
    route.geojson
    places.geojson
    photograph.jpg
```

Put the folder under `public/stories/` and add it to the catalog as described
below, or open `?story=stories/my-story/story.md` from the site's home page.
All asset paths resolve relative to the manifest. Chapters have shareable
`#chapter=<id>` links. Files are served statically, without uploads or a database.
Basemap tiles still require an internet connection.

## Fork and make it your own

The viewer is separate from the published content:

```text
public/
  site.json                 # Site name, copy and main color palette
  favicon.svg               # Replace to change the browser icon
  stories/
    catalog.json            # Story cards, display order and preview styles
    my-story/
      story.md              # Markdown chapters, map settings and sources
      assets/               # GeoJSON and optional images
```

1. Fork the repository and edit `public/site.json` to set your name, browser
   title, tagline, description, library copy and reader captions.
2. Keep the existing theme keys; their values are six-digit hex colors.
   `library.heading` supports `\n` line breaks.
   `library.emphasis` highlights a phrase in the heading; set it to `""` to
   disable highlighting. `brandSuffix` may also be empty.
3. Add your story folders and update the catalog. Entries are rendered in array
   order. Remove the demo entries and folders if you do not want them.
   An empty `[]` catalog is supported.
4. Run the checks below, build and publish `dist/`.

No React changes, backend, credentials or bespoke code per story are needed.
The configuration JSON and story Markdown are fetched at runtime, not bundled into the application;
refresh after changing them. For a built deployment, publish the changed files
inside `dist/` or rebuild from `public/`.
Generic navigation buttons and validation messages remain part of the viewer.
Tests do not depend on retaining any demo story, historical theme or branding.

Optional `publisher` adds a subtle linked product-suite signature beneath the
app name. Set its `name`, HTTPS `url` and local `logo` path (SVG, PNG or WebP);
omit the object for an independent deployment. The bundled configuration links
to Cosine Software and packages its wave mark locally, with no external image requests.

Optional `library.invitation` adds a map-style contact card below the collection.
Set its `eyebrow`, `title`, `description`, `linkLabel` and HTTPS `url` to promote
your own storytelling or integration service; omit it to hide the card.
It is not a story and does not change the journey count or catalog.
Its decorative map is packaged locally in `public/story-invitation.svg`.

`reader.playbackSeconds` sets the default step time (5-300 seconds).
`basemaps` defines the providers chapters can select.
Each provider has a unique `id`, `name`, HTTPS `url`,
integer `maxZoom` (1-20), `appearance` (`dark` or `natural`),
plain-text `attribution` and HTTPS `attributionUrl`. Optional `attributionLinks`
adds further visible credits as an array of `{ "label": "...", "url": "https://..." }`
objects. These labels are plain text, not HTML.
The first provider is the default when a chapter does not specify one.
The default `format: "xyz"` uses raster tile URLs containing `{z}`, `{x}` and
`{y}`. Optional `format: "openmaptiles"` instead takes a TileJSON URL and renders
only subdued roads and water, without building detail, POIs or background labels.
The monochrome `quiet` provider uses OpenFreeMap/OpenMapTiles data for this uncluttered view;
it needs no account or API key. Native tile zoom is read from TileJSON, so closer
views preserve their framing without introducing extra background detail.
Keep attribution visible and review providers' usage policies before publishing
a busy or commercial fork; do not put secret keys in public configuration.
The bundled Blue Marble/relief composite comes from NASA GIBS and GEBCO, has
regional rather than street-level detail (zoom 8), and is not historical imagery.
The two street styles share OpenStreetMap tiles, with different presentation.
Most journey stories use EOxCloudless imagery containing modified Copernicus
Sentinel data from 2024, not historical observations. The wildfire story uses
monochrome maps under orange fire extents and satellite backgrounds for other evidence.
EOxCloudless is
[free for non-commercial use under CC BY-NC-SA 4.0](https://cloudless.eox.at/license-non-commercial).
Keep its credits visible; obtain an EOX commercial licence or change provider
before commercial use. Bundled satellite map-preview images share these restrictions;
replace them too when changing to a commercial-compatible provider.

## Deploy to GitHub Pages

The repository is published at <https://cosine-software.github.io/longitude/>.
The GitHub Actions workflow deploys successful `master` builds to GitHub Pages;
pull requests run the same checks without deploying. Forks must enable Pages
with **GitHub Actions** as their source and adjust the workflow's branch
condition if their default branch is not `master`.

`npm run build` produces `dist/` with relative asset paths, the
[PolyForm Noncommercial license](../LICENSE.md), and bundled dependency notices
in `THIRD_PARTY_LICENSES.md`. Publish the complete directory. Existing data,
image and map-provider licenses remain in effect.

## Add a story to the library

Put its folder under `public/stories/`, then add an entry to
`public/stories/catalog.json`. No application-code change is needed:

```json
{
  "id": "highlands",
  "title": "The long way north.",
  "subtitle": "A journey through the Highlands",
  "description": "A short invitation to follow this story.",
  "period": "Summer 2025",
  "region": "Scotland",
  "category": "On foot",
  "src": "highlands/story.md",
  "color": "#b9d1c2",
  "previewImage": {
    "src": "highlands/assets/preview.jpg",
    "alt": "A map showing the route through the Scottish Highlands.",
    "credits": [
      {
        "label": "Map provider and licence",
        "url": "https://example.org/credits"
      }
    ]
  },
  "preview": [
    [-5.1, 56.8],
    [-4.7, 57.1],
    [-4.2, 57.5]
  ]
}
```

Text fields are required; supply `previewImage` for a new story. IDs must be unique;
`src` is a folder name followed by `/story.md`, relative to `public/stories/`.
`color` is a six-digit hex color.
The packaged 2:1 static map image has alt text and visible linked credits. It stays
inside its story folder and needs no live maps or tile requests on the index.
Regenerate it when routes, footprints or basemaps change. The validator checks
registered preview files as well as each story's GeoJSON and narrative images.
Legacy `preview` coordinates remain a schematic fallback when no image is supplied;
they require at least two longitude/latitude pairs, not actual route geometry.
Optional `previewDashed: true` gives a card a dashed route, regardless of its ID.
Optional `previewLabel` replaces the schematic-route caption, for example to label
an illustrative study area rather than a route.
Stories can also be linked directly without appearing in the catalog.

## Authoring contract for agents

The canonical [story-format specification](../STORY_FORMAT.md) defines the format
and validator. [Agent instructions](../AGENTS.md) describe the add-story workflow.
The example and notes below are a quick reference.

Prepare a self-contained folder with `story.md` at its top level. Use the
bundled `public/stories/endurance/` as a complete example:

````markdown
---
version: 1
title: A journey through the Highlands
subtitle: A story in places
credit: Data and image credits belong here.
sources:
  - title: An authoritative historical source
    url: https://example.org/history
layers:
  - id: route
    name: Walking route
    src: assets/route.geojson
    color: '#e7b66c'
---

## An open road.

```map
id: departure
eyebrow: The beginning
date: Day one
center: [-5.1, 56.8]
zoom: 9
fit: [[-5.25, 56.7], [-5, 56.9]]
basemap: satellite
layers: [route]
location:
  name: Fort William
  coordinates: [-5.1, 56.8]
```

The first paragraph, with **emphasis** and [a source](https://example.org/history).

- A place to begin
- A question to follow

![A meaningful description](assets/photograph.jpg)

## A different horizon.

```map
id: arrival
center: [-4.9, 57]
zoom: 8
fit: [[-5.1, 56.8], [-4.7, 57.1]]
basemap: satellite
layers: [route]
```

The next chapter starts here.
````

Requirements:

- Begin with YAML front matter between `---` lines. `title` is required;
  `version` defaults to `1`, and `layers` defaults to `[]`.
- Layer and chapter IDs must be unique within their respective lists.
- Each layer needs `id`, `name` and a relative `src` pointing to valid GeoJSON.
  `color` is an optional six-digit hex color; `dashed: true` gives routes a dashed line.
  Points, lines, polygons and multi-geometries are supported.
  Optional `fillOpacity` (0-1, default 0.18) controls shaded polygons.
  Optional `strokeWidth` (0-10 pixels, default 2.5) controls outlines and their glow;
  use `0` for fill-only measured footprints, especially at national scale.
- Every level-two heading (`##`) starts a chapter. Use `###` or deeper headings
  for subsections. Chapter order is reading order.
- Each chapter needs narrative text and exactly one fenced `map` block containing
  YAML. The block is metadata only: it is never rendered as story text.
  It may appear before or after prose, but outside lists and blockquotes.
  Set `id` explicitly for stable shared links; otherwise it is derived from the heading.
- Every chapter's `layers` array specifies its **complete** visible map state,
  not incremental add/remove commands. It defaults to `[]` for just the basemap.
- Coordinates are `[longitude, latitude]` in WGS84. Camera/location longitude
  must be within +/-180 and latitude within +/-85 (the basemap uses Mercator).
  Camera `zoom` must be between 1 and 20.
- Put `center`, `zoom` and optional `rotation` directly in the `map` block.
  `rotation` is a bearing in degrees between -360 and 360;
  omitted bearings reset to north-up. Cameras are animated between chapters.
- Optional `fit` lists at least two coordinates to frame responsively; `zoom`
  then acts as a maximum. Include the whole meaningful leg and its route bends.
  Keep the basemap and orientation steady unless a change explains evidence.
- Optional chapter `basemap` selects a provider ID from `site.json`. It resets
  for each chapter, as do the camera and visible layers. Manual map changes
  pause playback; the next chapter restores its authored view.
  Cameras and manual zoom are limited by the selected provider's `maxZoom`.
- Optional `mapNote` displays a short, persistent evidence or context label on
  the map, including on mobile. Use it to distinguish real observations from
  illustrative regions or modern background imagery.
- Optional chapter `stat` is `{ "value": "+1.28 C", "label": "Global annual anomaly", "detail": "NASA GISTEMP v4, relative to 1951-1980" }`.
  This adds a prominently displayed data callout. Include units, baseline and
  provenance; do not imply that a global statistic measures each map location.
- `location` is optional and supplies the focus marker and map caption.
  `eyebrow`, `date`, `subtitle` and `credit` are optional.
  Quote date labels containing only a year, such as `date: "1832"`, so YAML
  reads them as text rather than numbers.
- A chapter may include `"image": {"src": "assets/photo.jpg", "alt": "A meaningful description", "caption": "Optional credit"}`.
  Use the equivalent YAML mapping inside its `map` block for a captioned figure,
  or put ordinary Markdown images in the prose. Both use local packaged files.
  Include images in the folder; use only media you have permission to publish.
- Asset paths must stay inside the story folder. Do not use absolute paths,
  external URLs, parent-directory traversal, query strings or fragments.
- Narrative supports CommonMark: paragraphs, bold, italics, lists, links,
  blockquotes, code examples and images. Raw HTML is ignored; MDX, JSX and
  executable expressions are not supported. Map fences are reserved for settings.
  No executable commands, login details or keys belong in a story package.
- Optional `sources` lists `{ "title": "...", "url": "https://..." }` references.
  Links must use HTTPS and appear under **Sources & further reading** at the end.
  Prefer institutional archives, museums and primary sources; distinguish
  documented events from interpretation. Do not copy their prose.
- Label schematic routes and uncertain positions in `credit` and layer names.
  Split GeoJSON lines at +/-180 when crossing the date line, rather than drawing
  a line across the entire map.

Agent brief: _Create a Longitude version-1 story folder following this contract.
Write concise, engaging chapters; verify geography and chronology; provide
complete visible-layer lists and purposeful camera positions for every chapter.
Include valid GeoJSON and all referenced media. Credit sources and clearly
label approximate routes. Do not change the application code._

Legacy `story.json` packages remain readable. Old `story.json` links also try
the adjacent `story.md` when the JSON file returns 404, retaining chapter hashes.
New stories should use Markdown; there is no need to maintain both formats.

The bundled historical stories use illustrative routes, not precise archival tracking.
The disease example uses a labelled study area rather than invented infection counts.
Black Summer uses credited, generalised Australian Government NIAFED extents for the
2019-2020 season, not daily active-fire fronts, alongside dated NASA/USGS observations.
Its national overview omits small components and is not suitable for area measurement.
The climate example displays
selected NASA GISTEMP annual global anomalies, not a local anomaly raster.

## Checks and deployment

```sh
npm run lint
npm run format:check
npm run validate:stories
npm test
npm run build
npm run preview
```

Builds type-check and emit `dist/`; deploy that folder to a static web host.
Assets and content URLs are relative, so deployments at `/` and repository
subpaths such as `https://username.github.io/my-atlas/` use the same build.
Use the trailing slash for a subdirectory deployment; no SPA rewrite is needed
because story selection uses query parameters.
No backend is involved. `npm run test:watch` runs tests while developing.

The legacy backend and its configuration have been removed. This does not erase
historical credentials from Git history; previously exposed credentials still
need to be rotated.
