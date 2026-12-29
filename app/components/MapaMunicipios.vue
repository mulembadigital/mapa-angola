<script setup lang="ts">
import type { Provincia } from '~/data/provincias'
import geoJson from '~/data/municipios.json'

interface GeoMunicipio { nome: string, d: string }
interface GeoProvincia { viewBox: string, municipios: GeoMunicipio[] }
interface GeoData { provincias: Record<string, GeoProvincia> }

const props = defineProps<{ provincia: Provincia }>()

// Paths SVG simplificados dos 326 municípios (gerados por scripts/gerar-municipios.py).
const geo = geoJson as GeoData

const RAMP = ['#f6c945', '#e9a82e', '#d9632a', '#c4321f', '#8c1414', '#431a18', '#171310']

function norm(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const fmt = (n: number | null | undefined) =>
  n == null ? '—' : n.toLocaleString('pt-PT')

const popByNome = computed(() => {
  const map = new Map<string, number | undefined>()
  for (const m of props.provincia.municipios) map.set(norm(m.nome), m.populacao)
  return map
})

const shapes = computed(() => {
  const gp = geo.provincias[props.provincia.slug]
  if (!gp) return null
  return gp.municipios.map(m => ({
    nome: m.nome,
    key: norm(m.nome),
    d: m.d,
    populacao: popByNome.value.get(norm(m.nome)) ?? null,
  }))
})

const viewBox = computed(() => geo.provincias[props.provincia.slug]?.viewBox ?? '0 0 1000 1000')

const ranked = computed(() => [...(shapes.value ?? [])]
  .sort((a, b) => (b.populacao ?? 0) - (a.populacao ?? 0)))

const bounds = computed(() => {
  const vals = (shapes.value ?? []).map(s => s.populacao).filter((v): v is number => !!v)
  return {
    min: Math.min(...vals),
    max: Math.max(...vals),
  }
})

function rampColor(t: number) {
  const pos = Math.min(1, Math.max(0, t)) * (RAMP.length - 1)
  const i = Math.min(RAMP.length - 2, Math.floor(pos))
  const f = pos - i
  const hex = (h: string) => [1, 3, 5].map(k => Number.parseInt(h.slice(k, k + 2), 16))
  const [r1, g1, b1] = hex(RAMP[i]!)
  const [r2, g2, b2] = hex(RAMP[i + 1]!)
  const c = (a = 0, b = 0) => Math.round(a + (b - a) * f).toString(16).padStart(2, '0')
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`
}

function colorFor(pop: number | null) {
  if (!pop) return '#8b8177'
  const { min, max } = bounds.value
  if (max === min) return RAMP[3]!
  const lo = Math.log10(Math.max(1, min))
  const hi = Math.log10(Math.max(1, max))
  return rampColor((Math.log10(Math.max(1, pop)) - lo) / (hi - lo || 1))
}

function labelFill(pop: number | null) {
  if (!pop) return '#fffdf7'
  const { min, max } = bounds.value
  const t = max === min ? 0.5 : (Math.log10(Math.max(1, pop)) - Math.log10(Math.max(1, min))) / (Math.log10(Math.max(1, max)) - Math.log10(Math.max(1, min)))
  return t < 0.4 ? '#171310' : '#fffdf7'
}

const activeKey = ref<string | null>(null)
const selectedKey = ref<string | null>(null)
const hover = ref<{ key: string, x: number, y: number } | null>(null)
const flip = ref(false)

// Ao mudar de província, limpar selecção local.
watch(() => props.provincia.slug, () => {
  selectedKey.value = null
  activeKey.value = null
  hover.value = null
})

const active = computed(() =>
  ranked.value.find(m => m.key === (hover.value?.key ?? selectedKey.value)) ?? null,
)

const labelPos = ref<{ x: number, y: number } | null>(null)
const svgRef = ref<SVGSVGElement | null>(null)

watch(active, async (mun) => {
  labelPos.value = null
  if (!mun || !svgRef.value) return
  await nextTick()
  const el = svgRef.value.querySelector<SVGPathElement>(`path[data-mun="${CSS.escape(mun.key)}"]`)
  if (!el) return
  try {
    const b = el.getBBox()
    labelPos.value = { x: b.x + b.width / 2, y: b.y + b.height / 2 }
  }
  catch { /* sem layout */ }
})

function selectMun(key: string) {
  selectedKey.value = selectedKey.value === key ? null : key
}

function onEnter(key: string, e: MouseEvent, fromList = false) {
  if (fromList) {
    hover.value = { key, x: -9999, y: -9999 }
    return
  }
  flip.value = e.clientX > window.innerWidth - 280
  hover.value = { key, x: e.clientX, y: e.clientY - 40 }
}

function onMove(e: MouseEvent) {
  if (hover.value && hover.value.x > -9000) {
    flip.value = e.clientX > window.innerWidth - 280
    hover.value = { key: hover.value.key, x: e.clientX, y: e.clientY - 40 }
  }
}

function onLeave() {
  hover.value = null
}

const tooltipMun = computed(() =>
  ranked.value.find(m => m.key === hover.value?.key) ?? null,
)
</script>

<template>
  <div
    class="mun-mapa"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <p v-if="!shapes" class="mun-mapa__status">
      A carregar o mapa dos municípios…
    </p>

    <template v-else>
      <div class="mun-mapa__figure">
        <svg
          ref="svgRef"
          class="mun-mapa__svg"
          :viewBox="viewBox"
          role="group"
          :aria-label="`Municípios de ${provincia.nome}`"
        >
          <path
            v-for="(m, i) in shapes"
            :key="m.key"
            :d="m.d"
            :data-mun="m.key"
            :style="{ '--i': i }"
            class="mun-mapa__prov"
            :class="{ 'mun-mapa__prov--active': activeKey === m.key || selectedKey === m.key }"
            :fill="colorFor(m.populacao)"
            :stroke="selectedKey === m.key ? '#171310' : '#fffdf7'"
            tabindex="0"
            role="button"
            :aria-label="`${m.nome} — ${m.populacao != null ? fmt(m.populacao) + ' habitantes' : 'sem dados'}`"
            :aria-pressed="selectedKey === m.key"
            @mouseenter="onEnter(m.key, $event)"
            @focus="hover = { key: m.key, x: -9999, y: -9999 }"
            @blur="hover = null"
            @click="selectMun(m.key)"
            @keydown.enter.prevent="selectMun(m.key)"
            @keydown.space.prevent="selectMun(m.key)"
          />
          <text
            v-if="active && labelPos"
            class="mun-mapa__label"
            :x="labelPos.x"
            :y="labelPos.y"
            :fill="labelFill(active.populacao)"
            :stroke="colorFor(active.populacao)"
            text-anchor="middle"
            dominant-baseline="middle"
          >{{ active.nome }}</text>
        </svg>

        <div class="mun-mapa__legend" aria-hidden="true">
          <span>Menos</span>
          <i v-for="c in RAMP" :key="c" :style="{ background: c }" />
          <span>Mais</span>
        </div>
      </div>

      <ol class="mun-mapa__list" aria-label="Municípios por população">
        <li v-for="(m, i) in ranked" :key="m.key">
          <button
            type="button"
            :class="{ active: selectedKey === m.key }"
            :aria-pressed="selectedKey === m.key"
            @mouseenter="onEnter(m.key, $event, true)"
            @mouseleave="hover = null"
            @focus="hover = { key: m.key, x: -9999, y: -9999 }"
            @blur="hover = null"
            @click="selectMun(m.key)"
          >
            <span class="mun-mapa__rank">{{ i + 1 }}</span>
            <span class="mun-mapa__name">{{ m.nome }}</span>
            <span
              class="mun-mapa__bar"
              aria-hidden="true"
            >
              <i :style="{ width: `${m.populacao ? (m.populacao / (bounds.max || 1)) * 100 : 0}%`, background: colorFor(m.populacao) }" />
            </span>
            <strong>{{ fmt(m.populacao) }}</strong>
          </button>
        </li>
      </ol>
    </template>

    <div
      v-if="tooltipMun && hover && hover.x > -9000"
      class="mun-mapa__tooltip"
      :class="{ 'mun-mapa__tooltip--flip': flip }"
      :style="{ left: `${hover.x}px`, top: `${hover.y}px` }"
      aria-hidden="true"
    >
      <strong>{{ tooltipMun.nome }}</strong>
      <span>{{ tooltipMun.populacao != null ? `${fmt(tooltipMun.populacao)} habitantes` : 'Sem dados' }}</span>
      <small>{{ provincia.nome }} · Censo 2024</small>
    </div>
  </div>
</template>

<style scoped>
.mun-mapa {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  gap: 26px;
  align-items: start;
}

.mun-mapa__status {
  grid-column: 1 / -1;
  margin: 0;
  padding: 40px 0;
  color: var(--muted, #6b5e52);
  text-align: center;
}

.mun-mapa__figure {
  width: 100%;
  max-width: 560px;
  min-width: 0;
  margin-inline: auto;
}

.mun-mapa__svg {
  display: block;
  width: 100%;
  max-height: 620px;
  height: auto;
  filter: drop-shadow(0 16px 24px rgba(23, 19, 16, 0.14));
}

.mun-mapa__prov {
  stroke-width: 10;
  stroke-linejoin: round;
  cursor: pointer;
  outline: none;
  transition: fill 0.25s ease, stroke 0.15s ease, opacity 0.2s ease;
  animation: mun-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: calc(var(--i) * 14ms);
}

@keyframes mun-in {
  from { opacity: 0.2; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .mun-mapa__prov {
    animation: none;
  }
}

.mun-mapa__prov:hover,
.mun-mapa__prov:focus-visible {
  stroke: #171310;
  stroke-width: 18;
}

.mun-mapa__prov--active {
  stroke-width: 18;
}

.mun-mapa__label {
  font-family: 'Archivo', sans-serif;
  font-size: 34px;
  font-weight: 800;
  stroke-width: 8px;
  paint-order: stroke;
  stroke-linejoin: round;
  pointer-events: none;
  user-select: none;
  letter-spacing: 0.01em;
}

.mun-mapa__legend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  margin-top: 10px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted, #6b5e52);
}

.mun-mapa__legend i {
  display: block;
  width: 26px;
  height: 10px;
}

.mun-mapa__legend span:first-child { margin-right: 6px; }
.mun-mapa__legend span:last-child { margin-left: 6px; }

.mun-mapa__list {
  max-height: 620px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  border-top: 2px solid #171310;
}

.mun-mapa__list button {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr) 62px auto;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 6px;
  border: 0;
  border-bottom: 1px solid #e7dccb;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}

.mun-mapa__list button:hover,
.mun-mapa__list button:focus-visible {
  background: #f6c945;
}

.mun-mapa__list button.active {
  background: #171310;
  color: #fffdf7;
}

.mun-mapa__rank {
  color: #9b8d7f;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.mun-mapa__list button.active .mun-mapa__rank {
  color: #f6c945;
}

.mun-mapa__name {
  overflow: hidden;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mun-mapa__bar {
  display: block;
  height: 7px;
  background: #efe5d6;
}

.mun-mapa__bar i {
  display: block;
  height: 100%;
}

.mun-mapa__list strong {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.mun-mapa__tooltip {
  position: fixed;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 170px;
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

.mun-mapa__tooltip--flip {
  transform: translate(calc(-100% - 16px), 0);
}

.mun-mapa__tooltip strong {
  font-size: 15px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.mun-mapa__tooltip span {
  color: #f6c945;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.mun-mapa__tooltip small {
  color: #c9beb2;
  font-size: 11px;
}

@media (max-width: 920px) {
  .mun-mapa {
    grid-template-columns: 1fr;
  }

  .mun-mapa__list {
    max-height: 360px;
  }
}
</style>
