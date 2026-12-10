---
version: 1
title: The water between us
subtitle: Soho / The cholera investigation of 1854
credit: An original retelling based on UCLA's John Snow archive. Map points approximate
  institutions, not individual cases. Shading is an illustrative study focus, not an
  infection boundary or a simulated spread. Modern streets differ from those of 1854.
  The historical map is documentary evidence of Snow's published presentation, not a
  newly geocoded case dataset. This is historical interpretation, not health advice.
sources:
  - title: UCLA - Broad Street tour, the brewery comparison and modern memorials
    url: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_c.html
  - title: UCLA - Pump handle removal, Whitehead's inquiry and its limitations
    url: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_e.html
  - title: John Snow - map of the 1854 outbreak, image and public-domain rights
    url: https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg
layers:
  - id: district
    name: Soho focus area / illustrative
    src: assets/district.geojson
    color: "#c0adcf"
    fillOpacity: 0.1
  - id: comparisons
    name: Comparison institutions / approximate
    src: assets/comparisons.geojson
    color: "#95c8ba"
  - id: board
    name: Parish meeting / approximate
    src: assets/board.geojson
    color: "#a8c6d6"
  - id: pump
    name: Broad Street pump / approximate
    src: assets/pump.geojson
    color: "#e7b66c"
---

## A city. A question.

```map
id: not-a-journey
eyebrow: A story without an expedition
date: London / 1854
basemap: quiet
mapNote: Modern London / study focus, not infection extent
layers: [district]
location:
  name: Soho and Westminster
  coordinates: [-0.1367, 51.5133]
center: [-0.13, 51.51]
zoom: 13
fit: [[-0.18, 51.49], [-0.09, 51.54]]
```

In late summer 1854, cholera struck Soho with terrifying speed. The question was not where an explorer would go next, but why neighbouring households could face such different risks.

John Snow suspected that contaminated drinking water carried the disease. That explanation competed with influential ideas about dangerous air and the unhealthy conditions of crowded streets.

He did not begin with a blank mind and discover everything by staring at dots. Snow had already been developing a waterborne explanation and investigating water supplies elsewhere in London. Broad Street offered a concentrated and urgent test: could the pattern of illness be connected to something people actually drank?

## Look at the neighbourhood.

```map
id: neighbourhood
eyebrow: Change the scale, then hold it
date: Late August 1854
basemap: quiet
mapNote: Stable neighbourhood frame / no invented household cases
layers: [district, pump]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

At street scale, the outbreak was no longer an abstract event affecting a whole city. The concentration around Broad Street demanded close investigation.

Modern Broadwick Street occupies the place of historical Broad Street; some neighbouring street names and buildings have also changed. The basemap is useful for orientation, not a reconstruction of every doorway in 1854.

The shaded shape is only a way to hold the study area in view. It is not a measured disease boundary. From here, the map remains steady while different pieces of evidence appear. Comparing nearby places is easier when the visualisation does not keep rotating or flying away from the neighbourhood being investigated.

## The water between neighbours.

```map
id: the-pump
eyebrow: A shared everyday resource
date: "1854"
basemap: quiet
mapNote: Historical pump position approximate / modern streets
layers: [pump]
location:
  name: Broad Street / now Broadwick Street
  coordinates: [-0.1367, 51.5133]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

A public pump connected many private lives. Water could be carried to a household, fetched for a workplace or taken to somebody living outside the immediate area.

That made an address an imperfect substitute for exposure. Living close to the pump did not prove that a person drank its water; living farther away did not rule it out.

Snow's investigation therefore required questions that a map alone could not answer. Which supply did a family use? Where did somebody work? What had they consumed before falling ill? The pump was a shared resource inside a network of habits, and those habits were as important as the distance between houses.

## Who did not fall ill?

```map
id: the-exceptions
eyebrow: Evidence includes absences
date: September 1854
basemap: quiet
mapNote: Approximate institutions / no patient locations or death-density layer
layers: [pump, comparisons]
location:
  name: Huggins Brewery area / approximate
  coordinates: [-0.136, 51.5136]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

Snow noticed that no brewery workers were registered as having died of cholera. He went to ask the proprietor, Mr Huggins, about their water.

In Snow's published account, the brewery employed more than seventy men. They received an allowance of malt liquor and had access to a deep well and New River water. Huggins said they did not obtain water from the street pump.

The important comparison was not “beer cures cholera.” It was that people working very near the outbreak could have a different exposure. An exception that weakened a simple neighbourhood explanation could strengthen a more specific argument about the water supply.

## Different supplies, different risks.

```map
id: institutions
eyebrow: Compare exposure, not just distance
date: "1854"
basemap: quiet
mapNote: Workhouse area approximate / no household case reconstruction
layers: [district, pump, comparisons]
location:
  name: Poland Street workhouse area
  coordinates: [-0.1379, 51.5151]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

The nearby workhouse offered another comparison. It stood within the affected neighbourhood but had a different water supply.

Such institutions mattered because they contained many people sharing identifiable arrangements. They could help separate the effect of living in a locality from the effect of obtaining water in a particular way.

These were not modern randomised trials, and historical records have limits. But a useful explanation had to account for the places where severe disease was not appearing as well as those where it was. The green comparison markers are therefore not minor decorations around the gold pump. They represent some of the hardest questions the water hypothesis had to survive.

## Distance is not the whole exposure.

```map
id: beyond-the-front-door
eyebrow: Follow the water
date: September 1854
basemap: quiet
mapNote: Institutions only / water-carrying relationships not invented as routes
layers: [pump, comparisons]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

The investigation linked records of illness with interviews about daily life. A neat geographical cluster was a beginning, not an explanation.

People do not spend every hour at their registered address. Water can travel with them or be carried to them. To distinguish between competing explanations, investigators needed to understand those connections rather than assume that the nearest pump was necessarily the one each person used.

No extra dots or arrows appear here because this package does not contain a verified household dataset. It would be easy to make the story look more scientific by inventing detail. Leaving that detail absent is a more honest way to describe the evidence available.

## Take the argument to the parish.

```map
id: the-meeting
eyebrow: From investigation to action
date: 7 September 1854
basemap: quiet
mapNote: Parish meeting place approximate / same neighbourhood frame
layers: [pump, board]
location:
  name: St James's parish meeting area
  coordinates: [-0.1362, 51.5092]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

On 7 September, Snow presented his case to the parish Board of Guardians. He argued that the Broad Street pump was implicated in the outbreak.

The board did not have to agree with every part of his theory to decide that closing a suspected source was justified. Public action required a practical judgement in the presence of incomplete evidence.

This stage often disappears between the famous map and the famous handle. Yet an investigation only changes a working water supply when someone with authority decides to act. The story belongs not just to a physician's reasoning, but also to local officials, institutions and the people whose ordinary access to water was about to change.

## Remove the handle.

```map
id: the-handle
eyebrow: An intervention, not an instant proof
date: 8 September 1854
basemap: quiet
mapNote: Historical intervention / no animated epidemic reconstruction
layers: [pump]
stat:
  value: 8 September
  label: Pump handle removed
  detail: The outbreak was already declining; timing alone does not establish the intervention's effect.
location:
  name: The Broad Street pump
  coordinates: [-0.1367, 51.5133]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

The handle was removed the next day. It is the action that made this investigation famous.

But the familiar ending becomes misleading if it suggests that one gesture instantly halted an accelerating epidemic. The outbreak had already peaked and was declining before the pump closed; many residents had also left the area.

That does not make the decision pointless. Preventing further exposure could still matter. It does mean that a before-and-after sequence is not, by itself, a measurement of how many illnesses the intervention prevented. The difference between a reasonable protective action and a proven effect size is part of the history, not a footnote to be hidden.

## No single magic map.

```map
id: more-than-one-man
eyebrow: An investigation continues
date: 1854-1855
basemap: quiet
mapNote: Same institutions / later interviews and records added evidence
layers: [district, pump, comparisons, board]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

Reverend **Henry Whitehead**, a local curate, knew the neighbourhood and initially doubted the water explanation. His subsequent interviews and examination of records helped strengthen the investigation.

That change of mind matters. He was not simply an assistant sent to confirm someone else's conclusion. Independent knowledge, scepticism and persistence helped test how well the explanation fitted people's actual lives.

The inquiry continued after the handle had gone. Records, interviews and knowledge of the water infrastructure reinforced one another. The enduring lesson is not that one brilliant man drew a beautiful map and settled the matter in an afternoon. It is that several kinds of evidence could be brought into productive agreement.

## Beneath the pavement.

```map
id: beneath-the-pavement
eyebrow: A possible mechanism
date: Inquiry / 1855
basemap: quiet
mapNote: No fabricated underground plan / historical investigation described in prose
layers: [pump]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

Whitehead investigated illness at 40 Broad Street, beside the pump. The later inquiry examined the nearby waste-storage arrangements and found defective brickwork through which contaminated material could reach the well.

The proposed role of an infant in that household as the initiating case remained a historical inference, not a laboratory-confirmed diagnosis. The child's doctor disputed that she had died of cholera.

Those distinctions should survive the retelling. The damaged infrastructure supplied a plausible mechanism for contamination; identifying the exact first infection was a more uncertain claim. We can recognise the strength of the combined investigation without giving every part of it the same degree of certainty.

## Read the document itself.

```map
id: the-published-map
eyebrow: Evidence becomes an argument
date: Publication / 1855
basemap: quiet
mapNote: Modern context alongside a historical document / no new case geocoding
layers: [district, pump, comparisons]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
image:
  src: assets/snow-map.jpg
  alt: John Snow's historical street map of the Broad Street outbreak, with small
    black bars marking recorded deaths near houses and pumps labelled.
  caption: John Snow's map of the 1854 outbreak, published in On the Mode of
    Communication of Cholera, 1855. Lithography by C. F. Cheffins; public domain.
    UCLA digitisation via Wikimedia Commons, reduced for display.
```

Snow's published map marks recorded cholera deaths with small bars beside buildings and locates water pumps. It makes a disturbing concentration legible without turning the dead into an abstract regional wash of colour.

It is a historical document, not a live infection map. Its symbols do not record every exposure, recovery or movement, and the published presentation should not be confused with a complete record of the investigation's sequence.

Compare it with the modern street context. The distance between the two is useful: one is an argument assembled from nineteenth-century evidence, the other a present-day orientation layer. Neither should silently impersonate the other.

## Make the question visible.

```map
id: ask-a-better-question
eyebrow: What remains
date: Looking back
basemap: quiet
mapNote: Stable study frame / interpretation, not simulated disease spread
layers: [district, pump, comparisons, board]
center: [-0.1367, 51.5134]
zoom: 17
fit: [[-0.143, 51.5092], [-0.1305, 51.5175]]
```

Nothing has travelled along a heroic route here. The map has held a neighbourhood steady while evidence, comparisons and decisions changed.

The original pump no longer survives at the site; the memorial seen today is a later replica. The nearby John Snow pub also belongs to the subsequent history of commemoration, not an unchanged street scene from 1854.

What endures is a method of questioning. Where do people obtain water? Who shares the apparent risk but not the illness? What lies beneath the pavement? A compelling geographical story need not invent a time-lapse of infections. Sometimes its most important achievement is making a better question possible.
