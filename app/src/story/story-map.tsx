import { useEffect, useRef, useState } from 'react'
import { Map, Overlay, View } from 'ol'
import { defaults as controls } from 'ol/control'
import { defaults as interactions } from 'ol/interaction'
import GeoJSON from 'ol/format/GeoJSON'
import Graticule from 'ol/layer/Graticule'
import TileLayer from 'ol/layer/Tile'
import VectorLayer from 'ol/layer/Vector'
import VectorSource from 'ol/source/Vector'
import XYZ from 'ol/source/XYZ'
import { fromLonLat } from 'ol/proj'
import { getWidth } from 'ol/extent'
import { Circle, Fill, Stroke, Style, Text } from 'ol/style'
import type { Chapter, LoadedStory, StoryLayer } from './model'
import type { SiteConfig } from './site-config'
import { Compass } from './icons'
import 'ol/ol.css'

const layerStyle = (layer: StoryLayer) => [
  new Style({ stroke: new Stroke({ color: `${layer.color}25`, width: 10 }) }),
  new Style({
    stroke: new Stroke({
      color: layer.color,
      width: 2.5,
      lineDash: layer.dashed ? [5, 9] : undefined
    }),
    fill: new Fill({
      color: `${layer.color}${Math.round((layer.fillOpacity ?? 0.18) * 255)
        .toString(16)
        .padStart(2, '0')}`
    }),
    image: new Circle({
      radius: 4,
      fill: new Fill({ color: layer.color }),
      stroke: new Stroke({ color: '#152c34', width: 2 })
    })
  })
]

const coordinateLabel = (value: number, positive: string, negative: string) =>
  `${Math.abs(value).toFixed(2)}\u00b0 ${value >= 0 ? positive : negative}`

export default function StoryMap({
  loaded,
  chapter,
  eyebrow,
  basemaps,
  onInteract
}: {
  loaded: LoadedStory
  chapter: Chapter
  eyebrow: string
  basemaps: SiteConfig['basemaps']
  onInteract: () => void
}) {
  const target = useRef<HTMLDivElement>(null)
  const map = useRef<Map | null>(null)
  const layers = useRef(new globalThis.Map<string, VectorLayer>())
  const marker = useRef<Overlay | null>(null)
  const bases = useRef(new globalThis.Map<string, TileLayer>())
  const [selectedBase, setSelectedBase] = useState(
    chapter.basemap || basemaps[0].id
  )
  const [rotation, setRotation] = useState(0)
  const [reset, setReset] = useState(0)
  const selected =
    basemaps.find(base => base.id === selectedBase) || basemaps[0]
  const duration = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700

  useEffect(() => {
    if (!target.current) return
    const current = chapter
    const tileLayers = basemaps.map(provider => {
      const link = document.createElement('a')
      link.href = provider.attributionUrl
      link.textContent = provider.attribution
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      const layer = new TileLayer({
        className: `story-basemap story-basemap--${provider.appearance}`,
        visible:
          provider.id ===
          (basemaps.find(base => base.id === current.basemap) || basemaps[0])
            .id,
        source: new XYZ({
          url: provider.url,
          maxZoom: provider.maxZoom,
          attributions: link.outerHTML,
          crossOrigin: 'anonymous'
        })
      })
      bases.current.set(provider.id, layer)
      return layer
    })
    const vectors = loaded.story.layers.map(layer => {
      const styles = layerStyle(layer)
      const vector = new VectorLayer({
        source: new VectorSource({
          features: new GeoJSON().readFeatures(loaded.layers[layer.id], {
            dataProjection: 'EPSG:4326',
            featureProjection: 'EPSG:3857'
          })
        }),
        visible: current.layers.includes(layer.id),
        style: feature => {
          const name = feature.get('name')
          if (feature.getGeometry()?.getType() !== 'Point' || !name)
            return styles
          return [
            ...styles,
            new Style({
              text: new Text({
                text: String(name),
                font: '500 11px sans-serif',
                offsetY: -17,
                fill: new Fill({ color: '#f4ecda' }),
                stroke: new Stroke({ color: '#12232d', width: 4 })
              })
            })
          ]
        }
      })
      layers.current.set(layer.id, vector)
      return vector
    })
    const instance = new Map({
      target: target.current,
      layers: [
        ...tileLayers,
        new Graticule({
          strokeStyle: new Stroke({ color: '#aec7ca18', width: 1 }),
          wrapX: false
        }),
        ...vectors
      ],
      view: new View({
        center: fromLonLat(current.camera.center),
        zoom: current.camera.zoom,
        rotation: ((current.camera.rotation ?? 0) * Math.PI) / 180,
        minZoom: 1,
        maxZoom: 20
      }),
      controls: controls({
        zoom: false,
        rotate: false,
        attributionOptions: { collapsible: false }
      }),
      interactions: interactions({
        mouseWheelZoom: false,
        altShiftDragRotate: true,
        pinchRotate: true
      })
    })
    const element = document.createElement('div')
    element.className = 'map-focus'
    marker.current = new Overlay({
      element,
      positioning: 'center-center',
      stopEvent: false
    })
    instance.addOverlay(marker.current)
    map.current = instance
    const onRotation = () => setRotation(instance.getView().getRotation())
    instance.getView().on('change:rotation', onRotation)
    onRotation()
    const observer = new ResizeObserver(() => instance.updateSize())
    observer.observe(target.current)
    return () => {
      observer.disconnect()
      instance.getView().un('change:rotation', onRotation)
      instance.setTarget(undefined)
      instance.dispose()
      map.current = null
      layers.current.clear()
      marker.current = null
      bases.current.clear()
    }
  }, [loaded, basemaps])

  useEffect(() => {
    setSelectedBase(chapter.basemap || basemaps[0].id)
  }, [chapter, basemaps, reset])

  useEffect(() => {
    bases.current.forEach((base, id) => base.setVisible(id === selected.id))
    const view = map.current?.getView()
    // Reapplying a zoom limit cancels OpenLayers camera animations.
    if (view && view.getMaxZoom() !== selected.maxZoom)
      view.setMaxZoom(selected.maxZoom)
  }, [selected, loaded])

  useEffect(() => {
    const view = map.current?.getView()
    if (!view) return
    view.setMaxZoom(
      (basemaps.find(base => base.id === chapter.basemap) || basemaps[0])
        .maxZoom
    )
    layers.current.forEach((layer, id) =>
      layer.setVisible(chapter.layers.includes(id))
    )
    view.cancelAnimations()
    const center = fromLonLat(chapter.camera.center)
    const worldWidth = getWidth(view.getProjection().getExtent())
    // Keep global journeys moving across the date line, not back across the world.
    center[0] +=
      Math.round(
        ((view.getCenter()?.[0] ?? center[0]) - center[0]) / worldWidth
      ) * worldWidth
    const position = chapter.location
      ? fromLonLat(chapter.location.coordinates)
      : undefined
    if (position)
      position[0] +=
        Math.round((center[0] - position[0]) / worldWidth) * worldWidth
    marker.current?.setPosition(position)
    view.animate({
      center,
      zoom: chapter.camera.zoom,
      rotation: ((chapter.camera.rotation ?? 0) * Math.PI) / 180,
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 0
        : 1600
    })
  }, [chapter, loaded, reset, basemaps])

  const zoom = (delta: number) => {
    const view = map.current?.getView()
    if (view)
      view.animate({
        zoom: (view.getZoom() ?? 3) + delta,
        duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 0
          : 250
      })
  }

  const coordinates = chapter.location?.coordinates || chapter.camera.center

  return (
    <section
      className={`map-panel map-appearance--${selected.appearance}`}
      aria-label="Interactive story map"
      onPointerDown={onInteract}
      onWheel={onInteract}
      onClickCapture={onInteract}
      onKeyDownCapture={onInteract}
    >
      <div className="map-canvas" ref={target} />
      <div className="map-vignette" />
      <div className="map-heading">
        <span className="live-dot" /> {chapter.mapNote || eyebrow}
      </div>
      <label className="basemap-picker">
        <span>Map style</span>
        <select
          aria-label="Map style"
          value={selected.id}
          onChange={event => {
            onInteract()
            setSelectedBase(event.target.value)
          }}
        >
          {basemaps.map(base => (
            <option key={base.id} value={base.id}>
              {base.name}
            </option>
          ))}
        </select>
      </label>
      <button
        className="map-compass"
        aria-label="Reset north"
        title="Reset north"
        style={{ transform: `rotate(${-rotation}rad)` }}
        onClick={() =>
          map.current?.getView().animate({ rotation: 0, duration: duration() })
        }
      >
        <span>N</span>
        <i />
      </button>
      <div className="map-location" aria-live="polite">
        <span className="eyebrow">On the map</span>
        <h2>{chapter.location?.name || chapter.title}</h2>
        <p>
          {coordinateLabel(coordinates[1], 'N', 'S')}
          <span />
          {coordinateLabel(coordinates[0], 'E', 'W')}
        </p>
      </div>
      <div className="map-legend" aria-label="Visible layers">
        {loaded.story.layers
          .filter(layer => chapter.layers.includes(layer.id))
          .map(layer => (
            <span key={layer.id}>
              <i style={{ background: layer.color }} />
              {layer.name}
            </span>
          ))}
      </div>
      <div className="map-tools">
        <button onClick={() => zoom(1)} aria-label="Zoom in">
          +
        </button>
        <button onClick={() => zoom(-1)} aria-label="Zoom out">
          &minus;
        </button>
        <button
          aria-label="Rotate map clockwise"
          title="Rotate map"
          onClick={() => {
            const view = map.current?.getView()
            if (view)
              view.animate({
                rotation: view.getRotation() + Math.PI / 6,
                duration: duration()
              })
          }}
        >
          &#8635;
        </button>
        <button
          aria-label="Return to chapter view"
          title="Return to chapter view"
          onClick={() => setReset(value => value + 1)}
        >
          <Compass />
        </button>
      </div>
      <span className="map-hint">
        Drag to explore / shift-alt drag to rotate
      </span>
    </section>
  )
}
