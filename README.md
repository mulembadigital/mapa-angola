# Mapa de Angola — províncias, municípios e Censo 2024

Mapa interactivo das **21 províncias** e **326 municípios** da nova divisão
político-administrativa de Angola (Lei n.º 14/24, de 5 de Setembro), com
população do **Censo 2024 (RGPH)** do INE.

- Site: https://mulembadigital.github.io/mapa-angola/
- Tema inspirado nas cores da bandeira nacional (vermelho, preto e amarelo).
- Feito com **Nuxt 4**, gerado como site estático e publicado no GitHub Pages.

## Funcionalidades

- Mapa SVG coroplético com 21 províncias: alterna entre **população** e
  **densidade populacional** (escala logarítmica).
- Tooltip ao passar o rato, navegação por teclado (Tab + Enter), chips para
  escolher província.
- Perfil da província: população, peso no país, homens/mulheres, sede, artigo
  da Lei n.º 14/24, província de origem (quando aplicável).
- **Mapa de municípios por província**: ao escolher uma província, é desenhado
  o mapa dos seus municípios (SVG coroplético por população), com tooltip,
  destaque do município seleccionado e lista ordenada por população com barras.
  Cobertura: 326 municípios, nomes coincidentes com o Censo 2024.
- **API ao vivo**: a divisão administrativa é consultada em
  `https://julogic404.github.io/AngolaGeoDivisao/api/v1/angola.json`
  (CORS aberto). Se falhar, o site usa o snapshot local em
  `app/data/provincias.ts` e mostra o estado no rodapé de dados.

## Dados e fontes

| Dado | Fonte | Licença |
| --- | --- | --- |
| 21 províncias, 326 municípios, sedes, artigos da lei | [AngolaGeoDivisao](https://github.com/julogic404/AngolaGeoDivisao) — API estática da Lei n.º 14/24 | CC BY 4.0 |
| População por província e município (Censo 2024) | [INE — Censo 2024](https://censo2024.ine.gov.ao/) (`Relatorio_Sintese_Censo.xlsx`, `QUADROS ANEXOS … RGPH 2024.xlsx`) | dados oficiais do INE |
| Geometria dos 326 municípios | [ArcGIS — Nova_Divisao_Administrativa_de_Angola_WFL1](https://www.arcgis.com/home/item.html?id=515d82fb4ced4950ac51323841e408c6) (baseado no Diário da República I Série n.º 171) | atribuição ao autor; sem restrições declaradas |
| Traçados SVG das províncias | `app/data/mapaPaths.ts` (21 províncias, viewBox `0 0 16982.6 18665.3`) | — |

Os nomes dos municípios da geometria ArcGIS foram verificados contra os quadros
do Censo 2024: 326/326 coincidem após normalização de acentos/pontuação.

Total nacional: **36 604 681** habitantes (65,5% urbana). Os valores por
município são arredondados a partir dos Excel do INE.

### Regenerar o snapshot

```bash
pip install openpyxl
python3 scripts/gerar-dados.py        # app/data/provincias.ts (API + Censo)
python3 scripts/gerar-municipios.py   # app/data/municipios.json (ArcGIS -> SVG)
```

`gerar-dados.py` descarrega a API da divisão e os Excel do INE, junta os dados
por nome normalizado, valida que a soma provincial = total nacional e reescreve
`app/data/provincias.ts`. `gerar-municipios.py` descarrega o GeoJSON do serviço
ArcGIS (com cache em `/tmp/opencode/geo/`), projecta em Mercator, simplifica
(Douglas-Peucker, tolerância 0,006°), gera um viewBox por província e escreve
`app/data/municipios.json` (~345 KB, 326 municípios). Não editar os ficheiros
gerados à mão.

Para apontar para outra API, definir `NUXT_PUBLIC_DIVISAO_API_URL`.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build Node
npm run generate   # site estático em .output/public
npm run preview
```

Requer Node 22+.

## Estrutura

```text
app/
  pages/index.vue               página única (masthead, estatísticas, mapa, perfil, fontes)
  components/MapaAngola.vue     mapa nacional SVG coroplético + tooltip + teclado
  components/MapaMunicipios.vue mapa SVG dos municípios da província + lista ordenada
  data/provincias.ts            snapshot gerado (gerar-dados.py)
  data/mapaPaths.ts             traçados SVG das províncias
app/data/municipios.json      paths SVG dos municípios por província
scripts/gerar-dados.py          gerador reprodutível (API + Censo)
scripts/gerar-municipios.py     gerador dos mapas de municípios (ArcGIS)
.github/workflows/deploy.yml    build + deploy para GitHub Pages
```

## Deploy

O workflow `.github/workflows/deploy.yml` corre a cada push para `main`:
instala dependências, executa `npm run generate` com
`NUXT_APP_BASE_URL=/<repo>/`, envia o artefacto e publica no GitHub Pages.

## Aviso

Projeto educativo independente, sem afiliação oficial. Os dados pertencem às
respetivas fontes (AngolaGeoDivisao/CC BY 4.0 e INE). Em caso de dúvida,
prevalece o texto da Lei n.º 14/24 publicado no Diário da República e os
relatórios oficiais do INE.
