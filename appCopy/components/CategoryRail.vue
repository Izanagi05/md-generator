<template>
  <div class="relative flex h-full flex-col items-center gap-1 border-r border-slate-200 bg-white py-3">
    <button
      v-for="cat in categories"
      :key="cat.id"
      type="button"
      class="group relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-base transition"
      :class="activeCategory?.id === cat.id
        ? 'bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-200'
        : 'text-slate-500 hover:bg-slate-100'"
      @click="toggleCategory(cat)"
    >
      {{ cat.icon }}
      <!-- tooltip nama kategori -->
      <span
        class="pointer-events-none absolute left-full z-20 ml-2 whitespace-nowrap rounded bg-slate-800 px-2 py-1 text-xs text-white opacity-0 shadow transition group-hover:opacity-100"
      >
        {{ cat.name }}
      </span>
    </button>

    <!-- flyout: daftar style template dalam kategori aktif -->
    <div
      v-if="activeCategory"
      class="absolute left-full top-0 z-30 ml-1 h-full w-64 overflow-y-auto border-r border-slate-200 bg-white shadow-xl"
    >
      <div class="flex items-center justify-between border-b border-slate-200 p-2">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari style..."
          class="w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
        <button type="button" class="ml-2 text-slate-400 hover:text-slate-600" @click="activeCategory = null">✕</button>
      </div>

      <p class="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {{ activeCategory.name }}
      </p>

      <button
        v-for="asset in filteredAssets"
        :key="asset.id"
        type="button"
        class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition"
        :class="selectedAsset?.id === asset.id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'"
        @click="selectAsset(asset)"
      >
        <img :src="asset.thumbnail" :alt="asset.name" class="h-8 w-8 flex-shrink-0 rounded border border-slate-200 object-cover" />
        <span class="truncate">{{ asset.name }}</span>
      </button>

      <p v-if="filteredAssets.length === 0" class="px-3 py-6 text-center text-xs text-slate-400">
        Style tidak ditemukan
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

import { categories, selectedAsset, selectAsset } from '~/composables/useComponentStudio.ts'
const activeCategory = ref(categories.value[0] ?? null)

if (categories.value[0]?.assets.length) {
  selectAsset(categories.value[0].assets[0])
}
const searchQuery = ref('')

function toggleCategory(cat) {
  activeCategory.value = activeCategory.value?.id === cat.id ? null : cat
  searchQuery.value = ''
} 
const filteredAssets = computed(() => {
  if (!activeCategory.value) return []
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return activeCategory.value.assets
  return activeCategory.value.assets.filter((a) => a.name.toLowerCase().includes(q))
})
</script>
