import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const I = process.env.MAKEFUN_INPUT_DIR || process.env.INPUT_DIR || '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';
const DR = new Int8Array([-2,-2,-1,-1,1,1,2,2]);
const DC = new Int8Array([-1,1,-2,2,-2,2,-1,1]);
function solve(text: string): number {
  const lines = text.split('\n');
  const n = parseInt(lines[0], 10);
  let s = -1, e = -1;
  const distF = new Int32Array(n * n).fill(-1);
  const distB = new Int32Array(n * n).fill(-1);
  for (let r = 0; r < n; r++) {
    const row = lines[1 + r] || '';
    for (let c = 0; c < n; c++) {
      const ch = row[c];
      if (ch === '#') { distF[r * n + c] = -2; distB[r * n + c] = -2; }
      else if (ch === 'S') s = r * n + c;
      else if (ch === 'E') e = r * n + c;
    }
  }
  if (s < 0 || e < 0 || s === e) return -1;
  distF[s] = 0; distB[e] = 0;
  // Precomputed flat index offsets for the 8 knight moves.
  const OFF = new Int32Array(8);
  for (let k = 0; k < 8; k++) OFF[k] = DR[k] * n + DC[k];
  let bufF = new Int32Array(n * n), bufB = new Int32Array(n * n);
  bufF[0] = s; bufB[0] = e;
  let headF = 0, tailF = 1, headB = 0, tailB = 1;
  let dF = 0, dB = 0, best = Infinity;
  while (headF < tailF && headB < tailB) {
    // Expand the smaller frontier by one full level.
    const expandF = (tailF - headF) <= (tailB - headB);
    const bufSelf = expandF ? bufF : bufB;
    const bufOther = expandF ? bufB : bufF;
    const distSelf = expandF ? distF : distB;
    const distOther = expandF ? distB : distF;
    let head = expandF ? headF : headB;
    let tail = expandF ? tailF : tailB;
    const d = expandF ? dF : dB;
    const nextHead = tail;
    const end = tail;
    for (; head < end; head++) {
      const cur = bufSelf[head];
      const r = (cur / n) | 0, c = cur % n;
      for (let k = 0; k < 8; k++) {
        const nr = r + DR[k], nc = c + DC[k];
        if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
        const ni = cur + OFF[k];
        if (distSelf[ni] !== -1) continue;
        distSelf[ni] = d + 1;
        bufSelf[tail++] = ni;
        const od = distOther[ni];
        if (od >= 0 && d + 1 + od < best) best = d + 1 + od;
      }
    }
    if (expandF) { headF = nextHead; tailF = tail; dF++; if (dF + dB >= best) break; }
    else { headB = nextHead; tailB = tail; dB++; if (dB + dF >= best) break; }
  }
  return best === Infinity ? -1 : best;
}
mkdirSync(O, { recursive: true });
for (const f of readdirSync(I).sort()) {
  if (!f.endsWith('.in')) continue;
  writeFileSync(join(O, f.slice(0, -3) + '.out'), String(solve(readFileSync(join(I, f), 'utf8'))) + '\n');
}
