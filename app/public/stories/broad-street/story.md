---
version: 1
title: The water between us
subtitle: Soho / The cholera investigation of 1854
credit: An original retelling based on UCLA's John Snow archive. Points are approximate locations of
  institutions, not individual cases. Shaded areas are illustrative focus areas, not measured
  infection boundaries or a simulated spread. Modern streets differ from those of 1854. This is
  historical interpretation, not health advice.
sources:
  - title: "UCLA - Broad Street: a photographic tour and the brewery comparison"
    url: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_c.html
  - title: UCLA - Pump handle removal, the investigation and its limitations
    url: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_e.html
layers:
  - id: district
    name: Soho focus area / illustrative
    src: assets/district.geojson
    color: "#c0adcf"
    fillOpacity: 0.1
  - id: pump
    name: Broad Street pump / approximate
    src: assets/pump.geojson
    color: "#e7b66c"
  - id: comparisons
    name: Comparison sites / approximate
    src: assets/comparisons.geojson
    color: "#95c8ba"
  - id: board
    name: Parish meeting / approximate
    src: assets/board.geojson
    color: "#a8c6d6"
---

## A city. A question.

```map
id: not-a-journey
eyebrow: A story without an expedition
date: London / 1854
basemap: streets
mapNote: Modern streets / illustrative study area, not infection extent
layers: [district]
location:
  name: Soho and Westminster
  coordinates: [-0.1367, 51.5133]
center: [-0.13, 51.51]
zoom: 12
```

This map follows an investigation rather than a traveller. In late summer 1854, cholera struck the crowded streets of Soho.

John Snow suspected contaminated water. The problem was to connect what people drank with where illness appeared, in a city where many explanations competed.

## Look at the neighbourhood.

```map
id: neighbourhood
eyebrow: Change the scale
date: Late August 1854
basemap: streets
mapNote: Illustrative focus area / no household case data
layers: [district, pump]
center: [-0.1367, 51.514]
zoom: 16
rotation: 18
```

At street scale, the outbreak was not an abstract citywide event. The concentration around Broad Street demanded close investigation.

The shaded shape here is only a way to focus attention. It does not show how far infection travelled, and the map deliberately does not invent household case locations.

## The water between neighbours.

```map
id: the-pump
eyebrow: A shared everyday resource
date: "1854"
basemap: streets
mapNote: Pump location approximate / modern basemap
layers: [pump]
location:
  name: Broad Street / now Broadwick Street
  coordinates: [-0.1367, 51.5133]
center: [-0.1367, 51.5133]
zoom: 18
rotation: -15
```

A public pump was part of daily life. People could fetch water for a household, a workplace or somebody living elsewhere.

That mattered to the investigation. A person's address was not necessarily the place where their exposure to contaminated water occurred.

## Who did not fall ill?

```map
id: the-exceptions
eyebrow: Evidence includes absences
date: September 1854
basemap: streets
mapNote: Approximate comparison sites / not a death-density map
layers: [pump, comparisons]
location:
  name: Broad Street's comparison sites
  coordinates: [-0.136, 51.5136]
center: [-0.136, 51.5136]
zoom: 17
rotation: 28
```

Snow investigated a nearby brewery whose workers were largely spared. Its water arrangements differed from those of neighbours relying on the street pump.

Exceptions were not inconvenient details to remove from a map. They helped distinguish a waterborne explanation from a simple claim that everyone in a bad neighbourhood faced the same risk.

## Different supplies, different risks.

```map
id: institutions
eyebrow: Compare the water, not just the distance
date: "1854"
basemap: atlas
mapNote: Institution locations approximate / no patient locations
layers: [district, pump, comparisons]
location:
  name: Poland Street area
  coordinates: [-0.1379, 51.5151]
center: [-0.1379, 51.5151]
zoom: 17
rotation: 0
```

The workhouse was another important comparison: an institution close to the outbreak but with a different water supply.

A useful map is not simply a dramatic cluster of dots. It makes it possible to ask what nearby places share, and what they do not.

## Take the argument to the parish.

```map
id: the-meeting
eyebrow: From investigation to action
date: 7 September 1854
basemap: streets
mapNote: Meeting location approximate / modern streets
layers: [pump, board]
location:
  name: St James's parish
  coordinates: [-0.1362, 51.5092]
center: [-0.1365, 51.511]
zoom: 15
rotation: -20
```

Snow presented his case to the parish Board of Guardians. He argued that the Broad Street pump was implicated in the outbreak.

Geographical evidence had to leave the notebook and become a practical decision. Local government controlled whether the pump would remain available.

## Remove the handle.

```map
id: the-handle
eyebrow: An intervention
date: 8 September 1854
basemap: streets
mapNote: A historical intervention / not a simulated epidemic
layers: [pump]
stat:
  value: 8 September
  label: Pump handle removed
  detail: The outbreak was already declining; timing alone does not establish the intervention's effect.
location:
  name: The Broad Street pump
  coordinates: [-0.1367, 51.5133]
center: [-0.1367, 51.5133]
zoom: 18
```

The pump handle was removed the following day. It is the action that made this investigation famous.

But the familiar ending is too tidy if it implies that one gesture instantly stopped an accelerating epidemic. The outbreak was already declining before the handle came off.

## No single magic map.

```map
id: more-than-one-man
eyebrow: An investigation continues
date: 1854-1855
basemap: atlas
mapNote: Illustrative focus area / investigation, not spread reconstruction
layers: [district, pump, comparisons, board]
center: [-0.1367, 51.5138]
zoom: 15
rotation: 12
```

Reverend Henry Whitehead and other local investigators contributed evidence and challenged explanations. The later inquiry mattered alongside Snow's work.

Maps, interviews, comparisons and knowledge of water infrastructure reinforced one another. The lesson is not that a beautiful map proves a cause by itself.

## Make the question visible.

```map
id: ask-a-better-question
eyebrow: A different kind of geographic story
date: Looking back
basemap: streets
mapNote: Historical interpretation / approximate locations
layers: [district, pump, comparisons, board]
center: [-0.13, 51.51]
zoom: 13
rotation: 0
```

Nothing has travelled along a heroic route here. Instead, the map has changed scale, isolated evidence and compared neighbouring places.

Disease stories can be spatial without inventing a time-lapse of infections. The distinction between observation and reconstruction is part of telling them well.
