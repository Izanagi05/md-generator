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
      <h3 v-if="config.title" class="text-lg font-black uppercase leading-tight tracking-tight text-black">
        {{ config.title }}
      </h3>

      <p v-if="config.subtitle" class="text-sm font-medium text-black/70">
        {{ config.subtitle }}
      </p>

      <button
        v-if="config.buttonText"
        type="button"
        class="font-bold uppercase tracking-wide"
        :style="{
          background: config.buttonBg || '#000000',
          color: config.buttonColor || '#ffffff',
          borderRadius: `${config.buttonRadius ?? 0}px`,
          border: config.buttonBorder || 'none',
          padding: `${config.buttonPaddingY ?? 8}px ${config.buttonPaddingX ?? 16}px`,
        }"
      >
        {{ config.buttonText }}
      </button>
    </div>
  </template>

  <script setup>
  // Komponen ini HANYA render isi konten (title/subtitle/button + layout flex).
  // Kotak luar (width/height/bg/border/shadow/dll dari Container) tetap
  // dikontrol oleh ComponentStudioPage lewat `previewStyle`, supaya
  // Container System tetap berlaku sama untuk semua asset.
  defineProps({
    config: { type: Object, required: true },
  })
  </script>
