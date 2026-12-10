# Working on Geonar

Geonar is a static React/TypeScript story viewer. Stories, branding, map providers
and the library are data-driven. Do not add a backend, authentication, executable
MDX or story-specific React branches.

## Add a story

1. Read [STORY_FORMAT.md](STORY_FORMAT.md), the canonical authoring contract.
   Use an existing `app/public/stories/*/story.md` as a working example.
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
   entries unless asked to change them. Story additions should not require React
   changes or new dependencies.
6. Validate the package, then the whole collection:

   ```sh
   npm --prefix app run validate:stories -- public/stories/<story-id>/story.md
   npm --prefix app run validate:stories
   ```

7. Spot-check the new story in the browser: first/middle/last chapters, camera and
   layer changes, images, source links, chapter deep links and a narrow viewport.
   Map metadata must never appear in narrative text.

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
