const textFields = <K extends string>(
  value: unknown,
  keys: readonly K[],
  label: string,
  allowEmpty: readonly K[] = []
): Record<K, string> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be an object.`)
  }
  const input = value as Record<string, unknown>
  return Object.fromEntries(
    keys.map(key => {
      const text = input[key]
      if (
        typeof text !== 'string' ||
        (!allowEmpty.includes(key) && !text.trim())
      ) {
        throw new Error(
          `${label}.${key} must be ${allowEmpty.includes(key) ? 'a string' : 'a non-empty string'}.`
        )
      }
      return [key, text]
    })
  ) as Record<K, string>
}

export function parseSiteConfig(value: unknown) {
  const branding = textFields(
    value,
    ['name', 'brandSuffix', 'title', 'tagline', 'description'],
    'site',
    ['brandSuffix']
  )
  const input = value as Record<string, unknown>
  const publisher =
    input.publisher === undefined
      ? undefined
      : textFields(input.publisher, ['name', 'url', 'logo'], 'site.publisher')
  if (publisher) {
    try {
      if (new URL(publisher.url).protocol !== 'https:') throw new Error()
    } catch {
      throw new Error('site.publisher.url must be a valid HTTPS URL.')
    }
    if (!/^(?:[\w-]+\/)*[\w-]+\.(svg|png|webp)$/i.test(publisher.logo))
      throw new Error(
        'site.publisher.logo must be a local SVG, PNG or WebP path.'
      )
  }
  const theme = textFields(
    input.theme,
    ['paper', 'ink', 'muted', 'line', 'accent'],
    'site.theme'
  )
  if (!Object.values(theme).every(color => /^#[a-f0-9]{6}$/i.test(color))) {
    throw new Error('Site theme colors must be six-digit hex colors.')
  }
  const library = textFields(
    input.library,
    [
      'eyebrow',
      'heading',
      'emphasis',
      'description',
      'footerTitle',
      'footerDescription',
      'footerNote'
    ],
    'site.library',
    ['emphasis']
  )
  if (library.emphasis && !library.heading.includes(library.emphasis)) {
    throw new Error(
      'site.library.emphasis must appear in its heading, or be empty.'
    )
  }
  const invitationInput = (input.library as Record<string, unknown>).invitation
  const invitation =
    invitationInput === undefined
      ? undefined
      : textFields(
          invitationInput,
          ['eyebrow', 'title', 'description', 'linkLabel', 'url'],
          'site.library.invitation'
        )
  if (invitation) {
    try {
      if (new URL(invitation.url).protocol !== 'https:') throw new Error()
    } catch {
      throw new Error('site.library.invitation.url must be a valid HTTPS URL.')
    }
  }
  const reader = textFields(
    input.reader,
    ['byline', 'mapEyebrow', 'endingTitle', 'endingSubtitle'],
    'site.reader'
  )
  const playbackSeconds =
    (input.reader as Record<string, unknown>).playbackSeconds ?? 20
  if (
    typeof playbackSeconds !== 'number' ||
    !Number.isFinite(playbackSeconds) ||
    playbackSeconds < 5 ||
    playbackSeconds > 300
  ) {
    throw new Error('site.reader.playbackSeconds must be between 5 and 300.')
  }
  if (!Array.isArray(input.basemaps) || !input.basemaps.length) {
    throw new Error('site.basemaps needs at least one tile provider.')
  }
  const basemaps = input.basemaps.map(value => {
    const fields = textFields(
      value,
      ['id', 'name', 'url', 'attribution', 'attributionUrl', 'appearance'],
      'Basemap'
    )
    const map = value as Record<string, unknown>
    const maxZoom = map.maxZoom
    const format = map.format ?? 'xyz'
    if (format !== 'xyz' && format !== 'openmaptiles')
      throw new Error('Basemap format must be xyz or openmaptiles.')
    if (
      !/^[\w-]+$/.test(fields.id) ||
      !['dark', 'natural'].includes(fields.appearance) ||
      typeof maxZoom !== 'number' ||
      !Number.isInteger(maxZoom) ||
      maxZoom < 1 ||
      maxZoom > 20
    ) {
      throw new Error(
        'Basemaps need an ID, dark/natural appearance and integer maxZoom between 1 and 20.'
      )
    }
    const credits = map.attributionLinks ?? []
    if (!Array.isArray(credits))
      throw new Error('Basemap attributionLinks must be an array.')
    const attributionLinks = credits.map(value =>
      textFields(value, ['label', 'url'], 'Attribution link')
    )
    for (const url of [
      fields.url,
      fields.attributionUrl,
      ...attributionLinks.map(link => link.url)
    ]) {
      if (new URL(url).protocol !== 'https:')
        throw new Error('Basemap URLs must use HTTPS.')
    }
    if (
      format === 'xyz' &&
      !['{z}', '{x}', '{y}'].every(token => fields.url.includes(token))
    ) {
      throw new Error('Basemap tile URLs need {z}, {x} and {y} placeholders.')
    }
    return {
      ...fields,
      ...(format === 'openmaptiles' ? { format } : {}),
      maxZoom,
      ...(attributionLinks.length ? { attributionLinks } : {})
    }
  })
  if (new Set(basemaps.map(map => map.id)).size !== basemaps.length)
    throw new Error('Basemap IDs must be unique.')
  return {
    ...branding,
    ...(publisher ? { publisher } : {}),
    theme,
    library: { ...library, ...(invitation ? { invitation } : {}) },
    reader: { ...reader, playbackSeconds },
    basemaps
  }
}

export type SiteConfig = ReturnType<typeof parseSiteConfig>

export async function loadSiteConfig(
  signal?: AbortSignal
): Promise<SiteConfig> {
  const response = await fetch('site.json', { signal, credentials: 'omit' })
  if (!response.ok)
    throw new Error(`Could not load site.json (${response.status}).`)
  return parseSiteConfig(await response.json())
}
