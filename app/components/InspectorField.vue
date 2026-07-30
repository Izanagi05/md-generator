<template>
  <label class="mb-1 block text-xs font-medium text-slate-500">{{ field.label }}</label>

  <input
    v-if="field.type === 'number'"
    type="number"
    :min="field.min" :max="field.max" :step="field.step || 1"
    :value="modelValue"
    @input="emit('update:modelValue', $event.target.value === '' ? null : Number($event.target.value))"
    class="field-input"
  />

  <input
    v-else-if="field.type === 'text'"
    type="text"
    :value="modelValue"
    @input="emit('update:modelValue', $event.target.value)"
    class="field-input"
  />

  <div v-else-if="field.type === 'color'" class="flex items-center gap-2">
    <input
      type="color"
      :value="modelValue || '#ffffff'"
      @input="emit('update:modelValue', $event.target.value)"
      class="h-8 w-10 rounded border border-slate-200 p-0"
    />
    <input
      type="text"
      :value="modelValue"
      @input="emit('update:modelValue', $event.target.value)"
      class="field-input"
    />
  </div>

  <select
    v-else-if="field.type === 'select'"
    :value="modelValue"
    @change="emit('update:modelValue', $event.target.value)"
    class="field-input"
  >
    <option v-for="opt in field.options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
  </select>

  <div v-else-if="field.type === 'range'" class="flex items-center gap-2">
    <input
      type="range"
      :min="field.min ?? 0" :max="field.max ?? 1" :step="field.step ?? 0.01"
      :value="modelValue"
      @input="emit('update:modelValue', Number($event.target.value))"
      class="flex-1"
    />
    <span class="w-10 text-right text-xs text-slate-500">{{ modelValue }}</span>
  </div>

  <!-- fallback: kalau ada field.type baru yang belum dikenal, jadi text input -->
  <input
    v-else
    type="text"
    :value="modelValue"
    @input="emit('update:modelValue', $event.target.value)"
    class="field-input"
  />
</template>

<script setup>
// Untuk menambah TIPE INPUT baru (mis. "vector2", "gradient", "asset-picker"):
// tinggal tambah satu blok v-else-if di atas, tidak perlu ubah file lain.
defineProps({
  field: { type: Object, required: true },
  modelValue: { default: null },
})
const emit = defineEmits(['update:modelValue'])
</script>

<style scoped>
.field-input {
  @apply w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-white focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100;
}
</style>
