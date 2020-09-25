import { Map } from 'ol'

export interface MapContext {
  map: Map
}

export interface MapCommand {
  apply: (context: MapContext) => void
}
