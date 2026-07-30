import { ref, reactive } from 'vue'
import BrutalismCardTemplate from '~/components/templatesComp/BrutalismCardTemplate.vue'
import CardMinimalTemplate from '~/components/templatesComp/CardMinimalTemplate.vue'
import CardGlassTemplate from '~/components/templatesComp/CardGlassTemplate.vue'
import CardNeoBrutalTemplate from '~/components/templatesComp/CardNeoBrutalTemplate.vue'

/* =====================================================================
 * Ini "store" ringan tanpa Pinia — ref/reactive di scope module bersifat
 * singleton selama app hidup, jadi semua komponen yang import file ini
 * berbagi state yang sama. Kalau nanti butuh lebih besar (persist,
 * devtools, dsb) tinggal migrasi isi file ini ke Pinia store.
 * =================================================================== */

/* =====================================================================
 * CONTAINER SCHEMA — konfigurasi global yang berlaku ke SEMUA style/asset
 * (mengikuti "Container System" PRD-002 #7). Tambah field baru kapan saja
 * lewat addContainerField() di bawah, tanpa ubah komponen manapun.
 * =================================================================== */

export const containerSchema = ref([
  { key: 'width', label: 'Width (px)', type: 'number', min: 0 },
  { key: 'height', label: 'Height (px)', type: 'number', min: 0 },
  { key: 'minWidth', label: 'Min Width (px)', type: 'number', min: 0 },
  { key: 'maxWidth', label: 'Max Width (px)', type: 'number', min: 0 },
  { key: 'minHeight', label: 'Min Height (px)', type: 'number', min: 0 },
  { key: 'maxHeight', label: 'Max Height (px)', type: 'number', min: 0 },
  { key: 'aspectRatio', label: 'Aspect Ratio (mis. 16/9)', type: 'text' },
  { key: 'padding', label: 'Padding (px)', type: 'number', min: 0 },
  { key: 'margin', label: 'Margin (px)', type: 'number', min: 0 },
  { key: 'background', label: 'Background', type: 'color' },
  { key: 'border', label: 'Border (css)', type: 'text' },
  { key: 'borderRadius', label: 'Rounded (px)', type: 'number', min: 0 },
  {
    key: 'shadow', label: 'Shadow', type: 'select',
    options: [
      { value: 'none', label: 'None' },
      { value: 'sm', label: 'Small' },
      { value: 'md', label: 'Medium' },
      { value: 'lg', label: 'Large' },
      { value: 'xl', label: 'Extra Large' },
    ],
  },
  { key: 'opacity', label: 'Opacity', type: 'range', min: 0, max: 1, step: 0.05 },
  { key: 'scale', label: 'Scale', type: 'range', min: 0.2, max: 3, step: 0.05 },
  { key: 'rotation', label: 'Rotation (deg)', type: 'range', min: -180, max: 180, step: 1 },
])

const defaultContainerConfig = {
  width: 280,
  height: 180,
  minWidth: null,
  maxWidth: null,
  minHeight: null,
  maxHeight: null,
  aspectRatio: '',
  padding: 20,
  margin: 0,
  background: '#ffffff',
  border: '',
  borderRadius: 12,
  shadow: 'sm',
  opacity: 1,
  scale: 1,
  rotation: 0,
}


/* =====================================================================
 * DATA — struktur: Category -> daftar Style Template (asset) di bawahnya.
 * TODO: ganti isi array ini dengan fetch('/api/categories') / JSON kamu.
 * Bentuknya harus sama: { id, name, icon, assets: [...] }
 * Tiap asset: { id, name, thumbnail, defaultConfig, schema[] }.
 * `schema` = field KHUSUS style itu, di luar container fields di atas.
 * =================================================================== */
export const categories = ref([
  {
    id: 'card',
    name: 'Card',
    icon: '▢',
    assets: [
        {
        id: 'card-brutalism',
        name: 'Brutalism Card',
        thumbnail: 'https://placehold.co/64x64/fef08a/000000?text=BRU',
        defaultConfig: {
          ...defaultContainerConfig,
          background: '#fef08a',
          border: '4px solid #000000',
          borderRadius: 0,
          shadow: 'lg',
          direction: 'column',
          gap: 12,
          align: 'flex-start',
          justify: 'center',
          title: 'Brutalism Card',
          subtitle: 'Bold. Raw. Unapologetic.',
          buttonText: 'Learn more',
          buttonBg: '#000000',
          buttonColor: '#fef08a',
          buttonRadius: 0,
          buttonPaddingX: 16,
          buttonPaddingY: 8,
          buttonBorder: '2px solid #000000',
        },
        schema: [
          { key: 'title', label: 'Judul', type: 'text' },
          { key: 'subtitle', label: 'Subjudul', type: 'text' },
          {
            key: 'direction', label: 'Arah Layout', type: 'select',
            options: [
              { value: 'column', label: 'Column (vertikal)' },
              { value: 'row', label: 'Row (horizontal)' },
            ],
          },
          { key: 'gap', label: 'Gap (px)', type: 'number', min: 0 },
          {
            key: 'align', label: 'Align Items', type: 'select',
            options: [
              { value: 'flex-start', label: 'Start' },
              { value: 'center', label: 'Center' },
              { value: 'flex-end', label: 'End' },
              { value: 'stretch', label: 'Stretch' },
            ],
          },
          {
            key: 'justify', label: 'Justify Content', type: 'select',
            options: [
              { value: 'flex-start', label: 'Start' },
              { value: 'center', label: 'Center' },
              { value: 'flex-end', label: 'End' },
              { value: 'space-between', label: 'Space Between' },
            ],
          },
          { key: 'buttonText', label: 'Teks Button', type: 'text' },
          { key: 'buttonBg', label: 'Button Background', type: 'color' },
          { key: 'buttonColor', label: 'Button Text Color', type: 'color' },
          { key: 'buttonRadius', label: 'Button Radius (px)', type: 'number', min: 0 },
          { key: 'buttonPaddingX', label: 'Button Padding X (px)', type: 'number', min: 0 },
          { key: 'buttonPaddingY', label: 'Button Padding Y (px)', type: 'number', min: 0 },
          { key: 'buttonBorder', label: 'Button Border (css)', type: 'text' },
        ],
        preview: BrutalismCardTemplate,
      },
      {
        id: 'card-minimal',
        name: 'Minimal Card',
        thumbnail: 'https://placehold.co/64x64/ffffff/0f172a?text=MIN',
        defaultConfig: {
          ...defaultContainerConfig,
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          shadow: 'sm',
          direction: 'column',
          gap: 10,
          align: 'flex-start',
          justify: 'center',
          title: 'Minimal Card',
          subtitle: 'Clean. Simple. Modern.',
          buttonText: 'Explore',
          buttonBg: '#ffffff',
          buttonColor: '#0f172a',
          buttonRadius: 8,
          buttonPaddingX: 14,
          buttonPaddingY: 8,
          buttonBorder: '1px solid #cbd5e1',
        },
        schema: [
          { key: 'title', label: 'Judul', type: 'text' },
          { key: 'subtitle', label: 'Subjudul', type: 'text' },
          { key: 'buttonText', label: 'Teks Button', type: 'text' },
        ],
        preview: CardMinimalTemplate,
      },
      {
        id: 'card-glass',
        name: 'Glass Card',
        thumbnail: 'https://placehold.co/64x64/0f172a/ffffff?text=GLS',
        defaultConfig: {
          ...defaultContainerConfig,
          background: 'rgba(15, 23, 42, 0.82)',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: 20,
          shadow: 'lg',
          direction: 'column',
          gap: 12,
          align: 'flex-start',
          justify: 'center',
          title: 'Glass Card',
          subtitle: 'Soft blur aesthetic.',
          buttonText: 'Read more',
          buttonBg: 'rgba(255,255,255,0.16)',
          buttonColor: '#ffffff',
          buttonRadius: 14,
          buttonPaddingX: 16,
          buttonPaddingY: 8,
          buttonBorder: '1px solid rgba(255,255,255,0.24)',
        },
        schema: [
          { key: 'title', label: 'Judul', type: 'text' },
          { key: 'subtitle', label: 'Subjudul', type: 'text' },
          { key: 'buttonText', label: 'Teks Button', type: 'text' },
        ],
        preview: CardGlassTemplate,
      },
      {
        id: 'card-neo-brutal',
        name: 'Neo Brutal Card',
        thumbnail: 'https://placehold.co/64x64/22c55e/000000?text=NEO',
        defaultConfig: {
          ...defaultContainerConfig,
          background: '#f8fafc',
          border: '3px solid #000000',
          borderRadius: 0,
          shadow: 'lg',
          direction: 'column',
          gap: 12,
          align: 'flex-start',
          justifyContent: 'center',
          title: 'Neo Brutal Card',
          subtitle: 'Sharp, loud, and bold.',
          buttonText: 'Get started',
          buttonBg: '#22c55e',
          buttonColor: '#ffffff',
          buttonRadius: 0,
          buttonPaddingX: 16,
          buttonPaddingY: 8,
          buttonBorder: '3px solid #000000',
        },
        schema: [
          { key: 'title', label: 'Judul', type: 'text' },
          { key: 'subtitle', label: 'Subjudul', type: 'text' },
          { key: 'buttonText', label: 'Teks Button', type: 'text' },
        ],
        preview: CardNeoBrutalTemplate,
      },
      
      {
        id: 'card-brutalism',
        name: 'Brutalism Card',
        thumbnail: 'https://placehold.co/64x64/fef08a/000000?text=BRU',
        defaultConfig: {
          ...defaultContainerConfig,
          background: '#fef08a', border: '4px solid #000000', borderRadius: 0, shadow: 'lg',
          // --- layout (flex) ---
          direction: 'column', gap: 12, align: 'flex-start', justify: 'center',
          // --- konten ---
          title: 'Brutalism Card',
          subtitle: 'Bold. Raw. Unapologetic.',
          buttonText: 'Learn more',
          buttonBg: '#000000',
          buttonColor: '#fef08a',
          buttonRadius: 0,
          buttonPaddingX: 16,
          buttonPaddingY: 8,
          buttonBorder: '2px solid #000000',
        },
        schema: [
          { key: 'title', label: 'Judul', type: 'text' },
          { key: 'subtitle', label: 'Subjudul', type: 'text' },
          {
            key: 'direction', label: 'Arah Layout', type: 'select',
            options: [
              { value: 'column', label: 'Column (vertikal)' },
              { value: 'row', label: 'Row (horizontal)' },
            ],
          },
          { key: 'gap', label: 'Gap (px)', type: 'number', min: 0 },
          {
            key: 'align', label: 'Align Items', type: 'select',
            options: [
              { value: 'flex-start', label: 'Start' },
              { value: 'center', label: 'Center' },
              { value: 'flex-end', label: 'End' },
              { value: 'stretch', label: 'Stretch' },
            ],
          },
          {
            key: 'justify', label: 'Justify Content', type: 'select',
            options: [
              { value: 'flex-start', label: 'Start' },
              { value: 'center', label: 'Center' },
              { value: 'flex-end', label: 'End' },
              { value: 'space-between', label: 'Space Between' },
            ],
          },
          { key: 'buttonText', label: 'Teks Button', type: 'text' },
          { key: 'buttonBg', label: 'Button Background', type: 'color' },
          { key: 'buttonColor', label: 'Button Text Color', type: 'color' },
          { key: 'buttonRadius', label: 'Button Radius (px)', type: 'number', min: 0 },
          { key: 'buttonPaddingX', label: 'Button Padding X (px)', type: 'number', min: 0 },
          { key: 'buttonPaddingY', label: 'Button Padding Y (px)', type: 'number', min: 0 },
          { key: 'buttonBorder', label: 'Button Border (css)', type: 'text' },
        ],
        // asset ini punya template preview sendiri (lihat templates/BrutalismCardTemplate.vue)
        preview: BrutalismCardTemplate,
      },
      {
        id: 'card-minimalist-md',
        name: 'Minimalist Card MD',
        thumbnail: 'https://placehold.co/64x64/ffffff/0f172a?text=MIN',
        defaultConfig: {
          ...defaultContainerConfig,
          background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 12, shadow: 'sm',
        },
        schema: [{ key: 'title', label: 'Judul', type: 'text' }],
      },
      {
        id: 'card-futuristic-md',
        name: 'Futuristic Card MD',
        thumbnail: 'https://placehold.co/64x64/0f172a/22d3ee?text=FUT',
        defaultConfig: {
          ...defaultContainerConfig,
          background: '#0f172a', border: '1px solid #22d3ee', borderRadius: 16, shadow: 'lg',
        },
        schema: [{ key: 'title', label: 'Judul', type: 'text' }],
      },
    ],
  },
  {
    id: 'hero',
    name: 'Hero',
    icon: '◧',
    assets: [
      {
        id: 'hero-basic',
        name: 'Hero Banner',
        thumbnail: 'https://placehold.co/64x64/0f172a/ffffff?text=Hero',
        defaultConfig: { ...defaultContainerConfig, width: 600, height: 200, background: '#0f172a' },
        schema: [{ key: 'title', label: 'Judul', type: 'text' }],
      },
    ],
  },
  {
    id: 'badge',
    name: 'Badge',
    icon: '●',
    assets: [
      {
        id: 'badge-basic',
        name: 'Badge',
        thumbnail: 'https://placehold.co/64x64/6366f1/ffffff?text=Badge',
        defaultConfig: { ...defaultContainerConfig, width: 140, height: 32, borderRadius: 999, background: '#6366f1' },
        schema: [{ key: 'label', label: 'Label', type: 'text' }],
      },
    ],
  },
  {
    id: 'skill-matrix',
    name: 'Skill Matrix',
    icon: '▤',
    assets: [
      {
        id: 'skill-matrix-basic',
        name: 'Skill Matrix',
        thumbnail: 'https://placehold.co/64x64/059669/ffffff?text=Skill',
        defaultConfig: { ...defaultContainerConfig, width: 480, height: 220 },
        schema: [],
      },
    ],
  },
  {
    id: 'timeline',
    name: 'Timeline',
    icon: '⏱',
    assets: [
      {
        id: 'timeline-basic',
        name: 'Timeline',
        thumbnail: 'https://placehold.co/64x64/d97706/ffffff?text=Time',
        defaultConfig: { ...defaultContainerConfig, width: 520, height: 140 },
        schema: [],
      },
    ],
  },
  {
    id: 'architecture',
    name: 'Architecture',
    icon: '⌂',
    assets: [
      {
        id: 'architecture-basic',
        name: 'Architecture',
        thumbnail: 'https://placehold.co/64x64/334155/ffffff?text=Arch',
        defaultConfig: { ...defaultContainerConfig, width: 520, height: 280 },
        schema: [],
      },
    ],
  },
  {
    id: 'divider',
    name: 'Divider',
    icon: '─',
    assets: [
      {
        id: 'divider-basic',
        name: 'Divider',
        thumbnail: 'https://placehold.co/64x64/94a3b8/ffffff?text=Div',
        defaultConfig: { ...defaultContainerConfig, width: 500, height: 4, background: '#cbd5e1', borderRadius: 999 },
        schema: [],
      },
    ],
  },
  {
    id: 'terminal',
    name: 'Terminal',
    icon: '⌨',
    assets: [
      {
        id: 'terminal-basic',
        name: 'Terminal',
        thumbnail: 'https://placehold.co/64x64/020617/22c55e?text=%3E_',
        defaultConfig: { ...defaultContainerConfig, width: 480, height: 220, background: '#0b1120' },
        schema: [{ key: 'title', label: 'Command', type: 'text' }],
      },
    ],
  },
  {
    id: 'footer',
    name: 'Footer',
    icon: '▭',
    assets: [
      {
        id: 'footer-basic',
        name: 'Footer',
        thumbnail: 'https://placehold.co/64x64/1e293b/ffffff?text=Foot',
        defaultConfig: { ...defaultContainerConfig, width: 600, height: 100, background: '#1e293b' },
        schema: [],
      },
    ],
  },
])

/* =====================================================================
 * SHARED STATE
 * =================================================================== */
export const selectedAsset = ref(null)
export const config = reactive({})

function applyConfig(source) {
  Object.keys(config).forEach((k) => delete config[k])
  Object.assign(config, JSON.parse(JSON.stringify(source)))
}

export function selectAsset(asset) {
  selectedAsset.value = asset
  applyConfig(asset.defaultConfig)
}
// selected data awal
if (!selectedAsset.value && categories.value.length) {
  selectAsset(categories.value[0].assets[0])
}

export function resetConfig() {
  if (!selectedAsset.value) return
  applyConfig(selectedAsset.value.defaultConfig)
}

/* =====================================================================
 * PUBLIC API — cara nambah kategori/style/field inspector nanti tanpa
 * ubah komponen manapun. Contoh pemakaian dari file lain:
 *
 *   import { addContainerField, addAsset, addCategory }
 *     from '@/composables/useComponentStudio'
 *
 *   addContainerField({ key: 'blur', label: 'Blur (px)', type: 'number' })
 *   addAsset('card', { id:'card-glass', name:'Glass Card', thumbnail:'...',
 *     defaultConfig: {...}, schema: [] })
 *   addCategory({ id:'cta', name:'CTA', icon:'▶', assets: [] })
 * =================================================================== */
export function addContainerField(field) {
  containerSchema.value.push(field)
}

export function addAsset(categoryId, asset) {
  const category = categories.value.find((c) => c.id === categoryId)
  if (category) category.assets.push(asset)
}

export function addCategory(category) {
  categories.value.push(category)
}
