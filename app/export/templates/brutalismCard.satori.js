/**
 * Satori butuh node tree berbentuk { type, props: { style, children } }.
 * Style HARUS plain object (bukan class Tailwind), karena Satori cuma
 * paham flexbox + subset CSS terbatas.
 *
 * Fungsi ini sengaja dibuat MIRROR 1:1 dari templates/BrutalismCardTemplate.vue
 * supaya hasil export identik dengan preview. Kalau ubah satu, cek juga yang lain.
 */
export function brutalismCardNode(config) {
  const children = []

  if (config.title) {
    children.push({
      type: 'h3',
      props: {
        style: {
          fontSize: 94,
          fontWeight: 900,
          textTransform: 'uppercase',
          letterSpacing: -0.5,
          color: '#000000',
          margin: 0,
        },
        children: config.title,
      },
    })
  }

  if (config.subtitle) {
    children.push({
      type: 'p',
      props: {
        style: {
          fontSize: 14,
          fontWeight: 500,
          color: 'rgba(0,0,0,0.7)',
          margin: 0,
        },
        children: config.subtitle,
      },
    })
  }

  if (config.buttonText) {
    children.push({
      type: 'div', // pakai div, bukan <button> — Satori tidak render elemen form
      props: {
        style: {
          display: 'flex',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          background: config.buttonBg || '#000000',
          color: config.buttonColor || '#ffffff',
          borderRadius: config.buttonRadius ?? 0,
          border: config.buttonBorder || 'none',
          padding: `${config.buttonPaddingY ?? 8}px ${config.buttonPaddingX ?? 16}px`,
        },
        children: config.buttonText,
      },
    })
  }

  // outer wrapper = Container config (width/height/bg/border/dst) + layout flex
  return {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: config.direction || 'column',
        gap: config.gap ?? 12,
        alignItems: config.align || 'flex-start',
        justifyContent: config.justify || 'center',
        width: config.width,
        height: config.height,
        padding: config.padding ?? 0,
        margin: config.margin ?? 0,
        background: config.background,
        border: config.border || undefined,
        borderRadius: config.borderRadius ?? 0,
        opacity: config.opacity ?? 1,
      },
      children,
    },
  }
}
