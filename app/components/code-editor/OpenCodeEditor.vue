<template>
  <div class="relative flex h-full flex-col items-center border-l border-slate-200 bg-white py-3">

    <!-- rail -->
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-lg transition"
      :class="open ? 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200' : 'text-slate-500 hover:bg-slate-100'"
      title="Open Code"
      @click="open = !open"
    >
      &lt;/&gt;
    </button>

    <!-- drawer -->
    <div
      v-if="open"
      class="absolute right-full top-0 z-30 mr-1 flex h-full w-[520px] flex-col overflow-hidden border-l border-slate-200 bg-white shadow-xl"
    >

      <!-- header -->
      <div class="flex items-center justify-between border-b border-slate-200 px-3 py-2">

        <div>
          <p class="text-sm font-semibold text-slate-700">
            Open Code
          </p>

          <p class="text-xs text-slate-400">
            HTML / Tailwind Editor
          </p>
        </div>

        <button
          class="text-slate-400 hover:text-slate-700"
          @click="open=false"
        >
          ✕
        </button>

      </div>

    <!-- toolbar -->
<CodeToolbar />

<!-- canvas settings -->
<div class="border-b border-slate-200 p-3 space-y-3">

  <div class="grid grid-cols-2 gap-2">

    <div>
      <label class="mb-1 block text-xs text-slate-500">
        Width
      </label>

      <input
        v-model.number="canvas.width"
        type="number"
        class="w-full rounded border border-slate-300 px-2 py-1 text-sm"
      >
    </div>

    <div>
      <label class="mb-1 block text-xs text-slate-500">
        Height
      </label>

      <input
        v-model.number="canvas.height"
        type="number"
        class="w-full rounded border border-slate-300 px-2 py-1 text-sm"
      >
    </div>

    <div>
      <label class="mb-1 block text-xs text-slate-500">
        Min Width
      </label>

      <input
        v-model.number="canvas.minWidth"
        type="number"
        class="w-full rounded border border-slate-300 px-2 py-1 text-sm"
      >
    </div>

    <div>
      <label class="mb-1 block text-xs text-slate-500">
        Min Height
      </label>

      <input
        v-model.number="canvas.minHeight"
        type="number"
        class="w-full rounded border border-slate-300 px-2 py-1 text-sm"
      >
    </div>

    <div>
      <label class="mb-1 block text-xs text-slate-500">
        Max Width
      </label>

      <input
        v-model.number="canvas.maxWidth"
        type="number"
        class="w-full rounded border border-slate-300 px-2 py-1 text-sm"
      >
    </div>

    <div>
      <label class="mb-1 block text-xs text-slate-500">
        Max Height
      </label>

      <input
        v-model.number="canvas.maxHeight"
        type="number"
        class="w-full rounded border border-slate-300 px-2 py-1 text-sm"
      >
    </div>

  </div>

</div>

<!-- editor -->
<textarea
  v-model="htmlCode"
  spellcheck="false"
  class="flex-1 resize-none border-0 bg-[#0f172a] p-5 font-mono text-[13px] leading-6 text-white outline-none"
/>

      <!-- footer -->
      <div class="space-y-2 border-t border-slate-200 p-3">

        <button
          class="w-full rounded-md bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          @click="exportSvg"
        >
          Export SVG
        </button>

        <button
          class="w-full rounded-md border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          @click="exportPng"
        >
          Export PNG
        </button>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import CodeToolbar from '~/components/code-editor/CodeToolbar.vue'
import { htmlCode } from '~/composables/useCodeEditor'

import {
 renderCodeToSvg
}
from '~/export/open-code-renderer'


import {
 downloadSvg,
 downloadPng
}
from '~/export/browser-renderer'

const open = ref(true)
const canvas = reactive({
  width: 1200,
  height: 630,
  minWidth: undefined,
  minHeight: undefined,
  maxWidth: undefined,
  maxHeight: undefined,
})

async function exportSvg(){

const svg =
await renderCodeToSvg(
htmlCode.value,
canvas
)


downloadSvg(
svg,
'template.svg'
)

}



async function exportPng(){

const svg =
await renderCodeToSvg(
htmlCode.value,
canvas
)


await downloadPng(
svg,
'template.png'
)

}
</script>