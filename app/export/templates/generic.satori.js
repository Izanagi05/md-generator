/**
 * Fallback generic — dipakai untuk asset yang di preview Vue-nya JUGA
 * masih pakai fallback generic (belum punya templates/*.vue sendiri).
 * Cuma render kotak + 1 baris teks, mirror dari fallback di ComponentStudioPage.vue:
 *
 *   <span>{{ config.title || config.label || selectedAsset.name }}</span>
 */
export function genericNode(config, fallbackText = '') {
  const text = config.title || config.label || fallbackText

  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: config.width,
        height: config.height,
        padding: config.padding ?? 0,
        margin: config.margin ?? 0,
        background: config.background,
        border: config.border || undefined,
        borderRadius: config.borderRadius ?? 0,
        opacity: config.opacity ?? 1,
      },
      children: {
        type: 'span',
        props: {
          style: { fontSize: 14, fontWeight: 500, color: '#ffffff' },
          children: text,
        },
      },
    },
  }
}
