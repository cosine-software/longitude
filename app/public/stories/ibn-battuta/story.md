---
version: 1
title: The road keeps going
subtitle: Ibn Battuta / The first pilgrimage
credit: An original retelling of the first pilgrimage, 1325-1326, not all of Ibn Battuta's
  travels. Based on UC Berkeley ORIAS's historical teaching resource. The Rihla was dictated
  decades later; anecdotes are attributed to that account, and parts of the wider itinerary
  are disputed. Routes connect selected places approximately, not medieval road alignments.
  The Aydhab detour is an indicative outward corridor, not an exact return track. Modern
  satellite imagery, borders and place names are for orientation.
sources:
  - title: UC Berkeley ORIAS - Across North Africa to Cairo
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/across-north-africa-cairo-1325
  - title: UC Berkeley ORIAS - In Cairo, the Nile journey and the blocked Red Sea route
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/cairo-1326
  - title: UC Berkeley ORIAS - Cairo to Jerusalem, Damascus, Medina and Mecca
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/cairo-jerusalem-damascus-medina-and-mecca-1326
  - title: UC Berkeley ORIAS - The Travels of Ibn Battuta
    url: https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta
  - title: Al-Wasiti - caravan illustration, 1236-1237, image and rights
    url: https://commons.wikimedia.org/wiki/File:Yahy%C3%A2_ibn_Mahm%C3%BBd_al-W%C3%A2sit%C3%AE_005.jpg
layers:
  - id: maghrib
    name: North Africa / schematic
    src: assets/maghrib.geojson
    color: "#d8b484"
  - id: red-sea
    name: Aydhab detour / schematic
    src: assets/red-sea.geojson
    color: "#c5adc9"
    dashed: true
  - id: pilgrimage
    name: Pilgrimage / schematic
    src: assets/pilgrimage.geojson
    color: "#9cc9b9"
    dashed: true
  - id: places
    name: Selected places / approximate
    src: assets/places.geojson
    color: "#eee5d6"
---

## A road out of Tangier.

```map
id: leaving-tangier
eyebrow: The first departure
date: "1325"
basemap: satellite
mapNote: Tangier to Tlemcen / approximate land corridor, modern imagery
layers: [maghrib, places]
location:
  name: Tangier
  coordinates: [-5.8, 35.78]
center: [-3.6, 35]
zoom: 8
fit: [[-5.8, 35.78], [-4.5, 34.5], [-1.32, 34.88]]
```

In 1325, a 21-year-old from Tangier left home to make the hajj. He wanted to reach Mecca and visit Medina; he could not yet know that this departure would become the beginning of decades of travel.

Ibn Battuta came from a family connected with Islamic law. Learning was not a separate activity to be fitted around a journey: meeting teachers, judges and religious scholars would help give the journey its shape.

His later account remembers leaving without a companion. The road ahead was not empty, however. Cities, caravans, institutions and personal hospitality formed a travelling world into which a young pilgrim could gradually find his way.

## The first caravan.

```map
id: tlemcen
eyebrow: Finding the travelling world
date: "1325"
basemap: satellite
mapNote: Tlemcen to the central Maghrib / selected land connections
layers: [maghrib, places]
location:
  name: Tlemcen
  coordinates: [-1.32, 34.88]
center: [1.8, 35.9]
zoom: 8
fit: [[-1.32, 34.88], [3.06, 36.75], [5.06, 36.75]]
```

After crossing the Moroccan interior, Ibn Battuta reached Tlemcen. Beyond the city he joined other travellers, making the practical transition from an individual departure to a collective journey.

A caravan offered information and companionship as well as a measure of protection. It also imposed its own pace. The question was not simply how far one person could walk, but when a group could move, where it could obtain supplies and whose local knowledge it could trust.

The route shown here joins selected places. It should not be mistaken for a surviving medieval road map, or for a claim that every bend and overnight halt in the later account can be located with confidence.

## Illness beside the road.

```map
id: bejaia
eyebrow: The body sets the pace
date: "1325"
basemap: satellite
mapNote: Algiers, Bejaia and Constantine / approximate overland connections
layers: [maghrib, places]
location:
  name: Bejaia
  coordinates: [5.06, 36.75]
center: [4.9, 36.5]
zoom: 9
fit: [[3.06, 36.75], [5.06, 36.75], [6.61, 36.36]]
```

The early journey was not an uninterrupted adventure. Ibn Battuta became ill around Bejaia, on the coast of what is now Algeria.

According to the account, he was urged to remain behind until he recovered, but insisted on continuing. At one stage he was so weak that he had to be secured to his saddle.

That is a remembered episode, not a medical record. Even with that caution, it usefully changes the scale of the story. A sweeping line across North Africa can conceal a sick young man trying to keep up with companions who cannot indefinitely wait for him.

## A cloak in Constantine.

```map
id: constantine
eyebrow: The kindness behind an itinerary
date: "1325"
basemap: satellite
mapNote: Constantine to Tunis / whole selected leg
layers: [maghrib, places]
location:
  name: Constantine
  coordinates: [6.61, 36.36]
center: [8.4, 36.5]
zoom: 8
fit: [[6.61, 36.36], [8.5, 36.4], [10.18, 36.8]]
```

At Constantine, the governor gave the traveller money and a woollen cloak, according to Ibn Battuta's later account.

It is a small exchange beside the scale of the journey, but exactly the kind of exchange that made long-distance movement possible. Reputation, charitable obligation and a shared religious and scholarly world could translate into something as practical as warm clothing.

The Rihla repeatedly notices people with the power to offer shelter, gifts or introductions. Those encounters were part of the infrastructure of travel. There was no single organisation carrying him from Morocco to Mecca; the route was sustained through a succession of relationships.

## Never entirely alone.

```map
id: caravan
eyebrow: Travel is a collective act
date: "1325"
basemap: satellite
mapNote: Tunis region / a deliberate pause at a scholarly and caravan centre
layers: [places]
location:
  name: Tunis
  coordinates: [10.18, 36.8]
center: [10.1, 36.5]
zoom: 9
fit: [[9.5, 36], [10.8, 37]]
image:
  src: assets/pilgrim-caravan-1237.jpg
  alt: Medieval manuscript illustration of mounted pilgrims travelling together with
    banners and musical instruments.
  caption: Yahya ibn Mahmud al-Wasiti, caravan of pilgrims in al-Hariri's Maqamat,
    1236-1237, BnF Arabe 5847, folio 94v. Public-domain reproduction via the Yorck
    Project and Wikimedia Commons. An earlier literary illustration, not Ibn Battuta's caravan.
```

Ibn Battuta stayed in Tunis for roughly two months. The city offered scholars, judges and accommodation in a madrasa, not merely a place to buy provisions.

When a pilgrimage caravan departed, he travelled with it. ORIAS's account describes him being appointed its qadi, or judge—a reminder that he brought skills and status to the travelling community as well as needing its support.

The manuscript image below predates his departure by almost ninety years. It is not evidence of what his own party looked like. It does, however, preserve another medieval representation of pilgrimage as a visibly collective activity: movement organised around people rather than an isolated figure in a desert.

## Along a demanding coast.

```map
id: tripoli
eyebrow: The long middle
date: 1325-1326
basemap: satellite
mapNote: Tunis to Alexandria / inland bends avoid a false line across the Gulf of Sidra
layers: [maghrib, places]
location:
  name: Through Tripoli towards Egypt
  coordinates: [13.19, 32.89]
center: [20, 33]
zoom: 7
fit: [[10.18, 36.8], [13.19, 32.89], [17.5, 30.7], [20.07, 32.12], [29.92, 31.2]]
```

The journey continued through Tripoli and along North Africa towards Egypt. By the time Ibn Battuta reached Alexandria, he had been travelling for many months.

This was not a single continuous state with one border formalities desk and one protected highway. Political authority, local conditions and the safety of travelling groups varied along the way.

The broad corridor bends around the Gulf of Sidra rather than cutting across it as though an overland caravan could walk on water. Even so, it remains a selection of geographical connections, not a reconstruction of every stop. The distinction between a plausible corridor and an exact historical itinerary is important.

## A port before the Nile.

```map
id: alexandria
eyebrow: The Mediterranean's eastern shore
date: "1326"
basemap: satellite
mapNote: Alexandria and the Nile Delta / regional geography, not medieval street plans
layers: [maghrib, places]
location:
  name: Alexandria
  coordinates: [29.92, 31.2]
center: [30.5, 30.6]
zoom: 9
fit: [[29.92, 31.2], [30.8, 31.4], [31.24, 30.04]]
```

Alexandria joined the long North African approach to the commercial and scholarly world of Mamluk Egypt. Mediterranean shipping met roads leading into the Nile valley.

Ibn Battuta described the city's famous lighthouse, already in a deteriorating state. Accounts of ancient monuments in the Rihla need care: ORIAS also notes descriptions elsewhere that suggest he did not inspect everything he wrote about.

That does not make the entire journey fictitious. It changes how we read it. A traveller can combine personal observation, stories heard from others, inherited literary expectations and memories assembled much later. The interesting task is to distinguish those kinds of evidence, not force them all into the certainty of a point on a map.

## The pull of Cairo.

```map
id: nile
eyebrow: A meeting place of worlds
date: "1326"
basemap: satellite
mapNote: Same Delta frame / Alexandria-Cairo connection
layers: [maghrib, places]
location:
  name: Cairo
  coordinates: [31.24, 30.04]
center: [30.5, 30.6]
zoom: 9
fit: [[29.92, 31.2], [30.8, 31.4], [31.24, 30.04]]
```

Cairo was a major centre of Mamluk power, commerce and learning. In Ibn Battuta's account, its crowds and buildings seemed almost impossible to contain in a description.

Mosques, colleges, religious houses and a celebrated hospital impressed him. Such places were not scenic interruptions to the journey. They offered learning, accommodation, care and connections with people who could help a traveller continue.

From a modern map, the obvious next move might appear to be northeast towards the Levant. But that was not his first choice. He attempted a route south through Upper Egypt, intending to reach the Red Sea and cross to the Arabian coast.

## The route that did not work.

```map
id: aydhab
eyebrow: A blocked passage
date: "1326"
basemap: satellite
mapNote: Indicative Nile-desert corridor / Aydhab location approximate
layers: [red-sea, places]
location:
  name: Aydhab, Red Sea
  coordinates: [36.5, 22.32]
center: [34, 26]
zoom: 7
fit: [[31.24, 30.04], [32.76, 25.91], [34.1, 24.5], [36.5, 22.32]]
```

Ibn Battuta travelled south along the Nile valley, then crossed the Eastern Desert with a party heading for the Red Sea port of Aydhab.

The intended next stage was a sea crossing towards Jidda, the gateway to Mecca. Instead, local conflict blocked the passage. ORIAS describes a revolt against Mamluk authority and ships put out of use.

Here the line has to stop. A blocked route is a historical event, not an inconvenience to be erased from a clean itinerary. The desert crossing had cost time and effort without bringing him to Arabia. He had to return to Cairo and reconsider the entire approach.

## Back is also a direction.

```map
id: back-to-cairo
eyebrow: The itinerary changes
date: "1326"
basemap: satellite
mapNote: Return to Cairo / outward detour shown, exact return track not reconstructed
layers: [red-sea, pilgrimage, places]
location:
  name: Cairo, again
  coordinates: [31.24, 30.04]
center: [34, 28]
zoom: 7
fit: [[31.24, 30.04], [32.76, 25.91], [36.5, 22.32], [35.23, 31.78], [36.3, 33.51]]
```

The return included travel by boat on the Nile. According to the account, he stayed only one night in Cairo before setting off again, now towards Syria.

Damascus offered access to an organised hajj caravan. What looks like a large detour on a present-day map could be a more workable journey within the protections, institutions and seasonal movements of the fourteenth century.

The abandoned southern route remains visible here because it explains the decision. A successful arrival is not fully understood by drawing only the line that eventually worked. Geography includes the possibilities that people tried and the obstacles that made them turn back.

## Not the shortest road.

```map
id: jerusalem
eyebrow: A geography of sacred places
date: "1326"
basemap: satellite
mapNote: Cairo through Gaza and Hebron to Jerusalem / approximate land corridor
layers: [pilgrimage, places]
location:
  name: Jerusalem
  coordinates: [35.23, 31.78]
center: [33.3, 31]
zoom: 8
fit: [[31.24, 30.04], [32.3, 31.1], [34.47, 31.5], [35.1, 31.53], [35.23, 31.78]]
```

The northern journey included Gaza, Hebron and Jerusalem. Sacred places gave the route a meaning that cannot be reduced to the shortest distance between Cairo and Mecca.

In Jerusalem, Ibn Battuta visited the great Islamic sanctuaries associated with the city, including al-Aqsa and the Dome of the Rock. ORIAS places his stay at about a week.

The later account records a world layered with religious history, reported traditions and the authority of earlier visitors. Describing those beliefs is not the same as treating every sacred story as an independently verified historical event. The pilgrimage can be understood on its own terms without losing that distinction.

## A caravan from Damascus.

```map
id: damascus
eyebrow: Learning before departure
date: Ramadan / 1326
basemap: satellite
mapNote: Jerusalem-Damascus regional connection / approximate, not a surveyed road
layers: [pilgrimage, places]
location:
  name: Damascus
  coordinates: [36.3, 33.51]
center: [35.8, 32.6]
zoom: 9
fit: [[35.23, 31.78], [35.5, 32.6], [36.3, 33.51]]
```

Damascus was a centre of trade and scholarship, and a place where pilgrims could join the major caravan travelling south.

Ibn Battuta arrived during Ramadan. His account names teachers and describes the Umayyad Mosque as a place of worship and learning. Study could bring recognised connections and credentials, useful far beyond the city where they were acquired.

His stay also included illness. The picture is not of a tireless traveller checking off monuments, but of someone fitting learning, religious obligations, personal relationships and recovery into a limited interval before the caravan departed. The timetable here was seasonal and collective, rather than a printed steamship schedule.

## Before Mecca, Medina.

```map
id: medina
eyebrow: A pilgrimage in stages
date: "1326"
basemap: satellite
mapNote: Whole Damascus-Medina corridor / selected desert connections
layers: [pilgrimage, places]
location:
  name: Medina
  coordinates: [39.61, 24.47]
center: [38, 29]
zoom: 7
fit: [[36.3, 33.51], [36.1, 32], [36.5, 30], [36.57, 28.38], [39.61, 24.47]]
```

With the hajj caravan, Ibn Battuta travelled south through the long desert corridor to Medina. Visiting the Prophet's city had been one of the purposes of his original departure.

Large-scale pilgrimage required supplies, water, protection and arrangements for people travelling at different levels of wealth and physical strength. The desert was not an empty space between isolated landmarks; it was a demanding, organised route.

The line is deliberately broad. It does not claim that a modern road, border crossing or railway embankment beneath the satellite imagery existed in 1326. Its purpose is to show the relationship between the Syrian departure point and the holy cities farther south.

## The road keeps going.

```map
id: mecca
eyebrow: An arrival, not an ending
date: "1326"
basemap: satellite
mapNote: Medina to Mecca / whole selected final leg
layers: [pilgrimage, places]
location:
  name: Mecca
  coordinates: [39.83, 21.42]
center: [39.7, 23]
zoom: 8
fit: [[39.61, 24.47], [39.2, 23], [39.83, 21.42]]
```

In 1326, Ibn Battuta completed his first hajj at Mecca. The journey from Tangier had taken well over a year and had included illness, scholarly visits and a failed approach to the Red Sea.

For many pilgrims, this would have introduced the long journey home. For him, it opened further possibilities. The wider travels later gathered into the Rihla would extend far beyond the route followed here.

The arrival makes sense because of everything before it: strangers becoming companions, cities offering hospitality, a blocked port forcing a new plan. The road was made not only from terrain, but from a society capable of sustaining movement across enormous distances.

## A journey becomes a book.

```map
id: reading-the-rihla
eyebrow: Remembering the road
date: Looking back from the 1350s
basemap: satellite
mapNote: First pilgrimage only / approximate corridors, not the entire Rihla
layers: [maghrib, red-sea, pilgrimage, places]
center: [18, 31]
zoom: 6
fit: [[-5.8, 35.78], [10.18, 36.8], [36.5, 22.32], [39.83, 21.42]]
```

The Rihla was produced decades after this first departure, when Ibn Battuta dictated his experiences and Ibn Juzayy helped shape the written work.

That distance matters. Memories, literary conventions, stories from others and passages associated with earlier travel writing all require historical judgement. Some claims in the wider account remain debated.

This story has therefore followed a bounded early journey and attributed personal anecdotes to the account rather than presenting them as modern field notes. A map makes an itinerary wonderfully tangible. Good historical storytelling also remembers that a precise-looking line can be much more certain than the evidence beneath it.
