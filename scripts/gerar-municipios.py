#!/usr/bin/env python3
"""Gera app/data/municipios.json — mapas SVG dos municípios por província.

Fonte de geometria: Feature Service ArcGIS "Nova Divisão Administrativa de
Angola_WFL1" (kuyengap_msugis), baseado no Diário da República I Série n.º 171
(Lei n.º 14/24): 21 províncias e 326 municípios. Os nomes dos municípios
coincidem com os quadros do Censo 2024 do INE (verificado por normalização).

O GeoJSON original tem ~63 MB; este script projecta em Mercator, simplifica
(Douglas-Peucker) e escreve paths SVG leves, um viewBox por província.

Uso:  python3 scripts/gerar-municipios.py
"""
import json
import math
import urllib.parse
import urllib.request
from pathlib import Path

SERVICE = (
    "https://services.arcgis.com/uHAHKfH1Z5ye1Oe0/arcgis/rest/services/"
    "Nova_Divisao_Administrativa_de_Angola_WFL1/FeatureServer/0/query"
)
TOLERANCIA_GRAUS = 0.006   # ~660 m; suficiente para ecrãs até ~900 px de largura
# Províncias com municípios muito pequenos precisam de mais detalhe.
TOLERANCIA_FINA = {
    "luanda": 0.001,
    "icolo-e-bengo": 0.002,
    "cabinda": 0.003,
    "cuanza-norte": 0.004,
    "bengo": 0.004,
}
LARGURA_VB = 1000.0        # viewBox normalizado por província
PADDING = 12.0

# nome da província na geometria (normalizado) -> slug da API
SLUGS = {
    "bengo": "bengo", "benguela": "benguela", "bie": "bie", "cabinda": "cabinda",
    "cuando": "cuando", "cuanza norte": "cuanza-norte", "cuanza sul": "cuanza-sul",
    "cubango": "cubango", "cunene": "cunene", "huambo": "huambo", "huila": "huila",
    "icolo e bengo": "icolo-e-bengo", "luanda": "luanda",
    "lunda norte": "lunda-norte", "lunda sul": "lunda-sul", "malanje": "malanje",
    "moxico": "moxico", "moxico leste": "moxico-leste", "namibe": "namibe",
    "uige": "uige", "zaire": "zaire",
}


def norm(text: str) -> str:
    import re
    import unicodedata
    text = unicodedata.normalize("NFKD", text)
    text = "".join(c for c in text if not unicodedata.combining(c)).lower()
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", text).strip())


def mercator(lon: float, lat: float) -> tuple[float, float]:
    x = math.radians(lon)
    y = math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
    return x, y


def dp(points: list[tuple[float, float]], tol: float) -> list[tuple[float, float]]:
    """Douglas-Peucker iterativo (evita recursão profunda)."""
    if len(points) < 3:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        start, end = stack.pop()
        ax, ay = points[start]
        bx, by = points[end]
        dx, dy = bx - ax, by - ay
        denom = math.hypot(dx, dy)
        max_d, idx = -1.0, -1
        for i in range(start + 1, end):
            px, py = points[i]
            if denom == 0:
                d = math.hypot(px - ax, py - ay)
            else:
                d = abs(dx * (ay - py) - dy * (ax - px)) / denom
            if d > max_d:
                max_d, idx = d, i
        if max_d > tol and idx != -1:
            keep[idx] = True
            stack.append((start, idx))
            stack.append((idx, end))
    return [p for p, k in zip(points, keep) if k]


def download_geojson(cache: Path) -> dict:
    if cache.exists():
        return json.loads(cache.read_text(encoding="utf-8"))
    params = urllib.parse.urlencode({
        "where": "1=1", "outFields": "Nome_Prov,Nome_Munic,Cod_Alfa_U",
        "returnGeometry": "true", "outSR": "4326", "f": "geojson",
        "resultRecordCount": "2000",
    })
    req = urllib.request.Request(f"{SERVICE}?{params}", headers={"User-Agent": "mapa-angola/gerar-municipios"})
    with urllib.request.urlopen(req, timeout=600) as resp:
        body = resp.read()
    cache.write_bytes(body)
    return json.loads(body)


def polygons(geometry: dict):
    if geometry["type"] == "Polygon":
        yield geometry["coordinates"]
    elif geometry["type"] == "MultiPolygon":
        yield from geometry["coordinates"]


def build() -> None:
    raiz = Path(__file__).resolve().parent.parent
    cache = Path("/tmp/opencode/geo/municipios.geojson")
    cache.parent.mkdir(parents=True, exist_ok=True)
    geo = download_geojson(cache)

    por_prov: dict[str, list[dict]] = {}
    for feat in geo["features"]:
        props = feat["properties"]
        slug = SLUGS[norm(props["Nome_Prov"])]
        tol = TOLERANCIA_FINA.get(slug, TOLERANCIA_GRAUS)  # detalhe por província
        rings = []
        for poly in polygons(feat["geometry"]):
            for ring in poly:
                pts = [mercator(lon, lat) for lon, lat in ring]
                # tolerância em graus -> radianos na longitude (Mercator usa radianos)
                simple = dp(pts, math.radians(tol))
                if len(simple) >= 4:
                    rings.append(simple)
        por_prov.setdefault(slug, []).append({
            "nome": props["Nome_Munic"].strip(),
            "codigo": props.get("Cod_Alfa_U"),
            "rings": rings,
        })

    saida: dict[str, dict] = {}
    total_pontos = 0
    for slug, municipios in por_prov.items():
        xs = [p[0] for m in municipios for r in m["rings"] for p in r]
        ys = [p[1] for m in municipios for r in m["rings"] for p in r]
        minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
        scale = (LARGURA_VB - 2 * PADDING) / (maxx - minx)
        altura = (maxy - miny) * scale + 2 * PADDING

        def proj(p):
            x = (p[0] - minx) * scale + PADDING
            y = (maxy - p[1]) * scale + PADDING
            return f"{x:.1f},{y:.1f}"

        out_mun = []
        for m in municipios:
            d = " ".join(
                "M" + " L".join(proj(p) for p in ring) + " Z"
                for ring in m["rings"]
            )
            total_pontos += sum(len(r) for r in m["rings"])
            out_mun.append({"nome": m["nome"], "d": d})
        saida[slug] = {
            "viewBox": f"0 0 {LARGURA_VB:.0f} {altura:.0f}",
            "municipios": sorted(out_mun, key=lambda m: norm(m["nome"])),
        }

    destino = raiz / "app" / "data" / "municipios.json"
    destino.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "fonte": "ArcGIS Nova_Divisao_Administrativa_de_Angola_WFL1 (Lei n.º 14/24)",
        "licenca": "Atribuição ao autor do serviço (Diário da República I Série n.º 171)",
        "totalMunicipios": sum(len(v["municipios"]) for v in saida.values()),
        "provincias": dict(sorted(saida.items())),
    }
    destino.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"províncias={len(saida)} municípios={payload['totalMunicipios']} pontos={total_pontos}")
    print(f"escrito {destino} ({destino.stat().st_size / 1024:.0f} KB)")
    for slug, v in saida.items():
        print(f"  {slug:16s} {len(v['municipios']):3d} mun  viewBox {v['viewBox']}")


if __name__ == "__main__":
    build()
