---
version: 1
title: Earth, at its extremes
subtitle: Eight natural wonders / more than one way to be extraordinary
credit: Original narrative based on NASA Earth Observatory, the US Geological Survey,
  UNESCO, the US National Park Service, the Great Barrier Reef Marine Park Authority,
  Linke and colleagues (2019), and Greenaway, Sullivan, Umfress, Beittel and Wagner
  (2021). This is a selection of eight places, not a definitive ranking.
  Natural Earth 1:10m lake shorelines and river/lake centerlines are public domain.
  The Amazon catchment is BasinATLAS v1.0 level 03, HYBAS_ID 6030007000, by
  Linke and colleagues, CC BY 4.0, simplified by 0.008 degrees with topology
  preserved. It is a modelled drainage divide, not rainforest extent. Its reported
  area is about 5.91 million square kilometres; basin definitions differ.
  Natural Earth rivers are clipped at that original divide; the Colorado excerpt
  selects the US river, rivernum 163, and clips to the Grand Canyon region.
  These generalized centerlines omit small streams and are not navigation routes.
  Reef features and the Marine Park boundary are Great Barrier Reef Marine Park
  Authority 2023, CC BY 4.0, originally based on AUSLIG mapping and subsequently
  revised. The package retains all 3,663 source reef features intersecting the
  Marine Park, not a biological count of reefs. Features are not clipped at the
  park edge. Topology-preserving simplification uses 0.0003 degrees for reefs and
  0.001 degrees for the park. Separate components and holes are retained subject
  to this generalization; invalid input geometry is repaired before selection.
  The Marine Park is not identical to the World Heritage Area. Neither boundary
  nor reef-feature polygons measure living coral or present ecological condition.
  Peak and volcano locations use Wikidata P625, CC0; Mauna Loa's location is
  approximate at one-arcminute source precision, not an exact summit fix.
  The Challenger Deep point is the rounded 2020 survey position in Table 1,
  row M, of Greenaway and colleagues. Coordinate precision is not survey accuracy.
  All packaged coordinates are WGS84 longitude/latitude, rounded to six decimals.
  No routes between wonders, bathymetric contours, sand-sea boundaries or climbing
  routes have been invented. The packaged assets/provenance.json records source
  selection, original checksums, licenses and processing.
  Satellite chapters and the map preview use EOxCloudless by EOX IT Services GmbH,
  containing modified Copernicus Sentinel data 2024, CC BY-NC-SA 4.0. This modern
  composite is geographic context, not a dated scientific observation. The ocean
  chapter uses NASA GIBS Blue Marble shaded relief with GEBCO bathymetry; it is
  regional context, not the detailed 2020 survey. Map colors distinguish features,
  never measured height, depth, coral health or temperature.
  The Himalaya photograph is Don Pettit / NASA, ISS031-E-67020, 23 May 2012,
  provided by the ISS Crew Earth Observations Facility / NASA Johnson Space Center.
  NASA's published version is cropped and enhanced; the packaged version is
  resized without further cropping. The Namib image is Joshua Stevens / NASA
  Earth Observatory, using USGS Landsat 8 OLI data acquired 13 November 2019;
  resized without cropping or recoloring. These two images are used factually
  under NASA's media usage guidelines, not as an endorsement. The complete
  Challenger Deep Figure 1 and its caption are extracted from Greenaway and
  colleagues (2021), CC BY 4.0; bathymetry credited to Bongiovanni and colleagues
  (2021). Axes, scale bar, labels and original colors are preserved. Third-party
  assets retain their respective rights.
sources:
  - title: NASA - Himalayas Near and Far, Everest height and photograph
    url: https://science.nasa.gov/earth/earth-observatory/himalayas-near-and-far-147980/
  - title: USGS - Mauna Loa and its submerged foundations
    url: https://www.usgs.gov/volcanoes/mauna-loa
  - title: USGS - Mauna Loa science, geology and history
    url: https://www.usgs.gov/volcanoes/mauna-loa/science
  - title: UNESCO - Lake Baikal
    url: https://whc.unesco.org/en/list/754/
  - title: NASA - Lake Baikal at Night, depth and ancient origins
    url: https://science.nasa.gov/earth/earth-observatory/lake-baikal-at-night-153110/
  - title: Greenaway and colleagues (2021) - Revised depth of Challenger Deep, open article
    url: https://repository.library.noaa.gov/view/noaa/33477
  - title: Greenaway and colleagues - Published paper and survey methods
    url: https://doi.org/10.1016/j.dsr.2021.103644
  - title: NPS - Grand Canyon geologic formations
    url: https://www.nps.gov/grca/learn/nature/geologicformations.htm
  - title: NASA - Mapping the Amazon, drainage and land-cover distinctions
    url: https://science.nasa.gov/earth/earth-observatory/mapping-the-amazon-145649/
  - title: NASA - Meeting of the Waters at Manaus
    url: https://science.nasa.gov/earth/earth-observatory/meeting-of-the-waters-79111/
  - title: HydroATLAS - BasinATLAS v1.0 data, attribution and CC BY 4.0 license
    url: https://www.hydrosheds.org/hydroatlas
  - title: Linke and colleagues (2019) - HydroATLAS methods
    url: https://doi.org/10.1038/s41597-019-0300-6
  - title: Natural Earth - Public-domain data terms
    url: https://www.naturalearthdata.com/about/terms-of-use/
  - title: Reef Authority - Great Barrier Reef Features, source and CC BY 4.0 license
    url: https://www.arcgis.com/home/item.html?id=816f4d747cd94d84acfd924b27f581d8
  - title: Reef Authority - Marine Park boundary, source and CC BY 4.0 license
    url: https://www.arcgis.com/home/item.html?id=2638411eb4f048d5a164a6cf14781d7b
  - title: NASA - Sandscapes of the Namib Desert, dated Landsat image and dune formation
    url: https://science.nasa.gov/earth/earth-observatory/sandscapes-of-the-namib-desert-146138/
  - title: UNESCO - Namib Sand Sea
    url: https://whc.unesco.org/en/list/1430/
  - title: Wikidata - CC0 structured-data licensing
    url: https://www.wikidata.org/wiki/Wikidata:Licensing
  - title: NASA - Image and media usage guidelines
    url: https://www.nasa.gov/nasa-brand-center/images-and-media/
  - title: NASA GIBS - Blue Marble topography and GEBCO bathymetry
    url: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/topography-bathymetry-maps/
  - title: Creative Commons - Attribution 4.0 International
    url: https://creativecommons.org/licenses/by/4.0/
  - title: EOxCloudless - Satellite background
    url: https://cloudless.eox.at
  - title: Creative Commons - Attribution-NonCommercial-ShareAlike 4.0 International
    url: https://creativecommons.org/licenses/by-nc-sa/4.0/
layers:
  - id: himalayan-peaks
    name: Summit locations / not climbing routes
    src: assets/himalayan-peaks.geojson
    color: "#ffcc66"
    strokeWidth: 2
  - id: mauna-loa
    name: Mauna Loa / approximate location, not its footprint
    src: assets/mauna-loa.geojson
    color: "#ffb36b"
    strokeWidth: 2
  - id: baikal
    name: Blue / generalized Lake Baikal shoreline
    src: assets/baikal.geojson
    color: "#49d6ef"
    fillOpacity: 0.38
    strokeWidth: 2
  - id: challenger-deep
    name: Gold point / rounded 2020 survey location
    src: assets/challenger-deep.geojson
    color: "#ffcc66"
    strokeWidth: 2
  - id: canyon-river
    name: Blue / Colorado River, regional excerpt
    src: assets/canyon-river.geojson
    color: "#49d6ef"
    strokeWidth: 2.5
  - id: amazon-basin
    name: Green / modelled drainage basin, not forest cover
    src: assets/amazon-basin.geojson
    color: "#a9e39d"
    fillOpacity: 0.15
    strokeWidth: 2
  - id: amazon-rivers
    name: Blue / major rivers and lake centerlines
    src: assets/amazon-rivers.geojson
    color: "#49d6ef"
    strokeWidth: 1.6
  - id: reef-park
    name: Dashed white / legal Marine Park boundary
    src: assets/reef-park.geojson
    color: "#eeeeee"
    fillOpacity: 0
    strokeWidth: 1.4
    dashed: true
  - id: reef-features
    name: Gold / mapped reef features, not living coral cover
    src: assets/reef-features.geojson
    color: "#ffcc66"
    fillOpacity: 0.75
    strokeWidth: 0.7
---

## First, choose a ruler.

```map
id: choose-a-ruler
eyebrow: Eight places, different kinds of extraordinary
date: A present-day atlas
basemap: satellite
mapNote: Himalaya / 2024 satellite composite, not a height map
center: [85.2, 28.7]
zoom: 7
fit: [[80.5, 26.1], [90.2, 30.9]]
layers: []
```

From orbit, the highest mountain on Earth is surprisingly easy to lose.

The Himalaya are not one heroic pyramid standing on an empty plain. They are a crowded wall of ridges, snowfields and valleys, lifted where the Indian and Eurasian plates collide. In astronaut **Don Pettit's** wide photograph, the range is the spectacle; Everest is too small to pick out.

We call places like this natural wonders, then reach for superlatives: highest mountain, biggest volcano, deepest lake. But each record hides a question. Highest above what? Biggest by area, volume or height? Deepest at one sounding, or across an entire basin?

This is a visit to **eight extraordinary places**, not a countdown. Some hold familiar records. Others, like the Grand Canyon and the Namib Sand Sea, earn their place through shapes that become more astonishing when we step back.

The satellite background is a **2024 composite**, not a photograph taken on a single day. Where a dated photograph or survey tells a more precise story, we will use it separately.

![An oblique astronaut panorama shows a long, crowded sweep of the Himalaya, with snow-covered ridges beside the brown Tibetan Plateau and the hazy plains to the south.](assets/himalayas-2012.jpg)

*Don Pettit / NASA, 23 May 2012, ISS031-E-67020. [NASA's published, cropped and enhanced panorama](https://science.nasa.gov/earth/earth-observatory/himalayas-near-and-far-147980/), resized here; factual educational use under [NASA's media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). This 2012 photograph is separate from the 2024 map.*

## Everest: the sea is the starting line.

```map
id: everest-above-the-sea
eyebrow: Highest above sea level
date: Height announced in 2020
basemap: satellite
mapNote: Gold dots locate summits / no ascent route is shown
center: [86.875, 27.996]
zoom: 12
fit: [[86.60, 27.83], [87.14, 28.15]]
layers: [himalayan-peaks]
stat:
  value: "8,848.86 m"
  label: Everest above sea level
  detail: Joint Nepal-China height announced in 2020, as reported by NASA; not height above the surrounding valleys.
```

Now the summit has neighbours. **Lhotse** stands immediately to the south; **Makalu** lies farther east; **Cho Oyu** anchors the western side of this view. The gold dots locate mountains, not stages on a walking route.

Everest's celebrated **8,848.86 metres** is a height above sea level, the result announced jointly by Nepal and China in 2020. It is not a measurement from a climber's base camp, and it does not mean an 8.8-kilometre cliff rises from the valley below.

That distinction changes how the landscape reads. High terrain already surrounds the summit. Glaciers occupy valleys between the peaks; ridges connect places that a list of mountain heights separates into individual entries. The record belongs to a point, but the mountain belongs to a range.

Even the apparently simple word **highest** needs a reference surface. Change the question to the distance from a mountain's underwater base, and we must leave this collision of continents for an island built from lava.

## Mauna Loa: most of the story is not the skyline.

```map
id: mauna-loa-from-the-seabed
eyebrow: A giant built by lava
date: Island of Hawaiʻi
basemap: satellite
mapNote: Marker is approximate / the coastline is not Mauna Loa's boundary
center: [-155.51, 19.62]
zoom: 9
fit: [[-156.16, 18.87], [-154.76, 20.32]]
layers: [mauna-loa]
stat:
  value: ">4 km"
  label: Summit above sea level
  detail: USGS describes Mauna Loa as Earth's largest active volcano; much of its bulk lies below the ocean.
```

At first glance, the island gives the mountain an edge: green and brown land against blue water. But the shore is only where a much larger structure breaks the surface.

**Mauna Loa**, which USGS describes as Earth's largest active volcano, covers just over half the Island of Hawaiʻi. Successive flows have built a broad **shield volcano**, not a slender cone. Its summit rises more than four kilometres above the sea, while its flanks continue roughly five kilometres below it to the ocean floor.

USGS also describes the crust bending downward beneath the volcano's weight. That buried depression is not an exposed mountain face; adding it to the summit elevation produces a very different kind of “height” from Everest's.

The map deliberately does **not** fill the whole island as Mauna Loa. Other volcanoes helped build Hawaiʻi, and a coastline is neither a geological boundary nor the volcano's submarine base.

Here, the wonder is bulk, accumulated flow by flow. Our next stop reverses the image: a long blue shape whose extraordinary dimension is the space beneath its surface.

## Baikal: a narrow window into a deep basin.

```map
id: baikal-below-the-surface
eyebrow: Earth's deepest lake
date: A rift in southern Siberia
basemap: satellite
mapNote: Blue follows the shoreline / its shade does not encode depth
center: [106.9, 53.65]
zoom: 7
fit: [[103.66, 51.42], [110.02, 55.85]]
layers: [baikal]
stat:
  value: ">1,600 m"
  label: Maximum water depth
  detail: Baikal is the deepest lake; UNESCO and NASA describe its depth in rounded terms as about 1,700 m.
```

**Lake Baikal** does not spread across the map like an inland sea. It bends through southern Siberia as a long, narrow opening between mountain ranges.

Its shape is a clue. Baikal occupies a **continental rift**, where the crust is pulling apart. UNESCO dates the lake's origins to roughly **25 million years ago**. This is not simply a rain-filled hollow left in a young landscape.

The blue polygon traces a generalized shoreline. It cannot show the lake floor dropping to more than **1,600 metres below the water surface**. Nor does a narrow-looking lake necessarily contain little water: depth adds a third dimension that a flat outline cannot supply.

Baikal is the world's deepest lake, but it is not the largest by surface area. “Largest freshwater lake” also needs a qualifier: volume and area are different competitions.

Keep that invisible vertical dimension in mind. In the western Pacific, the water column becomes more than six times deeper again, and finding its bottom requires rather more than seeing a dark patch on a map.

## Challenger Deep: the bottom has an error bar.

```map
id: challenger-deep-measured
eyebrow: The deepest known ocean area
date: June 2020 dives / study published 2021
basemap: imagery
mapNote: Regional GEBCO relief / gold marks a survey location, not a trench outline
center: [144.1, 15.1]
zoom: 6
fit: [[140.6, 10.4], [147.6, 20.2]]
layers: [challenger-deep]
stat:
  value: "10,935 ± 6 m"
  label: Deepest observed depth in the 2020 study
  detail: Greenaway and colleagues (2021), below mean sea level; ±6 m is the reported 95% confidence interval.
```

Southwest of Guam, near the southern end of the **Mariana Trench**, Challenger Deep is not one neat puncture in the seabed. The detailed scientific map below shows **three deep basins**, separated by higher ground.

This is a place where one plate descends beneath another. Ordinary optical satellite imagery cannot reveal the bottom through nearly eleven kilometres of water, so the map switches to a **regional bathymetric background**. Its broad shaded relief helps locate the trench; it cannot resolve the survey's fine detail.

In June 2020, dives by the submersible **DSV Limiting Factor** supplied pressure measurements for a new depth estimate. The analysis had to account for water properties, gravity, atmospheric pressure and changing water level. Its deepest observed result was **10,935 metres below mean sea level**, with a **six-metre uncertainty at 95% confidence**.

That is a dated scientific result, not a promise that every survey must produce the same last digit. Instruments, locations and corrections matter.

![A scientific bathymetric map shows Challenger Deep's western, central and eastern basins, with 10,900-metre contours, labelled survey locations, geographic axes, a regional inset and a ten-kilometre scale bar.](assets/challenger-bathymetry.png)

*Complete Figure 1 and caption from [Greenaway and colleagues (2021)](https://repository.library.noaa.gov/view/noaa/33477), **CC BY 4.0**, with bathymetry credited to Bongiovanni and colleagues (2021). Orange contours enclose depths greater than 10,900 m; coloured triangles distinguish survey locations in different basins, not temperature or hazard. The packaged map point corresponds to the rounded 2020 location labelled **M**; the figure's other letters refer to the paper's Table 1.*

## Grand Canyon: follow the branches, not just the line.

```map
id: grand-canyon-branches
eyebrow: A landscape excavated
date: Colorado Plateau / Arizona
basemap: satellite
mapNote: Blue is a generalized Colorado River excerpt / side canyons are terrain
center: [-112.78, 36.32]
zoom: 9
fit: [[-114.08, 35.70], [-111.46, 36.95]]
layers: [canyon-river]
```

The Colorado River is a thin blue thread through a much larger work of erosion.

Trace it across the **Grand Canyon**, then look away from the water. Side canyons branch into the plateaus. Cliffs and slopes repeat where harder and softer rock layers weather differently. A river line describes a course, not the full shape of the country that water has removed.

The National Park Service explains the canyon as a landscape cut into uplifted terrain, revealing an extraordinary rock record. Some rocks near its bottom are nearly **two billion years old**. That is the age of rock, **not the age of the canyon**.

The distinction matters as much as sea level did at Everest. A canyon's length, depth, width and history do not collapse into one number. We do not need to call this the world's deepest canyon to find its branching architecture remarkable.

The blue line is a regional excerpt from a generalized river dataset, not a rafting itinerary or an exact canyon boundary. The satellite terrain supplies the missing relationship: one main channel receiving the work of many smaller ones.

Now enlarge that idea from an incised plateau to much of a continent.

## The Amazon: the river begins far beyond its banks.

```map
id: amazon-the-whole-catchment
eyebrow: A continent connected by water
date: A modelled drainage system
basemap: satellite
mapNote: Green = drainage basin, not rainforest / blue = major mapped rivers
center: [-65, -7.5]
zoom: 5
fit: [[-80.1, -20.9], [-49.9, 5.7]]
layers: [amazon-basin, amazon-rivers]
stat:
  value: "~6 million km²"
  label: Amazon drainage basin
  detail: Broad scale described by NASA; the packaged BasinATLAS delineation reports about 5.91 million km². Definitions differ.
```

The Amazon is easy to underestimate if we follow only the channel bearing its name.

Its water gathers across a vast **drainage basin**. Rain falling on opposite sides of a divide may begin entirely different journeys. Inside this green outline, the blue network connects tributaries, lowlands and Andean headwaters to the Amazon's Atlantic outlet.

NASA describes the Amazon as the largest river by **flow volume and drainage-basin size**. We do not need to settle the disputed title of “longest river” to see what makes it exceptional.

The outline is a modelled watershed from **BasinATLAS**, not an outline of the rainforest. Forest, savanna, mountains, settlements and farms can all occupy the same drainage system. Water crosses national boundaries without changing which way gravity carries it.

Nor should the precise edge suggest false certainty about one universal area. This dataset delineates about **5.91 million square kilometres**; broader descriptions commonly round the scale to six million or more. Different basin and coastal-outlet definitions can produce different totals.

At this scale, tributaries look almost alike. Downstream, near Manaus, two of them meet without immediately losing their identities.

## At Manaus, two catchments arrive in different colours.

```map
id: manaus-meeting-of-waters
eyebrow: The basin becomes visible water
date: Modern geographic context
basemap: satellite
mapNote: 2024 composite / no mixing boundary or flow speed is inferred
center: [-59.91, -3.13]
zoom: 12
fit: [[-60.08, -3.26], [-59.68, -2.99]]
layers: []
```

East of **Manaus**, the dark **Rio Negro** joins the sediment-laden **Solimões**. The resulting river continues as the Amazon.

Their colours carry information from upstream. NASA describes the Solimões as coffee-coloured with sediment, much of it coming down from the Andes. The Negro's water is more like black tea, stained by decaying plant matter and carrying much less suspended sediment.

At the **Meeting of the Waters**, the contrasting rivers can run side by side for kilometres before turbulence mixes them. Temperature, density and speed help sustain the visible boundary.

The geography is real, but this background combines satellite observations rather than showing one dated passage of water. We have not drawn a mixing front, measured its position or extracted a flow rate from its colours. The generalized river lines used on the continental map are also left off this close view; they would imply more local precision than they possess.

From here, the enormous green basin stops being an abstract outline. Different landscapes deliver water with different histories to the same channel.

Across another ocean, water surrounds a very different kind of branching structure: landforms built by living organisms.

## The Great Barrier Reef is plural.

```map
id: great-barrier-reef-system
eyebrow: A reef system, not a solid wall
date: Reef Authority mapping / not a health survey
basemap: satellite
mapNote: Gold = reef features / dashed white = Marine Park, not continuous coral
center: [148.1, -17.7]
zoom: 6
fit: [[142.1, -24.95], [154.4, -10.25]]
layers: [reef-park, reef-features]
```

The name suggests one immense barrier. The map shows something more intricate.

Along northeastern Australia, the **Great Barrier Reef** is a system of separate reefs, channels, islands and lagoons. Its scale lies in their collective arrangement along the continental margin, not in an unbroken strip of living coral.

The **gold shapes are actual reef features** from Reef Authority mapping. The dashed white line is the **Marine Park's legal boundary**. Much of the sea inside that line is not a reef, and the protected area is not identical to the World Heritage Area.

These are different kinds of geometry answering different questions. One helps describe the physical system; the other defines a management area. Neither tells us how much living coral is present today.

The package includes mapped reef features intersecting the park, omitting source reefs outside it. A feature can be one mapping unit or fragment; counting the polygons would not give a meaningful census of individual biological reefs.

To understand what the long coastal pattern contains, we need to see the gaps.

## Between reefs, the water has room.

```map
id: reefs-off-cairns
eyebrow: A closer look offshore from Cairns
date: The same reef mapping, a smaller frame
basemap: satellite
mapNote: Gold outlines mapped reef features / not all the enclosed seabed is live coral
center: [146.12, -16.62]
zoom: 11
fit: [[145.64, -17.07], [146.62, -16.18]]
layers: [reef-features]
```

Off **Cairns**, the distant golden fringe separates into individual forms. Broad platforms, curved margins and open passages replace the idea of a single wall.

The pale and dark water in the satellite background reveals changes in the appearance of the shallow shelf. But colour alone is not a reliable coral-health diagnosis: depth, sediment, illumination, bottom type and image processing all affect it.

Even a mapped reef feature is not a uniform sheet of living coral. It can contain different habitats and depths. The gold overlay therefore identifies **reef geography**, not a percentage of coral cover, a bleaching category or a recent ecological observation.

That is why this chapter keeps the same dataset rather than pretending that a closer camera has produced new evidence. What changes is the relationship we can see: separate structures with water moving between them, within a much larger marine system.

A reef is built outward and upward by organisms. On the other side of the world, another patterned landscape is assembled grain by grain, with neither a skeleton nor a permanent edge.

## The Namib: a sea beside a sea.

```map
id: namib-from-coast-to-dunes
eyebrow: A landscape made of moving grains
date: Atlantic coast / Namibia
basemap: satellite
mapNote: Real dune landscape / no sand-sea or World Heritage boundary is drawn
center: [15.15, -24.55]
zoom: 7
fit: [[13.8, -27.05], [17.0, -22.25]]
layers: []
```

On Namibia's Atlantic coast, blue water meets a very different sea: the **Namib Sand Sea**.

From this distance the dunes merge into a great belt of colour. Move inland from the coast and the reds become stronger. NASA's account attributes that colour to **iron-oxide coatings on the sand**, not to the temperature of the ground.

The sand's journey is more surprising than the desert's stillness suggests. Sediment carried by the **Orange River**, far to the south, supplied coastal sands that wind could move inland. A dune field is not simply rock crumbling in the place where we happen to see it.

No rectangle or invented perimeter has been placed over the dunes. The World Heritage property has a legal boundary, but that is a different thing from tracing every patch of sand. Here the actual satellite landscape does the work.

After mountains, trenches and enormous rivers, these ridges offer a quieter kind of extremity: not one unbeatable number, but repetition across an immense area, with each grain participating in a larger pattern.

## A pattern is a history of forces.

```map
id: namib-reading-the-pattern
eyebrow: The last wonder needs no podium
date: Landsat image below acquired 13 November 2019
basemap: satellite
mapNote: Map stays a 2024 composite / the separate Landsat figure is dated 2019
center: [15.3059, -23.7473]
zoom: 13
fit: [[15.255, -23.792], [15.365, -23.702]]
layers: []
stat:
  value: "~100 m"
  label: Height of the linear ridges in NASA's account
  detail: Description of these Namib dune forms, not heights measured from this map or a claim about the world's tallest dune.
```

Closer in, the apparent uniformity dissolves. Long ridges run roughly south to north, while smaller dunes curve and branch from their sides.

In NASA's account of the dated Landsat image below, geomorphologist **Andrew Goudie** calls these **complex linear dunes**. Their main ridges rise roughly **100 metres above the desert floor**. “Linear” describes the long organizing form; “complex” acknowledges the smaller structures joined to it.

The image records reflected light collected by **Landsat 8's Operational Land Imager on 13 November 2019**. Orange-red tones show the appearance of iron-coated sands; they are not a heat scale. One scene can reveal a pattern, but it cannot by itself measure how quickly a dune is moving.

![A Landsat image shows long orange-red dune ridges in the Namib Sand Sea, with smaller curved and branching dunes and pale spaces between the main ridges.](assets/namib-2019.jpg)

*Joshua Stevens / NASA Earth Observatory, using USGS Landsat 8 OLI data, **13 November 2019**. [Published image and interpretation](https://science.nasa.gov/earth/earth-observatory/sandscapes-of-the-namib-desert-146138/); resized without cropping or recolouring. Used under [NASA's media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). The map is regional context, not a surveyed footprint of this image.*

Everest needed a sea-level reference. Mauna Loa needed a base. Baikal needed depth as well as an outline; Challenger Deep needed an uncertainty. The canyon, catchment, reef and sand sea needed us to see relationships rather than just points.

There is no useful single podium for all eight. The better reward is learning what to look for: a ridge among ridges, a river beyond its banks, a reef made of gaps, and a desert that remembers the sea.
