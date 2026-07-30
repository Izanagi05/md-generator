<template>
  <div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">

    <div class="flex rounded-md border border-slate-300 overflow-hidden">

      <button
        class="px-3 py-1 text-sm"
        :class="editorMode==='html'
          ? 'bg-indigo-600 text-white'
          : 'bg-white'"
        @click="setMode('html')"
      >
        HTML
      </button>

      <button
        class="px-3 py-1 text-sm border-l border-slate-300"
        :class="editorMode==='tailwind'
          ? 'bg-indigo-600 text-white'
          : 'bg-white'"
        @click="setMode('tailwind')"
      >
        Tailwind
      </button>

    </div>

    <button
      class="rounded border border-slate-300 px-3 py-1 text-sm"
      @click="resetEditor"
    >
      Reset
    </button>

  </div>
</template>

<script setup lang="ts">
import {
  editorMode,
  setMode,
  resetEditor
} from '~/composables/useCodeEditor'
</script>