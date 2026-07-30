<template>
  <div class="relative flex h-full flex-col items-center border-l border-slate-200 bg-white py-3">
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition disabled:cursor-not-allowed disabled:opacity-40"
      :class="open ? 'bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-200' : 'hover:bg-slate-100'"
      :disabled="!selectedAsset"
      title="Inspector"
      @click="open = !open"
    >
      ⚙
    </button>

    <!-- drawer inspector -->
    <div
      v-if="open && selectedAsset"
      class="absolute right-full top-0 z-30 mr-1 h-full w-72 overflow-y-auto border-l border-slate-200 bg-white shadow-xl"
    >
      <div class="flex items-center justify-between border-b border-slate-200 px-3 py-2">
        <span class="text-sm font-semibold text-slate-700">Inspector</span>
        <div class="flex items-center gap-3">
          <button type="button" class="text-xs font-medium text-slate-500 hover:text-indigo-600" @click="resetConfig">Reset</button>
          <button type="button" class="text-slate-400 hover:text-slate-600" @click="open = false">✕</button>
        </div>
      </div>

      <div class="space-y-5 p-3">
        <!-- container fields: sama untuk semua style, sumbernya containerSchema -->
        <div>
          <p class="section-label">Container</p>
          <div class="space-y-3">
            <div v-for="field in containerSchema" :key="field.key">
              <InspectorField :field="field" v-model="config[field.key]" />
            </div>
          </div>
        </div>

        <!-- custom fields: field khusus milik style yang dipilih -->
        <div v-if="selectedAsset.schema?.length">
          <p class="section-label">Opsi {{ selectedAsset.name }}</p>
          <div class="space-y-3">
            <div v-for="field in selectedAsset.schema" :key="field.key">
              <InspectorField :field="field" v-model="config[field.key]" />
            </div>
          </div>
        </div>

        <div class="border-t border-slate-200 pt-3">
          <button
            type="button"
            :disabled="exporting"
            class="w-full rounded-md bg-indigo-600 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            @click="handleExport('svg')"
          >
            {{ exporting ? 'Exporting...' : 'Export SVG' }}
          </button>
          <button
            type="button"
            :disabled="exporting"
            class="mt-2 w-full rounded-md border border-slate-200 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            @click="handleExport('png')"
          >
            {{ exporting ? 'Exporting...' : 'Export PNG' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import InspectorField from './InspectorField.vue'
import { containerSchema, selectedAsset, config, resetConfig } from '~/composables/useComponentStudio.ts'
import {
  renderTemplateStudioToSvg,
  downloadSvg,
  downloadPng,
} from '~/export/template-studio-renderer.ts'
const open = ref(false)
const exporting = ref(false)

// otomatis buka drawer tiap kali user pilih style baru dari CategoryRail
watch(selectedAsset, (val) => {
  if (val) open.value = true
})
async function handleExport(format) {
  if (!selectedAsset.value) return

  exporting.value = true
  try {
    const svg = await renderTemplateStudioToSvg(
      selectedAsset.value,
      config
    )

    if (format === 'svg') {
      downloadSvg(svg, `${selectedAsset.value.id}.svg`)
    } else {
      await downloadPng(svg, `${selectedAsset.value.id}.png`)
    }
  } finally {
    exporting.value = false
  }
}
</script>

<style scoped>
.section-label {
  @apply mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400;
}
</style>
