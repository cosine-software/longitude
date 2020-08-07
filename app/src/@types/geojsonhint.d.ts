declare module '@mapbox/geojsonhint' {
  export type Message = {
    line: number
    level: string
    message: string
  }

  export const hint: (
    json: string | object,
    options?: {
      precisionWarning?: boolean
      noDuplicateMembers?: boolean
    }
  ) => Message[]
}
