---
version: 1
title: The road keeps going
subtitle: Ibn Battuta / The first pilgrimage
credit: An original retelling of the first pilgrimage, not all of Ibn Battuta's travels. Based on UC
  Berkeley ORIAS's historical teaching resource. His Rihla was dictated later; it is not a GPS log
  and some parts of the wider account are disputed. Routes connect selected places approximately and
  omit detours.
sources:
  - title: UC Berkeley ORIAS - Across North Africa to Cairo
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/across-north-africa-cairo-1325
  - title: UC Berkeley ORIAS - Cairo to Jerusalem, Damascus, Medina and Mecca
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/cairo-jerusalem-damascus-medina-and-mecca-1326
  - title: UC Berkeley ORIAS - The Travels of Ibn Battuta
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta
layers:
  - id: maghrib
    name: Across North Africa
    src: assets/maghrib.geojson
    color: "#d8b484"
  - id: pilgrimage
    name: Towards the holy cities
    src: assets/pilgrimage.geojson
    color: "#9cc9b9"
    dashed: true
  - id: places
    name: Selected places
    src: assets/places.geojson
    color: "#eee5d6"
---

## A road out of Tangier.

```map
id: leaving-tangier
eyebrow: The first departure
date: "1325"
layers: [maghrib, places]
location:
  name: Tangier
  coordinates: [-5.8, 35.78]
center: [-5.8, 35.78]
zoom: 6
```

Ibn Battuta left his birthplace in Morocco to make the hajj, the pilgrimage to Mecca. He had studied Islamic law; this journey would bring learning as well as religious fulfilment.

He began without a travelling companion. The vast network of roads, caravans and hospitality ahead of him would make that solitude temporary.

## The first caravan.

```map
id: tlemcen
eyebrow: Finding the travelling world
date: "1325"
basemap: imagery
mapNote: Modern relief / schematic medieval connections
layers: [maghrib, places]
location:
  name: Tlemcen
  coordinates: [-1.32, 34.88]
center: [-1.32, 34.88]
zoom: 6
rotation: 12
```

After crossing the Moroccan interior, Ibn Battuta reached Tlemcen. Beyond the city he caught up with other travellers and pilgrims.

A caravan was more than a line of people on a road. It offered company, knowledge and a way to move through places where travelling alone could be dangerous.

## A cloak in Constantine.

```map
id: constantine
eyebrow: The kindness behind an itinerary
date: "1325"
layers: [maghrib, places]
location:
  name: Constantine
  coordinates: [6.61, 36.36]
center: [6.61, 36.36]
zoom: 7
```

Illness made the early journey hard. At Constantine, the governor gave the traveller money and a woollen cloak, according to his later account.

An itinerary can hide the acts that make movement possible. Hospitality and charitable gifts were part of the network carrying this young pilgrim east.

## Never entirely alone.

```map
id: caravan
eyebrow: Travel is a collective act
date: "1325"
layers: [maghrib, places]
location:
  name: Tunis
  coordinates: [10.18, 36.8]
center: [10.18, 36.8]
zoom: 5
```

Across the Maghrib, he joined other pilgrims. Illness slowed him, while gifts, shelter and companionship helped him continue.

In Tunis he stayed for roughly two months. The city was not merely a stop along the way: its scholars and institutions were part of the attraction of travelling through a connected Islamic world.

## A port before the Nile.

```map
id: alexandria
eyebrow: The Mediterranean's eastern shore
date: "1326"
basemap: streets
layers: [maghrib, places]
location:
  name: Alexandria
  coordinates: [29.92, 31.2]
center: [29.92, 31.2]
zoom: 6.5
rotation: -15
```

The overland journey brought him to Alexandria before Cairo. The great port joined North African roads to Mediterranean shipping and the routes into Egypt.

Here the map changes scale again. The long coastal approach gives way to the densely connected world of the Nile Delta.

## The pull of Cairo.

```map
id: nile
eyebrow: A meeting place of worlds
date: "1326"
layers: [maghrib, pilgrimage, places]
location:
  name: Cairo
  coordinates: [31.24, 30.04]
center: [30.7, 30.5]
zoom: 6
```

By 1326 he had reached Alexandria and the Nile Delta. He continued to Cairo, a major centre of Mamluk power, commerce and scholarship.

The point was not simply to take the shortest line to Mecca. Cities, teachers and sacred places gave the journey its own momentum.

## Not the shortest road.

```map
id: jerusalem
eyebrow: A geography of sacred places
date: "1326"
layers: [pilgrimage, places]
location:
  name: Jerusalem
  coordinates: [35.23, 31.78]
center: [35.23, 31.78]
zoom: 8
rotation: 18
```

The road north included Hebron and Jerusalem. Religious significance could draw a traveller towards a place that was not on the shortest route to a final destination.

Ibn Battuta's first pilgrimage was already becoming a journey through learning, sacred history and encounters, not simply a line between two cities.

## A caravan from Damascus.

```map
id: damascus
eyebrow: A longer way south
date: Ramadan / 1326
layers: [pilgrimage, places]
location:
  name: Damascus
  coordinates: [36.3, 33.51]
center: [36.3, 33.51]
zoom: 6
```

Travelling north through the eastern Mediterranean lands, he visited Jerusalem and reached Damascus during Ramadan.

Damascus offered scholarship and a place in a major pilgrimage caravan. What looks like a detour on a modern map made sense within the routes, protections and relationships of his time.

## Before Mecca, Medina.

```map
id: medina
eyebrow: A pilgrimage in stages
date: "1326"
basemap: imagery
mapNote: Modern relief / approximate caravan corridor
layers: [pilgrimage, places]
location:
  name: Medina
  coordinates: [39.61, 24.47]
center: [39.61, 24.47]
zoom: 6
```

With the pilgrimage caravan, Ibn Battuta travelled south to Medina. Visiting the Prophet's city was itself an important purpose of his departure from Morocco.

The long desert stage connected cities through organised movement, not an empty space between isolated landmarks. The line here is schematic; the relationships were real.

## The road keeps going.

```map
id: mecca
eyebrow: An arrival, not an ending
date: "1326"
layers: [maghrib, pilgrimage, places]
location:
  name: Mecca
  coordinates: [39.83, 21.42]
center: [39.83, 21.42]
zoom: 6
```

The caravan continued through Medina to Mecca, where Ibn Battuta completed his first pilgrimage.

For many travellers, this would have been the beginning of the return home. For him, it became an opening chapter. The journeys later gathered into his Rihla would extend far beyond this first route.
