/* eslint max-classes-per-file: "off" */
import { Map as OLMap, Feature, MapBrowserEvent, Collection } from 'ol'
import { fromLonLat, toLonLat } from 'ol/proj'
import { Extent } from 'ol/extent'
import VectorTileLayer from 'ol/layer/VectorTile'
import VectorTileSource from 'ol/source/VectorTile'
import VectorLayer from 'ol/layer/Vector'
import VectorSource from 'ol/source/Vector'
import MVT from 'ol/format/MVT'
import { Point, MultiPoint } from 'ol/geom'
import { Style, Icon, Stroke, Text, Fill } from 'ol/style'
import { Translate } from 'ol/interaction'
import TileLayer from 'ol/layer/Tile'
import TileWMS from 'ol/source/TileWMS'
import { FeatureLike } from 'ol/Feature'
import OSM from 'ol/source/OSM'

export interface MapContext {
  map: OLMap
}

export interface MapCommand {
  apply: (context: MapContext) => void
}

const style = new Style({
  image: new Icon({
    anchor: [0.5, 1],
    src: '/map/marker-dark.png'
  })
})

export class ZoomToCoords implements MapCommand {
  constructor(coords: number[], zoom: number) {
    this.coords = coords
    this.zoom = zoom
  }

  zoom: number

  coords: number[]

  apply(context: MapContext) {
    context.map.getView().animate({
      zoom: this.zoom,
      center: fromLonLat(this.coords)
    })
  }
}

export interface Bounds {
  max_lat: number
  max_long: number
  min_lat: number
  min_long: number
}

export class ZoomToBounds implements MapCommand {
  constructor(bounds: Bounds) {
    this.bounds = bounds
  }

  bounds: Bounds

  apply(context: MapContext) {
    const geometry = new MultiPoint([
      fromLonLat([this.bounds.min_long, this.bounds.min_lat]),
      fromLonLat([this.bounds.max_long, this.bounds.max_lat])
    ])
    console.log(this.bounds)
    context.map.getView().fit(geometry, { duration: 300 })
  }
}

export class ZoomToExtent implements MapCommand {
  constructor(bounds: number[]) {
    const topLeft = [bounds[0], bounds[1]]
    const bottomRight = [bounds[2], bounds[3]]
    this.bounds = [...fromLonLat(topLeft), ...fromLonLat(bottomRight)]
  }

  bounds: number[]

  apply(context: MapContext) {
    if (this.bounds.length !== 4) return
    const padding = 50
    context.map.getView().fit(this.bounds as Extent, {
      duration: 1000,
      padding: [padding, padding, padding, padding]
    })
  }
}

export class AddOsm implements MapCommand {
  apply(context: MapContext) {
    context.map.addLayer(
      new TileLayer({
        source: new OSM()
      })
    )
  }
}
