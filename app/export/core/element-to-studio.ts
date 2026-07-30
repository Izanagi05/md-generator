import type { StudioNode } from '~/export/opencode/studio-node'

function parseInlineStyle(style: CSSStyleDeclaration) {
  const result: Record<string, string> = {}

  for (let i = 0; i < style.length; i++) {
    const prop = style[i]
    result[prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] =
      style.getPropertyValue(prop)
  }

  return result
}

export function elementToStudioTree(node: Node): StudioNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return {
      type: 'text',
      value: node.textContent ?? '',
    }
  }

  const el = node as HTMLElement

  return {
    type: 'element',
    tag: el.tagName.toLowerCase(),

    props: {
      class: [...el.classList],
      style: parseInlineStyle(el.style),
      attrs: {},
    },

    children: [...el.childNodes]
      .map(elementToStudioTree)
      .filter(Boolean),
  }
}