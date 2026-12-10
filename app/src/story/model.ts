import type { GeoJSON } from 'geojson'

export type Coordinate = [number, number]

export interface StoryLayer {
  id: string
  name: string
  src: string
  color: string
  dashed: boolean
  fillOpacity?: number
  strokeWidth?: number
}

export interface Chapter {
  id: string
  title: string
  eyebrow: string
  date: string
  body: string | string[]
  camera: {
    center: Coordinate
    zoom: number
    rotation?: number
    fit?: Coordinate[]
  }
  layers: string[]
  basemap?: string
  mapNote?: string
  stat?: { value: string; label: string; detail: string }
  location?: { name: string; coordinates: Coordinate }
  image?: { src: string; alt: string; caption: string }
}

export interface Story {
  version: 1
  title: string
  subtitle: string
  credit: string
  sources?: { title: string; url: string }[]
  layers: StoryLayer[]
  chapters: Chapter[]
}

export interface LoadedStory {
  story: Story
  layers: Record<string, GeoJSON>
  images: Record<string, string>
  source: string
  baseUrl?: string
  dispose: () => void
}
