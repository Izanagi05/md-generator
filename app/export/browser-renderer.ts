import satori from 'satori'

import regularFontUrl from '~/assets/fonts/Inter-Regular.ttf'
import boldFontUrl from '~/assets/fonts/Inter-Bold.ttf'

import { brutalismCardNode } from '~/export/templates/brutalismCard.satori'
import { genericNode } from '~/export/templates/generic.satori'

const templates = {
  'card-brutalism': brutalismCardNode,
}

let fonts: any[] | null = null

async function loadFonts() {
  if (fonts) return fonts

  const regular = await fetch(regularFontUrl).then(r => r.arrayBuffer())
  const bold = await fetch(boldFontUrl).then(r => r.arrayBuffer())

  fonts = [
    {
      name: 'Inter',
      data: regular,
      weight: 400,
      style: 'normal',
    },
    {
      name: 'Inter',
      data: bold,
      weight: 700,
      style: 'normal',
    },
  ]

  return fonts
}

export async function renderAssetToSvg(assetId: string, config: any) {
  const builder =
    templates[assetId] ??
    ((cfg: any) => genericNode(cfg, assetId))

  const node = builder(config)

  const svg = await satori(node, {
    width: config.width ?? 400,
    height: config.height ?? 200,
    fonts: await loadFonts(),
  })

  return svg
}
export function downloadSvg(svg: string, filename: string) {
  const blob = new Blob([svg], {
    type: 'image/svg+xml',
  })

  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')

  a.href = url
  a.download = filename

  a.click()

  URL.revokeObjectURL(url)
}
export async function downloadPng(
  svg: string,
  filename: string
) {
  const blob = new Blob([svg], {
    type: 'image/svg+xml',
  })

  const url = URL.createObjectURL(blob)

  const img = new Image()

  await new Promise<void>((resolve) => {
    img.onload = () => resolve()
    img.src = url
  })

  const canvas = document.createElement('canvas')

  canvas.width = img.width
  canvas.height = img.height

  const ctx = canvas.getContext('2d')!

  ctx.drawImage(img, 0, 0)

  const png = await new Promise<Blob>((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), 'image/png')
  })

  const pngUrl = URL.createObjectURL(png)

  const a = document.createElement('a')

  a.href = pngUrl
  a.download = filename

  a.click()

  URL.revokeObjectURL(url)
  URL.revokeObjectURL(pngUrl)
}