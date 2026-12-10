# Longitude story format, version 1

A story is a static, self-contained folder containing `story.md` and optional
GeoJSON and images. The reader parses Markdown and YAML in the browser; it does
not execute MDX, JSX, JavaScript or arbitrary HTML.

```text
app/public/stories/my-story/
  story.md
  assets/
    route.geojson
    photograph.jpg
```

## Complete example

````markdown
---
version: 1
title: An island voyage
subtitle: A story in two places
credit: The route is schematic, not a reconstruction of every survey leg.
sources:
  - title: An authoritative source
    url: https://example.org/history
layers:
  - id: route
    name: Selected voyage legs / schematic
    src: assets/route.geojson
    color: "#a8c6d6"
---

## Begin with the rocks.

```map
id: island
eyebrow: Learning to observe
date: January 1832
center: [-23.51, 14.92]
zoom: 7
fit: [[-23.8, 14.7], [-23.3, 15.4]]
basemap: satellite
layers: [route]
location:
  name: Santiago, Cape Verde
  coordinates: [-23.51, 14.92]
```

Look **closely**, then _ask questions_. Link to [supporting evidence](https://example.org/history).

- Rocks
- Coastlines

![An accurate description of the photograph](assets/photograph.jpg)

## A different horizon.

```map
id: return
center: [-15, 33]
zoom: 6
fit: [[-23.51, 14.92], [-5.07, 50.15]]
basemap: satellite
layers: [route]
```

Another chapter, another view.
````

The coordinates and provider choices above demonstrate the format; they are not
a complete historical itinerary. Include the referenced asset files.

## Document structure

1. Start with one YAML front-matter mapping enclosed by `---` lines.
2. Begin each chapter with a level-two heading, `## Chapter title`.
3. Give every chapter exactly one fenced code block with language `map`,
   containing a YAML mapping. Put it outside lists and blockquotes.
4. Put Markdown narrative before or after that block. Every chapter needs
   non-empty narrative. Use `###` or deeper headings for subsections.

Chapter order is document order. Headings inside code samples do not start
chapters. A `map` block is consumed as metadata and never rendered as narrative,
including as an empty code panel. Other code blocks remain visible.

Narrative supports CommonMark: paragraphs, emphasis, links, lists, blockquotes,
headings, images, reference links and ordinary code examples. Raw HTML is ignored;
MDX components and executable expressions are not evaluated. Tables and other
GitHub-specific Markdown extensions are not currently supported.

YAML uses the core schema. Quote labels that look like numbers or booleans:
`date: "1832"` and `value: "28"`. Duplicate keys, malformed YAML and unsupported
tags are rejected. Optional text fields must be non-empty when supplied; omit
them rather than writing `""`. Undocumented metadata fields are not displayed.

## Front matter

| Field      | Contract                                                        |
| ---------- | --------------------------------------------------------------- |
| `title`    | Required non-empty story title.                                 |
| `version`  | Must be `1`; defaults to `1`.                                   |
| `subtitle` | Optional short descriptor displayed in the reader.              |
| `credit`   | Optional credits, limitations and provenance; shown at the end. |
| `layers`   | Optional list of layer definitions; defaults to `[]`.           |
| `sources`  | Optional list of `{title, url}` references; defaults to `[]`.   |

Source titles must be non-empty and URLs must use HTTPS. Sources appear under
**Sources & further reading** at the end of the story. Prefer primary sources,
museums, archives and authoritative datasets; write original prose.

### Layer definitions

Layer IDs must be unique. Each layer has:

| Field         | Contract                                                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`          | Required non-empty identifier used by chapter `layers` lists.                                                                                  |
| `name`        | Required non-empty legend label.                                                                                                               |
| `src`         | Required relative path to valid GeoJSON in this story folder.                                                                                  |
| `color`       | Optional six-digit hex color; defaults to `"#e7b66c"`. Quote hex colors in YAML.                                                               |
| `dashed`      | Optional boolean; `true` draws a dashed route.                                                                                                 |
| `fillOpacity` | Optional number from `0` to `1`; defaults to `0.18`.                                                                                           |
| `strokeWidth` | Optional outline width in pixels from `0` to `10`; defaults to `2.5`. Use `0` for fill-only footprints without an exaggerated outline or glow. |

Use WGS84 GeoJSON longitude/latitude coordinates. Points, lines, polygons and
multi-geometries are supported. Split date-line-crossing routes at +/-180 into
separate segments, usually a `MultiLineString`; do not draw a line across the
entire world. Features must have renderable geometry.

## Chapter map blocks

These are the supported keys inside each `map` block:

| Field      | Contract                                                                                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `center`   | Required `[longitude, latitude]`, longitude within +/-180 and latitude within +/-85.                                                                                              |
| `zoom`     | Required finite number from `1` to `20`.                                                                                                                                          |
| `fit`      | Optional list of at least two longitude/latitude pairs to keep in view, such as route extremes. Fits the viewport with padding for map captions; `zoom` becomes the maximum zoom. |
| `rotation` | Optional bearing in degrees from `-360` to `360`; defaults to `0` (north-up).                                                                                                     |
| `id`       | Optional non-empty unique chapter ID. Prefer explicit IDs to keep shared links stable.                                                                                            |
| `layers`   | Optional list of existing layer IDs; defaults to `[]`. This is the complete visible state, not incremental add/remove instructions.                                               |
| `basemap`  | Optional provider ID from `app/public/site.json`; defaults to its first provider.                                                                                                 |
| `eyebrow`  | Optional short label above the chapter heading.                                                                                                                                   |
| `date`     | Optional text label; quote year-only labels.                                                                                                                                      |
| `mapNote`  | Optional short context/evidence label over the map.                                                                                                                               |
| `location` | Optional `{name, coordinates}` focus marker and caption. Coordinates have the same limits as `center`.                                                                            |
| `stat`     | Optional `{value, label, detail}` callout. `value` and `label` are required text; `detail` is optional text.                                                                      |
| `image`    | Optional `{src, alt, caption}` figure after the narrative. `src` and meaningful `alt` text are required; `caption` is optional.                                                   |

Without an explicit `id`, the reader derives one from the lowercased heading,
replacing runs of non-letter/non-number characters with hyphens and trimming
leading/trailing hyphens. Duplicate IDs are rejected.

Map state resets for every chapter. Cameras animate; manual map interaction
pauses playback. Readers have no map-style selector or camera toolbar; choose
the provider and view deliberately in each chapter. Map attribution remains visible.
The selected provider's `maxZoom` limits the actual camera
zoom. The bundled `imagery` provider has a maximum zoom of `8`; do not mistake
its general-purpose composite for imagery observed on a historical chapter date.

Use `fit` to show a whole travel segment rather than a close-up of its arrival.
Include the extremes of curved routes, not only their endpoints. Fitting adapts
to the available map size, including phone screens; `center` supplies the
date-line wrapping reference. For a date-line crossing, choose a center near
that crossing so the fit points stay in the same nearby world copy.

Long camera moves first establish both locations in a wider view, briefly hold
that overview, then move into the next chapter's framing. Initial loads,
viewport refits and reduced-motion readers go directly to the authored view.
The bundled `satellite` provider is a 2024 Sentinel-2 composite, not an image
captured on the chapter's historical date.

Keep the provider and north-up orientation consistent unless a change explains
something specific. A neighbourhood investigation benefits from stable framing
while evidence layers change; a global time series should normally keep its
camera and background fixed. Reserve close-ups for details that genuinely need
them, rather than making every arrival a tightly cropped city view. Authoring
quality and verification guidance lives in [AGENTS.md](AGENTS.md).

Statistics must identify units, baseline and source, for example:

```yaml
stat:
  value: "+1.28 C"
  label: Global annual temperature anomaly
  detail: NASA GISTEMP v4, relative to 1951-1980; not a local temperature field.
```

## Assets and links

- Every GeoJSON and image path must stay inside the story folder. A leading
  `./` is allowed. Absolute paths, external image URLs, `..` path segments,
  backslashes, colons, percent escapes, query strings and fragments are rejected.
- Markdown images and reference-style images use packaged files. Reused images
  are loaded once and released when the reader closes the story.
- Normal relative Markdown links resolve beside `story.md`. Web links are
  sanitized; `javascript:` links cannot execute. Use `#chapter=<id>` links to
  navigate within the current story.
- Include image rights/credits and meaningful alt text. A `map.image` figure is
  useful when you want a separate caption.
- Label approximate routes, illustrative regions and uncertain positions.
  Do not invent household cases, fire perimeters or local climate measurements.
  Distinguish observed data from schematic geography and modern basemaps.

## Catalog registration

Add a listing to `app/public/stories/catalog.json`. Its array order is display
order; an empty catalog is valid.

```json
{
  "id": "my-story",
  "title": "An island voyage.",
  "subtitle": "A story in two places",
  "description": "A short invitation to follow the story.",
  "period": "1832",
  "region": "The Atlantic",
  "category": "Exploration",
  "src": "my-story/story.md",
  "color": "#a8c6d6",
  "previewImage": {
    "src": "my-story/assets/preview.jpg",
    "alt": "A map showing the Atlantic route between Cape Verde and Britain.",
    "credits": [
      {
        "label": "Map provider and licence",
        "url": "https://example.org/credits"
      }
    ]
  },
  "preview": [
    [-23.51, 14.92],
    [-5.07, 50.15]
  ]
}
```

All text fields are required. Supply `previewImage` for new listings; legacy
listings may instead supply `preview`. Listing IDs must be unique; `src` must be a
folder name containing only letters, numbers, underscores or hyphens followed
by `/story.md`. Colors must be six-digit hex strings. Preview coordinates need
at least two finite longitude/latitude pairs within +/-180 and +/-85.

`previewImage` is a static, packaged map image, not an interactive map. Its `src`
is relative to `public/stories/` and must remain inside this listing's story folder.
PNG, JPEG, WebP, AVIF and SVG are supported. Include non-empty `alt` text and at
least one `{ "label": "...", "url": "https://..." }` entry in `credits`; these
attributions are visible links below the card. Preserve the map provider's required
credits in the image too. The full catalog validator checks the preview file.
Use a 2:1 image, frame the whole relevant route or study area, and update it when
the story's geography changes. Keep illustrative geometry and cumulative extents
honestly labelled with `previewLabel`. Static previews need no tile requests on
the index page and work on GitHub Pages.

Legacy `preview` is schematic card art, not map geometry. It remains a fallback
when no image is supplied. Optional `previewDashed: true`
makes its route dashed. Optional non-empty `previewLabel` replaces the default
schematic-route disclaimer; use it for study areas or global-reference previews.

## Validate

From the repository root:

```sh
# Validate site configuration, catalog and all published packages
npm --prefix app run validate:stories

# Validate a new package before registering it in the catalog
npm --prefix app run validate:stories -- public/stories/my-story/story.md

# Multiple explicit filenames are supported
npm --prefix app run validate:stories -- public/stories/one/story.md public/stories/two/story.md
```

The validator uses the reader's parser and schema, checks provider IDs, validates
GeoJSON with OpenLayers, and checks that every referenced image/GeoJSON file exists
inside its package, including resolved symlink targets. It exits `0` on success
and `1` on failure, reporting failures per story. CI runs it.

It does not verify historical claims, remote source availability, image decoding
or visual presentation. Review evidence, licenses and the actual reader before
publishing. It is not a prose or general Markdown style checker.

## Legacy compatibility

Existing version-1 `story.json` packages remain supported. Their paragraph arrays
remain plain text. Old `story.json` links retry adjacent `story.md` files when
the JSON file is missing (404 or an HTML SPA fallback), preserving chapter hashes.
New stories should use Markdown; do not keep duplicate Markdown/JSON copies.
