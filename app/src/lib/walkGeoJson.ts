import { GeoJSON } from 'geojson'
import { FeatureType, FeatureCount } from './models'

const mapTypes = (geometryType: string) => {
  switch (geometryType) {
    case 'Point':
      return FeatureType.Point
    case 'MultiPoint':
      return FeatureType.MultiPoint
    case 'LineString':
      return FeatureType.LineString
    case 'MultiLineString':
      return FeatureType.MultiLineString
    case 'Polygon':
      return FeatureType.Polygon
    case 'MultiPolygon':
      return FeatureType.MultiPolygon
    case 'GeometryCollection':
      return undefined
    default:
      return undefined
  }
}

export default (geoJson: GeoJSON) => {
  let types: string[] = []
  if (geoJson.type === 'Feature') {
    types = [geoJson.geometry.type]
  }
  if (geoJson.type === 'FeatureCollection') {
    types = geoJson.features.map(x => x.geometry.type)
  }
  let output: FeatureCount[] = []
  types.map(mapTypes).forEach(type => {
    if (!type) return
    let match = output.find(x => x.type === type)
    if (!match) {
      match = {
        type,
        count: 0
      }
    }
    match.count += 1
  })
  return output
}
