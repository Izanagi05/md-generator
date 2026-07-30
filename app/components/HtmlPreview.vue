<template>
  <main class="flex h-full flex-col bg-slate-50">

    <div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
      <span class="text-sm font-medium text-slate-700">
        {{ selectedAsset?.name ?? 'Open Code Preview' }}
      </span>

      <div class="flex items-center gap-1">
        <button class="preview-btn" @click="zoom = Math.max(.25, +(zoom-.1).toFixed(2))">−</button>
        <span class="w-10 text-center text-xs text-slate-500">
          {{ Math.round(zoom*100) }}%
        </span>
        <button class="preview-btn" @click="zoom = Math.min(3, +(zoom+.1).toFixed(2))">+</button>
        <button class="preview-btn" @click="zoom=1">
          Fit
        </button>
      </div>
    </div>

    <div class="flex flex-1 items-center justify-center overflow-auto p-10">

  <div
  class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition-all"
  :style="{
    width:`${htmlExportConfig.width}px`,
    height:`${htmlExportConfig.height}px`,
    minWidth: htmlExportConfig.minWidth
      ? `${htmlExportConfig.minWidth}px`
      : undefined,
    minHeight: htmlExportConfig.minHeight
      ? `${htmlExportConfig.minHeight}px`
      : undefined,
    maxWidth: htmlExportConfig.maxWidth
      ? `${htmlExportConfig.maxWidth}px`
      : undefined,
    maxHeight: htmlExportConfig.maxHeight
      ? `${htmlExportConfig.maxHeight}px`
      : undefined,

    transform:`scale(${zoom})`,
    transformOrigin:'center'
  }"
>

        <div
          class="h-full w-full"
          v-html="htmlCode"
        />

      </div>

    </div>

  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { selectedAsset } from '~/composables/useComponentStudio'
import {
  htmlCode,
  htmlExportConfig
} from '~/composables/useCodeEditor'

const zoom = ref(1)

</script>

<style scoped>
.preview-btn{
  @apply rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700;
}
</style>