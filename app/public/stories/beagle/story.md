---
version: 1
title: A world of questions
subtitle: Charles Darwin / The Beagle voyage
credit: An original retelling based on Darwin's correspondence and the Darwin Online editors. The
  map is a highly simplified itinerary, not a reconstruction of every survey leg or Darwin's many
  land excursions. Pacific lines are split at the date line.
sources:
  - title: University of Cambridge - The Voyage of the Beagle
    url: https://www.darwinproject.ac.uk/voyage-beagle
  - title: Darwin Online - Field notes on the Galapagos
    url: https://darwin-online.org.uk/EditorialIntroductions/Chancellor_Keynes_Galapagos.html
  - title: Darwin Online - The Beagle itinerary
    url: https://darwin-online.org.uk/content/frameset?itemID=A575&viewtype=text&pageseq=1
layers:
  - id: atlantic
    name: South American survey / selected legs
    src: assets/atlantic.geojson
    color: "#a8c6d6"
  - id: homeward
    name: Homeward / schematic
    src: assets/homeward.geojson
    color: "#e7b66c"
    dashed: true
  - id: places
    name: Selected places
    src: assets/places.geojson
    color: "#eee5d6"
---

## Not a finished theory.

```map
id: an-unfinished-naturalist
eyebrow: An unexpected invitation
date: 27 December 1831
layers: [atlantic, places]
location:
  name: Plymouth
  coordinates: [-4.14, 50.37]
center: [-4.14, 50.37]
zoom: 6
```

**Charles Darwin** was twenty-two when the Beagle left Plymouth. He joined a naval surveying voyage, *not an expedition designed to prove evolution*.

An invitation from his former teacher John Stevens Henslow had opened the door. Ahead were years of collecting, seasickness, argument and observation. The famous conclusions would come later.

## Begin with the rocks.

```map
id: cape-verde
eyebrow: A geologist's first island
date: January 1832
basemap: imagery
mapNote: Modern relief / selected Beagle stops
layers: [atlantic, places]
location:
  name: Santiago, Cape Verde
  coordinates: [-23.51, 14.92]
center: [-23.51, 14.92]
zoom: 7
rotation: 18
```

At Santiago in Cape Verde, Darwin investigated rocks and the island's geology. His recent training with Adam Sedgwick had practical use almost immediately.

The voyage was an education in observation. A coastline was not only scenery; it was evidence to inspect, describe and explain.

## The notebook fills.

```map
id: a-world-to-collect
eyebrow: Learning to observe
date: "1832"
layers: [atlantic, places]
location:
  name: Bahia, Brazil
  coordinates: [-38.5, -13]
center: [-38.5, -13]
zoom: 5
```

Cape Verde and Brazil gave Darwin new landscapes to study: rocks, coastlines, forests and an extraordinary variety of living things.

Letters and specimen boxes travelled back towards England. This was not knowledge made by one observer alone. Local contacts, shipmates and specialists helped turn collecting into science.

## Years along a continent.

```map
id: south-american-shores
eyebrow: A survey, not a straight crossing
date: 1832-1834
basemap: imagery
layers: [atlantic, places]
location:
  name: Southern South America
  coordinates: [-65, -40]
center: [-65, -40]
zoom: 3.3
rotation: -12
```

The Beagle's work involved surveying South American coasts. Darwin also made long land excursions while the ship continued its naval duties.

A simplified route cannot show the repeated visits and separate journeys. What looks like a continuous voyage on this map was made of many different kinds of fieldwork.

## A sea in the mountains.

```map
id: mountains-and-seashells
eyebrow: Deep time
date: "1835"
layers: [atlantic, places]
location:
  name: The central Andes
  coordinates: [-70, -32.8]
center: [-70, -32.8]
zoom: 5.5
```

On a crossing of the Andes, Darwin examined geological evidence high above sea level. In an April letter to Henslow, he described shells at more than 12,000 feet.

The rocks demanded a world that changed over immense spans of time. Geography was becoming history, written in strata rather than ink.

## A little world of differences.

```map
id: galapagos
eyebrow: Questions, not a lightning bolt
date: 15 September-20 October 1835
layers: [atlantic, homeward, places]
location:
  name: The Galapagos Islands
  coordinates: [-90.6, -0.6]
center: [-90.6, -0.6]
zoom: 6
```

The Beagle spent five weeks in the Galapagos. Darwin collected and made notes on islands whose living things would become important to his later thinking.

This was not the instant invention of natural selection. Comparing specimens, consulting specialists and revisiting observations after the voyage mattered too. The history is more interesting than a single moment of revelation.

## The islands are not the end.

```map
id: across-the-pacific
eyebrow: An ocean after the islands
date: Late 1835
basemap: imagery
layers: [homeward, places]
location:
  name: Tahiti
  coordinates: [-149.57, -17.53]
center: [-149.57, -17.53]
zoom: 3.2
rotation: 15
```

After the Galapagos, the Beagle continued across the Pacific, calling at Tahiti and New Zealand.

The map now zooms out to the scale of a planet. The islands that loom so large in the later story were one part of a far longer voyage.

## Another southern shore.

```map
id: australia
eyebrow: Across the date line
date: "1836"
basemap: streets
layers: [homeward, places]
location:
  name: Sydney
  coordinates: [151.21, -33.87]
center: [151.21, -33.87]
zoom: 6
rotation: -20
```

Australia brought further stops, including Sydney, Hobart and King George Sound in Western Australia.

These were not all the same landscape. Moving from one shore to another supplied more comparisons for a naturalist still learning what questions to ask.

## Home is still an ocean away.

```map
id: rounding-africa
eyebrow: The long return
date: "1836"
basemap: imagery
layers: [homeward, places]
location:
  name: The Cape
  coordinates: [18.42, -33.92]
center: [18.42, -33.92]
zoom: 5.5
rotation: 15
```

The homeward itinerary passed through the Indian Ocean to Mauritius and the Cape. Later calls included South Atlantic islands and Brazil.

This was a surveying voyage whose route served scientific and naval purposes. Returning to a place could be part of the work, rather than a failure to take the shortest way home.

## Home with a different world.

```map
id: back-with-questions
eyebrow: A beginning disguised as an ending
date: 2 October 1836
layers: [atlantic, homeward, places]
location:
  name: Falmouth
  coordinates: [-5.07, 50.15]
center: [-5.07, 50.15]
zoom: 6
```

After the Pacific, Australia, the Indian Ocean and southern Africa, the long homeward voyage eventually brought Darwin back to England.

The Beagle reached Falmouth almost five years after leaving Plymouth. What came ashore was not a completed explanation of life, but the observations, collections and questions from which new explanations could grow.
