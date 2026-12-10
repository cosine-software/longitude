import MVT from 'ol/format/MVT'
import TileLayer from 'ol/layer/Tile'
import VectorTileLayer from 'ol/layer/VectorTile'
import VectorTileSource from 'ol/source/VectorTile'
import XYZ from 'ol/source/XYZ'
import { Fill, Stroke, Style } from 'ol/style'
import type { SiteConfig } from './site-config'

const water = new Style({
  fill: new Fill({ color: '#151515' }),
  stroke: new Stroke({ color: '#151515', width: 1 })
})
const roads = new Style({
  stroke: new Stroke({ color: '#454545', width: 1 })
})

export function createBasemap(
  provider: SiteConfig['basemaps'][number],
  attribution: string,
  signal: AbortSignal
) {
  const className = `story-basemap story-basemap--${provider.appearance}`
  if (provider.format !== 'openmaptiles')
    return new TileLayer({
      className,
      source: new XYZ({
        url: provider.url,
        maxZoom: provider.maxZoom,
        attributions: attribution,
        crossOrigin: 'anonymous'
      })
    })

  const layer = new VectorTileLayer({
    className,
    visible: false,
    background: '#2a2a2a',
    style: feature => {
      const sourceLayer = feature.get('layer')
      if (sourceLayer === 'water' || sourceLayer === 'waterway') return water
      if (
        sourceLayer === 'transportation' &&
        !['path', 'track', 'service', 'rail', 'ferry'].includes(
          feature.get('class')
        )
      )
        return roads
      return undefined
    }
  })
  layer.once('change:visible', () => {
    void fetch(provider.url, { signal, credentials: 'omit' })
      .then(async response => {
        if (!response.ok)
          throw new Error(`Could not load basemap (${response.status}).`)
        const metadata = await response.json()
        const maxZoom = metadata.maxzoom ?? 14
        if (
          !Array.isArray(metadata.tiles) ||
          !metadata.tiles.length ||
          !metadata.tiles.every(
            (url: unknown) =>
              typeof url === 'string' &&
              new URL(url).protocol === 'https:' &&
              ['{z}', '{x}', '{y}'].every(token => url.includes(token))
          ) ||
          !Number.isInteger(maxZoom) ||
          maxZoom < 0 ||
          maxZoom > 24
        )
          throw new Error(
            'Basemap needs HTTPS vector tiles and a valid maxzoom.'
          )
        if (signal.aborted) return
        layer.setSource(
          new VectorTileSource({
            urls: metadata.tiles,
            maxZoom: Math.min(maxZoom, provider.maxZoom),
            format: new MVT({
              layers: ['water', 'waterway', 'transportation']
            }),
            attributions: attribution
          })
        )
      })
      .catch(error => {
        if (!signal.aborted) console.error('Could not load basemap.', error)
      })
  })
  return layer
}
