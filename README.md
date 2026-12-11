# Longitude

Stories told through places. A static, scroll-driven viewer for agent-authored
Markdown stories with YAML front matter and accompanying GeoJSON/images.
Each `##` heading starts a chapter; fenced `map` blocks control the map without
appearing in the narrative.

**[Read the stories](https://cosine-software.github.io/longitude/).**

## Develop

Use Node.js 24 LTS (24.15+):

```sh
cd app
npm ci
npm start
```

Open http://localhost:3000. No authentication or backend is needed.
Choose from eleven sourced stories: five historical journeys, the Soho cholera
investigation, Australia's Black Summer, Kilauea's 2018 eruption, the retreat
of the Rhône Glacier through dated GLAMOS outlines, and all 21 stages of the
2025 Tour de France, plus eight natural wonders in **Earth, at its extremes**.
Scroll through chapters or use **Play** to let each story guide its map.
The collection is configured in `app/public/stories/catalog.json`.

To make a fork your own, edit `app/public/site.json` for branding, landing-page
copy and colors, then replace or extend the story folders and catalog.
No React changes or backend are needed; the static build also supports
repository subpaths such as GitHub Pages project sites.

See [setup, story format and agent authoring guide](app/README.md).

The canonical [story-format specification](STORY_FORMAT.md) and
[agent instructions](AGENTS.md) describe how to add a story.
Validate the collection with `npm --prefix app run validate:stories`.

## Publishing

The GitHub Actions workflow validates, tests and builds every push and pull request.
Successful builds on `master` deploy automatically to
<https://cosine-software.github.io/longitude/>.
GitHub Pages must use **GitHub Actions** as its source in the repository settings.
The workflow can also be run manually.

## License

Original code and content are licensed under
[PolyForm Noncommercial 1.0.0](LICENSE.md), unless otherwise noted.
Commercial use requires separate permission from the relevant rights holders.
This is a source-available license, not an OSI-approved open-source license.

Third-party libraries, images, geospatial data and basemap imagery retain their
own licenses and credits; PolyForm does not relicense those materials.
See the story sources and [map-provider licensing notes](app/README.md).
Production builds include this license and `THIRD_PARTY_LICENSES.md` for bundled dependencies.
