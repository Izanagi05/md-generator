<template>
  <div class="h-screen w-full bg-slate-100 text-slate-800">
    <div class="grid h-full grid-cols-12">

      <!-- col-span-1 — rail kategori (sidebar), component terpisah -->
      <div class="col-span-1 h-full">
        <CategoryRail />
      </div>

      <!-- col-span-10 — live preview -->
      <main class="col-span-10 flex h-full flex-col bg-slate-50">
        <div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
          <span class="text-sm font-medium text-slate-700">
            {{ selectedAsset?.name ?? 'Belum ada style dipilih' }}
          </span>

          <div v-if="selectedAsset" class="flex items-center gap-1">
            <button type="button" class="preview-btn" @click="zoom = Math.max(0.25, +(zoom - 0.1).toFixed(2))">−</button>
            <span class="w-10 text-center text-xs text-slate-500">{{ Math.round(zoom * 100) }}%</span>
            <button type="button" class="preview-btn" @click="zoom = Math.min(3, +(zoom + 0.1).toFixed(2))">+</button>
            <button type="button" class="preview-btn" @click="zoom = 1">Fit</button>
          </div>
        </div>

        <div class="flex flex-1 items-center justify-center overflow-auto p-10">
          <!--
            NOTE (Satori): preview ini masih pakai <div> + inline style sebagai
            approximation. Nanti tinggal ganti isi block ini dengan hasil render
            Satori (image/svg dari server) supaya preview 1:1 identik dengan
            hasil export — properti yang dipakai (width/height/bg/radius/dst)
            sudah didesain 1:1 sama dengan yang bakal dikirim ke Satori.
          -->
          <div
            v-if="selectedAsset"
            class="flex items-center justify-center overflow-hidden transition-all duration-150"
            :style="previewStyle"
          >
            <!-- asset dengan template sendiri (flex/button/dll custom) -->
            <component
              v-if="selectedAsset.preview"
              :is="selectedAsset.preview"
              :config="config"
            />
            <!-- fallback generic untuk asset yang belum punya template khusus -->
            <span v-else class="select-none text-sm font-medium" :style="{ color: previewTextColor }">
              {{ config.title || config.label || selectedAsset.name }}
            </span>
          </div>

          <p v-else class="text-sm text-slate-400">
            Klik salah satu icon kategori di rail kiri, lalu pilih style-nya
          </p>
        </div>
      </main>

      <!-- col-span-1 — rail inspector, component terpisah -->
      <div class="col-span-1 h-full">
        <InspectorRail />
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CategoryRail from '~/components/CategoryRail.vue'
import InspectorRail from '~/components/InspectorRail.vue'
import { selectedAsset, config } from '~/composables/useComponentStudio'

const zoom = ref(1)

const shadowMap = {
  none: 'none',
  sm: '0 1px 2px rgba(0,0,0,.08)',
  md: '0 6px 16px rgba(0,0,0,.12)',
  lg: '0 12px 28px rgba(0,0,0,.16)',
  xl: '0 24px 48px rgba(0,0,0,.2)',
}

const previewStyle = computed(() => {
  const c = config
  return {
    width: c.width ? `${c.width}px` : 'auto',
    height: c.height ? `${c.height}px` : 'auto',
    minWidth: c.minWidth ? `${c.minWidth}px` : undefined,
    maxWidth: c.maxWidth ? `${c.maxWidth}px` : undefined,
    minHeight: c.minHeight ? `${c.minHeight}px` : undefined,
    maxHeight: c.maxHeight ? `${c.maxHeight}px` : undefined,
    aspectRatio: c.aspectRatio || undefined,
    padding: `${c.padding ?? 0}px`,
    margin: `${c.margin ?? 0}px`,
    background: c.background,
    border: c.border || 'none',
    borderRadius: `${c.borderRadius ?? 0}px`,
    boxShadow: shadowMap[c.shadow] || 'none',
    opacity: c.opacity ?? 1,
    transform: `scale(${(c.scale ?? 1) * zoom.value}) rotate(${c.rotation ?? 0}deg)`,
  }
})

// pilih warna teks preview otomatis (putih/hitam) berdasar kecerahan bg
const previewTextColor = computed(() => {
  const hex = (config.background || '#000000').replace('#', '')
  if (hex.length !== 6) return '#ffffff'
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 150 ? '#111111' : '#ffffff'
})
</script>

<style scoped>
.preview-btn {
  @apply rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700;
}
</style>
