---
version: 1
title: A world of questions
subtitle: Charles Darwin / The Beagle voyage
credit: An original retelling based on Darwin's letters, Darwin Online and the Natural History
  Museum. Routes show selected, approximate sea passages, not reconstructed sailing tracks.
  Offshore waypoints avoid land; port markers identify places, not exact anchorages. Repeated
  surveys, some island calls and Darwin's land excursions are omitted. Pacific lines are split
  at the date line. The satellite mosaic uses 2024 data and the iguana photograph is from 2012;
  neither is a view from 1835.
  Image authors, dates, source links and reuse terms accompany the illustrations.
sources:
  - title: University of Cambridge - The Voyage of the Beagle
    url: https://www.darwinproject.ac.uk/voyage-beagle
  - title: University of Cambridge - Geology of the Beagle voyage
    url: https://www.darwinproject.ac.uk/commentary/geology/geology-beagle-voyage
  - title: Darwin to Henslow, 18 April 1835 - shells and trees in the Andes
    url: https://www.darwinproject.ac.uk/view/letters/DCP-LETT-274
  - title: Darwin to Caroline Darwin, 29 April 1836 - coral islands and homesickness
    url: https://www.darwinproject.ac.uk/view/letters/DCP-LETT-301
  - title: Darwin Online - Field notes on the Galapagos
    url: https://darwin-online.org.uk/EditorialIntroductions/Chancellor_Keynes_Galapagos.html
  - title: Darwin Online - The Beagle itinerary
    url: https://darwin-online.org.uk/content/frameset?itemID=A575&viewtype=text&pageseq=1
  - title: Natural History Museum - Darwin's fossil mammals
    url: https://www.nhm.ac.uk/our-science/services/collections/digital/programme/darwins-fossils.html
  - title: Natural History Museum - Beagle bird collections and John Gould's identifications
    url: https://www.nhm.ac.uk/our-science/services/collections/zoology/birds/skins/hms-beagle.html
  - title: Britannica - Darwin's Beagle voyage
    url: https://www.britannica.com/biography/Charles-Darwin/The-Beagle-voyage
layers:
  - id: atlantic
    name: Outward / schematic sea route
    src: assets/atlantic.geojson
    color: "#a8c6d6"
  - id: homeward
    name: Homeward / schematic sea route
    src: assets/homeward.geojson
    color: "#e7b66c"
    dashed: true
  - id: places
    name: Selected places
    src: assets/places.geojson
    color: "#eee5d6"
  - id: islands
    name: Selected island passages / schematic
    src: assets/islands.geojson
    color: "#a8c6d6"
  - id: island-places
    name: Darwin's four landing islands
    src: assets/island-places.geojson
    color: "#eee5d6"
---

## Not a finished theory.

```map
id: an-unfinished-naturalist
eyebrow: An unexpected invitation
date: 27 December 1831
basemap: satellite
mapNote: Modern satellite mosaic / schematic sea route
layers: [atlantic, places]
location:
  name: Plymouth
  coordinates: [-4.14, 50.37]
center: [-4.2, 50.32]
zoom: 8
fit: [[-7, 48], [-2, 52]]
```

**Charles Darwin was twenty-two** when HMS *Beagle* left Plymouth. He had studied at Cambridge, collected beetles and recently trained in field geology. He had not yet written a theory of evolution, and this was not a voyage commissioned to find one.

His former teacher, the botanist John Stevens Henslow, had helped secure the invitation. Captain Robert FitzRoy needed a gentleman companion for a naval surveying expedition. Darwin gained something rarer: years in which to compare living things, fossils and landscapes across the world.

The voyage was expected to last about two years. It would take almost five. What follows is a selection of its scientific turning points—not every anchorage, and not a navigational chart.

## Begin with the rocks.

```map
id: cape-verde
eyebrow: Learning to read a coastline
date: January 1832
basemap: satellite
mapNote: Plymouth to Cape Verde / whole sea leg
layers: [atlantic, places]
location:
  name: Santiago, Cape Verde
  coordinates: [-23.51, 14.92]
center: [-23.55, 14.98]
zoom: 10
fit: [[-26, 13], [-2, 52]]
```

At Santiago, Darwin found marine shells incorporated into rock above the present sea. A shoreline was not a permanent boundary. Land that now stood dry had once been beneath the water.

He was reading Charles Lyell's *Principles of Geology*, which argued that familiar processes, acting over immense spans of time, could explain great changes in the Earth. Here was a place to test those ideas against a real cliff.

The young collector was becoming an interpreter. Instead of asking only *what is this rock?*, he could ask *what must have happened here?* That question would follow him across an ocean.

## The notebook fills.

```map
id: a-world-to-collect
eyebrow: A forest and a network of people
date: "1832"
basemap: satellite
mapNote: Cape Verde to Brazil / whole sea leg
layers: [atlantic, places]
location:
  name: Bahia, Brazil
  coordinates: [-38.5, -13]
center: [-38.5, -13.1]
zoom: 8.5
fit: [[-40, -15], [-21, 17]]
```

Brazil's tropical forests supplied a different kind of abundance: insects, plants and relationships too numerous to take in at once. Darwin collected, described and wrote home, trying to turn astonishment into usable observations.

Specimen boxes and letters travelled back to Henslow in England. A preserved animal without its locality, or a rock without a description of its surroundings, could lose much of its scientific value. Recording the circumstances mattered as much as filling a box.

This was never knowledge made by one observer alone. Local contacts, guides, sailors and later museum specialists helped make the work possible. Darwin's notebooks were one part of a much larger network.

## Giants in the shore.

```map
id: punta-alta
eyebrow: Extinction becomes tangible
date: September-October 1832
basemap: satellite
mapNote: Fossil locality / sea approach shown offshore
layers: [atlantic, places]
location:
  name: Punta Alta, Argentina
  coordinates: [-62.1, -38.88]
center: [-62.02, -38.96]
zoom: 9.5
fit: [[-64, -41], [-36, -11]]
```

Near Bahía Blanca, Darwin excavated fossil bones from coastal deposits at Punta Alta. Among his finds was part of the skull of **Megatherium**, a giant ground sloth. South America's recent past had contained animals very different in size from those he saw alive.

Other fossil mammals collected during the South American years would later be studied by the anatomist Richard Owen. Their resemblance to living South American forms made a persistent puzzle: why should an extinct fauna and a living one share a geographical family likeness?

A fossil did not announce an evolutionary explanation by itself. But extinction, resemblance and location were now connected questions. The collections would remain important long after the ship had sailed away.

## Years along a continent.

```map
id: south-american-shores
eyebrow: A survey, not a straight crossing
date: 1832-1834
basemap: satellite
mapNote: Selected offshore passages / survey detours omitted
layers: [atlantic, places]
location:
  name: Tierra del Fuego
  coordinates: [-68.3, -54.8]
center: [-69.3, -54.8]
zoom: 5.7
fit: [[-79, -58], [-60, -38]]
```

The *Beagle* did not simply sail from Brazil to the Pacific. FitzRoy's work required repeated surveys, soundings and returns along the South American coast. Darwin often travelled inland while the ship continued its duties.

Those long intervals gave him something a quick visit could not: comparisons between neighbouring environments, between fossils and living animals, and between coastlines and the interior. Time ashore was as important as distance sailed.

The line on this map takes a broad sea corridor south of Cape Horn. It deliberately omits the intricate channels and repeated passages of the survey; it should not be read as the ship's daily track.

![Conrad Martens's painting of HMS Beagle in the mountainous seaways of Tierra del Fuego.](assets/beagle-martens.jpg)

*HMS Beagle in Tierra del Fuego, by [Conrad Martens](https://commons.wikimedia.org/wiki/File:HMS_Beagle_by_Conrad_Martens.jpg), a voyage-era painting. Public domain.*

## The coast moves.

```map
id: a-moving-coast
eyebrow: Change in a human lifetime
date: February-March 1835
basemap: satellite
mapNote: Cape Horn to Concepcion / whole sea leg
layers: [atlantic, places]
location:
  name: Concepcion, Chile
  coordinates: [-73.05, -36.83]
center: [-73.12, -36.76]
zoom: 9
fit: [[-80, -58], [-70, -34]]
```

Darwin felt the earthquake of **20 February 1835 near Valdivia**. Farther north, he subsequently examined the devastation around Concepción and evidence that parts of the coast had been lifted relative to the sea.

Shells above the waterline were no longer only clues to an unimaginably remote past. An earthquake could move the boundary between land and ocean during a person's lifetime. Repeated over much longer periods, such movements could help explain elevated marine deposits.

The event linked the small and the immense: a sudden disturbance beneath his feet, and the long geological history of an entire continent.

## A sea in the mountains.

```map
id: mountains-and-seashells
eyebrow: Reading the Andes
date: March-April 1835
basemap: satellite
mapNote: Darwin travelled inland / no overland route drawn
layers: [atlantic, places]
location:
  name: The central Andes
  coordinates: [-70, -32.8]
center: [-70.1, -32.8]
zoom: 8
fit: [[-74, -35], [-68, -31]]
stat:
  value: "12,000+ ft"
  label: Marine shells above sea level
  detail: Reported by Darwin to Henslow on 18 April 1835; approximately 3,660 metres.
```

Crossing the Andes, Darwin examined marine shells at heights that seemed to demand a rewritten history of the landscape. In his April letter to Henslow, he reported shells above **12,000 feet** and silicified trees high in the mountains.

The sea had not climbed to the summits. Deposits formed in earlier environments had been raised and transformed as the land changed. The earthquake coast and the mountain rocks belonged to the same broad geological problem.

His letter also mentioned red snow and live-bearing lizards. The future author of *On the Origin of Species* was still looking in many directions at once. Geology, botany and zoology had not separated themselves into neat narrative chapters.

## A little world of differences.

```map
id: galapagos
eyebrow: Five weeks, four landing islands
date: 15 September-20 October 1835
basemap: satellite
mapNote: Modern satellite mosaic / selected island passages
layers: [islands, island-places]
location:
  name: The Galapagos Islands
  coordinates: [-90.65, -0.55]
center: [-90.65, -0.55]
zoom: 8
fit: [[-92, -1.7], [-89.1, 0.7]]
stat:
  value: "4 islands"
  label: Darwin's Galapagos landings
  detail: San Cristobal, Floreana, Isabela and Santiago; about 19 days ashore in total.
```

The *Beagle* reached the Galápagos in September 1835. Darwin landed on four islands during the five-week visit, spending about nineteen days ashore. His immediate work included volcanic geology, plant collecting and observations of birds and reptiles.

The names in his notebooks differ from many names on a modern map: **Chatham is San Cristóbal; Charles is Floreana; Albemarle is Isabela; James is Santiago**. Keeping the islands distinct is essential to understanding what the collections later revealed.

This was not the instant invention of natural selection. It was a gathering of evidence whose significance would emerge through comparison, mistakes, specialist identifications and years of further thought.

## A continent, carried to islands.

```map
id: san-cristobal
eyebrow: Chatham in Darwin's notebook
date: 16 September 1835
basemap: satellite
mapNote: San Cristobal / first landing near the modern harbour
layers: [islands, island-places]
location:
  name: San Cristobal
  coordinates: [-89.61, -0.9]
center: [-89.59, -0.9]
zoom: 10
fit: [[-89.75, -1.1], [-89.1, -0.55]]
```

Darwin first landed on San Cristóbal near what is now Puerto Baquerizo Moreno. Lava, craters, sparse vegetation and unusual animals made the island a place to investigate, not an already-solved lesson in evolution.

A mockingbird reminded him of birds he had seen in South America. That resemblance mattered: these were remote oceanic islands, yet their inhabitants were not a random sample of the world's life. They carried affinities with the nearest continent.

He also collected flowering plants. Were the same geographical relationships present in botany? The question would eventually require other researchers, including Joseph Dalton Hooker, to examine what Darwin had brought home.

## A difference worth labelling.

```map
id: floreana
eyebrow: Charles in the notebook
date: September 1835
basemap: satellite
mapNote: San Cristobal to Floreana / whole sea leg
layers: [islands, island-places]
location:
  name: Floreana
  coordinates: [-90.49, -1.28]
center: [-90.45, -1.3]
zoom: 9.5
fit: [[-90.75, -1.6], [-89.35, -0.65]]
```

On Floreana, Darwin noticed that a mockingbird differed from the one collected on San Cristóbal. As the visit continued, he paid particular attention to recording which island his mockingbird specimens came from.

The resident Nicholas Lawson also told him that tortoises could be recognised by their island of origin from differences in their shells. This was local knowledge reported to Darwin, not an experiment he had independently completed.

Small distinctions between nearby islands would become more revealing than simply finding an unusual animal. *Where exactly did this specimen come from?* was becoming a powerful scientific question.

## Reptiles beside a volcano.

```map
id: isabela
eyebrow: Albemarle in the notebook
date: 1 October 1835
basemap: satellite
mapNote: Floreana to Isabela / whole sea leg
layers: [islands, island-places]
location:
  name: Tagus Cove, Isabela
  coordinates: [-91.37, -0.27]
center: [-91.37, -0.27]
zoom: 9
fit: [[-91.9, -1.6], [-90.2, 0.1]]
```

At Tagus Cove on Isabela, Darwin's attention remained divided between volcanic landscapes and living things. The ship had been working through the waters between Isabela and Fernandina; close to shore, the scale of the islands becomes much easier to appreciate.

The archipelago's iguanas presented striking contrasts. Marine iguanas feed on algae in the sea, while land iguanas feed on terrestrial vegetation. These were not creatures of a generic tropical paradise, but animals making a living in particular environments.

Darwin's observations of reptiles, birds and plants would be compared together. No single beak, shell or feeding habit supplied the whole explanation.

![A dark marine iguana on Isabela, showing its spiny crest, scaled skin and strong claws.](assets/marine-iguana.jpg)

*Modern photograph on Isabela, 25 March 2012. [Charles J. Sharp](https://commons.wikimedia.org/wiki/File:Gal%C3%A1pagos_marine_iguana.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); reproduced without changes. This is not a photograph of Darwin's visit or a specimen he collected.*

## Nine days to look closely.

```map
id: santiago
eyebrow: James in the notebook
date: October 1835
basemap: satellite
mapNote: Around northern Isabela to Santiago / whole sea leg
layers: [islands, island-places]
location:
  name: James Bay, Santiago
  coordinates: [-90.82, -0.24]
center: [-90.8, -0.24]
zoom: 9
fit: [[-91.9, -0.6], [-90.2, 0.75]]
```

On Santiago, Darwin spent nine days ashore with a small party that included his assistant **Syms Covington**, the surgeon **Benjamin Bynoe** and **Harry Fuller**. Meanwhile, the *Beagle* continued its work elsewhere in the archipelago.

This was time for sustained observation: collecting birds and plants, watching iguanas and examining tortoises' food, movements and visits to water. A naturalist needed patient notes about ordinary behaviour as well as remarkable specimens.

The plants collected on all four landing islands would later help reveal relationships with South America and differences within the archipelago. The scientific story extended well beyond the birds that became its most familiar symbol.

## The finches came into focus later.

```map
id: finches
eyebrow: A look ahead to the museum
date: Collected 1835 / reinterpreted 1837
basemap: satellite
mapNote: Santiago / the island labels mattered
layers: [islands, island-places]
location:
  name: Santiago and its island neighbours
  coordinates: [-90.76, -0.28]
center: [-90.76, -0.28]
zoom: 10
fit: [[-91, -0.6], [-90.4, 0.15]]
```

The familiar finch story needs a correction. Darwin did not recognise all the birds now called Darwin's finches as one closely related group while he was on the islands. He initially placed some in different bird families.

**John Gould's examination in England in 1837** brought that relationship into focus. Darwin had not consistently recorded the island origins of his finch specimens, limiting the comparisons he could make. The mockingbirds, with their better locality records and noticed differences, were especially important to his early thinking.

The illustration below was published in 1845, after the voyage. It makes the range of beak forms easy to compare—but it should not be mistaken for a diagram Darwin carried around the islands in 1835.

![Four finch heads with contrasting deep, medium, short and slender beaks in a nineteenth-century scientific illustration.](assets/finches-gould.jpg)

*Finches illustrated by [John Gould](https://commons.wikimedia.org/wiki/File:Darwin%27s_finches_by_Gould.jpg), reproduced in Darwin's 1845 Journal of Researches. Public domain.*

## The islands are not the end.

```map
id: across-the-pacific
eyebrow: Back to the voyage
date: November-December 1835
basemap: satellite
mapNote: Pacific crossing / split at the date line
layers: [homeward, places]
location:
  name: Tahiti
  coordinates: [-149.57, -17.53]
center: [-149.55, -17.65]
zoom: 8
fit: [[-153, -22], [-88, 3]]
```

Leaving the Galápagos, the *Beagle* crossed the Pacific to Tahiti and then New Zealand. The island group that would loom so large in Darwin's later reputation was one stop in a much longer education.

Coral reefs offered another problem linking living organisms with geological change. Why did some reefs fringe islands while others enclosed broad lagoons? Could very different-looking formations belong to stages of one process?

The map has moved thousands of kilometres, but a familiar question remains: how can small processes, given enough time, produce landscapes that seem to require extraordinary explanations?

## Another southern shore.

```map
id: australia
eyebrow: Across the date line
date: January-March 1836
basemap: satellite
mapNote: Tahiti to Australia / whole sea leg
layers: [homeward, places]
location:
  name: Sydney
  coordinates: [151.21, -33.87]
center: [151.24, -33.87]
zoom: 9
fit: [[112, -47], [-147, -15]]
```

Australia brought calls at Sydney, Hobart and King George Sound, near present-day Albany. The sea route had to negotiate headlands, Tasmania and the southwestern corner of the continent; a straight line between the ports would hide that geography.

Darwin kept comparing what he saw with earlier places. The voyage was supplying patterns at more than one scale: differences between neighbouring islands, but also differences between whole regions of the world.

By April he would describe the crew's intense homesickness in a letter to his sister Caroline. Scientific curiosity and exhaustion travelled together. There were still reefs, islands and another ocean between the ship and England.

## An island can disappear, a reef remain.

```map
id: keeling
eyebrow: A living structure, a geological argument
date: April 1836
basemap: satellite
mapNote: Southwestern Australia to Cocos / whole sea leg
layers: [homeward, places]
location:
  name: Cocos (Keeling) Islands
  coordinates: [96.85, -12.15]
center: [96.84, -12.15]
zoom: 11
fit: [[94, -38], [120, -9]]
```

At the Cocos (Keeling) Islands, Darwin finally examined a coral atoll at close quarters. The low ring of land around a lagoon looked nothing like the towering Andes, yet he connected both landscapes to movements of the Earth's crust.

His explanation began with a reef beside a tropical island. If the island gradually subsided while corals kept growing upward near the sea surface, a lagoon could widen between reef and shore. Eventually the central island could vanish beneath the water, leaving a ring-shaped reef.

This was not a theory invented on arrival. Writing from Mauritius on 29 April, Darwin said coral formation had occupied him for the previous six months. The visit tested and developed an argument already taking shape; his book on coral reefs followed in 1842.

## Home is still an ocean away.

```map
id: rounding-africa
eyebrow: The long return
date: May-June 1836
basemap: satellite
mapNote: Across the Indian Ocean / whole sea leg
layers: [homeward, places]
location:
  name: Cape Town
  coordinates: [18.42, -33.92]
center: [18.35, -33.98]
zoom: 8.5
fit: [[15, -39], [100, -9]]
```

After Mauritius, the *Beagle* rounded southern Africa and called at the Cape. Later stops included St Helena, Ascension and Brazil before the ship turned towards the Azores and England.

The return to Brazil was not simply a traveller's whim. FitzRoy's surveying and longitude work helped determine the itinerary. Even the homeward passage remained part of a working naval expedition.

At sea, Darwin sorted collections and rewrote geological notes. Explaining an observation clearly was proving harder than describing it. The fieldwork was ending; the long task of turning it into arguments had already begun.

## Home with a different world.

```map
id: back-with-questions
eyebrow: A beginning disguised as an ending
date: 2 October 1836
basemap: satellite
mapNote: The Atlantic return / whole sea leg
layers: [atlantic, homeward, places]
location:
  name: Falmouth
  coordinates: [-5.07, 50.15]
center: [-5.05, 50.12]
zoom: 9
fit: [[-41, -37], [21, 52]]
```

The *Beagle* reached Falmouth almost five years after leaving Plymouth. What came ashore was not a finished theory, but notebooks, specimens and a changed sense of what needed explaining.

Gould's bird identifications, Owen's fossil studies and later botanical work by Hooker would all help develop the evidence. Darwin began his private notebooks on species change in 1837. **On the Origin of Species appeared in 1859**, more than two decades after the voyage.

The enduring discovery was not that one extraordinary place held every answer. It was that rocks, extinct mammals, living birds, island plants and coral reefs could be investigated as parts of a world with a history.

![George Richmond's portrait of Charles Darwin as a young adult, seated in a dark coat.](assets/darwin-richmond.jpg)

*Darwin aged 31 in 1840—four years after the return. Portrait by [George Richmond](https://commons.wikimedia.org/wiki/File:Charles-Darwin-31.jpg). Public domain.*
