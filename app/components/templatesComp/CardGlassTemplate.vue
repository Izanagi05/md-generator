<template>
  <div
    class="flex h-full w-full"
    :style="{
      flexDirection: config.direction || 'column',
      gap: `${config.gap ?? 12}px`,
      alignItems: config.align || 'flex-start',
      justifyContent: config.justify || 'center',
    }"
  >
    <h3
      v-if="config.title"
      class="text-lg font-black uppercase tracking-tight text-white"
    >
      {{ config.title }}
    </h3>

    <p
      v-if="config.subtitle"
      class="text-sm font-medium text-white/75"
    >
      {{ config.subtitle }}
    </p>

    <button
      v-if="config.buttonText"
      type="button"
      class="backdrop-blur-md font-bold uppercase tracking-wide"
      :style="{
        background: config.buttonBg || 'rgba(255,255,255,0.18)',
        color: config.buttonColor || '#ffffff',
        borderRadius: `${config.buttonRadius ?? 14}px`,
        border: config.buttonBorder || '1px solid rgba(255,255,255,0.25)',
        padding: `${config.buttonPaddingY ?? 8}px ${config.buttonPaddingX ?? 16}px`,
      }"
    >
      {{ config.buttonText }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  config: { type: Object, required: true },
})
</script>