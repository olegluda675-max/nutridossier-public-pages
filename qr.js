'use strict';
(function (global) {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGf() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (!a || !b) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const res = new Array(ecLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      res.shift();
      res.push(0);
      if (!factor) continue;
      for (let j = 0; j < gen.length - 1; j++) res[j] ^= gfMul(gen[j + 1], factor);
    }
    return res;
  }

  // version, total codewords, ec per block, group1 blocks, group1 data, group2 blocks, group2 data
  const VERSIONS_M = [
    null,
    [1, 26, 10, 1, 16, 0, 0],
    [2, 44, 16, 1, 28, 0, 0],
    [3, 70, 26, 1, 44, 0, 0],
    [4, 100, 18, 2, 32, 0, 0],
    [5, 134, 24, 2, 43, 0, 0],
    [6, 172, 16, 4, 27, 0, 0],
    [7, 196, 18, 4, 31, 0, 0],
    [8, 242, 22, 2, 38, 2, 39],
    [9, 292, 22, 3, 36, 2, 37],
    [10, 346, 26, 4, 43, 1, 44]
  ];

  const ALIGN = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  function dataCapacity(ver) {
    const v = VERSIONS_M[ver];
    return v[3] * v[4] + v[5] * v[6];
  }

  function chooseVersion(byteLen) {
    for (let ver = 1; ver <= 10; ver++) {
      const bits = 4 + (ver < 10 ? 8 : 16) + byteLen * 8 + 4;
      if (Math.ceil(bits / 8) <= dataCapacity(ver)) return ver;
    }
    throw new Error('QR payload too long');
  }

  function encodeData(bytes, ver) {
    const cap = dataCapacity(ver);
    const bits = [];
    const push = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    push(0b0100, 4);
    push(bytes.length, ver < 10 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) push(bytes[i], 8);
    const maxBits = cap * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < cap) data.push(pads[p++ % 2]);
    return data;
  }

  function interleave(data, ver) {
    const v = VERSIONS_M[ver];
    const ecLen = v[2];
    const blocks = [];
    let offset = 0;
    for (let i = 0; i < v[3]; i++) {
      const block = data.slice(offset, offset + v[4]);
      offset += v[4];
      blocks.push({ data: block, ec: rsEncode(block, ecLen) });
    }
    for (let i = 0; i < v[5]; i++) {
      const block = data.slice(offset, offset + v[6]);
      offset += v[6];
      blocks.push({ data: block, ec: rsEncode(block, ecLen) });
    }
    const out = [];
    const maxData = Math.max(v[4], v[6] || 0);
    for (let i = 0; i < maxData; i++) {
      for (let b = 0; b < blocks.length; b++) if (i < blocks[b].data.length) out.push(blocks[b].data[i]);
    }
    for (let i = 0; i < ecLen; i++) for (let b = 0; b < blocks.length; b++) out.push(blocks[b].ec[i]);
    return out;
  }

  function sizeOf(ver) {
    return 21 + (ver - 1) * 4;
  }

  function blank(n) {
    return Array.from({ length: n }, () => Array(n).fill(null));
  }

  function reserve(n) {
    return Array.from({ length: n }, () => Array(n).fill(false));
  }

  function placeFinder(mod, reserved, r, c) {
    for (let y = -1; y <= 7; y++) {
      for (let x = -1; x <= 7; x++) {
        const rr = r + y, cc = c + x;
        if (rr < 0 || cc < 0 || rr >= mod.length || cc >= mod.length) continue;
        reserved[rr][cc] = true;
        const on = x >= 0 && x <= 6 && y >= 0 && y <= 6 && (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4));
        if (x >= 0 && x <= 6 && y >= 0 && y <= 6) mod[rr][cc] = on;
        else mod[rr][cc] = false;
      }
    }
  }

  function placeAlign(mod, reserved, ver) {
    const pos = ALIGN[ver];
    const n = mod.length;
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const r = pos[i], c = pos[j];
        if (reserved[r][c]) continue;
        for (let y = -2; y <= 2; y++) {
          for (let x = -2; x <= 2; x++) {
            reserved[r + y][c + x] = true;
            mod[r + y][c + x] = Math.max(Math.abs(x), Math.abs(y)) !== 1;
          }
        }
      }
    }
    for (let i = 8; i < n - 8; i++) {
      if (!reserved[6][i]) {
        reserved[6][i] = true;
        mod[6][i] = i % 2 === 0;
      }
      if (!reserved[i][6]) {
        reserved[i][6] = true;
        mod[i][6] = i % 2 === 0;
      }
    }
  }

  function reserveFormat(reserved, n) {
    for (let i = 0; i < 9; i++) {
      reserved[8][i] = true;
      reserved[i][8] = true;
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][n - 1 - i] = true;
      reserved[n - 1 - i][8] = true;
    }
    reserved[n - 8][8] = true;
  }

  function maskFn(id, r, c) {
    switch (id) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }

  function placeData(mod, reserved, codewords, mask) {
    const n = mod.length;
    const bits = [];
    for (let i = 0; i < codewords.length; i++) {
      for (let b = 7; b >= 0; b--) bits.push((codewords[i] >>> b) & 1);
    }
    let k = 0;
    let dir = -1;
    let row = n - 1;
    for (let col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (;;) {
        for (let c = 0; c < 2; c++) {
          const cc = col - c;
          if (!reserved[row][cc]) {
            let bit = k < bits.length ? bits[k++] : 0;
            if (maskFn(mask, row, cc)) bit ^= 1;
            mod[row][cc] = !!bit;
          }
        }
        row += dir;
        if (row < 0 || row >= n) {
          row -= dir;
          dir = -dir;
          break;
        }
      }
    }
  }

  function formatBits(mask) {
    const data = (0b00 << 3) | mask; // ECC M = 00
    let d = data << 10;
    const gen = 0b10100110111;
    for (let i = 14; i >= 10; i--) if ((d >>> i) & 1) d ^= gen << (i - 10);
    return ((data << 10) | d) ^ 0b101010000010010;
  }

  function placeFormat(mod, mask) {
    const n = mod.length;
    const bits = formatBits(mask);
    const get = i => ((bits >>> (14 - i)) & 1) === 1;
    const coordsA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    const coordsB = [[n-1,8],[n-2,8],[n-3,8],[n-4,8],[n-5,8],[n-6,8],[n-7,8],[8,n-8],[8,n-7],[8,n-6],[8,n-5],[8,n-4],[8,n-3],[8,n-2],[8,n-1]];
    for (let i = 0; i < 15; i++) {
      mod[coordsA[i][0]][coordsA[i][1]] = get(i);
      mod[coordsB[i][0]][coordsB[i][1]] = get(i);
    }
    mod[n - 8][8] = true;
  }

  function penalty(mod) {
    const n = mod.length;
    let score = 0;
    const runScore = line => {
      let s = 0, run = 1;
      for (let i = 1; i < n; i++) {
        if (line[i] === line[i - 1]) run++;
        else {
          if (run >= 5) s += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) s += 3 + (run - 5);
      return s;
    };
    for (let r = 0; r < n; r++) score += runScore(mod[r]);
    for (let c = 0; c < n; c++) score += runScore(mod.map(row => row[c]));
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = mod[r][c];
        if (v === mod[r][c + 1] && v === mod[r + 1][c] && v === mod[r + 1][c + 1]) score += 3;
      }
    }
    const finder = [true, false, true, true, true, false, true, false, false, false, false];
    const finder2 = [false, false, false, false, true, false, true, true, true, false, true];
    const match = (line, pat, i) => pat.every((v, k) => line[i + k] === v);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c <= n - 11; c++) {
        if (match(mod[r], finder, c) || match(mod[r], finder2, c)) score += 40;
      }
    }
    for (let c = 0; c < n; c++) {
      const col = mod.map(row => row[c]);
      for (let r = 0; r <= n - 11; r++) {
        if (match(col, finder, r) || match(col, finder2, r)) score += 40;
      }
    }
    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (mod[r][c]) dark++;
    const pct = (dark * 100) / (n * n);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function buildMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const ver = chooseVersion(bytes.length);
    const data = encodeData(bytes, ver);
    const codewords = interleave(data, ver);
    const n = sizeOf(ver);
    let best = null, bestScore = Infinity, bestMask = 0;
    for (let mask = 0; mask < 8; mask++) {
      const mod = blank(n);
      const reserved = reserve(n);
      placeFinder(mod, reserved, 0, 0);
      placeFinder(mod, reserved, 0, n - 7);
      placeFinder(mod, reserved, n - 7, 0);
      placeAlign(mod, reserved, ver);
      reserveFormat(reserved, n);
      placeData(mod, reserved, codewords, mask);
      placeFormat(mod, mask);
      const score = penalty(mod);
      if (score < bestScore) {
        bestScore = score;
        best = mod;
        bestMask = mask;
      }
    }
    return best;
  }

  function svg(text, opts) {
    const options = opts || {};
    const matrix = buildMatrix(text);
    const n = matrix.length;
    const quiet = options.quiet == null ? 2 : options.quiet;
    const dim = n + quiet * 2;
    const dark = options.dark || '#0E2F23';
    const light = options.light || '#F8F6F0';
    let path = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) path += `M${c + quiet} ${r + quiet}h1v1h-1z`;
      }
    }
    const label = options.label ? ` aria-label="${options.label}"` : ' aria-hidden="true"';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" role="img"${label} shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="${light}"/><path fill="${dark}" d="${path}"/></svg>`;
  }

  global.NDQR = { svg, matrix: buildMatrix };
  if (typeof module === 'object') module.exports = global.NDQR;
})(typeof window !== 'undefined' ? window : globalThis);
