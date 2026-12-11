---
version: 1
title: Three weeks in July
subtitle: The 2025 Tour de France / Every stage, every jersey
credit: An independent, original account of the 2025 men's Tour de France, not affiliated with or
  endorsed by the organiser. Results and classification leaders are historical facts, checked
  against Cyclingstage's stage reports and the linked classification tables. Geometry is converted
  from Cyclingstage's publicly downloadable GPX courses; these are published road routes, not
  riders' GPS recordings, and some pre-date final local diversions. Stage 19 instead uses cyclopwr's
  revised community trace from VisuGPX, trimmed at its marked race start to exclude the neutralised
  approach. Distances shown are reported race distances, not measurements of these lines. Transfers
  and rest days are not drawn as racing. Routes are for historical illustration, not navigation;
  source publishers retain their applicable rights, and public download availability does not grant
  an open-data licence. Modern background imagery is a 2024 satellite composite, not a view of race
  conditions. Three actual 2025 race photographs have individual source and Creative Commons credits
  beside them.
sources:
  - title: Cyclingstage - 2025 route, stages and reported distances
    url: https://www.cyclingstage.com/tour-de-france-2025-route/
  - title: Cyclingstage - stage reports, winners and final standings
    url: https://www.cyclingstage.com/tour-de-france-2025-results/
  - title: Cyclingstage - downloadable 2025 GPX course coordinates
    url: https://www.cyclingstage.com/tour-de-france-2025-gpx/
  - title: 2025 Tour de France - classification leadership by stage and final rankings
    url: https://en.wikipedia.org/wiki/2025_Tour_de_France#Classification_leadership
  - title: Tour de France - official opening-stage report
    url: https://www.letour.fr/en/news/2025/stage-1/philipsen-a-tenth-and-a-a-first/1325317
  - title: Cyclingstage - revised stage 19, with the cancelled climbs removed
    url: https://www.cyclingstage.com/tour-de-france-2025-route/stage-19-tdf-2025/
  - title: cyclopwr / VisuGPX - community courses including revised stage 19
    url: https://www.visugpx.com/mRD0shgw6d
layers:
  - id: tour
    name: All 21 stages / published courses
    src: assets/tour.geojson
    color: "#f2ce5a"
    strokeWidth: 2.5
  - id: context
    name: Other stages / route context
    src: assets/tour.geojson
    color: "#71868e"
    strokeWidth: 1.2
  - id: stage-01
    name: Stage 1 / published course
    src: assets/stage-01.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-02
    name: Stage 2 / published course
    src: assets/stage-02.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-03
    name: Stage 3 / published course
    src: assets/stage-03.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-04
    name: Stage 4 / published course
    src: assets/stage-04.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-05
    name: Stage 5 / published course
    src: assets/stage-05.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-06
    name: Stage 6 / published course
    src: assets/stage-06.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-07
    name: Stage 7 / published course
    src: assets/stage-07.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-08
    name: Stage 8 / published course
    src: assets/stage-08.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-09
    name: Stage 9 / published course
    src: assets/stage-09.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-10
    name: Stage 10 / published course
    src: assets/stage-10.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-11
    name: Stage 11 / published course
    src: assets/stage-11.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-12
    name: Stage 12 / published course
    src: assets/stage-12.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-13
    name: Stage 13 / published course
    src: assets/stage-13.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-14
    name: Stage 14 / published course
    src: assets/stage-14.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-15
    name: Stage 15 / published course
    src: assets/stage-15.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-16
    name: Stage 16 / published course
    src: assets/stage-16.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-17
    name: Stage 17 / published course
    src: assets/stage-17.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-18
    name: Stage 18 / published course
    src: assets/stage-18.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-19
    name: Stage 19 / revised course
    src: assets/stage-19.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-20
    name: Stage 20 / published course
    src: assets/stage-20.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
  - id: stage-21
    name: Stage 21 / published course
    src: assets/stage-21.geojson
    color: "#f2ce5a"
    strokeWidth: 3.5
---

## A race with more than one finish.

```map
id: the-whole-tour
eyebrow: One country / many contests
date: 5-27 July 2025
center: [ 2.1, 46.9 ]
zoom: 7
fit: [ [ -3.1, 42.7 ], [ 6.9, 51.1 ] ]
basemap: satellite
mapNote: 2025 published courses / revised stage 19 / modern imagery
layers: [ tour ]
location:
  name: Lille / Grand Départ
  coordinates: [ 3.05051, 50.63617 ]
stat:
  value: 21 stages
  label: The 112th Tour de France
  detail: Three weeks of racing / two rest days / four jersey classifications
```

**A Tour de France is not one long race with one kind of winner.** It is a journey across landscapes that reward different abilities: crosswinds in the north, short climbs in Brittany, sustained passes in the Pyrenees and Alps, and even cobbles in Paris.

This is the men's 2025 race, from Lille on 5 July to Paris on 27 July. Follow every stage in order. Gold picks out the current course; grey-blue lines keep the rest of the Tour in the background. Gaps between stages are transfers, not missing kilometres of racing.

Four cumulative competitions run alongside the daily finish:

- **Yellow / overall:** the lowest accumulated race time.
- **Green / points:** the highest points total from eligible finishes and intermediate sprints.
- **Polka dots / mountains:** the highest points total on designated climbs.
- **White / young rider:** the best overall time among eligible young riders.

Each stage below names its winner and the **classification leaders after that stage**. These are not always the riders actually wearing every jersey: when one rider leads several competitions, another may wear a lower-priority jersey on their behalf. Team standings and the daily combativity award are listed separately. The final chapter gives the outright winners.

The lines follow published road courses, not straight connections between towns. They are not rider GPS recordings and can differ from last-minute diversions. Stage 19's revised course is identified explicitly. Background satellite imagery is modern; the credited race photographs really are from July 2025.

## The wind writes first.

```map
id: stage-01
eyebrow: Stage 1 / flat stage
date: 5 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 2.75314, 50.60698 ]
zoom: 14
fit: [ [ 2.45577, 50.39062 ], [ 3.05051, 50.82334 ] ]
layers: [ context, stage-01 ]
location:
  name: Lille
  coordinates: [ 3.05051, 50.63617 ]
stat:
  value: Jasper Philipsen
  label: Stage 1 winner
  detail: 184.9 km / flat stage
```

**Lille to Lille / 184.9 km**

The opening loop heads west from Lille, turns through the hills of French Flanders, then returns to the city. This is not a mountain stage, but open roads can be selective in another way: a crosswind makes shelter scarce. Riding safely in the bunch becomes a fight for position along the diagonal lines called echelons.

Visma-Lease a Bike helped split the field in the closing kilometres. Remco Evenepoel and Primož Roglič were among the contenders who lost 39 seconds before the Tour had reached a serious climb. At the front, Jasper Philipsen finished off Alpecin-Deceuninck's lead-out to win in Lille. His reward was more than a sprint victory: he became the race's first yellow jersey.

**Stage winner: Jasper Philipsen.**

### After stage 1

- **Yellow / overall:** Jasper Philipsen.
- **Green / points:** Jasper Philipsen.
- **Polka dots / mountains:** Benjamin Thomas.
- **White / young rider:** Biniam Girmay.
- **Team classification:** Tudor Pro Cycling Team.
- **Daily combativity:** Mattéo Vercher.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-1-results-tdf-2025/)

## A coast with a sting.

```map
id: stage-02
eyebrow: Stage 2 / hilly stage
date: 6 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 2.33179, 50.50642 ]
zoom: 14
fit: [ [ 1.5891, 50.28505 ], [ 3.07448, 50.72778 ] ]
layers: [ context, stage-02 ]
location:
  name: Boulogne-sur-Mer
  coordinates: [ 1.61563, 50.72739 ]
stat:
  value: Mathieu van der Poel
  label: Stage 2 winner
  detail: 209.1 km / hilly stage
```

**Lauwin-Planque to Boulogne-sur-Mer / 209.1 km**

From the mining country around Lauwin-Planque, the race works west towards the Channel. Near Boulogne-sur-Mer, the route becomes a succession of short, steep efforts rather than a straightforward coastal run. These hills are too brief to resemble the Alps, but sharp enough to take the fastest pure sprinters out of contention.

Mathieu van der Poel survived that selection and beat Tadej Pogačar and Jonas Vingegaard in the uphill finish. Yellow passed between Alpecin-Deceuninck teammates: Philipsen had won the opening sprint, Van der Poel the second day's punchier contest. The overall favourites were already racing for seconds on terrain that a small-scale map might make look insignificant.

**Stage winner: Mathieu van der Poel.**

### After stage 2

- **Yellow / overall:** Mathieu van der Poel.
- **Green / points:** Jasper Philipsen.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Kévin Vauquelin.
- **Team classification:** Groupama–FDJ.
- **Daily combativity:** Bruno Armirail.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-2-results-tdf-2025/)

## The price of a sprint.

```map
id: stage-03
eyebrow: Stage 3 / flat stage
date: 7 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 2.95879, 50.7099 ]
zoom: 14
fit: [ [ 2.37436, 50.38577 ], [ 3.54323, 51.03403 ] ]
layers: [ context, stage-03 ]
location:
  name: Dunkirk
  coordinates: [ 2.38538, 51.03403 ]
stat:
  value: Tim Merlier
  label: Stage 3 winner
  detail: 178.3 km / flat stage
```

**Valenciennes to Dunkirk / 178.3 km**

The course turns back through northern France towards Dunkirk, crossing familiar cycling country without turning the day into a cobbled classic. Around Cassel, an isolated hill rises out of the plain. One mountain point there was enough to matter to the polka-dot competition, even on a day largely built for sprinters.

Philipsen's Tour ended in a crash at the intermediate sprint. The rider who had opened the race in yellow could not continue. Tim Merlier then beat Jonathan Milan in a close finish in Dunkirk. Milan did not win the stage, but took the lead in the points classification: a useful reminder that a stage result and a jersey competition are different races.

**Stage winner: Tim Merlier.**

### After stage 3

- **Yellow / overall:** Mathieu van der Poel.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tim Wellens.
- **White / young rider:** Kévin Vauquelin.
- **Team classification:** Groupama–FDJ.
- **Daily combativity:** Not awarded.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-3-results-tdf-2025/)

![The 2025 Tour peloton approaches Isbergues on stage 3, with roadside spectators watching.](assets/peloton-isbergues.jpg)

The peloton near Isbergues on 7 July 2025. Photograph by Felouch Kotek, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Peloton_1km_avant_le_sprint_d%27Isbergues_KM117_TDF_2025_3e_%C3%A9tape.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Resized by Wikimedia Commons.

## Rouen is not a flat finish.

```map
id: stage-04
eyebrow: Stage 4 / hilly stage
date: 8 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 1.66935, 49.54608 ]
zoom: 14
fit: [ [ 1.09212, 49.24586 ], [ 2.24659, 49.8463 ] ]
layers: [ context, stage-04 ]
location:
  name: Rouen
  coordinates: [ 1.10579, 49.44653 ]
stat:
  value: Tadej Pogačar
  label: Stage 4 winner
  detail: 174.2 km / hilly stage
```

**Amiens to Rouen / 174.2 km**

Leaving Amiens, the route crosses into Normandy and approaches Rouen through the folds of the Seine valley. River country does not mean level country. The late climbs force repeated accelerations, and the Rampe Saint-Hilaire gives the strongest riders an opportunity to turn a rolling stage into a general-classification test.

Pogačar attacked, Vingegaard followed, and a small group eventually formed for the finish. Pogačar won ahead of Van der Poel and Vingegaard, but did not yet take yellow. Van der Poel retained the overall lead with the same cumulative time as the Slovenian. After four days, the leaderboard was being decided by margins smaller than the landscape suggested.

**Stage winner: Tadej Pogačar.**

### After stage 4

- **Yellow / overall:** Mathieu van der Poel.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Kévin Vauquelin.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Lenny Martinez.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-4-results-tdf-2025/)

## Thirty-three kilometres alone.

```map
id: stage-05
eyebrow: Stage 5 / individual time trial
date: 9 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ -0.41806, 49.22311 ]
zoom: 14
fit: [ [ -0.47868, 49.17769 ], [ -0.35744, 49.26853 ] ]
layers: [ context, stage-05 ]
location:
  name: Caen
  coordinates: [ -0.36017, 49.17769 ]
stat:
  value: Remco Evenepoel
  label: Stage 5 winner
  detail: 33 km / individual time trial
```

**Caen to Caen / 33 km**

The Caen time trial is a compact loop through Normandy, with none of the shelter, bargaining or team lead-outs of a road stage. Riders start separately. Aerodynamics, pacing and the ability to sustain power matter more than being first into the slipstream of the right wheel.

Remco Evenepoel won by sixteen seconds over Pogačar. The Belgian's stage victory moved him up the overall standings, but it was Pogačar who displaced Van der Poel in yellow. Vingegaard lost more than a minute to Evenepoel. The same roads produced two distinct headlines: the fastest rider on the day, and the rider with the lowest total time since Lille.

**Stage winner: Remco Evenepoel.**

### After stage 5

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Tadej Pogačar.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Not awarded.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-5-results-tdf-2025/)

## Normandy refuses to lie flat.

```map
id: stage-06
eyebrow: Stage 6 / hilly stage
date: 10 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ -0.73777, 48.91943 ]
zoom: 14
fit: [ [ -1.07463, 48.59936 ], [ -0.40091, 49.23949 ] ]
layers: [ context, stage-06 ]
location:
  name: Vire Normandie
  coordinates: [ -0.87394, 48.84205 ]
stat:
  value: Ben Healy
  label: Stage 6 winner
  detail: 201.5 km / hilly stage
```

**Bayeux to Vire Normandie / 201.5 km**

Bayeux and Vire are not far apart in a straight line. The course between them is anything but direct, folding south through the repeated rises of the Normandy countryside. The map's long detour explains the day's character: many opportunities to attack, and very little terrain on which a tired rider can recover completely.

Ben Healy escaped from the breakaway with 42 kilometres still to ride and stayed clear for his first Tour stage victory. Behind him, Van der Poel limited his losses well enough to reclaim yellow by just one second over Pogačar. Healy won the day by minutes; the overall lead changed by the smallest possible whole-second margin.

**Stage winner: Ben Healy.**

### After stage 6

- **Yellow / overall:** Mathieu van der Poel.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tim Wellens.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Ben Healy.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-6-results-tdf-2025/)

## A wall in Brittany.

```map
id: stage-07
eyebrow: Stage 7 / hilly stage
date: 11 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ -2.45505, 48.4231 ]
zoom: 14
fit: [ [ -3.01496, 48.1998 ], [ -1.89514, 48.64639 ] ]
layers: [ context, stage-07 ]
location:
  name: Mûr-de-Bretagne
  coordinates: [ -2.99825, 48.22814 ]
stat:
  value: Tadej Pogačar
  label: Stage 7 winner
  detail: 197 km / hilly stage
```

**Saint-Malo to Guerlédan (Mûr-de-Bretagne) / 197 km**

From Saint-Malo, the stage follows a broad arc through Brittany before returning to the demanding finish at Mûr-de-Bretagne. The decisive hill is short compared with the mountain passes to come. Its importance lies in its steepness, its position at the end of the stage, and the fact that the riders must face it more than once.

Pogačar proved strongest in the final selection, beating Vingegaard while Oscar Onley finished just behind. The stage victory brought the yellow jersey back to Pogačar. After Van der Poel's one-second escape the previous evening, the overall race had swung again. Brittany had supplied a mountain-style confrontation without a high mountain.

**Stage winner: Tadej Pogačar.**

### After stage 7

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Tadej Pogačar.
- **Polka dots / mountains:** Tim Wellens.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Ewen Costiou.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-7-results-tdf-2025/)

## The patient work behind a sprint.

```map
id: stage-08
eyebrow: Stage 8 / flat stage
date: 12 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ -1.45009, 48.04223 ]
zoom: 14
fit: [ [ -2.1418, 47.84152 ], [ -0.75837, 48.24294 ] ]
layers: [ context, stage-08 ]
location:
  name: Laval
  coordinates: [ -0.79422, 48.08234 ]
stat:
  value: Jonathan Milan
  label: Stage 8 winner
  detail: 171.4 km / flat stage
```

**Saint-Méen-le-Grand to Laval / 171.4 km**

The road from Saint-Méen-le-Grand to Laval carries the Tour eastwards out of Brittany. Its gentler profile offers the sprint teams a chance to control the finish. That does not make the day effortless: a bunch sprint depends on hours of collective work, keeping an escape within reach and delivering a fast rider to the right place at the right moment.

Jonathan Milan completed that work with victory ahead of Wout van Aert and Kaden Groves. It was his first Tour stage win and it returned him to the top of the points classification. Mathieu Burgaudeau and Mattéo Vercher shared the day's combativity award, recognising the riders who had animated a stage otherwise directed towards a sprint.

**Stage winner: Jonathan Milan.**

### After stage 8

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tim Wellens.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Mathieu Burgaudeau & Mattéo Vercher.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-8-results-tdf-2025/)

## Eight hundred metres short.

```map
id: stage-09
eyebrow: Stage 9 / flat stage
date: 13 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 1.0096, 46.95759 ]
zoom: 14
fit: [ [ 0.29992, 46.78618 ], [ 1.71928, 47.129 ] ]
layers: [ context, stage-09 ]
location:
  name: Châteauroux
  coordinates: [ 1.71928, 46.8019 ]
stat:
  value: Tim Merlier
  label: Stage 9 winner
  detail: 174.1 km / flat stage
```

**Chinon to Châteauroux / 174.1 km**

The route crosses the Loire country from Chinon towards Châteauroux. Broad, comparatively forgiving roads point towards another sprint, but an expected outcome is not a guaranteed one. A small break can make the teams behind spend the whole day calculating how much freedom is too much.

Van der Poel and teammate Jonas Rickaert turned that calculation into a genuine contest. After their long escape, Van der Poel went on alone and survived until just 800 metres from the line. Tim Merlier won the sprint that followed. The result book records another victory for a sprinter; the journey to that result was a chase that almost ran out of road.

**Stage winner: Tim Merlier.**

### After stage 9

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tim Wellens.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Jonas Rickaert.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-9-results-tdf-2025/)

## Volcanic country changes the race.

```map
id: stage-10
eyebrow: Stage 10 / mountain stage
date: 14 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 2.96819, 45.73746 ]
zoom: 14
fit: [ [ 2.80446, 45.54022 ], [ 3.13191, 45.9347 ] ]
layers: [ context, stage-10 ]
location:
  name: Le Mont-Dore
  coordinates: [ 2.81551, 45.54207 ]
stat:
  value: Simon Yates
  label: Stage 10 winner
  detail: 165.3 km / mountain stage
```

**Ennezat to Mont-Dore (Puy de Sancy) / 165.3 km**

On Bastille Day, the Tour enters the volcanic uplands of the Massif Central. The course repeatedly changes direction and elevation before the finish above Le Mont-Dore. This is a different spatial rhythm from the northern plains: climbs arrive in succession, and the accumulated work matters as much as any single summit.

Simon Yates attacked on the final ascent and held off Thymen Arensman to win. Ben Healy finished third and gained enough time to take both the overall and young-rider classification leads. Pogačar surrendered yellow before the first rest day. The race now had an Irish leader, and its first mountain-stage winner was not the rider wearing yellow.

**Stage winner: Simon Yates.**

### After stage 10

- **Yellow / overall:** Ben Healy.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Lenny Martinez.
- **White / young rider:** Ben Healy.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Ben Healy.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-10-results-tdf-2025/)

## A loop that will not settle.

```map
id: stage-11
eyebrow: Stage 11 / flat stage
date: 16 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 1.47951, 43.64391 ]
zoom: 14
fit: [ [ 1.28467, 43.44757 ], [ 1.67434, 43.84025 ] ]
layers: [ context, stage-11 ]
location:
  name: Toulouse
  coordinates: [ 1.4338, 43.61013 ]
stat:
  value: Jonas Abrahamsen
  label: Stage 11 winner
  detail: 156.8 km / flat stage
```

**Toulouse to Toulouse / 156.8 km**

After the rest day and transfer south, Toulouse hosts a stage that leaves the city, explores the surrounding hills and comes back again. A loop on the map is not necessarily a controlled circuit race. Its changing roads give a breakaway room to build a race of its own while the main contenders watch one another behind.

Jonas Abrahamsen and Mauro Schmid were among the first attackers and remained together for the deciding sprint. Abrahamsen won, with a charging Van der Poel arriving only seconds too late. It was a landmark first Tour stage victory for Uno-X Mobility. Healy retained yellow: the stage's protagonists and the overall leaders had spent the same afternoon fighting very different battles.

**Stage winner: Jonas Abrahamsen.**

### After stage 11

- **Yellow / overall:** Ben Healy.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Lenny Martinez.
- **White / young rider:** Ben Healy.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Jonas Abrahamsen.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-11-results-tdf-2025/)

## Hautacam redraws the hierarchy.

```map
id: stage-12
eyebrow: Stage 12 / mountain stage
date: 17 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 0.14301, 43.27679 ]
zoom: 14
fit: [ [ -0.28738, 42.9397 ], [ 0.5734, 43.61389 ] ]
layers: [ context, stage-12 ]
location:
  name: Hautacam
  coordinates: [ -0.00985, 42.97451 ]
stat:
  value: Tadej Pogačar
  label: Stage 12 winner
  detail: 180.6 km / mountain stage
```

**Auch to Hautacam / 180.6 km**

From Auch, the race travels south into the Pyrenees. The approach gives way to the Col du Soulor, the Col des Bordères and the final climb to Hautacam. Now the route does not merely pass through difficult terrain: it finishes high above the valleys, removing the chance to recover lost time on a descent to the line.

Pogačar attacked early on the final ascent. Vingegaard initially kept the gap under control, but could not prevent it growing beyond a minute. Pogačar took the stage and recovered yellow from Healy. The Tour's balance shifted from the opportunities of breakaways and bonus seconds to the more unforgiving arithmetic of sustained climbing.

**Stage winner: Tadej Pogačar.**

### After stage 12

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Bruno Armirail.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-12-results-tdf-2025/)

## The shortest road is not the easiest.

```map
id: stage-13
eyebrow: Stage 13 / mountain time trial
date: 18 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 0.42364, 42.80942 ]
zoom: 14
fit: [ [ 0.40835, 42.79478 ], [ 0.43893, 42.82406 ] ]
layers: [ context, stage-13 ]
location:
  name: Peyragudes
  coordinates: [ 0.43893, 42.79662 ]
stat:
  value: Tadej Pogačar
  label: Stage 13 winner
  detail: 10.9 km / mountain time trial
```

**Loudenvielle to Peyragudes / 10.9 km**

Just 10.9 kilometres separate the start in Loudenvielle from the finish at the Peyragudes altiport. The road climbs out of the valley towards a runway on a mountainside. On a country-wide map, this stage almost disappears; close up, its bends and final steep approach reveal why distance alone says so little about difficulty.

Pogačar won the mountain time trial, thirty-six seconds ahead of Vingegaard. Evenepoel, winner of the flatter Caen time trial, lost more than two minutes to the Slovenian but retained third place overall and the young-rider lead. Two individual time trials had asked very different questions of the same riders.

**Stage winner: Tadej Pogačar.**

### After stage 13

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Remco Evenepoel.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Not awarded.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-13-results-tdf-2025/)

## One mountain after another.

```map
id: stage-14
eyebrow: Stage 14 / mountain stage
date: 19 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 0.12786, 43.01548 ]
zoom: 14
fit: [ [ -0.35485, 42.74311 ], [ 0.61057, 43.28784 ] ]
layers: [ context, stage-14 ]
location:
  name: Superbagnères
  coordinates: [ 0.57674, 42.76803 ]
stat:
  value: Thymen Arensman
  label: Stage 14 winner
  detail: 182.6 km / mountain stage
```

**Pau to Superbagnères / 182.6 km**

Pau is the departure point for a traverse through the great Pyrenean climbs: the Tourmalet, the Col d'Aspin and the Col de Peyresourde, followed by the ascent to Superbagnères. The valleys between them make the route readable as a chain. A rider cannot choose only the final climb; everything before it arrives in the legs as well.

Thymen Arensman made a long solo effort stick and won at Superbagnères. Elsewhere in the race, Evenepoel abandoned. Florian Lipowitz became the young-rider classification leader, while Lenny Martinez's mountain-point collecting put him back on top of that competition. Pogačar remained in yellow. One stage changed three riders' prospects without changing the overall leader.

**Stage winner: Thymen Arensman.**

### After stage 14

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Lenny Martinez.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Lenny Martinez.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-14-results-tdf-2025/)

![Spectators line a Pyrenean climb around the yellow-jersey group during stage 14 of the 2025 Tour.](assets/peyresourde-crowd.jpg)

The yellow-jersey group and roadside crowd at Peyresourde on 19 July 2025. Photograph by Hugo LUC, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Yellow_jersey_peloton_with_crowd_in_Peyresourdes_during_stage_14_of_Tour_de_France_2025.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized by Wikimedia Commons; the photograph retains that licence.

## A breakaway finds its opening.

```map
id: stage-15
eyebrow: Stage 15 / hilly stage
date: 20 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 1.86231, 43.37337 ]
zoom: 14
fit: [ [ 1.34363, 43.21374 ], [ 2.38098, 43.53301 ] ]
layers: [ context, stage-15 ]
location:
  name: Carcassonne
  coordinates: [ 2.3468, 43.21374 ]
stat:
  value: Tim Wellens
  label: Stage 15 winner
  detail: 169.3 km / hilly stage
```

**Muret to Carcassonne / 169.3 km**

The Tour turns east from Muret towards Carcassonne, leaving the highest Pyrenean roads behind. The terrain is still broken enough to reward an attack, particularly late in a demanding second week. Between the mountains and the coming rest day lies an opportunity for riders whose ambitions are not measured by the yellow jersey.

Tim Wellens took that opportunity. He left his breakaway companions on the last rising ground and rode alone for the final 42 kilometres. Behind him, teammate Pogačar completed the day safely in the bunch. UAE Team Emirates-XRG could celebrate both the stage win and another day protecting the race lead.

**Stage winner: Tim Wellens.**

### After stage 15

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Lenny Martinez.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Michael Storer.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-15-results-tdf-2025/)

## The mountain standing apart.

```map
id: stage-16
eyebrow: Stage 16 / mountain stage
date: 22 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 4.58875, 43.93984 ]
zoom: 14
fit: [ [ 3.85864, 43.70544 ], [ 5.31886, 44.17424 ] ]
layers: [ context, stage-16 ]
location:
  name: Mont Ventoux
  coordinates: [ 5.27839, 44.17351 ]
stat:
  value: Valentin Paret-Peintre
  label: Stage 16 winner
  detail: 171.5 km / mountain stage
```

**Montpellier to Mont Ventoux / 171.5 km**

After the second rest day, Montpellier sends the race towards Mont Ventoux. Unlike an Alpine chain, Ventoux rises as an isolated mass above its surroundings. The approach through the lower country makes the final ascent feel even more distinct: wooded slopes eventually give way to the pale, exposed upper mountain.

Valentin Paret-Peintre beat Healy at the summit to deliver the first French stage victory of the 2025 race. Further down the contest, Vingegaard tried to pressure Pogačar, but could not dislodge yellow. Pogačar also regained the mountains-classification lead. The same climb decided a first Tour stage victory and another exchange in the polka-dot competition.

**Stage winner: Valentin Paret-Peintre.**

### After stage 16

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Ben Healy.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-16-results-tdf-2025/)

## A river corridor, a narrow opening.

```map
id: stage-17
eyebrow: Stage 17 / flat stage
date: 23 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 4.92614, 44.57951 ]
zoom: 14
fit: [ [ 4.71725, 44.23241 ], [ 5.13502, 44.92661 ] ]
layers: [ context, stage-17 ]
location:
  name: Valence
  coordinates: [ 4.91523, 44.92031 ]
stat:
  value: Jonathan Milan
  label: Stage 17 winner
  detail: 160.4 km / flat stage
```

**Bollène to Valence / 160.4 km**

From Bollène to Valence, the route follows the broad northward direction of the Rhône corridor, with deviations into the surrounding landscape. Between Ventoux and the Alps, the sprinters have one more opportunity. The challenge is to arrive together, then find room to accelerate in a crowded final kilometre.

Rain and a late crash complicated the finish. Jonathan Milan avoided the trouble and beat Jordi Meeus to take his second stage victory. It strengthened his points-classification campaign without changing the leader of the overall race. Green and yellow were being defended through different kinds of effort, on the very same roads.

**Stage winner: Jonathan Milan.**

### After stage 17

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Quentin Pacher.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-17-results-tdf-2025/)

## The long way over the Alps.

```map
id: stage-18
eyebrow: Stage 18 / mountain stage
date: 24 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 6.18511, 45.29972 ]
zoom: 14
fit: [ [ 5.717, 45.04978 ], [ 6.65323, 45.54967 ] ]
layers: [ context, stage-18 ]
location:
  name: Col de la Loze
  coordinates: [ 6.60264, 45.40759 ]
stat:
  value: Ben O'Connor
  label: Stage 18 winner
  detail: 171.5 km / mountain stage
```

**Vif to Courchevel (Col de la Loze) / 171.5 km**

Vif to the Col de la Loze is a stage built from sustained climbs: the Glandon, the Madeleine and the final ascent above Courchevel. The mountain roads join valleys that are close on a map but separated by large amounts of climbing. This is why a short straight line across the Alps would tell almost none of the day's story.

Visma-Lease a Bike tried to put Pogačar under pressure before the finish. Ben O'Connor found his own opportunity on the final climb, attacking with around ten kilometres remaining and riding to victory. Pogačar held the overall challenge and gained more time on Vingegaard. Winning the queen stage and winning the Tour remained separate achievements.

**Stage winner: Ben O'Connor.**

### After stage 18

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Ben O'Connor.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-18-results-tdf-2025/)

## A route changed overnight.

```map
id: stage-19
eyebrow: Stage 19 / mountain stage
date: 25 July 2025
basemap: satellite
mapNote: Revised course / community trace / modern imagery
center: [ 6.59871, 45.61635 ]
zoom: 14
fit: [ [ 6.40962, 45.50576 ], [ 6.7878, 45.72694 ] ]
layers: [ context, stage-19 ]
location:
  name: La Plagne
  coordinates: [ 6.68579, 45.50631 ]
stat:
  value: Thymen Arensman
  label: Stage 19 winner
  detail: 93.1 km / mountain stage
```

**Albertville to La Plagne / 93.1 km**

This was not the Alpine course originally published. A cattle-disease outbreak prompted organisers to remove the Côte d'Héry-sur-Ugine and the Col des Saisies. The riders instead followed the D925 towards Beaufort, rejoining the planned course before the Col du Pré. The remaining road crossed the Cormet de Roselend before the final ascent to La Plagne.

The shortened 93.1-kilometre stage still produced a major climbing contest. Arensman attacked on the finishing mountain and held off the general-classification contenders for his second victory of the race. Pogačar retained yellow.

**Map note:** this chapter uses the revised community-published trace, with its neutralised approach removed. It does not show the cancelled northern loop through the first two climbs.

**Stage winner: Thymen Arensman.**

### After stage 19

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Thymen Arensman.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-19-results-tdf-2025/)

## The Jura has the final escape.

```map
id: stage-20
eyebrow: Stage 20 / hilly stage
date: 26 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 5.99207, 46.58752 ]
zoom: 14
fit: [ [ 5.63427, 46.1424 ], [ 6.34986, 47.03265 ] ]
layers: [ context, stage-20 ]
location:
  name: Pontarlier
  coordinates: [ 6.34986, 46.90135 ]
stat:
  value: Kaden Groves
  label: Stage 20 winner
  detail: 184.2 km / hilly stage
```

**Nantua to Pontarlier / 184.2 km**

Nantua to Pontarlier brings the Tour into the Jura. The race is leaving the highest mountains, not entering a featureless landscape. Repeated climbs, wet roads and accumulated fatigue create another chance for a breakaway, while the leading overall riders concentrate on protecting what they have built over three weeks.

Kaden Groves escaped from Frank van den Broek and Jake Stewart with less than seventeen kilometres remaining and finished alone. A rider known for sprinting had won by riding away on a hilly day. The main contenders arrived several minutes later, with Pogačar still securely ahead and Lipowitz holding both third overall and the young-rider lead.

**Stage winner: Kaden Groves.**

### After stage 20

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Harry Sweeny.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-20-results-tdf-2025/)

## Paris refuses the usual ending.

```map
id: stage-21
eyebrow: Stage 21 / flat stage
date: 27 July 2025
basemap: satellite
mapNote: Published road course / modern satellite imagery
center: [ 2.06494, 48.8867 ]
zoom: 14
fit: [ [ 1.78533, 48.7981 ], [ 2.34455, 48.97531 ] ]
layers: [ context, stage-21 ]
location:
  name: Paris
  coordinates: [ 2.31219, 48.86832 ]
stat:
  value: Wout van Aert
  label: Stage 21 winner
  detail: 132.3 km / flat stage
```

**Mantes-la-Ville to Paris (Champs-Élysées) / 132.3 km**

The final stage approaches Paris from Mantes-la-Ville, but its decisive addition is inside the city: repeated passages over the steep cobbles of Montmartre. The Champs-Élysées remains the finish, yet this is no longer simply the familiar contest between sprint trains on a broad boulevard.

In wet conditions, the general-classification times were taken before the final Montmartre racing. The stage victory remained open. Van Aert answered Pogačar's attack on the climb, went clear and won alone, nineteen seconds ahead of the next finishers. Pogačar completed his fourth overall Tour victory. Paris had supplied a genuine final race, not just a ceremony.

**Stage winner: Wout van Aert.**

### After stage 21

- **Yellow / overall:** Tadej Pogačar.
- **Green / points:** Jonathan Milan.
- **Polka dots / mountains:** Tadej Pogačar.
- **White / young rider:** Florian Lipowitz.
- **Team classification:** Visma–Lease a Bike.
- **Daily combativity:** Not awarded.

[Stage report and results](https://www.cyclingstage.com/tour-de-france-2025-results/stage-21-results-tdf-2025/)

![Tadej Pogačar rides the cobbled Rue du Mont-Cenis in Montmartre during the final stage on 27 July 2025.](assets/montmartre.jpg)

Pogačar on Rue du Mont-Cenis during the Paris stage, 27 July 2025. Photograph by Chabe01, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%C3%89tape_21_Tour_France_2025_Rue_Mont_Cenis_-_Paris_XVIII_(FR75)_-_2025-07-27_-_2.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized by Wikimedia Commons; the photograph retains that licence.

## More than a yellow jersey.

```map
id: the-final-winners
eyebrow: The final classifications
date: 27 July 2025
center: [ 2.1, 46.9 ]
zoom: 7
fit: [ [ -3.1, 42.7 ], [ 6.9, 51.1 ] ]
basemap: satellite
mapNote: 2025 published courses / revised stage 19 / modern imagery
layers: [ tour ]
location:
  name: Paris / Champs-Élysées
  coordinates: [ 2.31219, 48.86832 ]
stat:
  value: Tadej Pogačar
  label: 2025 Tour de France champion
  detail: 76h 00m 32s / fourth overall Tour victory
```

From the crosswinds around Lille to the cobbles of Montmartre, the 2025 Tour asked more than one question. The final honours went to:

- **Overall / yellow jersey: Tadej Pogačar**, who also won four stages. Jonas Vingegaard finished second, 4 minutes 24 seconds behind; Florian Lipowitz was third, 11 minutes behind.
- **Points / green jersey: Jonathan Milan**, with 372 points and two stage victories.
- **Mountains / polka-dot jersey: Tadej Pogačar**, with 119 points.
- **Young rider / white jersey: Florian Lipowitz**, also third overall.
- **Team classification: Visma-Lease a Bike.**
- **Overall combativity award: Ben Healy**, whose attacking race included a stage victory and two days in yellow.

These are the overall winners, not simply the winners of the final stage. Van Aert's Paris victory is another achievement again.

Seen together, the routes explain why this race cannot be reduced to the tallest mountains or the final podium. The northern plains cost contenders time, Normandy rewarded a long solo escape, the Massif Central changed yellow, and the high mountains separated the leading climbers. Even the final city had a hill capable of changing the day's result.

[Final results and standings](https://www.cyclingstage.com/tour-de-france-2025-results/)
