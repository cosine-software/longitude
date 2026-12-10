---
version: 1
title: An island rewritten
subtitle: Kilauea / the lower East Rift Zone eruption of 2018
credit: Original narrative based on the USGS Hawaiian Volcano Observatory and NASA
  Earth Observatory. Lava footprints and fissures derive from the USGS data release
  by Michael H. Zoeller, Ryan L. Perroy, Rick L. Wessels, Gary B. Fisher, Joel E.
  Robinson, Joseph A. Bard, Jeff Peters, Adam R. Mosbrucker and Carolyn E. Parcheta
  (2020), doi:10.5066/P9S7UQKQ. Cumulative footprints union chronology polygons whose
  FlowTime1 is at or before each stated cutoff, in Hawaii Standard Time (UTC-10).
  They are retrospectively revised emplacement maps, not live fronts, forecasts,
  lava temperatures or thickness measurements. Source resolution is approximately
  10 metres. Geometry is reprojected from NAD83 / UTM zone 5N to WGS84 and dissolved,
  without geometric simplification or temporal interpolation. Orange and gold
  distinguish mapping dates, not temperature or hazard intensity. Fissure lines
  locate mapped vents; displaying them does not mean they were all active together.
  The summit focus is approximate geographic orientation, not a sensor location.
  Satellite backgrounds are modern 2024 composites, including the later coastline.
  The dated May and June 2018 figures provide the historical coastline comparison.
  USGS data and photographs are credited federal-government material; NASA figures
  are used for factual educational purposes under NASA media guidelines. Satellite
  figures by Joshua Stevens use USGS Landsat data and modified Copernicus Sentinel
  data (2018), processed by ESA. No agency endorsement is implied.
sources:
  - title: Zoeller and colleagues - Geospatial database of the 2018 eruption
    url: https://doi.org/10.5066/P9S7UQKQ
  - title: USGS - Lava flow chronology polygons and field definitions
    url: https://www.sciencebase.gov/catalog/item/5ebb4b2582ce25b5136182a6
  - title: USGS - Mapped 2018 eruptive fissure lines
    url: https://www.sciencebase.gov/catalog/item/5ebb4a9282ce25b5136182a0
  - title: USGS - 2018 lower East Rift Zone eruption and summit collapse
    url: https://www.usgs.gov/volcanoes/kilauea/science/2018-lower-east-rift-zone-eruption-and-summit-collapse-kilauea
  - title: NASA - Tracking the Kilauea eruption, 14 May 2018
    url: https://science.nasa.gov/blogs/earth-matters/2018/05/14/tracking-the-kilauea-eruption/
  - title: NASA - Lava consumes Vacationland and Kapoho Bay, dated satellite comparison
    url: https://science.nasa.gov/earth/earth-observatory/lava-consumes-vacationland-and-kapoho-bay-92287/
  - title: NASA - Image and media usage guidelines
    url: https://www.nasa.gov/nasa-brand-center/images-and-media/
  - title: USGS - Copyrights and credits
    url: https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits
layers:
  - id: august-09
    name: Lava mapped by 9 August / 01:00 HST
    src: assets/august-09.geojson
    color: "#ff721f"
    fillOpacity: 0.75
    strokeWidth: 0.7
  - id: june-08
    name: Lava mapped by 8 June / 12:30 HST
    src: assets/june-08.geojson
    color: "#ff721f"
    fillOpacity: 0.75
    strokeWidth: 0.7
  - id: june-04
    name: Lava mapped by 4 June / 22:00 HST
    src: assets/june-04.geojson
    color: "#ff721f"
    fillOpacity: 0.75
    strokeWidth: 0.7
  - id: may-31
    name: Lava mapped by 31 May / 20:00 HST
    src: assets/may-31.geojson
    color: "#ff721f"
    fillOpacity: 0.75
    strokeWidth: 0.7
  - id: may-20
    name: Lava mapped by 20 May / 21:00 HST
    src: assets/may-20.geojson
    color: "#ff721f"
    fillOpacity: 0.75
    strokeWidth: 0.7
  - id: may-17
    name: Lava mapped by 17 May / 21:00 HST
    src: assets/may-17.geojson
    color: "#e7b66c"
    fillOpacity: 0.85
    strokeWidth: 0.7
  - id: may-03
    name: Lava mapped by 3 May / 18:30 HST
    src: assets/may-03.geojson
    color: "#ff721f"
    fillOpacity: 0.85
    strokeWidth: 0.7
  - id: fissures
    name: Mapped fissures / entire 2018 eruption
    src: assets/fissures.geojson
    color: "#e7b66c"
    strokeWidth: 1.5
  - id: fissure-1
    name: Fissure 1 / mapped location
    src: assets/fissure-1.geojson
    color: "#f5e1b4"
    strokeWidth: 2
  - id: fissure-8
    name: Fissure 8 / mapped location
    src: assets/fissure-8.geojson
    color: "#f5e1b4"
    strokeWidth: 2
---

## An island, still being made.

```map
id: an-unfinished-island
eyebrow: Land is not a finished thing
date: "2018"
basemap: satellite
mapNote: Island context / modern 2024 imagery, not the pre-eruption coastline
center: [-155.45, 19.6]
zoom: 9
fit: [[-156.15, 18.85], [-154.75, 20.3]]
layers: []
location:
  name: Lower Puna, Island of Hawaii
  coordinates: [-154.91, 19.47]
```

An island can look permanent on a map: a green shape, a coastline, a network of roads. On Hawaii, those lines describe a landscape that is still being built.

In 2018, Kilauea erupted through its **lower East Rift Zone**, far from the summit crater that often stands for the volcano in photographs. Lava emerged in an inhabited district, crossed roads and eventually filled a bay. At the summit, the ground collapsed as magma left the storage system below it.

This is a story about where that change happened. The maps that follow use **dated USGS lava-flow polygons**, not an expanding circle or an imagined route. Keep an eye on how a small beginning becomes several separate flows, then a sustained connection to the sea.

## A crack opens on Mohala Street.

```map
id: mohala-street
eyebrow: The first evening
date: 3 May 2018 / 18:30 HST
basemap: quiet
mapNote: USGS cumulative emplacement / first mapped footprint, not a forecast
center: [-154.8977, 19.4686]
zoom: 16
fit: [[-154.901, 19.466], [-154.894, 19.472]]
layers: [may-03, fissure-1]
location:
  name: Fissure 1, Leilani Estates
  coordinates: [-154.8977, 19.4686]
```

The eruption began late on 3 May. Fissure 1 opened on Mohala Street in Leilani Estates, bringing lava into a residential subdivision.

The first footprint is small enough to disappear at island scale. That is why the map comes close: not to make the event look larger, but to show its actual starting scale. A narrow opening and a limited patch of lava could already matter enormously to people living beside them.

For the first week, relatively viscous lava generally stayed within about a kilometre of the fissures. The outline here records what the revised USGS chronology assigns to **18:30 Hawaii Standard Time** that evening. It does not show what residents or scientists could know about the weeks ahead.

## The eruption does not stay in one place.

```map
id: downrift
eyebrow: More than one source
date: 17 May 2018 / 21:00 HST
basemap: quiet
mapNote: USGS cumulative emplacement / separate lobes, not one advancing front
center: [-154.885, 19.478]
zoom: 13
fit: [[-154.935, 19.433], [-154.80, 19.52]]
layers: [may-17]
image:
  src: assets/fissure-7-may-05.jpg
  alt: Fresh dark lava and a glowing vent among trees and houses at fissure 7 in Leilani Estates on 5 May 2018.
  caption: Fissure 7 on 5 May 2018, earlier in the sequence than this map. Photograph by USGS, reproduced via NASA's Tracking the Kilauea Eruption; federal-government material.
```

Pull back, and the pattern changes. By mid-May, lava had emerged from several places, and activity had shifted **downrift, toward the east-northeast**.

The separate shapes matter. This was not a single pool spreading evenly outward from the first crack. Different fissures opened, paused and resumed; different flows followed different routes across the landscape.

The wider frame now holds the lower-rift area steady for comparison. Gold marks the cumulative footprint assigned to the evening of 17 May. Empty ground between the lobes is not a gap to fill with a smoother-looking polygon: it is part of the evidence.

## The first flows reach the ocean.

```map
id: first-ocean-entry
eyebrow: A new connection
date: 20 May 2018 / 21:00 HST
basemap: quiet
mapNote: USGS cumulative emplacement / modern shoreline is only a reference
center: [-154.885, 19.478]
zoom: 13
fit: [[-154.935, 19.433], [-154.80, 19.52]]
layers: [may-20]
```

Around 18 May, activity intensified. More fluid lava erupted at higher rates from the downrift fissures and reached the ocean within two days.

Compare this footprint with the previous one. The change is not simply a larger area around the original vent: long lobes have extended toward the coast. Where lava emerged, how readily it flowed and the terrain beneath it all helped determine which places were connected.

Ocean entry did not make the eruption harmless. Contact between lava and seawater could produce explosions and hazardous plumes. A line arriving at the coast was the beginning of another set of changes, not the end of the journey.

## One fissure takes over.

```map
id: fissure-eight
eyebrow: A sustained supply
date: 31 May 2018 / 20:00 HST
basemap: quiet
mapNote: USGS cumulative emplacement / fissure 8 is a mapped vent, not a heat reading
center: [-154.885, 19.478]
zoom: 13
fit: [[-154.935, 19.433], [-154.80, 19.52]]
layers: [may-31, fissure-8]
location:
  name: Fissure 8, Leilani Estates
  coordinates: [-154.9099, 19.4610]
```

Near the end of May, vigorous activity shifted back uprift into Leilani Estates. Fissure 8 reactivated on 28 May, feeding flows that would reorganise the eruption.

A sustained source can change the geography of a crisis. Instead of many short-lived outbreaks alone, lava now developed a major channel leading away from one vent. That channel could transport lava far beyond the immediate neighbourhood of the opening.

The map includes earlier lava as well as newer growth. **Orange means lava emplaced by the stated cutoff**, not lava that was all moving, equally hot or equally dangerous at that instant.

## Eleven kilometres to Kapoho.

```map
id: reaching-kapoho
eyebrow: A channel across the district
date: 4 June 2018 / 22:00 HST
basemap: quiet
mapNote: USGS cumulative emplacement / whole lower-rift footprint retained
center: [-154.87, 19.478]
zoom: 13
fit: [[-154.935, 19.433], [-154.80, 19.52]]
layers: [june-04, fissure-8]
stat:
  value: 11 km
  label: Approximate vent-to-ocean reach
  detail: USGS describes the fissure 8 channel reaching Kapoho Bay, about 11 kilometres from the vent, on 3 June.
```

On 3 June, the fissure 8 flow reached the ocean at **Kapoho Bay**, approximately eleven kilometres from the vent.

Follow the footprint from Leilani Estates toward the eastern coast. The channel connected places that can look separate on an ordinary road map: an eruptive opening, land farther downslope, coastal communities and the bay itself.

This snapshot is from the following evening. Its coastward spread should not be read as a detailed reconstruction of the hour the lava arrived. The chronology gives selected mapping cutoffs; the story does not invent smooth motion between them.

## The bay disappears.

```map
id: a-bay-becomes-land
eyebrow: Redrawing the shoreline
date: 8 June 2018 / 12:30 HST
basemap: quiet
mapNote: USGS emplacement through 8 June / use the dated figures for the old coastline
center: [-154.82, 19.494]
zoom: 14
fit: [[-154.837, 19.478], [-154.802, 19.510]]
layers: [june-08]
```

As the lava reached flatter coastal ground, it widened. It covered land in Kapoho and Vacationland, destroyed homes and filled the bay. By the time Sentinel-2 observed the coast on **7 June**, a new lava delta had formed.

Here the historical satellite images are essential. The interactive basemap is modern: it already includes the later coastline. It cannot serve as a photograph of the old bay, however convincingly the orange overlay sits on top of it.

Compare the 14 May view with the 7 June view below. New land is a geological description, not a measure of gain for the people who lost homes, access and familiar places.

![A Landsat 8 natural-colour image of the Kapoho coastline on 14 May 2018, before the bay was filled by lava.](assets/kapoho-may-14.jpg)

*14 May 2018. NASA Earth Observatory image by Joshua Stevens, using USGS Landsat 8 OLI data. Factual educational reuse under NASA media guidelines.*

![A Sentinel-2 natural-colour image on 7 June 2018 shows lava covering Kapoho Bay and a white plume near the new coastline.](assets/kapoho-june-07.jpg)

*7 June 2018. NASA Earth Observatory image by Joshua Stevens, using modified Copernicus Sentinel data (2018), processed by ESA. The white plume and clouds are not additional mapped lava.*

## The summit was part of the same event.

```map
id: a-connected-volcano
eyebrow: More than the visible flows
date: May-August 2018
basemap: satellite
mapNote: Modern geographic context / no subsurface magma pathway is drawn
center: [-155.10, 19.43]
zoom: 11
fit: [[-155.32, 19.37], [-154.85, 19.50]]
layers: [fissures]
location:
  name: Kilauea summit / approximate
  coordinates: [-155.287, 19.421]
```

The coast was not the only part of Kilauea changing. Magma withdrawal from the summit storage system accompanied repeated collapse of the ground above it.

The wider view reconnects the summit with the lower East Rift Zone. These were geographically separated expressions of one volcanic system, not unrelated emergencies. USGS records **62 summit collapse events** during the sequence.

There is deliberately no line under the map pretending to trace a measured underground pipe. The connection comes from monitoring and geological interpretation; the surface fissure data alone cannot map the full plumbing system.

## The outlines keep growing.

```map
id: the-late-summer-footprint
eyebrow: The scale left behind
date: 9 August 2018 / 01:00 HST
basemap: quiet
mapNote: Last emplacement cutoff in this dataset / not an eruption-end declaration
center: [-154.87, 19.478]
zoom: 13
fit: [[-154.935, 19.433], [-154.80, 19.52]]
layers: [august-09, fissure-8]
stat:
  value: 35.5 km²
  label: Lower Puna covered by lava
  detail: Published USGS eruption summary; an approximate reported total, not a fresh measurement from the displayed polygons.
```

Fissure 8 supplied its main channel for more than two months. The lava delta ultimately occupied roughly **3.5 square kilometres**, while the eruption covered about **35.5 square kilometres** of lower Puna.

Activity declined sharply on 4-5 August, but a mapping cutoff is not the same thing as an eruption's end. The chronology includes emplacement through 9 August; weak activity within the vent followed in late August and early September.

The footprint now records a changed district: not only where rock arrived, but where roads and access were disrupted. A total area can convey scale. It cannot convey each household's experience or tell us how quickly life could be rebuilt.

## A footprint, not a forecast.

```map
id: reading-the-new-ground
eyebrow: What the evidence can say
date: Looking back at 2018
basemap: quiet
mapNote: "Gold: by 17 May / orange: through 9 August / neither colour means temperature"
center: [-154.87, 19.478]
zoom: 13
fit: [[-154.935, 19.433], [-154.80, 19.52]]
layers: [august-09, may-17]
```

The early gold footprint sits inside the much larger late-summer extent. Holding the frame steady makes the contrast readable without turning a sequence of observations into an invented continuous animation.

These are retrospective maps, revised after the eruption using better-georeferenced evidence. They tell us where lava was assigned in the chronology. They do not measure lava depth, show every active surface at a given moment or predict a future eruption.

That is still a powerful story for a map to tell. The island's outline changed, but so did the meaning of distances within it: between a vent and a home, a road and its destination, a community and the coast it had known.
