---
version: 1
title: The valley the ice left behind
subtitle: Rhône Glacier / five inventories, one changing valley
credit: Original narrative based on GLAMOS, the Swiss glacier inventories,
  Mannerfelt and colleagues (2022), Linsbauer and colleagues (2021), and Tsutaki,
  Sugiyama, Nishimura and Funk (2013). Glacier boundaries are selected from GLAMOS
  SGI1850 (Maisch, Wipf, Denneler, Battaglia and Benz), SGI1931 (Mannerfelt and
  Hodel), SGI1973 (Müller, Caflisch and Müller), SGI2010 (Fischer, Huss, Barboux and
  Hoelzle), and SGI2016 (GLAMOS, with swisstopo). Each dataset's download page
  licenses it CC BY 4.0. All source features with their own glacier identifier
  B43-03 are retained, including both SGI2010 records and all polygon holes and
  parts; neighbouring glaciers linked only by a parent identifier are not added.
  Native LV03/LV95 geometry is reprojected to WGS84, with ring winding normalized
  and coordinates rounded to seven decimals, without simplification, clipping
  or temporal interpolation. Precision of coordinates is not survey accuracy.
  The packaged assets/provenance.json records releases, source URLs, archive checksums and
  processing. Inventory methods, resolution, glacier subdivisions and detached
  fragments differ; small boundary differences are not necessarily physical
  change. The 1850 outline is a historical reconstruction. SGI1931's Rhône record
  is dated 20 September 1928, not 1931; its mod_1973 flag indicates a modified
  1973 template. SGI2010 supplies no local acquisition date, so its full 2008-2011
  image-acquisition range is shown. SGI2016's local year_acq is 2016; 2020 is its
  release year. Gold and blue distinguish dates, not thickness, temperature or
  speed. The dashed gold outline stays fixed at circa 1850; the solid blue
  footprint changes to the inventory date named on the map. Label dots are
  cartographic anchors, not survey stations or measured flow locations.
  No lake polygon or continuous retreat front has been inferred.
  The satellite basemap and preview use EOxCloudless by EOX IT Services GmbH,
  containing modified Copernicus Sentinel data 2024, CC BY-NC-SA 4.0; this is a
  modern composite, not historical evidence. The Gletsch photochrom is an
  1890-1905 colour print by an unknown photographer, reproduced by Photoglob or
  Detroit Publishing, Library of Congress ppmsc.07877 via Wikimedia Commons,
  public domain; resized without cropping. The TerrA figure is the complete
  Figure 2 of Mannerfelt and colleagues (2022), The Cryosphere 16, 3249-3268,
  CC BY 4.0, using swisstopo imagery; unaltered. The lake comparison is European
  Union / Copernicus Sentinel-2 imagery dated 29 August 2015 and 27 August 2020,
  obtained via Wikimedia Commons from the Copernicus Image of the Day of
  7 September 2020; contains modified Copernicus Sentinel data 2020. Reuse is
  permitted with source attribution under the Copernicus data terms. The complete
  credited comparison is resized without cropping or recolouring. No institutional
  endorsement is implied. Third-party assets retain these rights.
sources:
  - title: GLAMOS - SGI1850 reconstruction, attribution and CC BY 4.0 license
    url: https://doi.glamos.ch/data/inventory/inventory_sgi1850_r1992.html
  - title: GLAMOS - SGI1931 inventory, attribution and CC BY 4.0 license
    url: https://doi.glamos.ch/data/inventory/inventory_sgi1931_r2022.html
  - title: GLAMOS - SGI1973 inventory, attribution and CC BY 4.0 license
    url: https://doi.glamos.ch/data/inventory/inventory_sgi1973_r1976.html
  - title: GLAMOS - SGI2010 inventory, attribution and CC BY 4.0 license
    url: https://doi.glamos.ch/data/inventory/inventory_sgi2010_r2010.html
  - title: GLAMOS - SGI2016 inventory, attribution and CC BY 4.0 license
    url: https://doi.glamos.ch/data/inventory/inventory_sgi2016_r2020.html
  - title: Mannerfelt and colleagues (2022) - Historical images and glacier reconstruction
    url: https://tc.copernicus.org/articles/16/3249/2022/
  - title: Linsbauer and colleagues (2021) - How SGI2016 was mapped
    url: https://doi.org/10.3389/feart.2021.704189
  - title: Tsutaki and colleagues (2013) - Acceleration and flotation at the Rhône terminus
    url: https://doi.org/10.3189/2013JoG12J107
  - title: GLAMOS - Glacier glossary and measurement definitions
    url: https://www.glamos.ch/en/glossary
  - title: Library of Congress / Wikimedia Commons - Gletsch photochrom, 1890-1905
    url: https://commons.wikimedia.org/wiki/File:Gletch_und_Rhonegletscher_um_1900.jpeg
  - title: Library of Congress - Photochrom collection rights
    url: https://www.loc.gov/rr/print/res/244_phot.html
  - title: European Union / Copernicus - Dated 2015 and 2020 lake comparison and reuse terms
    url: https://commons.wikimedia.org/wiki/File:Changes_of_the_Rhone_Glacier_glacial_lake_(Switzerland).jpg
  - title: Creative Commons - Attribution 4.0 International
    url: https://creativecommons.org/licenses/by/4.0/
  - title: EOxCloudless - Modern satellite background
    url: https://cloudless.eox.at
  - title: Creative Commons - Attribution-NonCommercial-ShareAlike 4.0 International
    url: https://creativecommons.org/licenses/by-nc-sa/4.0/
layers:
  - id: extent-1850
    name: "Dashed gold: ice c. 1850 / fixed reference"
    src: assets/extent-1850.geojson
    color: "#ffcc66"
    fillOpacity: 0.32
    strokeWidth: 2.5
    dashed: true
  - id: extent-1928
    name: "Solid blue: ice on 20 September 1928"
    src: assets/extent-1928.geojson
    color: "#29c8f2"
    fillOpacity: 0.72
    strokeWidth: 2.5
  - id: extent-1973
    name: "Solid blue: ice in 1973"
    src: assets/extent-1973.geojson
    color: "#29c8f2"
    fillOpacity: 0.72
    strokeWidth: 2.5
  - id: extent-2010
    name: "Solid blue: ice in 2008-2011 / image-date range"
    src: assets/extent-2010.geojson
    color: "#29c8f2"
    fillOpacity: 0.72
    strokeWidth: 2.5
  - id: extent-2016
    name: "Solid blue: ice in 2016"
    src: assets/extent-2016.geojson
    color: "#29c8f2"
    fillOpacity: 0.72
    strokeWidth: 2.5
---

## A river's moving beginning.

```map
id: a-moving-beginning
eyebrow: Water begins as ice
date: Circa 1850 - 2016
basemap: satellite
mapNote: Ice c. 1850 → ice in 2016 / background stays at 2024
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850, extent-2016]
```

Before it is a river through vineyards and cities, the Rhône is water escaping a glacier in the Swiss Alps. Above the village of **Gletsch**, snow gathers in a high basin, becomes ice and flows down a valley. At the lower end, meltwater continues a journey the ice cannot finish.

But the place where ice gives way to water does not stay still. The **dashed gold outline** marks where the glacier reached around **1850**. The **solid blue shape** shows its smaller footprint in **2016**. The gold-tinted ground below the blue front was covered by ice in the older reconstruction, but not in the later inventory.

As the story moves through the inventories, **the gold reference stays put and the blue shape changes date and boundary**. Read the year printed on the blue shape, then compare its lower edge with the old gold tongue. The photographs underneath do not change with it.

These are not an artist's impressions. They are two entries in a much longer effort to measure the **Rhonegletscher**, the Rhône Glacier. Five inventories let us follow its changing footprint from a nineteenth-century high stand to imagery acquired in 2016. They are snapshots, not a film of every summer.

The terrain underneath is a **2024 satellite composite throughout**. It helps locate the valley; it does not show what the ground looked like on any historical chapter date.

## When ice came down to Gletsch.

```map
id: ice-above-gletsch
eyebrow: A valley filled differently
date: Circa 1850
basemap: satellite
mapNote: Gold shows ice c. 1850 / no later blue footprint in this chapter
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850]
```

Imagine approaching from below. Instead of the glacier ending above a rocky threshold, a tongue of ice descends towards the village. It connects the high snow basin to the inhabited valley with a conspicuous, broken cascade.

Around the middle of the nineteenth century, Alpine glaciers reached the last great high stands of the **Little Ice Age**. GLAMOS's circa-1850 inventory reconstructs their boundaries from historical maps and evidence left on the ground. It is not a satellite survey taken in 1850, and the date is not a claim that every point on the edge was measured on the same day.

The later print below makes that lost relationship between village and ice easier to imagine. Its colour was produced by the **photochrom printing process**, not captured by a colour camera. Dated between 1890 and 1905, it is evidence of a later view, not a photograph of the gold boundary.

![A colour photochrom shows buildings at Gletsch beneath the Rhône Glacier's descending ice tongue, with the Furka road crossing the mountainside.](assets/gletsch-photochrom.jpg)

*Unknown photographer; reproduction by Photoglob or Detroit Publishing, 1890-1905. Library of Congress, ppmsc.07877, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gletch_und_Rhonegletscher_um_1900.jpeg). Public domain; resized, not cropped.*

## The mountain has a date.

```map
id: the-1928-survey
eyebrow: Old photographs, new measurements
date: 20 September 1928
basemap: satellite
mapNote: Blue changes to 1928 / dashed gold stays at c. 1850
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850, extent-1928]
```

The next outline carries a small but important surprise: the inventory is called **SGI1931**, but this glacier's record is dated **20 September 1928**.

That is how historical evidence often works. A national summary needs a name; a mountain has its own survey date. The blue boundary comes from historical mapping associated with the terrestrial photographic surveys, not from a camera orbiting the Earth.

Surveyors worked from ridges and slopes, taking overlapping photographs from different positions. Nearly a century later, researchers led by **Erik Mannerfelt** returned to the scanned images to reconstruct old glacier surfaces. Their accompanying outline inventory digitised historical maps, using the 1973 inventory as a template. The Rhône record is marked as modified from that template.

The lower tongue has pulled back from the gold boundary. Higher up, many edges are much closer together. Retreat is not a uniform shrinking of the whole glacier like an image being scaled down.

![A four-panel scientific figure shows survey-camera positions around the Rhône Glacier, an overlapping photographic panorama, and two historical camera-image formats with fiducial marks.](assets/terra-survey.png)

*Complete Figure 2, [Mannerfelt and colleagues (2022)](https://tc.copernicus.org/articles/16/3249/2022/#Ch1.F2), CC BY 4.0; historical imagery from swisstopo. In this figure, blue and grey denote circa-1931 and circa-2016 outlines; red indicates photographic coverage and overlap, not warming or ice loss. The figure's overview dates do not replace the packaged feature's 1928 date.*

## The view from above.

```map
id: the-1973-inventory
eyebrow: A different way to draw an edge
date: "1973"
basemap: satellite
mapNote: Blue changes to 1973 / dashed gold stays at c. 1850
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850, extent-1973]
```

By 1973, the blue terminus is farther up the valley. The long gold extension below it now describes former ice cover rather than the glacier's living connection to Gletsch.

The national inventory assembled by **Fritz Müller, Toni Caflisch and Gerhard Müller** used aerial imagery. Looking down from an aircraft made it possible to trace a glacier as a whole: not only the conspicuous snout, but tributaries, upper margins and rock exposed within the ice.

This matters because a glacier is more than its lowest point. A front can move while the glacier also narrows, thins or loses connections higher up. Conversely, an unchanged-looking margin does not tell us that the ice behind it has kept its thickness.

The intervals between our maps are long. Swiss glaciers experienced shorter advances as well as retreats during this wider period; these selected outlines do not establish that the edge moved steadily uphill every year.

## Water finds room.

```map
id: water-finds-room
eyebrow: A new neighbour at the snout
date: 2008-2011 inventory imagery
basemap: satellite
mapNote: Blue changes to 2008-2011 / dashed gold stays at c. 1850
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850, extent-2010]
```

The next map belongs to an inventory named **2010**, compiled from images acquired between **2008 and 2011**. The download does not supply a local image date for the Rhône polygons, so a single precise year would promise more than the data provides.

By this period, the glacier's retreat had made room for water behind a bedrock ridge near its snout. The field study by **Shun Tsutaki and colleagues** distinguishes two lakes: one at the northwestern margin had existed since the late 1990s; another appeared in **2005** between the ice front and the ridge. “The lake formed in 2005” is therefore too simple a history of all the water here.

There is a second warning hidden in the geometry. SGI2010 stores this glacier as **two records with the same identifier**, including a detached western piece. Both are on the map. Selecting only the first matching record would have made much of the glacier disappear through a processing mistake, not through melting.

## Moving ice, retreating front.

```map
id: moving-ice-retreating-front
eyebrow: Retreat does not mean flowing backwards
date: Field observations, 2007-2009
basemap: satellite
mapNote: Same 2008-2011 blue footprint, closer view / not a flow map
center: [8.382, 46.583]
zoom: 14
fit: [[8.355, 46.558], [8.405, 46.608]]
layers: [extent-1850, extent-2010]
```

The map moves closer here because the important change is a relationship: **ice, water and the rock threshold at the lower end of the valley**.

During the summers of 2007-2009, Tsutaki's team measured ice motion and water pressure in boreholes near the terminus. Annual flow speeds near the front exceeded **20 metres per year in 2009**. That is ice moving down-valley even as its endpoint retreats up-valley.

There is no contradiction. The front is a boundary between ice arriving and ice being removed, not a painted line on the same piece of ice. If loss wins, the boundary withdraws while the ice continues to flow towards it.

The researchers found that thinning ice and high water pressure promoted basal motion; parts of the terminus began to float. The new water body was not simply a passive puddle recording retreat. It was helping change how the glacier moved and broke apart.

Those observations came from instruments. The blue polygon locates the inventory extent; it does **not** encode speed, water depth or a measured lake shoreline.

## A boundary from 2016.

```map
id: the-2016-boundary
eyebrow: The last outline in this package
date: "2016"
basemap: satellite
mapNote: Blue changes to 2016 / dashed gold stays at c. 1850
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850, extent-2016]
stat:
  value: 14.64 km²
  label: Mapped glacier area in SGI2016
  detail: Rounded source area_km2 for B43-03, imagery year 2016; not present-day area or ice volume.
```

Return to the whole glacier. The latest outline packaged here comes from **SGI2016**, a collaboration between topographical mapping and glaciological interpretation. Its national imagery spans 2013-2018, but the Rhône record explicitly gives **2016** as its acquisition year.

The dataset was released in 2020. That is a publication date, not four extra years of observed retreat.

The long low tongue in the gold reconstruction is absent from the blue footprint. Yet a substantial glacier remains in the upper valley. The story is neither “nothing has changed” nor “all the ice has gone”: it is a reorganisation of where ice, bare ground and water meet.

The source reports about **14.64 square kilometres** for this glacier in 2016. Comparing that number directly with an old inventory would require checking changes in glacier divisions, detached fragments and mapping methods. A neat percentage would hide those decisions. The boundaries are more useful here as spatial evidence than as a false-precision score.

## Two summer days, five years apart.

```map
id: two-summer-observations
eyebrow: A dated image is different from a backdrop
date: 29 August 2015 / 27 August 2020
basemap: satellite
mapNote: Blue stays at 2016 / only the figure below compares 2015 and 2020
center: [8.382, 46.583]
zoom: 14
fit: [[8.355, 46.558], [8.405, 46.608]]
layers: [extent-1850, extent-2016]
```

The map's satellite background looks persuasive. But it is a modern composite, assembled for geographical context; it cannot tell us what happened on a particular summer day.

The comparison below can answer a narrower question. The **European Union's Copernicus programme** paired Sentinel-2 observations from **29 August 2015** and **27 August 2020**. Its accompanying interpretation reports lake area increasing from **8 to 11.4 hectares**. These are lake-surface areas, not measurements of water volume or glacier thickness.

Look at the water's relationship to the ice, rather than expecting the two images to align with every bend in our 2016 polygon. They were acquired on different dates, and the map deliberately does not invent a 2020 glacier boundary from the small published figure.

![A credited Sentinel-2 comparison pairs the Rhône Glacier's terminus and adjacent lake on 29 August 2015 and 27 August 2020, with the larger later lake visible beside the ice.](assets/lake-2015-2020.jpg)

*European Union / Copernicus Sentinel-2 imagery, processed by DG DEFIS, published 7 September 2020. Contains modified Copernicus Sentinel data 2020. Complete credited figure via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Changes_of_the_Rhone_Glacier_glacial_lake_(Switzerland).jpg), resized without cropping or recolouring; reuse with attribution under the linked Copernicus data terms. This is a false-colour presentation: the glacier appears cyan/blue and the lake dark purple. Colours are not a temperature, melt-rate or depth scale.*

## What a line cannot tell.

```map
id: what-a-line-cannot-tell
eyebrow: The evidence continues beyond the edge
date: Circa 1850 - 2016 outlines / later imagery discussed separately
basemap: satellite
mapNote: Dashed gold = ice c. 1850 / solid blue = ice in 2016, not today
center: [8.394, 46.609]
zoom: 13
fit: [[8.355, 46.558], [8.43, 46.658]]
layers: [extent-1850, extent-2016]
```

A boundary tells us where ice was mapped. It cannot tell us how much ice lay beneath that surface, how much snow accumulated the next winter, or how much meltwater will reach the river in a dry August.

A glacier stores snowfall that survives successive summers. When losses exceed that replenishment over time, the store shrinks. Warming shifts the balance towards loss, although snowfall, elevation and the glacier's shape also matter. The long retreat mapped here belongs to the wider response of Swiss glaciers to a warming climate, not to the passing of a single bad summer.

For those questions, scientists need other measurements: stakes and snow pits for **mass balance**, repeated elevations for changes in volume, and instruments that follow moving ice and water. An area comparison is not a substitute for any of them.

Even the edges need interpretation. Debris can disguise ice; snow can obscure a margin; detached pieces can acquire different identities. Our five inventories retain their source geometry rather than being forced into a perfectly nested animation. No line has been drawn for the unobserved years between them.

The Rhône still leaves the mountains. What has changed is the valley at its beginning: ground exposed, water collecting, a front withdrawing while the glacier continues to move.

The gold boundary is a way to see that absence without pretending to know more than the evidence allows. **This package ends its mapped record in 2016, not today.**
