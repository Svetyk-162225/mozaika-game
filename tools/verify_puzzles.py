import json
import re
import sys
from pathlib import Path

text = Path("levels/panels.js").read_text(encoding="utf-8")

puzzles = []
m_sets = re.search(r"var\s+PUZZLE_SETS\s*=\s*(\{.*?\});", text, re.S)
if m_sets:
    sets = json.loads(m_sets.group(1))
    for group in sets.values():
        puzzles.extend(group)
else:
    m_arr = re.search(r"var\s+PUZZLES\s*=\s*(\[.*?\]);", text, re.S)
    if not m_arr:
        print("ERROR: PUZZLE_SETS or PUZZLES not found in levels/panels.js")
        sys.exit(1)
    puzzles = json.loads(m_arr.group(1))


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
for p in puzzles:
    grid = [[0 if ch == "." else 1 for ch in row] for row in p["rows"]]
    h, w = len(grid), len(grid[0])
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
    print(f"{p['id']:13} | {p['name']:12} | {w}x{h} | {dens:5.1f}% | empty={empty} | logic_unique={exact} | {status}")

sys.exit(0 if ok else 1)
