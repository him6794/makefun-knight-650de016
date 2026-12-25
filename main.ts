import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const I = process.env.MAKEFUN_INPUT_DIR || process.env.INPUT_DIR || '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';
const DR = new Int8Array([-2,-2,-1,-1,1,1,2,2]);
const DC = new Int8Array([-1,1,-2,2,-2,2,-1,1]);
let _bufF = new Int32Array(0), _bufB = new Int32Array(0);
function solve(buf: Buffer): number {
  // Parse n from the first line, then scan the board bytes directly
  // (no split('\n') / per-row string slicing).
  let p = 0;
  let n = 0;
  while (p < buf.length && buf[p] !== 10) {
    if (buf[p] >= 48 && buf[p] <= 57) n = n * 10 + (buf[p] - 48);
    p++;
  }
  p++; // skip '\n'
  let s = -1, e = -1;
  const W = n + 4;
  const distF = new Int32Array(W * W).fill(-1);
  const distB = new Int32Array(W * W).fill(-1);
  for (let i = 0; i < W; i++) { distF[i] = -2; distB[i] = -2; distF[W + i] = -2; distB[W + i] = -2; distF[(W - 2) * W + i] = -2; distB[(W - 2) * W + i] = -2; distF[(W - 1) * W + i] = -2; distB[(W - 1) * W + i] = -2; }
  for (let r = 1; r < W - 1; r++) { distF[r * W] = -2; distB[r * W] = -2; distF[r * W + 1] = -2; distB[r * W + 1] = -2; distF[r * W + W - 2] = -2; distB[r * W + W - 2] = -2; distF[r * W + W - 1] = -2; distB[r * W + W - 1] = -2; }
  const boardStart = p;
  for (let r = 0; r < n; r++) {
    const base = (r + 2) * W + 2;
    const off = boardStart + r * (n + 1);
    for (let c = 0; c < n; c++) {
      const ch = buf[off + c];
      if (ch === 35) { distF[base + c] = -2; distB[base + c] = -2; } // '#'
      else if (ch === 83) s = base + c; // 'S'
      else if (ch === 69) e = base + c; // 'E'
    }
  }
  if (s < 0 || e < 0 || s === e) return -1;
  distF[s] = 0; distB[e] = 0;
  const OFF: number[] = [];
  for (let k = 0; k < 8; k++) OFF[k] = DR[k] * W + DC[k];
  if (_bufF.length < W * W) { _bufF = new Int32Array(W * W); _bufB = new Int32Array(W * W); }
  const bufF = _bufF, bufB = _bufB;
  bufF[0] = s; bufB[0] = e;
  let headF = 0, tailF = 1, headB = 0, tailB = 1;
  let dF = 0, dB = 0, best = Infinity;
  while (headF < tailF && headB < tailB) {
    const expandF = (tailF - headF) <= (tailB - headB);
    const bufSelf = expandF ? bufF : bufB;
    const bufOther = expandF ? bufB : bufF;
    const distSelf = expandF ? distF : distB;
    const distOther = expandF ? distB : distF;
    let head = expandF ? headF : headB;
    const end = expandF ? tailF : tailB;
    const d = expandF ? dF : dB;
    const nextHead = end;
    let tail = end;
    const d1 = d + 1;
    for (; head < end; head++) {
      const cur = bufSelf[head];
      {
        const o0 = OFF[0], o1 = OFF[1], o2 = OFF[2], o3 = OFF[3], o4 = OFF[4], o5 = OFF[5], o6 = OFF[6], o7 = OFF[7];
        let ni = cur + o0; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o1; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o2; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o3; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o4; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o5; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o6; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
        ni = cur + o7; if (distSelf[ni] === -1) { distSelf[ni] = d1; bufSelf[tail++] = ni; const od = distOther[ni]; if (od >= 0 && d1 + od < best) best = d1 + od; }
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
  writeFileSync(join(O, f.slice(0, -3) + '.out'), String(solve(readFileSync(join(I, f)))) + '\n');
}
