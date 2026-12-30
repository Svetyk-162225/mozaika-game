import json
import re
import sys
from pathlib import Path

puzzles = []

base_file = Path("levels/panels.js")
if not base_file.exists():
    print("ERROR: levels/panels.js not found")
    sys.exit(1)

text = base_file.read_text(encoding="utf-8")
m_multi = re.search(r"var\s+PANELS_PUZZLES\s*=\s*(\{.*?\});", text, re.S)
if m_multi:
    panels_map = json.loads(m_multi.group(1))
    for panel_puzzles in panels_map.values():
        puzzles.extend(panel_puzzles)
else:
    m_single = re.search(r"var\s+PUZZLES\s*=\s*(\[.*?\]);", text, re.S)
    if not m_single:
        print("ERROR: PANELS_PUZZLES or PUZZLES not found in levels/panels.js")
        sys.exit(1)
    puzzles.extend(json.loads(m_single.group(1)))

for extra in sorted(Path("levels").glob("panel-*.js")):
    etext = extra.read_text(encoding="utf-8")
    m_ext = re.search(r"var\s+PANEL_PUZZLES\s*=\s*(\[.*?\]);", etext, re.S)
    if not m_ext:
        print(f"ERROR: PANEL_PUZZLES not found in {extra}")
        sys.exit(1)
    puzzles.extend(json.loads(m_ext.group(1)))


def clues(line):
    res, run = [], 0
    for c in line:
        if c:
            run += 1
        elif run:
            res.append(run)
            run = 0
    if run:
        res.append(run)
    return res or [0]


def gen_lines(n, cl, cur):
    if cl == [0]:
        if all(x != 1 for x in cur):
            yield [0] * n
        return

    def rec(idx, pos, arr):
        if idx == len(cl):
            if all(cur[k] != 1 for k in range(pos, n)):
                yield arr + [0] * (n - pos)
            return
        k = cl[idx]
        rem = sum(cl[idx + 1:]) + len(cl) - idx - 1
        for start in range(pos, n - k - rem + 1):
            if any(cur[j] == 1 for j in range(pos, start)):
                break
            if any(cur[j] == 0 for j in range(start, start + k)):
                continue
            if start + k < n and cur[start + k] == 1:
                continue
            nxt = arr + [0] * (start - pos) + [1] * k + ([0] if start + k < n else [])
            yield from rec(idx + 1, start + k + (1 if start + k < n else 0), nxt)

    yield from rec(0, 0, [])


def solve_logic(rc, cc):
    h, w = len(rc), len(cc)
    g = [[-1] * w for _ in range(h)]
    changed = True
    while changed:
        changed = False
        for r in range(h):
            opts = list(gen_lines(w, rc[r], g[r]))
            if not opts:
                return None
            for c in range(w):
                vals = {o[c] for o in opts}
                if len(vals) == 1 and g[r][c] == -1:
                    g[r][c] = vals.pop()
                    changed = True
        for c in range(w):
            col = [g[r][c] for r in range(h)]
            opts = list(gen_lines(h, cc[c], col))
            if not opts:
                return None
            for r in range(h):
                vals = {o[r] for o in opts}
                if len(vals) == 1 and g[r][c] == -1:
                    g[r][c] = vals.pop()
                    changed = True
    return g


ok = True
seen_ids = set()
for p in puzzles:
    pid = p["id"]
    if pid in seen_ids:
        print(f"ERROR: duplicate id {pid}")
        ok = False
    seen_ids.add(pid)
    grid = [[0 if ch == "." else 1 for ch in row] for row in p["rows"]]
    h, w = len(grid), len(grid[0])
    if any(len(r) != w for r in grid):
        print(f"ERROR: jagged rows in {pid}")
        ok = False
        continue
    rc = [clues(r) for r in grid]
    cc = [clues([grid[r][c] for r in range(h)]) for c in range(w)]
    filled = sum(sum(r) for r in grid)
    dens = filled / (h * w) * 100
    empty = sum(1 for r in rc if r == [0]) + sum(1 for c in cc if c == [0])
    solved = solve_logic(rc, cc)
    pure = solved is not None and all(x != -1 for row in solved for x in row)
    exact = pure and solved == grid
    status = "OK" if (exact and empty == 0) else "FAIL"
    if status != "OK":
        ok = False
    print(f"{pid:14} | {p['name']:12} | {w}x{h} | {dens:5.1f}% | empty={empty} | logic_unique={exact} | {status}")

sys.exit(0 if ok else 1)
