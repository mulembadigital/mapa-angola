#!/usr/bin/env python3
"""Gera app/data/provincias.ts (snapshot versionado) a partir de fontes abertas.

Fontes:
  1. Divisão político-administrativa (Lei n.º 14/24) — API estática
     AngolaGeoDivisao (CC BY 4.0):
       https://julogic404.github.io/AngolaGeoDivisao/api/v1/angola.json
  2. Censo 2024 (RGPH) — Excel oficiais do INE:
       https://censo2024.ine.gov.ao/Relatorio_Sintese_Censo.xlsx
       https://censo2024.ine.gov.ao/QUADROS%20ANEXOS%20DOS%20RESULTADOS%20DEFINITIVOS%20RGPH%202024.xlsx

Uso:  python3 scripts/gerar-dados.py     (requer: pip install openpyxl)
Não editar o ficheiro gerado à mão — correr este script.
"""
import json
import re
import sys
import tempfile
import unicodedata
import urllib.request
from pathlib import Path

import openpyxl

API_BASE = "https://julogic404.github.io/AngolaGeoDivisao/api/v1"
API_FALLBACK = "https://raw.githubusercontent.com/julogic404/AngolaGeoDivisao/main/api/v1"
SINTese_URL = "https://censo2024.ine.gov.ao/Relatorio_Sintese_Censo.xlsx"
QUADROS_URL = (
    "https://censo2024.ine.gov.ao/QUADROS%20ANEXOS%20DOS%20"
    "RESULTADOS%20DEFINITIVOS%20RGPH%202024.xlsx"
)

def fetch_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": "mapa-angola-gue/gerar-dados"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_angola():
    for base in (API_BASE, API_FALLBACK):
        try:
            return fetch_json(f"{base}/angola.json"), base
        except Exception as exc:  # noqa: BLE001 - tenta mirror seguinte
            print(f"aviso: {base} falhou ({exc})", file=sys.stderr)
    raise SystemExit("não foi possível obter angola.json de nenhuma fonte")


def norm(text: str) -> str:
    """Normaliza para junção API <-> Censo: sem acentos/pontuação/parênteses."""
    text = re.sub(r"\(.*?\)", "", str(text))
    text = unicodedata.normalize("NFKD", text)
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = re.sub(r"[^a-zA-Z0-9]+", " ", text.lower()).strip()
    return re.sub(r"\s+", " ", text)


def download(url: str, dest: Path) -> Path:
    req = urllib.request.Request(url, headers={"User-Agent": "mapa-angola-gue/gerar-dados"})
    with urllib.request.urlopen(req, timeout=180) as resp, dest.open("wb") as out:
        out.write(resp.read())
    return dest


def num(value) -> int | None:
    if value in (None, ""):
        return None
    return int(round(float(value)))


def parse_censo_sintese(path: Path):
    """sheet por província: linha título, cabeçalho, total da província, municípios."""
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    por_provincia = {}
    for sheet in wb.sheetnames[1:]:  # 1.ª folha é só título
        ws = wb[sheet]
        rows = [r for r in ws.iter_rows(values_only=True) if r and r[0] not in (None, "")]
        dados = rows[2:]  # salta título + cabeçalho
        if not dados:
            continue
        total_row, municipios = dados[0], dados[1:]
        por_provincia[norm(sheet)] = {
            "total": num(total_row[1]), "homens": num(total_row[2]), "mulheres": num(total_row[3]),
            "municipios": {
                norm(row[0]): {"nome_censo": str(row[0]).strip(), "total": num(row[1]),
                               "homens": num(row[2]), "mulheres": num(row[3])}
                for row in municipios if row[0] and len(row) > 1 and row[1] not in (None, "")
            },
        }
    return por_provincia


def parse_censo_quadros(path: Path):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    ws = wb["Q1.1."]
    rows = {str(r[0]).strip().lower(): r for r in ws.iter_rows(values_only=True) if r and r[0]}
    return {
        "total": num(rows["total"][1]), "homens": num(rows["total"][2]),
        "mulheres": num(rows["total"][3]),
        "urbana": num(rows["urbana"][1]), "rural": num(rows["rural"][1]),
    }


def main() -> None:
    raiz = Path(__file__).resolve().parent.parent
    angola, base_usada = fetch_angola()
    print(f"API divisão: {base_usada} (versão {angola['meta'].get('versao')})")

    # Artigo da lei por município: endpoint por província (a árvore não o inclui).
    artigos = {}
    for prov in angola["provincias"]:
        try:
            detalhe = fetch_json(f"{base_usada}/provincias/{prov['id']}.json")
            for mun in detalhe["dados"].get("municipios", []):
                artigos[mun["id"]] = mun.get("lei_artigo")
        except Exception as exc:  # noqa: BLE001
            print(f"aviso: artigo de {prov['id']} falhou ({exc})", file=sys.stderr)

    with tempfile.TemporaryDirectory() as tmp:
        tmp_p = Path(tmp)
        sintese = parse_censo_sintese(download(SINTese_URL, tmp_p / "sintese.xlsx"))
        nacional = parse_censo_quadros(download(QUADROS_URL, tmp_p / "quadros.xlsx"))

    provincias, sem_censo = [], []
    for prov in sorted(angola["provincias"], key=lambda p: p["ordem_lei"]):
        slug = prov["id"]
        censo_prov = sintese.get(norm(prov["nome"]), {})
        municipios = []
        for mun in prov["municipios"]:
            entrada = censo_prov.get("municipios", {}).get(norm(mun["nome"]))
            item = {"nome": mun["nome"]}
            if artigos.get(mun["id"]) is not None:
                item["leiArtigo"] = artigos[mun["id"]]
            if entrada:
                item["populacao"], item["homens"], item["mulheres"] = (
                    entrada["total"], entrada["homens"], entrada["mulheres"])
            else:
                sem_censo.append(f"{slug}/{mun['nome']}")
            municipios.append(item)
        provincias.append({
            "slug": slug,
            "nome": prov["nome"],
            "sede": prov["sede"],
            "origem": prov.get("origem"),
            "leiArtigo": prov.get("lei_artigo"),
            "ordemLei": prov.get("ordem_lei"),
            "censo": {
                "total": censo_prov.get("total"),
                "homens": censo_prov.get("homens"),
                "mulheres": censo_prov.get("mulheres"),
            },
            "municipios": municipios,
        })

    total_mun = sum(len(p["municipios"]) for p in provincias)
    soma_prov = sum(p["censo"]["total"] or 0 for p in provincias)
    print(f"províncias={len(provincias)} municípios={total_mun} "
          f"soma Censo províncias={soma_prov} total nacional INE={nacional['total']}")
    if sem_censo:
        print(f"municípios sem correspondência no Censo ({len(sem_censo)}):")
        for nome in sem_censo:
            print(f"  - {nome}")

    conteudo = f'''// GERADO por scripts/gerar-dados.py — não editar à mão.
// Fontes: API AngolaGeoDivisao v{angola["meta"].get("versao")} (Lei n.º 14/24, CC BY 4.0)
// e Censo 2024 do INE (RGPH).
// Verificado em (API): {angola["meta"].get("verificado_em")}

export interface Municipio {{
  nome: string
  leiArtigo?: number
  populacao?: number
  homens?: number
  mulheres?: number
}}

export interface Provincia {{
  /** slug estável da API (ex.: "icolo-e-bengo") */
  slug: string
  nome: string
  sede: string
  origem: string | null
  leiArtigo: number | null
  ordemLei: number
  censo: {{ total: number | null, homens: number | null, mulheres: number | null }}
  municipios: Municipio[]
}}

export const CENSO_NACIONAL = {json.dumps(nacional, ensure_ascii=False)} as const

/** Endpoint ao vivo da divisão administrativa (API estática, CORS aberto). */
export const DIVISAO_API_URL =
  'https://julogic404.github.io/AngolaGeoDivisao/api/v1/angola.json'

/** Endpoint por província na mesma API (documento JSON completo da província). */
export const divisaoProvinciaUrl = (prov: Provincia) =>
  `https://julogic404.github.io/AngolaGeoDivisao/api/v1/provincias/${{prov.slug}}.json`

export const provincias: Provincia[] = {json.dumps(provincias, ensure_ascii=False, indent=2)}
'''
    destino = raiz / "app" / "data" / "provincias.ts"
    destino.write_text(conteudo, encoding="utf-8")
    print(f"escrito {destino} ({destino.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
