// ~/export/template-studio-renderer.ts
import { createApp, h, nextTick, type Component } from 'vue'
import satori from 'satori'

import regularFontUrl from '~/assets/fonts/Inter-Regular.ttf'
import boldFontUrl from '~/assets/fonts/Inter-Bold.ttf'

import { htmlToStudioTree } from '~/export/core/html-parser'
import { studioNodeToSatori } from '~/export/core/node-to-satori'


type TemplateAsset = {
  id: string
  name?: string
  preview?: Component
}

let fonts: any[] | null = null

async function loadFonts() {
  if (fonts) return fonts

  const regular = await fetch(regularFontUrl).then((r) => r.arrayBuffer())
  const bold = await fetch(boldFontUrl).then((r) => r.arrayBuffer())

  fonts = [
    { name: 'Inter', data: regular, weight: 400, style: 'normal' },
    { name: 'Inter', data: bold, weight: 700, style: 'normal' },
  ]

  return fonts
}

function shadowToBoxShadow(shadow: string | undefined) {
  switch (shadow) {
    case 'sm':
      return '0 1px 2px rgba(0,0,0,0.08)'
    case 'md':
      return '0 4px 10px rgba(0,0,0,0.10)'
    case 'lg':
      return '0 10px 25px rgba(0,0,0,0.12)'
    case 'xl':
      return '0 20px 40px rgba(0,0,0,0.14)'
    default:
      return 'none'
  }
}

function buildTemplateShellStyle(config: any) {
  return {
    display: 'flex',
    width: config.width ? `${config.width}px` : 'auto',
    height: config.height ? `${config.height}px` : 'auto',
    minWidth: config.minWidth ? `${config.minWidth}px` : undefined,
    maxWidth: config.maxWidth ? `${config.maxWidth}px` : undefined,
    minHeight: config.minHeight ? `${config.minHeight}px` : undefined,
    maxHeight: config.maxHeight ? `${config.maxHeight}px` : undefined,
    aspectRatio: config.aspectRatio || undefined,
    padding: `${config.padding ?? 0}px`,
    margin: `${config.margin ?? 0}px`,
    background: config.background || 'transparent',
    border: config.border || 'none',
    borderRadius: `${config.borderRadius ?? 0}px`,
    opacity: `${config.opacity ?? 1}`,
    boxShadow: shadowToBoxShadow(config.shadow),
    overflow: 'hidden',
    transform: `scale(${config.scale ?? 1}) rotate(${config.rotation ?? 0}deg)`,
    transformOrigin: 'center center',
  } as Record<string, string>
}

function renderVueComponentToHtml(component: Component, config: any) {
  const host = document.createElement('div')
  host.style.position = 'fixed'
  host.style.left = '-99999px'
  host.style.top = '0'
  host.style.width = '0'
  host.style.height = '0'
  host.style.overflow = 'hidden'
  document.body.appendChild(host)

  const app = createApp({
    render: () => h(component, { config }),
  })

  app.mount(host)

  return nextTick().then(() => {
    const html = host.innerHTML
    app.unmount()
    host.remove()
    return html
  })
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Fallback untuk asset yang BELUM punya `preview` (Vue component) sendiri —
 * dipakai untuk style generic (Badge, Divider, Footer, dll yang masih
 * fallback teks-di-tengah). Tetap dikembalikan sebagai string HTML biasa,
 * supaya lewat jalur parser (htmlToStudioTree -> studioNodeToSatori) yang
 * SAMA dengan asset custom — jadi cuma 1 pipeline, nggak ada cabang logic
 * satori terpisah yang perlu dirawat dobel.
 */
function renderGenericToHtml(asset: TemplateAsset, config: any) {
  const text = escapeHtml(config.title || config.label || asset.name || asset.id)
  return `<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;">
    <span style="font-size:14px;font-weight:500;color:#ffffff;">${text}</span>
  </div>`
}

export async function renderTemplateStudioToSvg(asset: TemplateAsset, config: any) {
  // asset dengan template Vue sendiri -> render component beneran ke DOM off-screen
  // asset generic (belum punya preview) -> fallback HTML string sederhana
  const html = asset.preview
    ? await renderVueComponentToHtml(asset.preview, config)
    : renderGenericToHtml(asset, config)

  const shell = document.createElement('div')
  Object.assign(shell.style, buildTemplateShellStyle(config))
  shell.innerHTML = html
  document.body.appendChild(shell)

  const parsed = htmlToStudioTree(shell.outerHTML)
  shell.remove()

  const satoriNode = studioNodeToSatori(parsed)

  const svg = await satori(satoriNode as any, {
    width: config.width ?? 400,
    height: config.height ?? 200,
    fonts: await loadFonts(),
  })

  return svg
}

export function downloadSvg(svg: string, filename: string) {
  const blob = new Blob([svg], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()

  URL.revokeObjectURL(url)
}

export async function downloadPng(svg: string, filename: string) {
  const blob = new Blob([svg], { type: 'image/svg+xml' })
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