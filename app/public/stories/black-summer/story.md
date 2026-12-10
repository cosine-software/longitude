---
version: 1
title: A season without a single front
subtitle: Australia / Black Summer 2019-2020
credit: An original retelling based on the Australian Bureau of Meteorology and NASA Earth
  Observatory. Shaded polygons are deliberately broad focus regions, not burned-area measurements or
  fire perimeters. The smoke line is a schematic Pacific corridor, not an observed plume outline.
  Blue Marble is a general background composite, not imagery from the fire dates. The dated Landsat
  image is an actual observation credited in its caption.
sources:
  - title: Bureau of Meteorology - Hottest, driest year on record led to extreme bushfire season
    url: https://media.bom.gov.au/social/blog/2304/hottest-driest-year-on-record-led-to-extreme-bushfire-season/
  - title: NASA - Australian Smoke Plume Sets Records
    url: https://science.nasa.gov/earth/earth-observatory/australian-smoke-plume-sets-records-146235/
  - title: NASA - Fires Ravage Kangaroo Island
    url: https://science.nasa.gov/earth/earth-observatory/fires-ravage-kangaroo-island-146132/
layers:
  - id: east
    name: Eastern focus region / not fire extent
    src: assets/east.geojson
    color: "#e7b66c"
    fillOpacity: 0.12
  - id: southeast
    name: Southeastern focus / not fire extent
    src: assets/southeast.geojson
    color: "#e59370"
    fillOpacity: 0.16
  - id: island
    name: Kangaroo Island outline / approximate
    src: assets/island.geojson
    color: "#e7b66c"
    fillOpacity: 0.08
  - id: smoke
    name: Pacific smoke corridor / schematic
    src: assets/smoke.geojson
    color: "#c7b9d1"
    dashed: true
---

## Not one advancing line.

```map
id: a-season-not-a-front
eyebrow: A landscape over time
date: 2019-2020
basemap: imagery
mapNote: Broad focus regions / not burned-area polygons
layers: [east, southeast, island]
center: [135, -27]
zoom: 3.2
```

Australia's Black Summer was a season of many fires, not one front travelling neatly across a map.

This story changes focus between regions and observations. Its shaded areas locate the discussion; they do not pretend to reconstruct the changing edges of every fire.

## The season began before the flames.

```map
id: a-dry-foundation
eyebrow: Conditions before the peak
date: "2019"
basemap: imagery
mapNote: National weather context / no fire spread simulation
layers: [east, southeast]
stat:
  value: +1.52°C
  label: Australia's 2019 annual mean temperature anomaly
  detail: Bureau of Meteorology; relative to 1961-1990, as reported in January 2020.
center: [139, -28]
zoom: 4
rotation: 12
```

The Bureau of Meteorology described 2019 as Australia's warmest and driest year on record at the time. Long-running drought and heat set the conditions for extreme fire weather.

A national average does not describe every local ignition. It explains part of the background against which many separate emergencies developed.

## Spring was already burning.

```map
id: an-early-season
eyebrow: An extended emergency
date: September 2019
basemap: atlas
mapNote: Illustrative regional focus / not a fire perimeter
layers: [east]
location:
  name: Eastern Australia
  coordinates: [151.7, -29]
center: [151.7, -29]
zoom: 5.3
rotation: -15
```

Large fires affected southeast Queensland and eastern New South Wales from September. The season's destructive phase did not wait for the middle of summer.

At this scale the shaded area is a regional signpost, not a claim that everything inside it burned.

## Many emergencies at once.

```map
id: multiple-states
eyebrow: A season broadens
date: November-December 2019
basemap: imagery
mapNote: Separate regional focuses / not cumulative burned area
layers: [east, southeast]
center: [148.5, -35]
zoom: 4.7
rotation: 18
```

By late 2019, fires in New South Wales and Victoria were producing striking smoke plumes. In the final week of the year, destructive fires affected multiple states at once.

The map adds a second region rather than extending a single invented fire boundary. Overlapping events need a different visual grammar from a journey.

## When smoke climbs.

```map
id: fire-makes-weather
eyebrow: An observation from space
date: 4 January 2020
basemap: imagery
mapNote: Focus area only / plume height comes from satellite measurements
layers: [southeast]
location:
  name: Southeastern Australia
  coordinates: [148.5, -37]
center: [148.5, -37]
zoom: 5.8
rotation: -22
```

NASA described thick smoke over southeastern Australia on 4 January, with towering fire-generated clouds lifting material high into the atmosphere.

The event was no longer only a surface story. Hot weather, wind and intense fires helped create a plume whose vertical reach required satellite instruments to measure.

## Fifteen kilometres above the ground.

```map
id: a-vertical-geography
eyebrow: Beyond a two-dimensional map
date: 6 January 2020
basemap: atlas
mapNote: Regional context / satellite-observed height, not a plume outline
layers: [southeast]
stat:
  value: 15-19 km
  label: Smoke height measured by CALIPSO on 6 January
  detail: NASA Earth Observatory, reported 3 February 2020. A vertical measurement, not a burned-area
    estimate.
center: [152, -37]
zoom: 4
rotation: 0
```

CALIPSO measurements identified smoke between 15 and 19 kilometres above the surface on 6 January. NASA reported that parts of the plume later rose still higher.

A flat map cannot show that height on its own. The observation beside it supplies a different dimension of the same event.

## An island seen through smoke.

```map
id: kangaroo-island
eyebrow: A dated image, not a background tile
date: 9 January 2020
basemap: imagery
mapNote: Island outline only / dated fire observation appears in the narrative
layers: [island]
location:
  name: Kangaroo Island
  coordinates: [137.2, -35.85]
image:
  src: assets/kangaroo-island-2020-01-09.jpg
  alt: Landsat observation of Kangaroo Island on 9 January 2020, with dark burned terrain and smoke
    over the island.
  caption: 9 January 2020. NASA Earth Observatory / Lauren Dauphin; Landsat data from USGS.
    Natural-colour observation, not the general basemap.
center: [137.2, -35.85]
zoom: 8
rotation: 18
```

Landsat 8 recorded burned land and thick smoke over Kangaroo Island on 9 January. The dated observation is different from the general-purpose basemap.

Compare the regional outline with the image below. The outline only locates the island; the satellite image is the evidence for conditions on that day.

## An ocean is not a barrier.

```map
id: an-ocean-of-smoke
eyebrow: The event outruns its land boundary
date: January 2020
basemap: imagery
mapNote: Schematic smoke corridor / not an observed plume boundary
layers: [southeast, smoke]
center: [-165, -35]
zoom: 2.2
rotation: -12
```

Satellite instruments tracked smoke and associated gases across the Pacific. Fire effects could travel far beyond the areas where vegetation burned.

The dashed connection is intentionally schematic. It communicates the scale of that atmospheric journey without claiming to trace the exact plume on a particular date.

## Read the evidence, not just the colour.

```map
id: read-the-layers
eyebrow: What the map can and cannot tell us
date: Looking back
basemap: imagery
mapNote: Illustrative focus regions / sources distinguish the observations
layers: [east, southeast, island]
center: [137, -29]
zoom: 3.4
```

Weather records, satellite images and atmospheric measurements describe different parts of Black Summer. None should be silently substituted for a complete map of fire spread.

A temporal story can move between scales and kinds of evidence. Its responsibility is to say which layer is a measurement, which is an illustration, and what remains unknown.
