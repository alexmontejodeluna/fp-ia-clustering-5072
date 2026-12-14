"""Comprobación independiente mediante fracciones. Alejandro Montejo de Luna."""
import csv
from fractions import Fraction as F
from itertools import combinations
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def experiment(train, test, scale, normalized):
    """Minimiza las distancias por pares dentro de cada grupo, divididas por su tamaño."""
    points = [(int(r["km"]), int(r["kg"])*scale) for r in train + test]
    n = len(train)
    # La media desaparece en las diferencias. Los pesos 1/varianza son exactos.
    weights = []
    for axis in zip(*points[:n]):
        var = F(sum(x*x for x in axis), n) - F(sum(axis), n)**2
        weights.append(1/var if normalized else F(1))

    def distance(x, y):
        return sum(w*(i-j)**2 for w, i, j in zip(weights, x, y))

    edges = {(i, j): distance(points[i], points[j]) for i, j in combinations(range(n), 2)}

    def score(ids):
        return sum((edges[p] for p in combinations(ids, 2)), F(0)) / len(ids)

    def centroid(ids):
        return [F(sum(points[i][axis] for i in ids), len(ids)) for axis in (0, 1)]

    best = None
    unique = True
    count = 0
    for size in range(1, n):
        for right in combinations(range(1, n), size):
            left = [i for i in range(n) if i not in right]
            count += 1
            value = score(left) + score(right)
            if best is None or value < best:
                best, groups, unique = value, (left, right), True
            elif value == best:
                unique = False
    if not unique:
        raise ValueError("Óptimo no único")
    a, b = map(centroid, groups)
    result = ''.join('1' if i in groups[1] else '0' for i in range(n))
    if any(distance(p, a) == distance(p, b) for p in points[n:]):
        raise ValueError("Empate en prueba")
    held = ''.join('1' if distance(p, b) < distance(p, a) else '0' for p in points[n:])
    return count, result, held


def verify():
    with (ROOT / 'data/envios.csv').open(encoding='utf-8', newline='') as f:
        rows = list(csv.DictReader(f))
    train = [r for r in rows if r["lote"] == "ajuste"]
    test = [r for r in rows if r["lote"] == "prueba"]
    report = json.loads((ROOT / "resultados.json").read_text(encoding="utf-8"))
    for mode in ('raw', 'z'):
        x, y = [experiment(train, test, factor, mode == 'z') for factor in (1, 1000)]
        assert x[0] == y[0] == report[mode]["partitions"] == 2047
        for offset, (key, items) in enumerate([("train", train), ("test", test)], 1):
            ids = ''.join(r["id"] for r in items)
            before, after = x[offset], y[offset]
            pairs = list(combinations(range(len(items)), 2))
            changed = [ids[i]+ids[j] for i, j in pairs
                       if (before[i] == before[j]) != (after[i] == after[j])]
            expected = dict(ids=ids, kg=before, converted=after, pairs=len(pairs), changed=changed)
            assert report[mode][key] == expected, (mode, key, expected)
            print(mode, key, len(changed), '/', len(pairs), before, after)


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("Ejecuta sin la opción -O para validar los resultados")
    verify()
