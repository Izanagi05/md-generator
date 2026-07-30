import { computed, ref } from 'vue'
import { defaultHtml } from '~/export/templates/html/default'

export type EditorMode = 'html' | 'tailwind'

export const editorMode = ref<EditorMode>('tailwind')

export const htmlCode = ref(defaultHtml)

export const previewHtml = computed(() => {
  return htmlCode.value
})

export const htmlExportConfig = reactive({
  width: 1200,
  height: 630,

  minWidth: 1200,
  minHeight: 630,

  maxWidth: null,
  maxHeight: null,

  padding: 0,
  background: '#ffffff',
})
export function resetEditor() {
  htmlCode.value = defaultHtml
}

export function setMode(mode: EditorMode) {
  editorMode.value = mode
}