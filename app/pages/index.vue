<script setup lang="ts">
import {
  provincias as snapshot,
  CENSO_NACIONAL,
  DIVISAO_API_URL,
  type Provincia,
} from '~/data/provincias'

const config = useRuntimeConfig()
const apiUrl = (config.public.divisaoApiUrl as string) || DIVISAO_API_URL

// ---- Províncias: snapshot local (fallback) actualizado via API ao vivo ----
const lista = ref<Provincia[]>(snapshot)
const fonte = ref<'local' | 'api'>('local')
const apiMeta = ref<{ versao?: string, verificado_em?: string }>({})

const selectedSlug = ref('luanda')
const modo = ref<'populacao' | 'povoado'>('populacao')

const selected = computed(() =>
  lista.value.find(p => p.slug === selectedSlug.value) ?? lista.value[0]!,
)
const sorted = computed(() =>
  [...lista.value].sort((a, b) => a.nome.localeCompare(b.nome, 'pt')),
)
const totalMunicipios = computed(() =>
  lista.value.reduce((acc, p) => acc + p.municipios.length, 0),
)
const urbanaPct = computed(() =>
  ((CENSO_NACIONAL.urbana / CENSO_NACIONAL.total) * 100)
    .toLocaleString('pt-PT', { maximumFractionDigits: 1 }),
)
const sharePct = computed(() =>
  selected.value.censo.total == null
    ? '—'
    : ((selected.value.censo.total / CENSO_NACIONAL.total) * 100)
        .toLocaleString('pt-PT', { maximumFractionDigits: 1 }) + '%',
)

const fmt = (n: number | null | undefined, digits = 0) =>
  n == null ? '—' : n.toLocaleString('pt-PT', { maximumFractionDigits: digits })

function norm(text: string) {
  return text
    .replace(/\(.*?\)/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

interface ApiMunicipio { id: string, nome: string }
interface ApiProvincia {
  id: string
  nome: string
  sede: string
  origem: string | null
  lei_artigo: number | null
  municipios: ApiMunicipio[]
}
interface ApiAngola {
  meta?: { versao?: string, verificado_em?: string }
  provincias?: ApiProvincia[]
}

onMounted(async () => {
  try {
    const dados = await $fetch<ApiAngola>(apiUrl)
    const apiProvs = dados.provincias ?? []
    if (apiProvs.length !== 21) return

    lista.value = snapshot.map((prov) => {
      const api = apiProvs.find(p => p.id === prov.slug)
      if (!api) return prov
      const censoByNome = new Map(prov.municipios.map(m => [norm(m.nome), m]))
      return {
        ...prov,
        nome: api.nome,
        sede: api.sede,
        origem: api.origem,
        leiArtigo: api.lei_artigo,
        municipios: api.municipios.map((mun) => {
          const c = censoByNome.get(norm(mun.nome))
          return {
            nome: mun.nome,
            leiArtigo: c?.leiArtigo,
            populacao: c?.populacao,
            homens: c?.homens,
            mulheres: c?.mulheres,
          }
        }),
      }
    })
    apiMeta.value = dados.meta ?? {}
    fonte.value = 'api'
  }
  catch {
    fonte.value = 'local'
  }
})

function select(prov: Provincia) {
  selectedSlug.value = prov.slug
}

function scrollToMunicipios() {
  document.getElementById('municipios')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="shell">
    <div class="flag-rule" aria-hidden="true">
      <span class="flag-rule__red" />
      <span class="flag-rule__black" />
      <span class="flag-rule__yellow" />
    </div>

    <p class="sr-only" aria-live="polite">
      Província seleccionada: {{ selected.nome }}, {{ selected.municipios.length }} municípios
    </p>

    <header class="masthead">
      <div class="masthead__title">
        <p class="masthead__meta">
          <span>República de Angola</span>
          <span>Lei n.º 14/24 · Censo 2024</span>
        </p>
        <h1>
          Mapas de <em>Angola</em>
          <span>21 províncias, 326 municípios — explore por província e município</span>
        </h1>
      </div>

      <section class="stat-band" aria-label="Números do país">
        <div class="stat-band__lead">
          <span class="stat-band__label">População · Censo 2024</span>
          <strong class="stat-band__value">{{ fmt(CENSO_NACIONAL.total) }}</strong>
          <span class="stat-band__note">habitantes em todo o território</span>
        </div>
        <dl class="stat-band__grid">
          <div>
            <dt>Urbana</dt>
            <dd>{{ urbanaPct }}%</dd>
          </div>
          <div>
            <dt>Províncias</dt>
            <dd>{{ lista.length }}</dd>
          </div>
          <div>
            <dt>Municípios</dt>
            <dd>{{ totalMunicipios }}</dd>
          </div>
        </dl>
      </section>
    </header>

    <main class="board">
      <section class="map-panel" aria-label="Mapa interactivo">
        <div class="map-panel__bar">
          <div class="toggle" role="group" aria-label="Métrica do mapa">
            <button
              type="button"
              :class="{ active: modo === 'populacao' }"
              :aria-pressed="modo === 'populacao'"
              @click="modo = 'populacao'"
            >
              População
            </button>
            <button
              type="button"
              :class="{ active: modo === 'povoado' }"
              :aria-pressed="modo === 'povoado'"
              @click="modo = 'povoado'"
            >
              Densidade
            </button>
          </div>
          <span class="map-panel__tag">
            {{ modo === 'povoado' ? 'habitantes / km²' : 'habitantes' }}
          </span>
        </div>

        <div class="map-wrap">
          <MapaAngola
            :provinces="lista"
            :selected="selectedSlug"
            :mode="modo"
            @select="select"
          />
        </div>

        <div class="legend" aria-hidden="true">
          <span>Menos</span>
          <i v-for="c in ['#f6c945', '#e08a28', '#c4321f', '#8c1414', '#431a18', '#171310']" :key="c" :style="{ background: c }" />
          <span>Mais</span>
        </div>
        <p class="map-panel__hint">
          Clique ou use Tab + Enter para escolher uma província.
        </p>
      </section>

      <aside class="profile" :aria-label="`Perfil de ${selected.nome}`">
        <p class="profile__ordem">Província {{ String(selected.ordemLei).padStart(2, '0') }} / {{ lista.length }}</p>
        <h2>{{ selected.nome }}</h2>

        <div class="profile__figures">
          <div>
            <span>População</span>
            <strong>{{ fmt(selected.censo.total) }}</strong>
          </div>
          <div>
            <span>Peso no país</span>
            <strong>{{ sharePct }}</strong>
          </div>
          <div>
            <span>Municípios</span>
            <strong>{{ selected.municipios.length }}</strong>
          </div>
        </div>

        <div class="sex-bar" aria-hidden="true">
          <span
            class="sex-bar__men"
            :style="{ width: `${(selected.censo.homens ?? 0) / (selected.censo.total || 1) * 100}%` }"
          />
          <span class="sex-bar__women" />
        </div>
        <p class="sex-legend">
          <span><i class="dot dot--men" /> Homens {{ fmt(selected.censo.homens) }}</span>
          <span><i class="dot dot--women" /> Mulheres {{ fmt(selected.censo.mulheres) }}</span>
        </p>

        <dl class="profile__facts">
          <div>
            <dt>Sede</dt>
            <dd>{{ selected.sede }}</dd>
          </div>
          <div v-if="selected.origem">
            <dt>Desanexada de</dt>
            <dd>{{ selected.origem }}</dd>
          </div>
          <div v-if="selected.leiArtigo">
            <dt>Lei n.º 14/24</dt>
            <dd>Artigo {{ selected.leiArtigo }}.º</dd>
          </div>
        </dl>

        <a
          class="profile__jump"
          href="#municipios"
          @click.prevent="scrollToMunicipios"
        >
          Ver o mapa dos {{ selected.municipios.length }} municípios ↓
        </a>
      </aside>
    </main>

    <section
      id="municipios"
      class="municipal"
      :aria-label="`Municípios de ${selected.nome}`"
    >
      <div class="municipal__head">
        <h2>
          Municípios de <em>{{ selected.nome }}</em>
        </h2>
        <p>
          População por município · Censo 2024 (INE). Clique ou use Tab + Enter
          para destacar um município.
        </p>
      </div>
      <MapaMunicipios :provincia="selected" />
    </section>

    <nav class="chips" aria-label="Escolher província">
      <p class="chips__label" aria-hidden="true">Explorar por província</p>
      <button
        v-for="prov in sorted"
        :key="prov.slug"
        type="button"
        :class="{ active: prov.slug === selectedSlug }"
        :aria-pressed="prov.slug === selectedSlug"
        @click="select(prov)"
      >
        {{ prov.nome }}
      </button>
    </nav>

    <section class="sources">
      <h2>Dados abertos</h2>
      <div class="sources__grid">
        <article>
          <h3>Divisão administrativa</h3>
          <p>
            API pública <strong>AngolaGeoDivisao</strong> (Lei n.º 14/24, CC BY 4.0).
            Este mapa consulta-a ao vivo e usa um snapshot local se não responder.
          </p>
          <p class="fonte-estado">
            <span class="dot" :class="fonte === 'api' ? 'dot--ok' : 'dot--warn'" />
            {{ fonte === 'api'
              ? `API ao vivo${apiMeta.versao ? ` · v${apiMeta.versao}` : ''}`
              : 'Snapshot local (API indisponível)' }}
          </p>
          <a :href="apiUrl" target="_blank" rel="noopener">{{ apiUrl }}</a>
        </article>
        <article>
          <h3>Censo 2024 (RGPH)</h3>
          <p>
            População por província e município a partir dos quadros definitivos
            do INE. Os números são arredondados.
          </p>
          <a href="https://censo2024.ine.gov.ao/" target="_blank" rel="noopener">censo2024.ine.gov.ao</a>
        </article>
        <article>
          <h3>Geometria dos municípios</h3>
          <p>
            Limites dos 326 municípios da Lei n.º 14/24 a partir do serviço ArcGIS
            <strong>Nova_Divisao_Administrativa_de_Angola_WFL1</strong>, simplificados
            em paths SVG por província (<code>app/data/municipios.json</code>).
          </p>
          <p>
            Para regenerar tudo: <code>python3 scripts/gerar-dados.py</code> e
            <code>python3 scripts/gerar-municipios.py</code>.
          </p>
          <a
            href="https://www.arcgis.com/home/item.html?id=515d82fb4ced4950ac51323841e408c6"
            target="_blank"
            rel="noopener"
          >Nova Divisão Administrativa de Angola (ArcGIS)</a>
        </article>
      </div>
    </section>

    <footer class="colophon">
      <span>Fontes: Lei n.º 14/24 via AngolaGeoDivisao (CC BY 4.0) · INE, Censo 2024</span>
      <span>Projeto educativo independente · dados abertos</span>
    </footer>
  </div>
</template>

<style scoped>
.shell {
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 24px 48px;
  color: var(--ink);
}

.flag-rule {
  display: grid;
  grid-template-columns: 1fr 1fr 0.16fr;
  height: 12px;
  margin: 0 -24px;
}

.flag-rule__red { background: var(--red); }
.flag-rule__black { background: var(--ink); }
.flag-rule__yellow { background: var(--yellow); }

.masthead {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(340px, 0.92fr);
  gap: 28px;
  align-items: end;
  padding: 26px 0 22px;
}

.masthead__meta {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin: 0;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.masthead h1 {
  margin: 16px 0 0;
  font-family: 'Archivo', 'Arial Narrow', sans-serif;
  font-size: clamp(36px, 4.8vw, 66px);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.035em;
  text-transform: uppercase;
}

.masthead h1 em {
  font-style: normal;
  color: var(--red);
}

.masthead h1 span {
  display: block;
  max-width: 38ch;
  margin-top: 12px;
  font-size: clamp(13px, 1.5vw, 16px);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.005em;
  color: var(--muted);
  text-transform: none;
}

.stat-band {
  display: grid;
  grid-template-columns: 1fr;
  background: var(--ink);
  color: var(--paper);
}

.stat-band__lead {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 16px 20px 14px;
  border-bottom: 1px solid rgba(255, 253, 247, 0.18);
}

.stat-band__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--yellow);
}

.stat-band__value {
  font-family: 'Archivo', sans-serif;
  font-size: clamp(30px, 3.6vw, 40px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.stat-band__note {
  font-size: 12px;
  color: #c9beb2;
}

.stat-band__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 0;
}

.stat-band__grid div {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  padding: 11px 16px 13px;
  border-inline-start: 1px solid rgba(255, 253, 247, 0.12);
}

.stat-band__grid div:first-child {
  border-inline-start: 0;
}

.stat-band__grid dt {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #c9beb2;
}

.stat-band__grid dd {
  margin: 0;
  font-family: 'Archivo', sans-serif;
  font-size: clamp(19px, 2vw, 24px);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.board {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(310px, 0.8fr);
  gap: 26px;
  align-items: start;
  padding: 18px 0 8px;
}

.map-wrap {
  width: 100%;
  max-width: 560px;
  height: clamp(380px, calc(100vh - 348px), 620px);
  margin: 0 auto;
}

.map-panel__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.toggle {
  display: inline-flex;
  padding: 3px;
  background: var(--ink);
}

.toggle button {
  padding: 9px 18px;
  border: 0;
  background: transparent;
  color: #c9beb2;
  font: inherit;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.toggle button.active {
  background: var(--yellow);
  color: var(--ink);
}

.toggle button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 2px;
}

.map-panel__tag {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.legend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  margin-top: 14px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

.legend i {
  display: block;
  width: 40px;
  height: 12px;
}

.legend span:first-child { margin-right: 8px; }
.legend span:last-child { margin-left: 8px; }

.map-panel__hint {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--muted);
  text-align: center;
}

.profile {
  position: sticky;
  top: 20px;
  padding: 26px 24px 28px;
  background: var(--paper);
  border: 2px solid var(--ink);
}

.profile__ordem {
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--red);
}

.profile h2 {
  margin: 0;
  font-family: 'Archivo', sans-serif;
  font-size: clamp(30px, 4vw, 44px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.profile__figures {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 12px;
  margin: 22px 0 18px;
  padding: 16px 0;
  border-top: 2px solid var(--ink);
  border-bottom: 1px solid var(--ink);
}

.profile__figures div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.profile__figures span {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.profile__figures strong {
  font-size: clamp(18px, 2.2vw, 26px);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.sex-bar {
  display: flex;
  height: 10px;
  overflow: hidden;
  background: var(--sand);
}

.sex-bar__men { background: var(--ink); }
.sex-bar__women { flex: 1; background: var(--red); }

.sex-legend {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin: 8px 0 20px;
  font-size: 12px;
  color: var(--muted);
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-inline-end: 5px;
  border-radius: 50%;
  background: var(--muted);
}

.dot--men { background: var(--ink); }
.dot--women { background: var(--red); }
.dot--ok { background: #2f7d32; }
.dot--warn { background: var(--red); }

.profile__facts {
  margin: 0 0 20px;
  padding: 0;
  font-size: 14px;
}

.profile__facts div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 0;
  border-bottom: 1px dashed #cfc3b2;
}

.profile__facts dt {
  color: var(--muted);
}

.profile__facts dd {
  margin: 0;
  font-weight: 700;
  text-align: end;
}

.profile__jump {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  border: 1.5px solid var(--red);
  color: var(--red);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-decoration: none;
  text-transform: uppercase;
  transition: background 0.18s ease, color 0.18s ease;
}

.profile__jump:hover {
  background: var(--red);
  color: var(--paper);
}

.municipal {
  margin-top: 34px;
  padding-top: 26px;
  border-top: 3px solid var(--ink);
  scroll-margin-top: 16px;
}

.municipal__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 18px;
}

.municipal__head h2 {
  margin: 0;
  font-family: 'Archivo', sans-serif;
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.municipal__head h2 em {
  font-style: normal;
  color: var(--red);
}

.municipal__head p {
  max-width: 46ch;
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--muted);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 24px 0 8px;
}

.chips__label {
  flex-basis: 100%;
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.chips button {
  padding: 6px 11px;
  border: 1.5px solid var(--ink);
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.chips button:hover {
  background: var(--yellow);
}

.chips button.active {
  background: var(--red);
  border-color: var(--red);
  color: var(--paper);
}

.chips button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 2px;
}

.sources {
  margin-top: 30px;
  padding-top: 26px;
  border-top: 3px solid var(--ink);
}

.sources h2 {
  margin: 0 0 18px;
  font-family: 'Archivo', sans-serif;
  font-size: clamp(26px, 4vw, 38px);
  font-weight: 900;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.sources__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.sources article {
  padding-top: 14px;
  border-top: 2px solid var(--red);
}

.sources h3 {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.sources p {
  margin: 0 0 10px;
  font-size: 14px;
  line-height: 1.55;
  color: #3d342c;
}

.sources a {
  font-size: 13px;
  font-weight: 700;
  color: var(--red);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
}

.sources code {
  padding: 1px 5px;
  background: var(--sand);
  font-size: 12px;
}

.fonte-estado {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink) !important;
}

.colophon {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  margin-top: 34px;
  padding-top: 16px;
  border-top: 1px solid var(--ink);
  font-size: 12px;
  color: var(--muted);
}

::selection {
  background: var(--yellow);
  color: var(--ink);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 920px) {
  .masthead {
    grid-template-columns: 1fr;
    gap: 18px;
    align-items: start;
    padding: 22px 0 18px;
  }

  .masthead h1 {
    font-size: clamp(38px, 9vw, 64px);
  }

  .stat-band__lead {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 12px;
    padding: 14px 18px;
  }

  .stat-band__label {
    flex-basis: 100%;
  }

  .stat-band__note {
    flex-basis: 100%;
  }

  .board {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .map-wrap {
    height: clamp(320px, 58vh, 520px);
  }

  .profile {
    position: static;
  }

  .sources__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .shell {
    padding: 0 16px 36px;
  }

  .flag-rule {
    margin: 0 -16px;
  }

  .stat-band__grid div {
    padding: 18px 14px;
  }

  .masthead__meta {
    flex-direction: column;
    gap: 4px;
  }

  .legend i { width: 28px; }
}
</style>
