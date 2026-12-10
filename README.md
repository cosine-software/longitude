# Geonar - Geospatial Narrative

Stories told through places. A static, scroll-driven viewer for agent-authored
Markdown stories with YAML front matter and accompanying GeoJSON/images.
Each `##` heading starts a chapter; fenced `map` blocks control the map without
appearing in the narrative.

## Develop

Use Node.js 24 LTS (24.15+):

```sh
cd app
npm ci
npm start
```

Open http://localhost:3000. No authentication or backend is needed.
Choose from eight sourced stories: five historical journeys, the Soho cholera
investigation, Australia's Black Summer, and the global temperature record.
Use **Play** for timed chapters or explore the map styles and camera controls.
The collection is configured in `app/public/stories/catalog.json`.

To make a fork your own, edit `app/public/site.json` for branding, landing-page
copy and colors, then replace or extend the story folders and catalog.
No React changes or backend are needed; the static build also supports
repository subpaths such as GitHub Pages project sites.

See [setup, story format and agent authoring guide](app/README.md).

The canonical [story-format specification](STORY_FORMAT.md) and
[agent instructions](AGENTS.md) describe how to add a story.
Validate the collection with `npm --prefix app run validate:stories`.
