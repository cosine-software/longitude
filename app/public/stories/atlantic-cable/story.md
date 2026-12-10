---
version: 1
title: An ocean, connected
subtitle: The Atlantic cables / 1857-1866
credit: An original retelling based on the Science Museum and PBS American Experience. These are
  schematic connections between landfalls, not surveyed cable positions. The 1858 and 1866 cables
  had different Newfoundland landfalls. Modern coastlines are shown for orientation.
sources:
  - title: Science Museum - How perseverance laid the first transatlantic telegraph cable
    url: https://www.sciencemuseum.org.uk/objects-and-stories/how-perseverance-laid-first-transatlantic-telegraph-cable
  - title: PBS American Experience - Attempts to Lay the Transatlantic Cable
    url: https://www.pbs.org/wgbh/americanexperience/features/cable-attempts-lay-transatlantic-cable/
layers:
  - id: first
    name: 1858 cable / schematic
    src: assets/first.geojson
    color: "#d1b3c7"
    dashed: true
  - id: lasting
    name: 1866 cable / schematic
    src: assets/lasting.geojson
    color: "#e7b66c"
  - id: places
    name: Cable landfalls
    src: assets/places.geojson
    color: "#eee5d6"
---

## What if the message went alone?

```map
id: a-message-at-sea
eyebrow: A different kind of journey
date: The 1850s
layers: [places]
location:
  name: The North Atlantic
  coordinates: [-32, 49]
center: [-32, 49]
zoom: 3
```

A letter crossing the Atlantic still depended on a ship. Telegraph wires could already hurry messages across land, but an ocean interrupted the network.

Cyrus Field and his partners proposed a connection beneath the water. Ireland and Newfoundland would become the ends of a journey travelled by electrical signals rather than passengers.

## A beginning at Valentia.

```map
id: the-irish-shore
eyebrow: A continental edge
date: "1857"
basemap: streets
layers: [places]
location:
  name: Valentia Island
  coordinates: [-10.3, 51.93]
center: [-10.3, 51.93]
zoom: 8
rotation: 25
```

The Irish end of the project was at Valentia. Choosing a landfall meant linking an ocean cable to the communications and working infrastructure on shore.

From close up, the grand Atlantic idea becomes a physical place: coastline, sheltered water, equipment and people handling a heavy, vulnerable cable.

## Four hundred miles is not enough.

```map
id: first-break
eyebrow: The first expedition
date: August 1857
layers: [first, places]
mapNote: Schematic connection / break position not reconstructed
location:
  name: The eastern Atlantic
  coordinates: [-21, 52]
center: [-21, 52]
zoom: 4
```

In the first attempt, Niagara had laid about four hundred miles of cable when it snapped. Too little cable remained to finish the job that year.

Failure happened at the boundary between ship and sea: the cable had to leave a moving vessel under enough control to reach the ocean floor without breaking.

## Two ships. One thin line.

```map
id: off-the-coil
eyebrow: A fragile ambition
date: "1858"
layers: [first, places]
location:
  name: Mid-Atlantic splice / approximate
  coordinates: [-33.3, 52.03]
center: [-33.3, 52.03]
zoom: 4
```

The early expeditions used the Agamemnon and Niagara, each carrying part of the cable. Breakages and storms repeatedly defeated the plan.

In 1858 the ships joined their cable sections in mid-ocean and headed in opposite directions, paying out cable as they went. A connection required both voyages to succeed.

## The ocean answers.

```map
id: a-brief-connection
eyebrow: A triumph that would not last
date: August 1858
layers: [first, places]
location:
  name: Valentia Island
  coordinates: [-10.3, 51.93]
center: [-10.3, 51.93]
zoom: 6
```

The first working cable linked Valentia in Ireland with Trinity Bay in Newfoundland. Queen Victoria and President James Buchanan exchanged formal greetings.

The excitement was real, but so were the limitations: signals were weak and messages painfully slow. Within weeks, the cable failed. A first connection was not yet a dependable one.

## A whisper, not a shout.

```map
id: not-yet-reliable
eyebrow: Instruments matter
date: "1858"
basemap: imagery
layers: [first, places]
location:
  name: Between two continents
  coordinates: [-32, 51]
center: [-32, 51]
zoom: 2.7
rotation: -10
```

Detecting a faint electrical signal after an ocean crossing required sensitive instruments. William Thomson's mirror galvanometer was one important part of the effort.

The short-lived cable showed the difference between demonstrating an idea and running a service. Engineering the whole system mattered more than celebrating the first message.

## A ship large enough.

```map
id: great-eastern
eyebrow: Try again, on a larger scale
date: 1865-1866
layers: [first, lasting, places]
location:
  name: Heart's Content, Newfoundland
  coordinates: [-53.37, 47.87]
center: [-53.37, 47.87]
zoom: 6
```

The enormous Great Eastern could carry an entire Atlantic cable. Even that was not enough in 1865: the cable broke and was lost before reaching Newfoundland.

An improved cable and another expedition followed. On 27 July 1866, Great Eastern reached Heart's Content. This time a durable transatlantic connection had been made.

## A harbour with a new role.

```map
id: hearts-content
eyebrow: The other end of the line
date: 27 July 1866
basemap: streets
layers: [lasting, places]
location:
  name: Heart's Content
  coordinates: [-53.37, 47.87]
center: [-53.37, 47.87]
zoom: 8
rotation: -22
```

Heart's Content became the Newfoundland landfall of the successful 1866 cable. It was not the same landfall used in 1858.

The Atlantic is a vast scale for a map, but the cable ultimately needed specific shores. Zooming in makes that distinction visible.

## Even the lost line returned.

```map
id: retrieving-a-failure
eyebrow: The second chance beneath the sea
date: September 1866
layers: [first, lasting, places]
location:
  name: An ocean, connected
  coordinates: [-32, 49]
center: [-32, 49]
zoom: 3
```

The expedition then recovered the broken 1865 cable from the Atlantic floor, spliced it to new cable and completed that connection too.

The achievement was not a single perfect invention. It was years of manufacturing, seamanship, financing, sensitive instruments and failure made useful. Two shores had acquired a new relationship with time.
