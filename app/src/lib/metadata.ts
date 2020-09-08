import { KeyValue } from './models'

export const merge = (
  a: KeyValue[],
  b: KeyValue[],
  clearDotted: boolean = false
) => {
  return Array.from(
    new Set<string>([
      ...a
        .filter(x => !(x.key.indexOf('.') >= 0 && clearDotted))
        .map(x => x.key),
      ...b.map(x => x.key)
    ])
  )
    .sort()
    .map(
      key => b.find(x => x.key === key) || a.find(x => x.key === key)
    ) as KeyValue[]
}
