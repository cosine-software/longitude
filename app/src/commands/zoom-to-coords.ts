import { fromLonLat } from 'ol/proj'
import { Map } from 'ol'
import { MapCommand, MapContext } from './map-command'

export class ZoomToCoords implements MapCommand {
  map: Map

  apply(context: MapContext) {
    this.map = context.map
  }
  
  zoom(coords: number[], zoom: number) {
    this.map.getView().animate({
      zoom,
      center: fromLonLat(coords)
    })
  }
}
