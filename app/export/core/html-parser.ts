import type { StudioNode } from './studio-node'

export function htmlToStudioTree(html: string): StudioNode {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')
  return convertNode(doc.body.firstElementChild!)
}

/**
 * Ubah string "color: red; padding: 8px" jadi
 * { color: 'red', padding: '8px' } (key di-camelCase-in biar
 * langsung cocok sama format style Vue & Satori).
 */
function parseInlineStyle(styleAttr: string): Record<string, string> {
  const result: Record<string, string> = {}

  styleAttr
    .split(';')
    .map((rule) => rule.trim())
    .filter(Boolean)
    .forEach((rule) => {
      const separatorIndex = rule.indexOf(':')
      if (separatorIndex === -1) return

      const rawProp = rule.slice(0, separatorIndex).trim()
      const rawValue = rule.slice(separatorIndex + 1).trim()
      if (!rawProp || !rawValue) return

      const camelProp = rawProp.replace(/-([a-z])/g, (_, char) => char.toUpperCase())
      result[camelProp] = rawValue
    })

  return result
}

function convertNode(node: Node): StudioNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return {
      type: 'text',
      value: node.textContent?.trim() ?? '',
    }
  }

  const el = node as HTMLElement

  // tangkap semua atribut selain class/style (misal src, href, alt)
  const attrs: Record<string, string> = {}
  Array.from(el.attributes).forEach((attr) => {
    if (attr.name === 'class' || attr.name === 'style') return
    attrs[attr.name] = attr.value
  })

  return {
    type: 'element',
    tag: el.tagName.toLowerCase(),
    props: {
      class: el.className ? el.className.split(' ').filter(Boolean) : [],
      style: parseInlineStyle(el.getAttribute('style') ?? ''),
      attrs,
    },
    children: Array.from(el.childNodes).map(convertNode).filter(Boolean),
  }
}