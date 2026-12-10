---
version: 1
title: Seventy-two days
subtitle: Nellie Bly / 1889-1890
credit: An original retelling using Bly's 1890 account alongside modern historical sources.
  Her book is a participant's narrative, not a neutral description of the societies she visited.
  Lines show selected connections, not exact shipping lanes or railway tracks; intricate
  harbour passages are omitted. Sea and rail layers are separate. Modern satellite imagery
  is geographical context, not a record of 1889. The Pacific line is split at the date line.
sources:
  - title: Nellie Bly - Around the World in Seventy-Two Days, itinerary and record
    url: https://en.wikisource.org/wiki/Around_the_World_in_Seventy-Two_Days/Chapter_XVIII
  - title: Nellie Bly - Across the Continent, the railway journey
    url: https://en.wikisource.org/wiki/Around_the_World_in_Seventy-Two_Days/Chapter_XVII
  - title: Nellie Bly - Hong Kong to Japan aboard Oceanic
    url: https://en.wikisource.org/wiki/Around_the_World_in_Seventy-Two_Days/Chapter_XIV
  - title: Smithsonian - Nellie Bly's record-breaking trip was, to her surprise, a race
    url: https://www.smithsonianmag.com/smart-news/nellie-blys-record-breaking-trip-around-world-was-to-her-surprise-race-180957910/
  - title: H. J. Myers - Nellie Bly portrait, Library of Congress image and rights
    url: https://commons.wikimedia.org/wiki/File:Nellie_Bly_portrait.jpg
  - title: Frank Leslie's Illustrated Newspaper - the reception, image and rights
    url: https://commons.wikimedia.org/wiki/File:Nellie_Bly_Reception_1890.jpg
layers:
  - id: outward
    name: Sea connections / schematic
    src: assets/outward.geojson
    color: "#b9d1c2"
  - id: europe
    name: European connections / schematic
    src: assets/europe.geojson
    color: "#d8b484"
    dashed: true
  - id: homeward
    name: Pacific / schematic
    src: assets/homeward.geojson
    color: "#e7b66c"
  - id: rail
    name: US rail / schematic
    src: assets/rail.geojson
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
basemap: satellite
mapNote: Whole Atlantic connection / approximate sea route, modern imagery
layers: [outward, places]
location:
  name: Hoboken, New Jersey
  coordinates: [-74.03, 40.74]
center: [-38, 45]
zoom: 5
fit: [[-74, 40.5], [-55, 44], [-30, 48], [-6, 49.5], [-1.4, 50.8]]
image:
  src: assets/nellie-bly.jpg
  alt: Studio portrait of Nellie Bly in a checked travel coat and cap, with her small bag.
  caption: H. J. Myers, circa 1890. Library of Congress, cph.3c36891, via Wikimedia
    Commons. Public domain; a studio portrait, not a photograph taken aboard ship.
```

Nellie Bly stepped aboard Augusta Victoria at Hoboken with a small bag and a large proposition: travel around the world faster than Jules Verne's fictional eighty-day journey.

She was 25 and already known for investigative reporting. This assignment for the New York World would test steamship schedules and railway connections, but also expectations about what a woman could do without an escort or a procession of luggage.

The departure was glamorous only in retrospect. Ahead lay long stretches in which she could neither hurry the vessel nor guarantee the next connection. Speed depended on a network of crews, port workers, railway staff and timetables as much as on the determination of its most visible passenger.

## England is a connection, not a destination.

```map
id: southampton
eyebrow: Ship to railway
date: 22 November 1889
basemap: satellite
mapNote: Regional transfer / railway and Channel connections schematic
layers: [europe, places]
location:
  name: Southampton
  coordinates: [-1.4, 50.9]
center: [0.2, 50.5]
zoom: 8
fit: [[-1.4, 50.9], [-0.12, 51.51], [1.32, 51.12], [1.85, 50.95], [2.3, 49.9]]
```

Bly's own itinerary records her arrival at Southampton early on 22 November. A train took her to London, and another departure soon carried her towards the Channel.

Modern travel can make the Atlantic and the English Channel seem like very different categories of distance. For Bly they were consecutive connections in the same chain, with luggage, tickets and uncertainty passing from one system to another.

She could have followed the planned mail route through France. Instead, she accepted an invitation that made little sense to a stopwatch: Jules Verne and his wife would receive her at Amiens. A detour became part of the point.

## A detour for Jules Verne.

```map
id: meeting-the-author
eyebrow: Fiction meets its challenger
date: November 1889
basemap: satellite
mapNote: Same regional frame / Amiens detour, not a city-level pan
layers: [europe, places]
location:
  name: Amiens, France
  coordinates: [2.3, 49.9]
center: [0.2, 50.5]
zoom: 8
fit: [[-1.4, 50.9], [-0.12, 51.51], [1.32, 51.12], [1.85, 50.95], [2.3, 49.9]]
```

At Amiens, the real traveller met the author who had imagined the challenge. Verne's novel had supplied an instantly recognisable measure: not merely around the world, but around it against a clock.

In the final accounting in her book, Bly separated the hours spent on this visit from ordinary travel and delay. She put the diversion at roughly 179 extra miles.

That distinction reveals something about the assignment. It was never simply the fastest possible movement between ports. It was journalism, with scenes and encounters worth carrying home. Visiting Verne made the journey a conversation between an industrial world and a story that had helped people imagine its new possibilities.

## Across Europe for a ship.

```map
id: brindisi
eyebrow: The mail route
date: 25 November 1889
basemap: satellite
mapNote: Whole European connection / indicative rail corridor, not exact track
layers: [europe, places]
location:
  name: Brindisi, Italy
  coordinates: [17.95, 40.63]
center: [9, 45]
zoom: 7
fit: [[1.85, 50.95], [2.3, 49.9], [2.35, 48.86], [7.7, 45.1], [17.95, 40.63]]
```

Through France and Italy, railways carried Bly towards Brindisi. Her itinerary records an arrival at about 1:30 in the morning on 25 November, followed by departure aboard Victoria around 3 a.m.

Those compressed hours mattered more than a picturesque city visit. Miss the ship and the apparent speed of the railway would be swallowed by days of waiting.

Brindisi was valuable because of what lay beyond it: the Mediterranean, Egypt and the shipping connections towards South and East Asia. The voyage used a nineteenth-century transport system built for mail, commerce and empire. Bly could race through it because so much expensive infrastructure already existed.

## A shortcut made of water.

```map
id: a-canal-through-the-clock
eyebrow: The infrastructure of a race
date: 27-28 November 1889
basemap: satellite
mapNote: Mediterranean leg and canal / schematic connection, modern canal differs
layers: [outward, places]
location:
  name: Port Said to Suez
  coordinates: [32.55, 30.3]
center: [26, 35]
zoom: 7
fit: [[18.05, 40.65], [20, 37], [24, 34], [32.31, 31.3], [32.58, 29.9]]
```

Victoria reached Port Said on 27 November. Bly's itinerary places her at Ismailia and Suez the following day.

Opened in 1869, the Suez Canal connected the Mediterranean and Red Sea, avoiding a voyage around Africa. A narrow, engineered passage helped make the larger fiction of an eighty-day circuit plausible.

But a shortcut was still a working waterway, not an instant jump. Navigation, traffic and schedules governed progress. The modern canal visible beneath this story has since been altered and expanded; it is not a map of exactly what Bly saw. The historical claim is the connection between seas, not the precise shape of today's channels.

## The hardest movement can be waiting.

```map
id: colombo
eyebrow: The timetable pushes back
date: 8 December 1889
basemap: satellite
mapNote: Whole Red Sea and Indian Ocean connection / selected sea passages
layers: [outward, places]
location:
  name: Colombo, then British Ceylon
  coordinates: [79.86, 6.93]
center: [56, 18]
zoom: 6
fit: [[32.58, 29.9], [37, 22], [43.2, 12.6], [50, 11], [65, 8], [79.7, 6.8]]
```

The route passed Aden on 3 December and reached Colombo on 8 December. Here Bly had time she had not asked for: the onward connection was not ready simply because she was.

Her published travel ledger records more than four days of delay at Colombo. The number makes an important correction to the familiar image of a woman perpetually rushing. Much of the race consisted of enforced stillness.

Ceylon was then under British colonial rule. The facilities that made the port convenient for an international passenger were part of an unequal imperial system. An exciting itinerary should not turn its many working societies into empty stepping stones for a visiting reporter.

## Through the straits.

```map
id: penang
eyebrow: A constrained sea route
date: 16 December 1889
basemap: satellite
mapNote: Colombo to Penang / offshore waypoints around Sumatra's northern end
layers: [outward, places]
location:
  name: Penang
  coordinates: [100.33, 5.41]
center: [91, 6]
zoom: 7
fit: [[79.7, 6.8], [80, 5.6], [90, 5], [97, 6.8], [100.35, 5.55]]
```

After transferring to Oriental, Bly continued across the Indian Ocean towards the Strait of Malacca. Her itinerary records Penang on the morning of 16 December.

The geography matters here. A straight line from Sri Lanka to Singapore would cut across Sumatra. Ships had to enter the strait around the island's northern end, then follow a long passage between Sumatra and the Malay Peninsula.

Ports along that corridor were connected by commerce long before Bly arrived. Her achievement depended on joining an existing travelling world, not on opening an unknown route. The map follows selected offshore connections rather than claiming to recover the ship's log.

## The world has a timetable.

```map
id: ports-and-connections
eyebrow: Between oceans
date: 18 December 1889
basemap: satellite
mapNote: Penang to Singapore / whole strait connection, approximate
layers: [outward, places]
location:
  name: Singapore
  coordinates: [103.82, 1.3]
center: [102, 3.3]
zoom: 8
fit: [[100.35, 5.55], [100.1, 4.7], [101.1, 2.8], [103.8, 1.15], [104.2, 1.1]]
```

Singapore came next, on 18 December. The port sat at a meeting point between the strait, the South China Sea and the next steamship schedule.

The route looks smooth at a continental scale. At passenger scale it was a series of arrivals, transfers, meals, inspections and uncertain hours. A few quick passages could be cancelled out by a missed departure.

Bly's book is lively but not impartial. Some descriptions of people she encountered repeat the racial and colonial prejudices of her time. Reading it as a primary source means noticing both its extraordinary first-person energy and the limits of the observer, rather than adopting every judgement as fact.

## Someone else is racing.

```map
id: a-rival-in-the-news
eyebrow: The race within the race
date: December 1889
basemap: satellite
mapNote: Singapore to Hong Kong / selected sea connection
layers: [outward, places]
location:
  name: Hong Kong
  coordinates: [114.17, 22.3]
center: [109, 12]
zoom: 7
fit: [[103.8, 1.15], [104.6, 1.7], [110, 10], [112, 15], [114.35, 22.05], [114.17, 22.3]]
```

In Hong Kong, Bly learned that another publication had sent **Elizabeth Bisland** around the world in the opposite direction. She had been racing a book. Now she discovered that she was also racing another reporter.

The rival journey exposed the machinery behind the spectacle. Newspapers were competing for attention as well as recording an achievement; steamships and telegraphs let distant readers follow the contest.

Bly's itinerary records her leaving Hong Kong on Oceanic on **28 December**. That is not the date of her departure from Japan, which came in January. Similar ship names, port waits and year-end dates can make an apparently simple itinerary surprisingly easy to muddle.

## Japan, then open ocean.

```map
id: a-last-pacific-port
eyebrow: A new year aboard Oceanic
date: 28 December 1889-7 January 1890
basemap: satellite
mapNote: Hong Kong to Yokohama / selected offshore connection, not a complete port log
layers: [outward, places]
location:
  name: Yokohama
  coordinates: [139.64, 35.45]
center: [127, 29]
zoom: 7
fit: [[114.35, 22.05], [118, 21], [121, 21], [123, 24], [130.5, 30], [140.3, 34.4], [139.64, 35.45]]
```

Bly spent New Year's Eve at sea between Hong Kong and Japan. Her account remembers music, a shared supper and passengers welcoming 1890 together—ordinary companionship inside an unusually public race.

Japan gave her several days ashore before the next long crossing. On **7 January**, she left Yokohama aboard Oceanic for San Francisco.

These are not interchangeable moments. The Asian passage, the stay in Japan and the Pacific crossing occupied different parts of her remaining time. Keeping the full sea leg in view makes the scale legible without pretending that the modern imagery shows the harbours, streets or society she encountered.

## An ocean between trains.

```map
id: the-pacific
eyebrow: At the mercy of connections
date: 7-21 January 1890
basemap: satellite
mapNote: Whole Pacific crossing / date-line split, indicative sea route
layers: [homeward, places]
location:
  name: The Pacific crossing
  coordinates: [-122.42, 37.77]
center: [-170, 35]
zoom: 5
fit: [[135, 34.5], [139.7, 35.35], [155, 36], [180, 37], [-160, 37], [-115, 37.7]]
```

Oceanic carried Bly across the Pacific, arriving at San Francisco on 21 January. However determined the passenger, the ocean still had to be crossed at the vessel's speed.

Travelling east also meant crossing the date line. Calendar dates on either shore were not a simple measure of elapsed hours; her final record required consistent accounting, not just subtracting local dates.

San Francisco brought a dramatic change in pace. The World had arranged an exceptional railway connection, and officials prepared to minimise the transfer from ship to train. The apparently solitary journey was about to become a moving public celebration.

## One more continent.

```map
id: a-continent-by-rail
eyebrow: The last land crossing
date: 21-25 January 1890
basemap: satellite
mapNote: Southern US rail corridor / selected cities, not exact railway alignment
layers: [rail, places]
location:
  name: Across the United States
  coordinates: [-103, 39]
center: [-100, 38]
zoom: 6
fit: [[-122.27, 37.8], [-118.2, 34.1], [-106.65, 35.08], [-94.7, 39.05], [-87.63, 41.88], [-74.04, 40.72]]
```

A special train carried Bly over the western part of the journey, using a southern route rather than the shortest line across the continent. Her account names Merced, Fresno, Topeka and Chicago among the places where crowds greeted her.

Fruit, flowers, interviews and congratulatory telegrams turned stations into stages. In Chicago she met members of the press, then continued east on a regular train.

That distinction matters: it was not one private train racing uninterrupted from coast to coast. Different railways, crews and services formed the return. The dashed line shows their broad connection, not a claim that the tracks ran ruler-straight between the selected cities.

## Seventy-two days.

```map
id: home-again
eyebrow: The finish
date: 25 January 1890
basemap: satellite
mapNote: Final Chicago-Jersey City connection / schematic rail corridor
layers: [rail, places]
stat:
  value: 72 days
  label: 6 hours and 11 minutes
  detail: Bly's published elapsed time; arrival at Jersey City, 3:51 p.m., 25 January 1890.
location:
  name: Jersey City, New Jersey
  coordinates: [-74.04, 40.72]
center: [-81, 41]
zoom: 7
fit: [[-87.63, 41.88], [-79.99, 40.44], [-74.04, 40.72]]
image:
  src: assets/jersey-city-reception.jpg
  alt: Newspaper engraving of a large crowd welcoming Nellie Bly, with smaller scenes
    of a presentation and her Philadelphia arrival.
  caption: Frank Leslie's Illustrated Newspaper, 8 February 1890, from sketches by
    C. Bunnell. Library of Congress, cph.3a03833, via Wikimedia Commons.
    Public-domain US publication; a later newspaper illustration, not a photograph.
```

At 3:51 in the afternoon, Bly's train reached Jersey City. Her published time was **72 days, 6 hours and 11 minutes**.

She had beaten the fictional eighty-day challenge and reached home before Bisland. The journey made her an international celebrity, though its publicity should not erase the investigative journalism that had already established her career.

The achievement belonged partly to a connected industrial world: ships, railways, canal engineering, labour and newspaper money. But those systems did not choose to put a young woman at the centre of the story. Bly took the ticket, boarded the ship and made that possibility visible.
