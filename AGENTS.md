# Working on Longitude

Longitude is a static React/TypeScript story viewer. Stories, branding, map providers
and the library are data-driven. Do not add a backend, authentication, executable
MDX or story-specific React branches.

## Add a story

1. Read [STORY_FORMAT.md](STORY_FORMAT.md), the canonical authoring contract.
   Use `app/public/stories/beagle/story.md` as a quality reference, not a required
   chapter count or a reason to copy its narrative structure.
2. Create `app/public/stories/<story-id>/story.md` and an `assets/` subfolder for
   referenced GeoJSON and images. Use YAML front matter, `##` chapter headings
   and exactly one fenced `map` YAML block per chapter.
3. Write original, engaging Markdown based on authoritative sources. Include
   source links, image rights/credits, meaningful alt text and explicit caveats
   for schematic routes or illustrative regions. Verify chronology and coordinates.
4. Give chapters stable explicit IDs, complete visible-layer lists and purposeful
   camera settings. Choose basemap IDs from `app/public/site.json`; its first
   provider is the default. Do not imply that generic imagery is a dated observation.
5. Add a complete listing to `app/public/stories/catalog.json`. Preserve other
   entries unless asked to change them. Supply a packaged static map preview with
   `previewImage` (path, alt text and linked map/data credits). Frame the relevant
   geography and show the actual packaged routes or footprints, not a floating
   schematic line. Regenerate it when geometry or basemaps change. Story additions
   should not require React changes or new dependencies.
6. Validate the package, then the whole collection:

   ```sh
   npm --prefix app run validate:stories -- public/stories/<story-id>/story.md
   npm --prefix app run validate:stories
   ```

7. Browser-check every chapter on desktop and a narrow viewport: framing,
   layer changes, images, source links, playback and chapter deep links.
   Map metadata must never appear in narrative text.

## Narrative and map direction

- Choose subjects that need a map: routes, changing footprints or spatial
  relationships should advance the narrative. A chart against a decorative
  world map is not enough. Prefer authoritative, dated geospatial observations.
- Write a story, not a sequence of camera demonstrations. Add enough substantive
  chapters to explain events, people, discoveries and consequences; do not pad
  an itinerary with repeated descriptions of what the map is doing.
- Preserve existing explicit chapter IDs when improving a story. Check dates
  against primary or authoritative sources, distinguish a later recollection
  from a contemporary record, and explain consequential uncertainty.
- Use a consistent basemap and mostly north-up views. Satellite imagery suits
  journeys; modern streets can better explain a neighbourhood investigation.
  Change style or orientation only when it reveals evidence, not for variety.
  Label modern composites clearly; they are not historical observations.
- For travel chapters, use `fit` to frame the **whole meaningful leg**, including
  offshore bends and route extremes, on desktop and phones. `zoom` is a maximum
  when fitting, not a promise to crop into the destination. Use local detail
  when it explains something specific, then re-establish regional context.
- The viewer already handles long relocations by zooming out to establish both
  places, briefly holding, then approaching the destination. Do not invent
  intermediate chapters to simulate flights or author a chain of close-up
  continental pans. Initial loads and reduced-motion readers go directly to
  the final framing. See STORY_FORMAT.md for the camera contract.
- Check maritime lines against coastlines in the map's Web Mercator projection.
  Add geographically plausible offshore waypoints, not shortcuts across land.
  Separate sea, rail and overland legs. Use honest gaps for unverified intricate
  harbour passages rather than inventing a precise historical track. Split
  date-line routes and center their fitted view near the crossing.
- Different stories need different spatial grammars: keep a neighbourhood frame
  steady while comparing evidence; change wildfire scale only when the subject
  changes; keep climate cameras and basemaps fixed while time and data change.
  Do not make illustrative regions look like measured spread or infer a local
  field from one global statistic.
- Prefer credited observed footprints over rectangular focus areas when reliable
  geometry exists. Keep cumulative seasonal extents distinct from dated active
  fronts; document coverage, generalisation, omitted small features and source limits.
- Package useful archival or scientific images, not merely decorative pictures.
  Verify the exact file's reuse rights, name the creator/institution and license,
  link its source, and distinguish later depictions from eyewitness evidence.
  Dated sensor figures need their instrument, units and interpretation. Preserve
  legends; state what a colour means and what it does not measure.
- A validator checks structure, not history, route plausibility or licenses.
  Browser-check every chapter's framing on desktop and mobile, especially long
  relocations, curved legs and date-line crossings. Check image decoding,
  credits, playback, deep links and that map YAML never leaks into the prose.

## Frontend changes

- Use the Node version in `app/.nvmrc`; install with `npm --prefix app ci`.
- Keep branding/copy in `app/public/site.json`, catalog data in
  `app/public/stories/catalog.json`, and narrative content in story packages.
- Preserve static hosting under both `/` and repository subpaths. Do not add
  absolute-root asset assumptions or require server-side URL rewrites.
- Preserve reduced-motion support, scroll navigation, keyboard controls and
  playback pauses on manual exploration.
- Use the existing parser/schema in `app/src/story/` for authoring tools rather
  than introducing a second interpretation of the format.

Before completing a change, run the checks relevant to it. For frontend or
format/tooling changes, run:

```sh
npm --prefix app run validate:stories
npm --prefix app run lint
npm --prefix app run format:check
npm --prefix app test
npm --prefix app run build
```
