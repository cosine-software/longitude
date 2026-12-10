---
version: 1
title: One planet, a changing baseline
subtitle: The global temperature record / 1880-2025
credit: Annual global land-ocean temperature anomalies are selected J-D values from NASA GISTEMP v4,
  retrieved 10 December 2026. Units are degrees Celsius relative to 1951-1980, NOT the Paris
  Agreement's pre-industrial baseline. Values may be revised as the dataset is updated. The single
  world tint encodes the GLOBAL MEAN ONLY, not local temperatures or a gridded anomaly field. The
  map clips the polar caps beyond +/-85 degrees. Blue Marble is a background composite, not imagery
  from each year.
sources:
  - title: NASA GISS - GISTEMP v4 data and the 1951-1980 baseline
    url: https://data.giss.nasa.gov/gistemp/data_v4.html
  - title: NASA GISS - Global land-ocean monthly and annual anomalies (CSV)
    url: https://data.giss.nasa.gov/gistemp/tabledata_v4/GLB.Ts+dSST.csv
  - title: NASA - The evidence for climate change
    url: https://science.nasa.gov/climate-change/evidence/
layers:
  - id: "1880"
    name: "Global mean 1880: -0.17 C / not local values"
    src: assets/world.geojson
    color: "#8bb9cf"
    fillOpacity: 0.06
  - id: "1910"
    name: "Global mean 1910: -0.43 C / not local values"
    src: assets/world.geojson
    color: "#76a9cd"
    fillOpacity: 0.12
  - id: "1940"
    name: "Global mean 1940: +0.12 C / not local values"
    src: assets/world.geojson
    color: "#e7cf91"
    fillOpacity: 0.06
  - id: "1980"
    name: "Global mean 1980: +0.26 C / not local values"
    src: assets/world.geojson
    color: "#e7b66c"
    fillOpacity: 0.08
  - id: "2000"
    name: "Global mean 2000: +0.39 C / not local values"
    src: assets/world.geojson
    color: "#e5a56d"
    fillOpacity: 0.1
  - id: "2016"
    name: "Global mean 2016: +1.01 C / not local values"
    src: assets/world.geojson
    color: "#df8869"
    fillOpacity: 0.16
  - id: "2024"
    name: "Global mean 2024: +1.28 C / not local values"
    src: assets/world.geojson
    color: "#d96d62"
    fillOpacity: 0.2
  - id: "2025"
    name: "Global mean 2025: +1.19 C / not local values"
    src: assets/world.geojson
    color: "#dd7866"
    fillOpacity: 0.18
---

## Stay still. Watch time move.

```map
id: what-the-number-means
eyebrow: A journey through time
date: 1880-2025
basemap: imagery
mapNote: Global annual mean / tint is not a local temperature map
layers: []
center: [0, 15]
zoom: 1.4
```

A story does not need a traveller. Here the geography stays almost still while the calendar and a measured global statistic change.

NASA's GISTEMP record combines land and ocean observations. The values in this story are annual global anomalies: differences from the 1951-1980 average, not the temperature of any individual place.

## Begin before the baseline.

```map
id: year-1880
eyebrow: The beginning of this record
date: "1880"
basemap: atlas
mapNote: Uniform tint = global mean only / polar caps clipped
layers: ["1880"]
stat:
  value: -0.17°C
  label: 1880 global annual anomaly
  detail: NASA GISTEMP v4; difference from the 1951-1980 mean.
center: [0, 15]
zoom: 1.4
```

The selected annual value for 1880 is below the average of 1951-1980. A negative anomaly does not mean temperatures were below freezing.

The cool tint represents one global number. Real regional differences are not supplied by this dataset table and are not invented on the map.

## Not a straight staircase.

```map
id: year-1910
eyebrow: Variability is part of the record
date: "1910"
basemap: atlas
mapNote: Uniform tint = global mean only / not regional anomalies
layers: ["1910"]
stat:
  value: -0.43°C
  label: 1910 global annual anomaly
  detail: NASA GISTEMP v4; relative to 1951-1980.
center: [0, 15]
zoom: 1.4
rotation: 5
```

The global annual value in 1910 is lower than the one in 1880. A long-term warming record does not require every later year to be warmer than every earlier one.

Different time scales answer different questions. Individual years contain variability; longer spans reveal the underlying direction more clearly.

## Crossing the reference average.

```map
id: year-1940
eyebrow: A comparison, not a threshold
date: "1940"
basemap: imagery
mapNote: Global mean relative to 1951-1980 / not pre-industrial
layers: ["1940"]
stat:
  value: +0.12°C
  label: 1940 global annual anomaly
  detail: The baseline is 1951-1980, not the pre-industrial comparison used in Paris targets.
center: [0, 15]
zoom: 1.4
rotation: 0
```

By 1940, this annual value is slightly above the later reference-period average. Zero is a convention for comparison, not a natural boundary between safe and unsafe conditions.

The baseline must stay visible whenever a temperature anomaly is quoted. A number without its reference period is an incomplete statement.

## An average is not every year.

```map
id: year-1980
eyebrow: The reference period ends
date: "1980"
basemap: imagery
mapNote: Background composite is not dated to the selected year
layers: ["1980"]
stat:
  value: +0.26°C
  label: 1980 global annual anomaly
  detail: NASA GISTEMP v4; relative to the 30-year 1951-1980 mean.
center: [0, 15]
zoom: 1.4
```

The final year of the 1951-1980 baseline period is itself above that period's average. A baseline is an average over years, not a claim that each of those years had a zero anomaly.

The image beneath the tint is a general Blue Marble composite. It supplies geographical context; it is not a photograph of Earth in 1980.

## Keep the ruler still.

```map
id: year-2000
eyebrow: The same reference, another generation
date: "2000"
basemap: imagery
mapNote: One global statistic / no local temperature measurements shown
layers: ["2000"]
stat:
  value: +0.39°C
  label: 2000 global annual anomaly
  detail: NASA GISTEMP v4; same 1951-1980 reference period.
center: [0, 15]
zoom: 1.4
```

At the start of the new century, the selected annual value is +0.39 degrees Celsius relative to the same baseline.

Changing the baseline in the middle of the story would make comparison harder. Keeping it fixed lets the changing numbers mean something consistent.

## The recent end of the record.

```map
id: year-2016
eyebrow: A much warmer recent year
date: "2016"
basemap: imagery
mapNote: Uniform global tint / regional patterns deliberately not inferred
layers: ["2016"]
stat:
  value: +1.01°C
  label: 2016 global annual anomaly
  detail: NASA GISTEMP v4; relative to 1951-1980, not pre-industrial.
center: [0, 15]
zoom: 1.4
rotation: -5
```

The 2016 annual global anomaly exceeds one degree Celsius relative to 1951-1980 in this dataset snapshot.

This is not a statement that every region warmed by the same amount. A spatial analysis would require the gridded dataset, rather than painting local detail onto a global average.

## A new high in this record.

```map
id: year-2024
eyebrow: A record warm year
date: "2024"
basemap: imagery
mapNote: Global annual mean / not a forecast or local hazard map
layers: ["2024"]
stat:
  value: +1.28°C
  label: 2024 global annual anomaly
  detail: NASA GISTEMP v4 annual J-D value; dataset snapshot retrieved 10 December 2026.
center: [0, 15]
zoom: 1.4
rotation: 0
```

The 2024 annual value is +1.28 degrees Celsius in the retrieved table, the highest completed annual value through 2025.

The map's warmer tint still represents a single global average. It should not be read as a forecast, a fire-risk map, or the temperature of the oceans beneath a particular pixel.

## One cooler year is not a reversal.

```map
id: year-2025
eyebrow: The story continues
date: "2025"
basemap: imagery
mapNote: Selected annual observations / not a complete time-series plot
layers: ["2025"]
stat:
  value: +1.19°C
  label: 2025 global annual anomaly
  detail: NASA GISTEMP v4; values may be revised. Relative to 1951-1980.
center: [0, 15]
zoom: 1.4
```

The 2025 value is below 2024's peak but remains far above the early values in this story. A year-to-year fall and a long-term warming trend can both be true.

These are selected observations, not the complete time series. Follow the source table to inspect all years, and keep the baseline, uncertainty and revisions in view.
