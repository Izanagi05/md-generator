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
      class="text-xl font-black uppercase tracking-tight text-black"
    >
      {{ config.title }}
    </h3>

    <p
      v-if="config.subtitle"
      class="text-sm font-medium text-black/70"
    >
      {{ config.subtitle }}
    </p>

    <button
      v-if="config.buttonText"
      type="button"
      class="font-bold uppercase tracking-wide"
      :style="{
        background: config.buttonBg || '#22c55e',
        color: config.buttonColor || '#ffffff',
        borderRadius: `${config.buttonRadius ?? 0}px`,
        border: config.buttonBorder || '3px solid #000000',
        padding: `${config.buttonPaddingY ?? 8}px ${config.buttonPaddingX ?? 16}px`,
        boxShadow: '4px 4px 0 #000000',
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