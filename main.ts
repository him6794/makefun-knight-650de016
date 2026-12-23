import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const I = process.env.MAKEFUN_INPUT_DIR || process.env.INPUT_DIR || '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';
const DIRS = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
function solve(text: string): number {
  const lines = text.split('\n');
  const n = parseInt(lines[0], 10);
  let s = -1, e = -1;
  const blocked = new Uint8Array(n * n);
  for (let r = 0; r < n; r++) {
    const row = lines[1 + r] || '';
    for (let c = 0; c < n; c++) {
      const ch = row[c];
      if (ch === '#') blocked[r * n + c] = 1;
      else if (ch === 'S') s = r * n + c;
      else if (ch === 'E') e = r * n + c;
    }
  }
  if (s < 0 || e < 0) return -1;
  if (s === e) return 0;
  const dist = new Int32Array(n * n).fill(-1);
  const q = new Int32Array(n * n);
  let head = 0, tail = 0;
  dist[s] = 0; q[tail++] = s;
  while (head < tail) {
    const cur = q[head++];
    const r = (cur / n) | 0, c = cur % n;
    const nd = dist[cur] + 1;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
      const ni = nr * n + nc;
      if (blocked[ni] || dist[ni] !== -1) continue;
      if (ni === e) return nd;
      dist[ni] = nd; q[tail++] = ni;
    }
  }
  return -1;
}
mkdirSync(O, { recursive: true });
for (const f of readdirSync(I).sort()) {
  if (!f.endsWith('.in')) continue;
  writeFileSync(join(O, f.slice(0, -3) + '.out'), String(solve(readFileSync(join(I, f), 'utf8'))) + '\n');
}
