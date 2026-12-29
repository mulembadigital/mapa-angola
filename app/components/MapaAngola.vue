<script setup lang="ts">
import type { Provincia } from '~/data/provincias'
import { provinciaPaths, ANGOLA_VIEWBOX } from '~/data/mapaPaths'

const props = defineProps<{
  provinces: Provincia[]
  selected: string
  mode: 'populacao' | 'povoado'
}>()
const emit = defineEmits<{ select: [prov: Provincia] }>()

// Escala coroplética da bandeira nacional: amarelo (menos) -> vermelho -> preto (mais).
const RAMP = ['#f6c945', '#e08a28', '#c4321f', '#8c1414', '#431a18', '#171310']

// Interpolação perceptual simples entre paradas da rampa (sRGB; suficiente para 6 classes).
function rampColor(t: number) {
  const clamped = Math.min(1, Math.max(0, t))
  const pos = clamped * (RAMP.length - 1)
  const i = Math.min(RAMP.length - 2, Math.floor(pos))
  const f = pos - i
  const hex = (h: string) => [1, 3, 5].map(k => Number.parseInt(h.slice(k, k + 2), 16))
  const [r1, g1, b1] = hex(RAMP[i]!)
  const [r2, g2, b2] = hex(RAMP[i + 1]!)
  const c = (a = 0, b = 0) => Math.round(a + (b - a) * f).toString(16).padStart(2, '0')
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`
}

const popValues = computed(() =>
  props.provinces.map(p => p.censo.total ?? 0).filter(v => v > 0),
)

function metricFor(prov: Provincia) {
  if (props.mode === 'povoado') {
    const area = AREAS[prov.slug] ?? 0
    return area > 0 ? (prov.censo.total ?? 0) / area : 0
  }
  return prov.censo.total ?? 0
}

const minMax = computed(() => {
  const vals = props.provinces.map(metricFor).filter(v => v > 0)
  return { min: Math.min(...vals), max: Math.max(...vals) }
})

function logNorm(v: number) {
  const { min, max } = minMax.value
  const lo = Math.log10(Math.max(1, min))
  const hi = Math.log10(Math.max(1, max))
  return (Math.log10(Math.max(1, v)) - lo) / (hi - lo || 1)
}

function colorFor(prov: Provincia) {
  const v = metricFor(prov)
  if (!v) return '#8b8177'
  // escala logarítmica: a população/densidade é muito assimétrica entre províncias
  return rampColor(logNorm(v))
}

// Área aproximada (km²) por província, para o modo densidade.
// Valores de referência (arredondados) da nova divisão administrativa.
const AREAS: Record<string, number> = {
  bengo: 13505, benguela: 39826, bie: 70314, cabinda: 7270, cuando: 45900,
  'cuanza-norte': 19000, 'cuanza-sul': 47000, cubango: 47200, cunene: 89342,
  huambo: 34270, huila: 78500, 'icolo-e-bengo': 3600, luanda: 447,
  'lunda-norte': 102000, 'lunda-sul': 77900, malanje: 97600, moxico: 93000,
  'moxico-leste': 42000, namibe: 58200, uige: 59000, zaire: 40200,
}

const provBySlug = computed(() => new Map(props.provinces.map(p => [p.slug, p])))

const svgRef = ref<SVGSVGElement | null>(null)
const hovered = ref<string | null>(null)
const tooltip = ref<{ x: number, y: number, slug: string } | null>(null)
const labels = ref<Array<{ slug: string, text: string, x: number, y: number, fontSize: number }>>([])

// Deslocamentos de rótulo para províncias pequenas (mapa de Angola).
const LABEL_OFFSETS: Record<string, { x: number, y: number }> = {
  'lunda-sul': { x: 142, y: 536 },
  'lunda-norte': { x: -642, y: 442 },
  'malanje': { x: -642, y: -342 },
  'cuando': { x: -642, y: -342 },
  'cabinda': { x: 642, y: 0 },
  'luanda': { x: -760, y: -190 },
  'icolo-e-bengo': { x: 40, y: 250 },
}

const selectedPath = computed(() => provinciaPaths.find(p => p.id === props.selected) ?? null)
const flip = ref(false)

const fmt = (n: number | null | undefined, digits = 0) =>
  n == null ? '—' : n.toLocaleString('pt-PT', { maximumFractionDigits: digits })

const tooltipProv = computed(() => tooltip.value ? provBySlug.value.get(tooltip.value.slug) : undefined)
const tooltipMetric = computed(() => {
  const p = tooltipProv.value
  if (!p) return ''
  return props.mode === 'povoado'
    ? `${fmt(metricFor(p), 1)} hab/km²`
    : `${fmt(p.censo.total)} habitantes`
})

onMounted(() => {
  if (!svgRef.value) return
  const next: typeof labels.value = []
  svgRef.value.querySelectorAll<SVGPathElement>('path[data-slug]').forEach((path) => {
    const slug = path.dataset.slug!
    try {
      const box = path.getBBox()
      const offset = LABEL_OFFSETS[slug] ?? { x: 0, y: 0 }
      const text = provBySlug.value.get(slug)?.nome ?? slug
      next.push({
        slug,
        text,
        x: box.x + box.width / 2 + offset.x,
        y: box.y + box.height / 2 + offset.y,
        fontSize: text.length > 12 ? 330 : text.length > 10 ? 400 : 480,
      })
    }
    catch { /* geometria ainda sem layout */ }
  })
  labels.value = next
})

function trackPointer(e: MouseEvent, slug: string) {
  flip.value = e.clientX > window.innerWidth - 300
  tooltip.value = { x: e.clientX, y: e.clientY - 40, slug }
}

function onEnter(slug: string, e: MouseEvent) {
  hovered.value = slug
  trackPointer(e, slug)
}

function onMove(e: MouseEvent) {
  if (tooltip.value) trackPointer(e, tooltip.value.slug)
}

function onLeave() {
  hovered.value = null
  tooltip.value = null
}

function onSelect(slug: string) {
  const prov = provBySlug.value.get(slug)
  if (prov) emit('select', prov)
}

// A selecção é desenhada por cima (anel duplo tinta+amarelo); aqui só o hover.
const outlineColor = (slug: string) =>
  slug === hovered.value && slug !== props.selected ? '#171310' : '#fffdf7'

const labelFill = (slug: string) => {
  // sobre amarelo/vermelho claro o rótulo fica tinta; sobre tons escuros fica papel
  const prov = provBySlug.value.get(slug)
  const v = prov ? metricFor(prov) : 0
  if (!v) return '#fffdf7'
  return logNorm(v) < 0.4 ? '#171310' : '#fffdf7'
}
</script>

<template>
  <div
    class="mapa"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <svg
      ref="svgRef"
      class="mapa__svg"
      :viewBox="ANGOLA_VIEWBOX"
      role="group"
      aria-label="Mapa coroplético das províncias de Angola"
    >
      <path
        v-for="(path, i) in provinciaPaths"
        :key="path.id"
        :d="path.d"
        :data-slug="path.id"
        class="mapa__prov"
        :class="{
          'mapa__prov--selected': selected === path.id,
          'mapa__prov--hover': hovered === path.id,
        }"
        :style="{ '--i': i }"
        :fill="colorFor(provBySlug.get(path.id)!)"
        :stroke="outlineColor(path.id)"
        tabindex="0"
        role="button"
        :aria-label="`${provBySlug.get(path.id)?.nome ?? path.id} — seleccionar província`"
        :aria-pressed="selected === path.id"
        @mouseenter="onEnter(path.id, $event)"
        @focus="hovered = path.id"
        @blur="hovered = null"
        @click="onSelect(path.id)"
        @keydown.enter.prevent="onSelect(path.id)"
        @keydown.space.prevent="onSelect(path.id)"
      />
      <g v-if="selectedPath" aria-hidden="true" pointer-events="none">
        <path :d="selectedPath.d" class="mapa__ring mapa__ring--outer" />
        <path :d="selectedPath.d" class="mapa__ring mapa__ring--inner" />
      </g>
      <text
        v-for="label in labels"
        :key="label.slug"
        class="mapa__label"
        :x="label.x"
        :y="label.y"
        :font-size="label.fontSize"
        :fill="labelFill(label.slug)"
        :stroke="colorFor(provBySlug.get(label.slug)!)"
        text-anchor="middle"
        dominant-baseline="middle"
      >{{ label.text }}</text>
    </svg>

    <div
      v-if="tooltip && tooltipProv"
      class="mapa__tooltip"
      :class="{ 'mapa__tooltip--flip': flip }"
      :style="{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }"
      aria-hidden="true"
    >
      <strong>{{ tooltipProv.nome }}</strong>
      <span>{{ tooltipMetric }}</span>
      <small>{{ tooltipProv.municipios.length }} municípios · sede {{ tooltipProv.sede }}</small>
    </div>
  </div>
</template>

<style scoped>
.mapa {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-height: 320px;
}

.mapa__svg {
  display: block;
  width: 100%;
  height: 100%;
  max-height: 100%;
  filter: drop-shadow(0 18px 28px rgba(23, 19, 16, 0.16));
}

.mapa__prov {
  stroke-width: 28;
  stroke-linejoin: round;
  cursor: pointer;
  outline: none;
  transition: fill 0.3s ease, stroke 0.2s ease;
  animation: prov-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: calc(var(--i) * 16ms);
}

@keyframes prov-in {
  from { opacity: 0.2; }
  to { opacity: 1; }
}

.mapa__prov:hover,
.mapa__prov:focus-visible,
.mapa__prov--hover {
  stroke-width: 64;
}

.mapa__ring {
  fill: none;
  stroke-linejoin: round;
  pointer-events: none;
}

.mapa__ring--outer {
  stroke: #171310;
  stroke-width: 100;
}

.mapa__ring--inner {
  stroke: #f6c945;
  stroke-width: 36;
}

@media (prefers-reduced-motion: reduce) {
  .mapa__prov {
    animation: none;
  }
}

.mapa__label {
  font-family: 'Archivo', 'Arial Narrow', Arial, sans-serif;
  font-weight: 800;
  letter-spacing: 0.01em;
  stroke-width: 110px;
  paint-order: stroke;
  stroke-linejoin: round;
  pointer-events: none;
  user-select: none;
}

.mapa__tooltip {
  position: fixed;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 180px;
  padding: 12px 14px;
  border-top: 3px solid #f6c945;
  background: #171310;
  color: #fffdf7;
  font-size: 13px;
  line-height: 1.4;
  pointer-events: none;
  transform: translate(16px, 0);
  box-shadow: 0 16px 34px rgba(23, 19, 16, 0.35);
}

.mapa__tooltip--flip {
  transform: translate(calc(-100% - 16px), 0);
}

.mapa__tooltip strong {
  font-size: 15px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.mapa__tooltip span {
  color: #f6c945;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.mapa__tooltip small {
  color: #c9beb2;
  font-size: 11px;
}
</style>
