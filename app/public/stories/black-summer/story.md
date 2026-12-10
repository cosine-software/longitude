---
version: 1
title: Australia on Fire
subtitle: Australia / Black Summer 2019-2020
credit: An original retelling based on the Bureau of Meteorology, NASA Earth Observatory
  and the Australian Government's National Indicative Aggregated Fire Extent Dataset
  (NIAFED v20200623, 1 July 2019 to 22 June 2020), CC BY 3.0 AU. Extents are cumulative
  and indicative, may include unburnt patches, and do not show fire severity or active
  fronts on chapter dates. Geometry is repaired and generalised for display; small
  components are omitted, especially in the national overview. Do not use it to measure
  burned area. NIAFED contributors are NSW Rural Fire Service; Northern Australian Fire
  Information; QLD Fire and Emergency Service; QLD Department of Environment and Science;
  SA Country Fire Service; SA Department for Environment and Water; Tasmanian Fire
  Service; TAS Department of Primary Industry, Parks, Water and Environment; VIC
  Department of Environment, Land, Water and Planning; and WA Department of Biodiversity,
  Conservation and Attractions. The smoke line is schematic, not an observed trajectory.
  Monochrome backgrounds keep mapped extents visible; orange does not encode severity.
  Satellite backgrounds are modern 2024 composites, not fire observations. Dated images
  and atmospheric figures are separate evidence, identified in their captions.
sources:
  - title: Australian Government - NIAFED v20200623, cumulative indicative fire extents
    url: https://www.arcgis.com/home/item.html?id=dc651afe7ec944d0a22e6c1f120f3a15
  - title: NIAFED data licence - Creative Commons Attribution 3.0 Australia
    url: https://creativecommons.org/licenses/by/3.0/au/
  - title: Bureau of Meteorology - Hottest, driest year on record led to extreme bushfire season
    url: https://media.bom.gov.au/social/blog/2304/hottest-driest-year-on-record-led-to-extreme-bushfire-season/
  - title: NASA - Fires and Smoke Engulf Southeastern Australia, MODIS on 4 January 2020
    url: https://science.nasa.gov/earth/earth-observatory/fires-and-smoke-engulf-southeastern-australia-146110/
  - title: NASA - Australian Smoke Plume Sets Records, MLS and CALIPSO figures
    url: https://science.nasa.gov/earth/earth-observatory/australian-smoke-plume-sets-records-146235/
  - title: NASA - Fires Ravage Kangaroo Island, Landsat on 9 January 2020
    url: https://science.nasa.gov/earth/earth-observatory/fires-ravage-kangaroo-island-146132/
  - title: NASA - Image and media usage guidelines
    url: https://www.nasa.gov/nasa-brand-center/images-and-media/
layers:
  - id: national
    name: 2019-2020 indicative fire extents / generalised overview
    src: assets/national.geojson
    color: "#ff721f"
    fillOpacity: 0.85
    strokeWidth: 0
  - id: east
    name: Eastern fire extents / cumulative season
    src: assets/east.geojson
    color: "#ff721f"
    fillOpacity: 0.65
    strokeWidth: 0.8
  - id: southeast
    name: Southeastern fire extents / cumulative season
    src: assets/southeast.geojson
    color: "#ff721f"
    fillOpacity: 0.65
    strokeWidth: 0.8
  - id: island
    name: Kangaroo Island fire extents / cumulative season
    src: assets/island.geojson
    color: "#ff721f"
    fillOpacity: 0.65
    strokeWidth: 0.8
  - id: smoke
    name: Pacific smoke corridor / schematic, not trajectory
    src: assets/smoke.geojson
    color: "#c7b9d1"
    dashed: true
---

## Not one advancing line.

```map
id: a-season-not-a-front
eyebrow: A landscape over time
date: 2019-2020
basemap: quiet
mapNote: NIAFED / July 2019-June 2020 extents, generalised; not active fronts
layers: [national]
center: [135, -27]
zoom: 5
fit: [[112, -44], [154, -10]]
```

Australia's Black Summer was a season of many fires, not one front travelling neatly across a map.

Communities experienced different emergencies at different times. Drought and heat formed a shared background, but local winds, fuels, terrain and ignitions shaped particular events. No single moving outline could honestly stand in for all of them.

The map uses the Australian Government's **National Indicative Aggregated Fire Extent Dataset**, covering 1 July 2019 to 22 June 2020. Its national coverage includes northern Australia's seasonal burning, not just the southern emergencies usually meant by “Black Summer.” These are generalised, cumulative outlines: they can contain unburnt patches and do not show which fires were active on any particular day.

## The season began before the flames.

```map
id: a-dry-foundation
eyebrow: Conditions before the peak
date: "2019"
basemap: satellite
mapNote: Same national frame / temperature statistic is not a map of ignitions
layers: []
stat:
  value: +1.52°C
  label: Australia's 2019 annual mean temperature anomaly
  detail: Bureau of Meteorology, January 2020 statement; relative to 1961-1990.
center: [135, -27]
zoom: 5
fit: [[112, -44], [154, -10]]
```

The Bureau of Meteorology described 2019 as Australia's warmest and driest year on record at the time. The national mean temperature was **1.52°C above the 1961-1990 average**.

That number is not the temperature of a flame, a particular town or even a typical afternoon. It compares a full year and a whole country with a defined reference period.

Its relevance lies in the conditions surrounding many separate emergencies. Heat and prolonged drought helped dry vegetation and worsen fire weather. They did not determine the exact place and moment of each ignition, and a national statistic cannot replace the local evidence needed to understand an individual fire.

## A missing season of rain.

```map
id: a-missing-season-of-rain
eyebrow: The long dry
date: "2019"
basemap: satellite
mapNote: National rainfall total / not local rainfall or a burned-area estimate
layers: []
stat:
  value: 277.6 mm
  label: Australia's area-average annual rainfall
  detail: Bureau of Meteorology; 2019 total versus 465.2 mm for the 1961-1990 average.
center: [135, -27]
zoom: 5
fit: [[112, -44], [154, -10]]
```

The national rainfall total was **277.6 millimetres**, compared with a 1961-1990 average of 465.2 millimetres. Rainfall had been below average nationally in every month.

The drought did not begin with the first television images of burning forests. Dry conditions had accumulated over preceding years, narrowing the margin when severe weather arrived.

Nor was the year uniformly dry in every place. The Bureau's account also describes damaging floods in Queensland. National averages and local extremes can coexist. Holding the country in view is useful for explaining the scale of the background, but it should not make Australia appear to have experienced one identical season everywhere.

## Spring was already burning.

```map
id: an-early-season
eyebrow: An extended emergency
date: September-November 2019
basemap: quiet
mapNote: NIAFED full-season extents / not a September-November snapshot
layers: [east]
location:
  name: Eastern Australia
  coordinates: [151.7, -29]
center: [151, -30]
zoom: 7
fit: [[145.8, -34.1], [153.7, -23.8]]
```

Severe fire conditions affected southeast Queensland and northern New South Wales before the middle of summer. By November, smoke from eastern Australian fires was already a recurring subject of satellite observations.

The Bureau identified persistent drought in these regions as one reason fires were difficult to contain. The usual calendar label “summer” can hide how early the emergency began and how long communities and responders remained under pressure.

The irregular outlines now locate mapped fire extents rather than filling a rectangular study area. They look back over the complete dataset period, not just September to November. Local experiences, burn severity and the timing of individual fires cannot be read from this cumulative outline alone.

## Many emergencies at once.

```map
id: multiple-states
eyebrow: A season broadens
date: November-December 2019
basemap: quiet
mapNote: NIAFED full-season extents / not active fire in November-December
layers: [east, southeast]
center: [149, -33]
zoom: 7
fit: [[139.8, -40.1], [153.7, -23.8]]
```

By late 2019, fires in New South Wales and Victoria were producing striking smoke plumes. Destructive fires affected multiple states at once during the final week of the year.

The Bureau reported exceptionally severe accumulated fire weather. Its Forest Fire Danger Index combines relevant weather and fuel-dryness information; it describes conditions favourable to dangerous fire, not a direct measurement of how much land actually burned.

That distinction is easy to lose when maps use the same warm colours for weather, active fire, burn scars and smoke. Here the outlines show cumulative indicative fire extent, not the fire-weather index or a dated reconstruction of the front. The observations that follow have their own dates, instruments and limits.

## When smoke climbs.

```map
id: fire-makes-weather
eyebrow: A dated observation from space
date: 4 January 2020
basemap: quiet
mapNote: NIAFED full-season extents / dated 4 January MODIS observation below
layers: [southeast]
center: [148, -36.5]
zoom: 8
fit: [[139.8, -40.1], [151.2, -33.6]]
image:
  src: assets/southeast-modis-2020-01-04.jpg
  alt: MODIS natural-colour image of southeastern Australia with tan smoke over land
    and sea and bright white clouds rising above parts of it.
  caption: 4 January 2020. NASA Earth Observatory / Joshua Stevens; Aqua MODIS data
    from NASA EOSDIS/LANCE and GIBS/Worldview. NASA public-use image with credit.
    Tan is smoke; bright white is cloud. Not the modern interactive basemap.
```

On 4 January, Aqua's MODIS instrument recorded southeastern Australia beneath an immense pall of smoke. Tan smoke and bright white clouds are visible in the natural-colour image.

Some of the white clouds were likely **pyrocumulonimbus**: towering clouds generated by intense heat and convection over fires. They could lift gases and particles far above the surface.

The word “likely” belongs in the description because the source uses it. A striking white patch in an image is not, on its own, a complete atmospheric diagnosis. The next observations come from instruments designed to reveal dimensions that an ordinary overhead view cannot show.

## Fifteen kilometres above the ground.

```map
id: a-vertical-geography
eyebrow: Beyond a two-dimensional map
date: 6 January 2020
basemap: quiet
mapNote: Same full-season extent / plume height is a separate measurement
layers: [southeast]
stat:
  value: 15-19 km
  label: Smoke height measured by CALIPSO on 6 January
  detail: NASA Earth Observatory, reported 3 February 2020; altitude, not a burned-area estimate.
center: [148, -36.5]
zoom: 8
fit: [[139.8, -40.1], [151.2, -33.6]]
```

On 6 January, CALIPSO measured smoke between **15 and 19 kilometres** above the surface. The fires had become a story about the stratosphere as well as forests and towns.

A downward-looking photograph can show a plume spreading across the sea. CALIPSO's laser-based observations help locate aerosol layers vertically. The two views answer different questions.

Keeping the map fixed here avoids suggesting that a new altitude requires a new place. The statistic changes the dimension of the evidence. It does not mean that the orange region is 19 kilometres high, or that the sensor measured a solid wall of smoke everywhere inside that outline.

## An island seen through smoke.

```map
id: kangaroo-island
eyebrow: A dated image, not a background tile
date: 9 January 2020
basemap: quiet
mapNote: NIAFED full-season extents / not the 9 January footprint
layers: [island]
location:
  name: Kangaroo Island
  coordinates: [137.2, -35.85]
center: [137.3, -35.8]
zoom: 10
fit: [[136.45, -36.1], [138.2, -35.5]]
image:
  src: assets/kangaroo-island-2020-01-09.jpg
  alt: Landsat natural-colour observation of Kangaroo Island on 9 January 2020,
    showing a dark western burn scar, active fires and smoke over the island.
  caption: 9 January 2020. NASA Earth Observatory / Lauren Dauphin; Landsat 8 OLI
    data from USGS. NASA public-use image with credit. This is a dated natural-colour
    observation, not the general basemap or a final season-wide damage assessment.
```

Landsat 8 recorded burned land and thick smoke over Kangaroo Island on 9 January. Its dark western burn scar can be compared with the interactive map's much more specific, irregular outline of the season's mapped fire extent.

The image is one observation in an ongoing emergency. It does not show the final burned area for the entire season, and visible smoke does not by itself identify every place that burned beneath it.

The interactive map frames the whole island rather than cropping tightly into a single town. Its outline comes from the later cumulative NIAFED assessment, not from tracing this photograph. The image supplies a dated observation; the modern basemap supplies orientation. Their different dates are essential, not details to conceal for a more dramatic presentation.

## An ocean is not a barrier.

```map
id: an-ocean-of-smoke
eyebrow: The event outruns its land boundary
date: January 2020
basemap: quiet
mapNote: Whole schematic Pacific corridor / not a measured plume edge or trajectory
layers: [southeast, smoke]
center: [-150, -37]
zoom: 4
fit: [[144.5, -39], [165, -41], [180, -40], [-130, -33], [-80, -35]]
```

Smoke and associated gases crossed the Pacific. An event rooted in particular Australian landscapes acquired consequences and detectable signals far beyond the areas where vegetation burned.

The dashed corridor communicates that change of scale. It is not a particle trajectory, an observed boundary or a claim that one parcel travelled along a perfectly drawn line.

The date-line split prevents the connection from streaking the wrong way across the whole world. The wide frame holds the ocean and both sides of the comparison together. To understand what was actually observed along the way, however, we need to turn from that illustrative line to the instrument records.

## The colours are dates.

```map
id: reading-the-gas-observations
eyebrow: Measuring a travelling signal
date: January 2020
basemap: satellite
mapNote: Same Pacific frame / MLS figure shows observation dates, not fire severity
layers: [smoke]
center: [-150, -37]
zoom: 4
fit: [[144.5, -39], [165, -41], [180, -40], [-130, -33], [-80, -35]]
image:
  src: assets/carbon-monoxide-january-2020.png
  alt: Pacific-centred NASA map of stratospheric carbon monoxide observations,
    with a colour legend showing observation day since 30 December.
  caption: NASA Earth Observatory / Joshua Stevens; Aura Microwave Limb Sounder
    data courtesy of Hugh Pumphrey, University of Edinburgh. January 2020 observations,
    figure published 3 February 2020. NASA public-use figure with credit; legend retained.
    Colours encode observation day, not carbon monoxide concentration.
```

Aura's Microwave Limb Sounder detected an exceptional stratospheric carbon monoxide signal. NASA's February 2020 report described preliminary results suggesting the largest such non-tropical injection seen in the instrument's then fifteen-year mission.

The figure's colours show **when observations were made**, measured in days since 30 December. They do not show fire temperature, burned area or a colour-coded concentration scale.

Carbon monoxide is also not carbon dioxide. In this account it acts as a useful atmospheric tracer of unusual fire activity. Reading the instrument, chemical species and legend correctly matters as much as noticing that the dots span an ocean.

## The smoke kept rising.

```map
id: the-smoke-kept-rising
eyebrow: A section through the atmosphere
date: January 2020
basemap: satellite
mapNote: Eastern Pacific context / exact CALIPSO orbit is in the figure, not plotted here
layers: []
center: [-82, -45]
zoom: 6
fit: [[-95, -60], [-70, -30]]
image:
  src: assets/calipso-january-2020.png
  alt: CALIPSO vertical section across the eastern Pacific showing a smoke layer
    around 20 to 25 kilometres above lower clouds, with an inset orbit near South America.
  caption: January 2020 CALIPSO section, published by NASA Earth Observatory on
    3 February 2020. Joshua Stevens, using NASA/CNES CALIPSO data. NASA public-use
    figure with credit. Vertical axis is altitude in kilometres; this is not the 6 January profile.
```

Within two weeks of the initial explosive activity, parts of the plume had risen to about **25 kilometres**, according to NASA's report. At publication, it was the highest wildfire-caused plume CALIPSO had tracked.

Sunlight absorbed by soot helped heat the smoky air and lift it farther. Material could continue rising after it had left the immediate fire-generated clouds.

The vertical section makes that process tangible: a high layer of smoke sits above much lower clouds. Its horizontal axis is longitude and its vertical axis is altitude. It is not a photograph of a 25-kilometre flame, nor proof that every part of the plume reached the same height.

## Read the evidence, not just the colour.

```map
id: read-the-layers
eyebrow: What the map can and cannot tell us
date: Looking back
basemap: quiet
mapNote: NIAFED national overview / cumulative indicative extents, not a spread animation
layers: [national]
center: [135, -27]
zoom: 5
fit: [[112, -44], [154, -10]]
```

Weather records, surface images and atmospheric measurements describe different parts of Black Summer. None should be silently substituted for a complete map of fire spread or the experiences of the people and ecosystems affected.

The Bureau's account places the season within both long-term warming and shorter-term climate influences, including a strong positive Indian Ocean Dipole. Explaining those background conditions is different from assigning a single cause to every ignition.

The story began with a country and ended high above an ocean. Its coherence comes not from one advancing front, but from keeping the evidence connected—and being explicit about what each view can and cannot establish.
