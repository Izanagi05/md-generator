<template>
  <div
    class="flex h-full w-full"
    :style="{
      flexDirection: config.direction || 'column',
      gap: `${config.gap ?? 10}px`,
      alignItems: config.align || 'flex-start',
      justifyContent: config.justify || 'center',
    }"
  >
    <h3
      v-if="config.title"
      class="text-xl font-semibold tracking-tight text-slate-900"
    >
      {{ config.title }}
    </h3>

    <p
      v-if="config.subtitle"
      class="text-sm leading-relaxed text-slate-600"
    >
      {{ config.subtitle }}
    </p>

    <button
      v-if="config.buttonText"
      type="button"
      class="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900"
      :style="{
        borderRadius: `${config.buttonRadius ?? 8}px`,
        background: config.buttonBg || '#ffffff',
        color: config.buttonColor || '#0f172a',
        border: config.buttonBorder || '1px solid #cbd5e1',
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