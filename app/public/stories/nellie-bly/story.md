---
version: 1
title: Seventy-two days
subtitle: Nellie Bly / 1889-1890
credit: An original retelling based on the Heinz History Center and Smithsonian accounts. Lines join
  selected stops, not exact shipping lanes or railway tracks. The Pacific crossing is split at the
  date line.
sources:
  - title: "Heinz History Center - Nellie Bly: Around the World"
    url: https://www.heinzhistorycenter.org/learn/women-forging-the-way/nellie-bly-around-the-world/
  - title: Smithsonian - Nellie Bly's record-breaking trip was, to her surprise, a race
    url: https://www.smithsonianmag.com/smart-news/nellie-blys-record-breaking-trip-around-world-was-to-her-surprise-race-180957910/
layers:
  - id: outward
    name: Eastbound by ship & rail
    src: assets/outward.geojson
    color: "#b9d1c2"
  - id: homeward
    name: Across the Pacific & America
    src: assets/homeward.geojson
    color: "#e7b66c"
    dashed: true
  - id: places
    name: Selected stops
    src: assets/places.geojson
    color: "#eee5d6"
---

## One bag. The whole world.

```map
id: a-ticket-east
eyebrow: An audacious assignment
date: 14 November 1889
layers: [outward, places]
location:
  name: Hoboken, New Jersey
  coordinates: [-74.03, 40.74]
center: [-40, 36]
zoom: 2.5
```

Nellie Bly stepped aboard the Augusta Victoria at Hoboken with a small bag and a large proposition: travel around the world faster than Jules Verne's fictional eighty-day journey.

She was reporting for the New York World. The trip would be a test of timetables, steamships and railways, but also of who was allowed to imagine such an adventure.

## A detour for Jules Verne.

```map
id: meeting-the-author
eyebrow: Fiction meets its challenger
date: November 1889
layers: [outward, places]
location:
  name: Amiens, France
  coordinates: [2.3, 49.9]
center: [2.3, 49.9]
zoom: 6
```

In France, Bly made time for a detour to Amiens to meet the author whose novel had inspired the assignment.

That visit cost precious hours. It also made the journey something more interesting than a stopwatch exercise: a real traveller briefly crossing paths with the maker of an imaginary one.

## A shortcut made of water.

```map
id: a-canal-through-the-clock
eyebrow: The infrastructure of a race
date: November-December 1889
basemap: imagery
mapNote: Modern relief / selected nineteenth-century connections
layers: [outward, places]
location:
  name: The Suez Canal
  coordinates: [32.55, 30.3]
center: [32.55, 30.3]
zoom: 7
rotation: 20
```

From Europe, the eastbound journey passed through the Mediterranean and the Suez Canal. The canal connected two seas and changed what an around-the-world itinerary could look like.

Bly was racing a fictional timetable using very real infrastructure. Ships, ports and connections were as important as personal resolve.

## The world has a timetable.

```map
id: ports-and-connections
eyebrow: Between oceans
date: December 1889
basemap: streets
layers: [outward, places]
location:
  name: Singapore
  coordinates: [103.82, 1.3]
center: [103.82, 1.3]
zoom: 6
```

Colombo and Singapore were among the ports linking the next stages of the itinerary. Each arrival meant another departure to catch.

A smooth-looking line conceals waiting, transfers and the limits of steam travel. Progress came in bursts, not at a constant speed.

## Someone else is racing.

```map
id: a-rival-in-the-news
eyebrow: The race within the race
date: December 1889
layers: [outward, places]
location:
  name: Hong Kong
  coordinates: [114.17, 22.3]
center: [114.17, 22.3]
zoom: 5
```

The eastbound itinerary carried her through the Mediterranean and Suez, then on through Colombo and Singapore to Hong Kong.

In Hong Kong she learned that another publication had sent Elizabeth Bisland around the world in the opposite direction. Bly had been racing a book. Now she discovered that she was also racing another reporter.

## Japan, then open ocean.

```map
id: a-last-pacific-port
eyebrow: The next long crossing
date: January 1890
basemap: streets
layers: [outward, homeward, places]
location:
  name: Yokohama
  coordinates: [139.64, 35.45]
center: [139.64, 35.45]
zoom: 8
rotation: -20
```

The itinerary continued to Japan before the long Pacific crossing. Yokohama was one of the great connections between the sea routes of Asia and North America.

The scale changes on the map: a port is a precise place, but the next leg opens into thousands of kilometres of water.

## An ocean between trains.

```map
id: the-pacific
eyebrow: At the mercy of connections
date: December 1889-January 1890
layers: [homeward, places]
location:
  name: San Francisco
  coordinates: [-122.42, 37.77]
center: [-145, 34]
zoom: 2.8
```

Bly continued to Japan, then crossed the Pacific aboard the Oceanic. No amount of determination could make a ship ignore the weather.

San Francisco brought a different kind of motion. The World arranged a special train to hurry her across the United States, turning a solitary assignment into a public spectacle.

## One more continent.

```map
id: a-continent-by-rail
eyebrow: The last land crossing
date: January 1890
layers: [homeward, places]
location:
  name: Across the United States / schematic
  coordinates: [-103, 39]
center: [-103, 39]
zoom: 3.8
rotation: 12
```

After San Francisco came a rapid railway journey across the United States. The World helped organise the special train that would bring the reporter back east.

There was no single heroic mode of transport. This achievement stitched steamships and railways into one story, with a newspaper helping turn its last miles into an event.

## Seventy-two days.

```map
id: home-again
eyebrow: The finish
date: 25 January 1890
layers: [outward, homeward, places]
location:
  name: Jersey City, New Jersey
  coordinates: [-74.04, 40.72]
center: [-74.04, 40.72]
zoom: 8
```

At 3:51 in the afternoon, Bly's train reached Jersey City. Her time was 72 days, 6 hours and 11 minutes.

The achievement belonged to a connected industrial world as well as an exceptionally determined reporter. But it was Bly who had taken the ticket, boarded the ship and made the possibility visible.
