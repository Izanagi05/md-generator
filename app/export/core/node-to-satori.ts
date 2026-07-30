import type { StudioNode } from './studio-node'
import { tailwindToStyle } from './tailwind-parserku'

export function studioNodeToSatori(node: StudioNode): any {
  if (node.type === 'text') {
    return node.value
  }

  return {
    type: node.tag,
    props: {
      style: {
        display: 'flex',
        ...tailwindToStyle(node.props.class ?? []),
        // inline style (dari attribute style="...") HARUS ditaruh PALING
        // AKHIR, biar konsisten sama cascade CSS asli: inline style selalu
        // menang dibanding class. Sebelumnya baris ini nggak ada sama sekali,
        // makanya style inline (backgroundColor: blue) kebaca di JSON tapi
        // hilang pas sampai ke Satori.
        ...(node.props.style ?? {}),
      },
      children: node.children.map((child) => studioNodeToSatori(child)),
    },
  }
}