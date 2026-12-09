"""Mapa de países (Natural Earth 50m, domínio público) recortado numa janela 16:9, um caminho SVG por país.
Uso: python scripts/gerar-paises.py LON0 LON1 LAT1 LATREF saida.ts [tolerancia_px]
Acerta o mapa para a Guerra Fria: Crimeia na Ucrânia, Chukotka contínua (longitudes > 180),
e cria DDR (Alemanha Oriental), BRD (Ocidental), BER (Berlim Ocidental), TCH (Tchecoslováquia) e IUG (Iugoslávia)."""
import json, math, sys
from shapely.geometry import shape, Polygon, MultiPolygon, Point, box
from shapely.ops import unary_union
from shapely import affinity

lon0, lon1, lat1, latref = map(float, sys.argv[1:5])
saida = sys.argv[5]
tol = float(sys.argv[6]) if len(sys.argv) > 6 else 1.0
COS = math.cos(math.radians(latref)); K = 1920 / ((lon1 - lon0) * COS); lat0 = lat1 - 1080 / K

geo = json.load(open("public/geo/ne_50m_admin_0_countries.geojson", encoding="utf-8"))
P = {}
for f in geo["features"]:
    cod = f["properties"]["ADM0_A3"]
    g = shape(f["geometry"])
    if lon1 > 180:  # leva para o leste o que cruza a linha de data (Chukotka, ilhas)
        partes = list(g.geoms) if isinstance(g, MultiPolygon) else [g]
        partes = [affinity.translate(p, 360) if p.bounds[2] < -150 else p for p in partes]
        g = unary_union(partes)
    P[cod] = g.buffer(0)

# Crimeia: pertencia à Ucrânia soviética desde 1954
crimeia = [p for p in (P["RUS"].geoms if isinstance(P["RUS"], MultiPolygon) else [P["RUS"]]) if p.contains(Point(34.1, 45.0))]
for c in crimeia:
    P["RUS"] = P["RUS"].difference(c.buffer(0.001)); P["UKR"] = unary_union([P["UKR"], c]).buffer(0)

# Alemanha dividida (fronteira interna aproximada, de Lübeck a Hof) e Berlim Ocidental
leste = Polygon([(10.9, 55.5), (10.9, 54.0), (10.76, 53.6), (10.6, 53.38), (10.95, 53.1), (11.05, 52.9), (10.8, 52.62),
                 (10.95, 52.3), (10.6, 52.02), (10.55, 51.75), (10.2, 51.45), (9.95, 51.1), (10.05, 50.75), (10.25, 50.55),
                 (10.65, 50.33), (11.25, 50.45), (11.9, 50.42), (12.2, 50.3), (12.2, 48.5), (16.0, 48.5), (16.0, 55.5)])
berlim = Point(13.3, 52.5).buffer(0.17)
P["DDR"] = P["DEU"].intersection(leste).difference(berlim)
P["BRD"] = P["DEU"].difference(leste)
P["BER"] = berlim
P["TCH"] = unary_union([P["CZE"], P["SVK"]])
P["IUG"] = unary_union([P[c] for c in ["SRB", "HRV", "SVN", "BIH", "MNE", "MKD", "KOS"] if c in P])

janela = box(lon0 - (lon1 - lon0) * 0.6, lat0 - (lat1 - lat0) * 0.6, lon1 + (lon1 - lon0) * 0.6, lat1 + (lat1 - lat0) * 0.6)
proj = lambda lon, lat: ((lon - lon0) * COS * K, (lat1 - lat) * K)

def caminho(g):
    g = g.intersection(janela)
    if g.is_empty: return ""
    g = g.simplify(tol / K, preserve_topology=True)
    polys = [g] if isinstance(g, Polygon) else [p for p in getattr(g, "geoms", []) if isinstance(p, Polygon)]
    out = []
    for p in polys:
        for ring in [p.exterior, *p.interiors]:
            pts = [proj(x, y) for x, y in ring.coords]
            if len(pts) < 4: continue
            out.append("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts[:-1]) + "Z")
    return "".join(out)

pular = {"DEU", "CZE", "SVK", "SRB", "HRV", "SVN", "BIH", "MNE", "MKD", "KOS"}
paths, centros = {}, {}
for cod, g in sorted(P.items()):
    if cod in pular or g.is_empty: continue
    d = caminho(g)
    if not d: continue
    paths[cod] = d
    c = g.representative_point() if cod not in ("RUS",) else Point(95, 62)
    centros[cod] = [round(v, 1) for v in proj(c.x, c.y)]

ts = ("// Gerado por scripts/gerar-paises.py (Natural Earth 50m, domínio público). Não editar à mão.\n"
      f"export const MAPA = {{ LON0: {lon0}, LAT1: {lat1}, COS: {COS}, K: {K} }};\n"
      "export const proj = (lon: number, lat: number): [number, number] => [(lon - MAPA.LON0) * MAPA.COS * MAPA.K, (MAPA.LAT1 - lat) * MAPA.K];\n"
      f"export const PAISES: Record<string, string> = {json.dumps(paths)};\n"
      f"export const CENTRO: Record<string, [number, number]> = {json.dumps(centros)};\n")
open(saida, "w", encoding="utf-8").write(ts)
print(f"ok {saida}: {len(paths)} países, {len(ts)//1024} KB")
