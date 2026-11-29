export type MetaInput = {
  title: string
  description: string
  ogTitle?: string
  ogDescription?: string
}

function upsertMeta(name: string, content: string, key: 'name' | 'property' = 'name') {
  const selector = `meta[${key}="${name}"]`
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(key, name)
    document.head.appendChild(tag)
  }

  tag.content = content
}

export function setMeta(input: MetaInput) {
  document.title = input.title
  upsertMeta('description', input.description)
  upsertMeta('og:title', input.ogTitle ?? input.title, 'property')
  upsertMeta('og:description', input.ogDescription ?? input.description, 'property')
}

