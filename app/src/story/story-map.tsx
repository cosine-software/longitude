import { useEffect, useRef, useState } from 'react'
import { Map, Overlay, View } from 'ol'
import { defaults as controls } from 'ol/control'
import { defaults as interactions } from 'ol/interaction'
import GeoJSON from 'ol/format/GeoJSON'
import Graticule from 'ol/layer/Graticule'
import type BaseLayer from 'ol/layer/Base'
import VectorLayer from 'ol/layer/Vector'
import VectorSource from 'ol/source/Vector'
import { fromLonLat } from 'ol/proj'
import { boundingExtent, getCenter, getWidth } from 'ol/extent'
import { Circle, Fill, Stroke, Style, Text } from 'ol/style'
import type { Chapter, LoadedStory, StoryLayer } from './model'
import type { SiteConfig } from './site-config'
import { createBasemap } from './basemap'
import 'ol/ol.css'

const layerStyle = (layer: StoryLayer) => {
  const width = layer.strokeWidth ?? 2.5
  const styles = [
    new Style({
      stroke:
        width > 0
          ? new Stroke({
              color: layer.color,
              width,
              lineDash: layer.dashed ? [5, 9] : undefined
            })
          : undefined,
      fill: new Fill({
        color: `${layer.color}${Math.round((layer.fillOpacity ?? 0.18) * 255)
          .toString(16)
          .padStart(2, '0')}`
      }),
      image: new Circle({
        radius: 4,
        declutterMode: 'none',
        fill: new Fill({ color: layer.color }),
        stroke: new Stroke({ color: '#152c34', width: 2 })
      })
    })
  ]
  if (width > 0)
    styles.unshift(
      new Style({
        stroke: new Stroke({ color: `${layer.color}25`, width: width * 4 })
      })
    )
  return styles
}

const coordinateLabel = (value: number, positive: string, negative: string) =>
  `${Math.abs(value).toFixed(2)}\u00b0 ${value >= 0 ? positive : negative}`

function fitCamera(
  view: View,
  points: number[][],
  size: number[],
  maxZoom: number,
  rotation = 0
) {
  const center = getCenter(boundingExtent(points))
  const cos = Math.cos(rotation)
  const sin = Math.sin(rotation)
  const rotated = points.map(([x, y]) => [
    (x - center[0]) * cos + (y - center[1]) * sin,
    -(x - center[0]) * sin + (y - center[1]) * cos
  ])
  const margin = size[0] < 600 ? 28 : 48
  const top = 48
  const bottom = size[1] < 450 ? 150 : 145
  const resolution = view.getResolutionForExtent(boundingExtent(rotated), [
    Math.max(1, size[0] - margin * 2),
    Math.max(1, size[1] - top - bottom)
  ])
  const zoom = Math.max(
    1,
    Math.min(maxZoom, view.getZoomForResolution(resolution) ?? maxZoom)
  )
  const offset = ((top - bottom) / 2) * view.getResolutionForZoom(zoom)
  center[0] -= offset * sin
  center[1] += offset * cos
  return { center, zoom, rotation }
}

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
  const bases = useRef(new globalThis.Map<string, BaseLayer>())
  const previousChapter = useRef<Chapter | null>(null)
  const [rotation, setRotation] = useState(0)
  const [size, setSize] = useState([1024, 768])
  const selected =
    basemaps.find(base => base.id === chapter.basemap) || basemaps[0]

  useEffect(() => {
    if (!target.current) return
    const current = chapter
    const abort = new AbortController()
    previousChapter.current = null
    const tileLayers = basemaps.map(provider => {
      const attribution = document.createElement('span')
      for (const credit of [
        { label: provider.attribution, url: provider.attributionUrl },
        ...(provider.attributionLinks || [])
      ]) {
        if (attribution.childNodes.length) attribution.append(' | ')
        const link = document.createElement('a')
        link.href = credit.url
        link.textContent = credit.label
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        attribution.append(link)
      }
      const layer = createBasemap(provider, attribution.outerHTML, abort.signal)
      layer.setVisible(
        provider.id ===
          (basemaps.find(base => base.id === current.basemap) || basemaps[0]).id
      )
      bases.current.set(provider.id, layer)
      return layer
    })
    const vectors = loaded.story.layers.map(layer => {
      const styles = layerStyle(layer)
      const vector = new VectorLayer({
        declutter: true,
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
    const onSize = () => {
      const next = instance.getSize()
      if (next)
        setSize(previous =>
          previous[0] === next[0] && previous[1] === next[1] ? previous : next
        )
    }
    instance.getView().on('change:rotation', onRotation)
    instance.on('change:size', onSize)
    onRotation()
    onSize()
    const observer = new ResizeObserver(() => instance.updateSize())
    observer.observe(target.current)
    return () => {
      abort.abort()
      observer.disconnect()
      instance.getView().un('change:rotation', onRotation)
      instance.un('change:size', onSize)
      instance.setTarget(undefined)
      instance.dispose()
      map.current = null
      layers.current.clear()
      marker.current = null
      bases.current.clear()
    }
  }, [loaded, basemaps])

  useEffect(() => {
    const view = map.current?.getView()
    if (!view) return
    bases.current.forEach((base, id) => base.setVisible(id === selected.id))
    view.setMaxZoom(selected.maxZoom)
    layers.current.forEach((layer, id) =>
      layer.setVisible(chapter.layers.includes(id))
    )
    view.cancelAnimations()
    const previous = previousChapter.current
    previousChapter.current = chapter
    const center = fromLonLat(chapter.camera.center)
    const worldWidth = getWidth(view.getProjection().getExtent())
    // Keep global journeys moving across the date line, not back across the world.
    center[0] +=
      Math.round(
        ((view.getCenter()?.[0] ?? center[0]) - center[0]) / worldWidth
      ) * worldWidth
    const project = (coordinate: number[]) => {
      const point = fromLonLat(coordinate)
      point[0] += Math.round((center[0] - point[0]) / worldWidth) * worldWidth
      return point
    }
    const position = chapter.location
      ? project(chapter.location.coordinates)
      : undefined
    marker.current?.setPosition(position)
    const rotation = ((chapter.camera.rotation ?? 0) * Math.PI) / 180
    const viewport = map.current?.getSize() || size
    const points = chapter.camera.fit?.map(project)
    const destination = points
      ? fitCamera(
          view,
          points,
          viewport,
          Math.min(chapter.camera.zoom, selected.maxZoom),
          rotation
        )
      : { center, zoom: chapter.camera.zoom, rotation }
    if (
      !previous ||
      previous.id === chapter.id ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      view.animate({ ...destination, duration: 0 })
      return
    }
    const context = fitCamera(
      view,
      [
        view.getCenter() || center,
        project(previous.location?.coordinates || previous.camera.center),
        position || center,
        ...(points || [center])
      ],
      viewport,
      Math.min(view.getZoom() ?? 1, destination.zoom)
    )
    if (context.zoom < Math.min(view.getZoom() ?? 1, destination.zoom) - 0.25)
      view.animate(
        { ...context, duration: 900 },
        { duration: 250 },
        { ...destination, duration: 1050 }
      )
    else view.animate({ ...destination, duration: 1400 })
  }, [chapter, loaded, selected, size])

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
      <div
        className="map-compass"
        aria-hidden="true"
        style={{ transform: `rotate(${-rotation}rad)` }}
      >
        <span>N</span>
        <i />
      </div>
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
      <span className="map-hint">
        Drag to explore / shift-alt drag to rotate
      </span>
    </section>
  )
}
