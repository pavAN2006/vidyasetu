// Minimal self-contained QR Code generator in TypeScript (Versions 1-5, Byte Mode, ECC Level L/M)
// Implements ISO/IEC 18004 specification

export type QrEccLevel = 'L' | 'M' | 'Q' | 'H';

// Reed-Solomon Galois Field GF(256) with primitive polynomial 0x11d (285)
const EXP_TABLE = new Uint8Array(512);
const LOG_TABLE = new Uint8Array(256);

(function initGaloisField() {
  let val = 1;
  for (let i = 0; i < 255; i++) {
    EXP_TABLE[i] = val;
    EXP_TABLE[i + 255] = val;
    LOG_TABLE[val] = i;
    val = (val << 1) ^ (val & 128 ? 0x11d : 0);
  }
  LOG_TABLE[0] = 0;
})();

function gfMultiply(x: number, y: number): number {
  if (x === 0 || y === 0) return 0;
  return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
}

function rsGeneratorPoly(numEcBytes: number): number[] {
  let poly = [1];
  for (let i = 0; i < numEcBytes; i++) {
    const factor = [1, EXP_TABLE[i]];
    const nextPoly = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      nextPoly[j] ^= poly[j];
      nextPoly[j + 1] ^= gfMultiply(poly[j], factor[1]);
    }
    poly = nextPoly;
  }
  return poly;
}

function rsCalculateEc(data: Uint8Array, numEcBytes: number): Uint8Array {
  const genPoly = rsGeneratorPoly(numEcBytes);
  const remainder = new Array(numEcBytes).fill(0);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ remainder[0];
    for (let j = 0; j < numEcBytes - 1; j++) {
      remainder[j] = remainder[j + 1] ^ gfMultiply(factor, genPoly[j + 1]);
    }
    remainder[numEcBytes - 1] = gfMultiply(factor, genPoly[numEcBytes]);
  }
  return new Uint8Array(remainder);
}

// Version configs [totalCodewords, ecCodewordsPerBlock, numBlocks] for Level M
// V1: 21x21, V2: 25x25, V3: 29x29, V4: 33x33, V5: 37x37, V6: 41x41
const VERSION_SPECS_M: Array<{ version: number; size: number; totalCodewords: number; ecBytes: number; blocks: number; alignment: number[] }> = [
  { version: 1, size: 21, totalCodewords: 26, ecBytes: 10, blocks: 1, alignment: [] },
  { version: 2, size: 25, totalCodewords: 44, ecBytes: 16, blocks: 1, alignment: [6, 18] },
  { version: 3, size: 29, totalCodewords: 70, ecBytes: 26, blocks: 1, alignment: [6, 22] },
  { version: 4, size: 33, totalCodewords: 100, ecBytes: 18, blocks: 2, alignment: [6, 26] },
  { version: 5, size: 37, totalCodewords: 134, ecBytes: 24, blocks: 2, alignment: [6, 30] },
  { version: 6, size: 41, totalCodewords: 172, ecBytes: 16, blocks: 4, alignment: [6, 34] },
];

export function generateQrMatrix(text: string): boolean[][] {
  let utf8Bytes = new TextEncoder().encode(text);

  // Pick smallest fitting version (Level M)
  let spec = VERSION_SPECS_M[0];
  let dataCapacity = 0;
  for (const s of VERSION_SPECS_M) {
    const cap = s.totalCodewords - s.ecBytes * s.blocks;
    // Overhead: 4 bits mode + 8 bits length + 4 bits terminator = 2 bytes
    if (cap - 2 >= utf8Bytes.length) {
      spec = s;
      dataCapacity = cap;
      break;
    }
  }
  if (!dataCapacity) {
    spec = VERSION_SPECS_M[VERSION_SPECS_M.length - 1];
    dataCapacity = spec.totalCodewords - spec.ecBytes * spec.blocks;
    utf8Bytes = utf8Bytes.slice(0, dataCapacity - 2);
  }

  // 1. Bit buffer packing
  const bits: number[] = [];
  function pushBits(val: number, length: number) {
    for (let i = length - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  }

  // Byte Mode Indicator: 0100
  pushBits(4, 4);
  // Character count: 8 bits for V1-V9
  pushBits(utf8Bytes.length, 8);
  for (const b of utf8Bytes) {
    pushBits(b, 8);
  }

  // Terminator (up to 4 zeroes)
  const maxDataBits = dataCapacity * 8;
  const terminatorLen = Math.min(4, maxDataBits - bits.length);
  pushBits(0, terminatorLen);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Pad with alternating 0xEC and 0x11
  const padBytes = [0xEC, 0x11];
  let padIdx = 0;
  while (bits.length < maxDataBits) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx++;
  }

  // Convert to data codewords
  const dataCodewords = new Uint8Array(dataCapacity);
  for (let i = 0; i < dataCapacity; i++) {
    let byteVal = 0;
    for (let b = 0; b < 8; b++) {
      byteVal = (byteVal << 1) | bits[i * 8 + b];
    }
    dataCodewords[i] = byteVal;
  }

  // 2. Error Correction per block
  const blockCount = spec.blocks;
  const dataBytesPerBlock = Math.floor(dataCapacity / blockCount);
  const ecBytesPerBlock = spec.ecBytes;

  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  for (let i = 0; i < blockCount; i++) {
    const start = i * dataBytesPerBlock;
    const end = (i === blockCount - 1) ? dataCapacity : (i + 1) * dataBytesPerBlock;
    const blockData = dataCodewords.slice(start, end);
    dataBlocks.push(blockData);
    ecBlocks.push(rsCalculateEc(blockData, ecBytesPerBlock));
  }

  // 3. Interleave codewords
  const finalCodewords: number[] = [];
  const maxBlockLen = Math.max(...dataBlocks.map(b => b.length));
  for (let i = 0; i < maxBlockLen; i++) {
    for (let b = 0; b < blockCount; b++) {
      if (i < dataBlocks[b].length) {
        finalCodewords.push(dataBlocks[b][i]);
      }
    }
  }
  for (let i = 0; i < ecBytesPerBlock; i++) {
    for (let b = 0; b < blockCount; b++) {
      if (i < ecBlocks[b].length) {
        finalCodewords.push(ecBlocks[b][i]);
      }
    }
  }

  // 4. Matrix initialization
  const size = spec.size;
  const matrix: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const isFunctionModule: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));

  function setModule(r: number, c: number, val: boolean) {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      matrix[r][c] = val;
      isFunctionModule[r][c] = true;
    }
  }

  // Finder Patterns (7x7) + Separators
  function addFinderPattern(row: number, col: number) {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const qr = row + r;
        const qc = col + c;
        if (qr >= 0 && qr < size && qc >= 0 && qc < size) {
          if (r >= 0 && r <= 6 && c >= 0 && c <= 6) {
            const isDark = (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
            setModule(qr, qc, isDark);
          } else {
            setModule(qr, qc, false);
          }
        }
      }
    }
  }
  addFinderPattern(0, 0);
  addFinderPattern(0, size - 7);
  addFinderPattern(size - 7, 0);

  // Timing Patterns
  for (let i = 8; i < size - 8; i++) {
    const isDark = i % 2 === 0;
    if (!isFunctionModule[6][i]) setModule(6, i, isDark);
    if (!isFunctionModule[i][6]) setModule(i, 6, isDark);
  }

  // Dark module
  setModule(size - 8, 8, true);

  // Alignment pattern (for V2+)
  if (spec.alignment.length > 0) {
    const pos = spec.alignment;
    for (const r of pos) {
      for (const c of pos) {
        if (isFunctionModule[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const isDark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setModule(r + dr, c + dc, isDark);
          }
        }
      }
    }
  }

  // Reserve Format Information Area
  for (let i = 0; i < 9; i++) {
    if (!isFunctionModule[8][i]) isFunctionModule[8][i] = true;
    if (!isFunctionModule[i][8]) isFunctionModule[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    if (!isFunctionModule[8][size - 1 - i]) isFunctionModule[8][size - 1 - i] = true;
    if (!isFunctionModule[size - 1 - i][8]) isFunctionModule[size - 1 - i][8] = true;
  }

  // 5. Data placement (zigzag right-to-left)
  let bitIdx = 0;
  const totalDataBits = finalCodewords.length * 8;
  const codewordBits: number[] = [];
  for (const cw of finalCodewords) {
    for (let b = 7; b >= 0; b--) {
      codewordBits.push((cw >> b) & 1);
    }
  }

  let upward = true;
  for (let rightCol = size - 1; rightCol > 0; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5; // skip vertical timing pattern
    const rows = upward
      ? Array.from({ length: size }, (_, i) => size - 1 - i)
      : Array.from({ length: size }, (_, i) => i);

    for (const r of rows) {
      for (let c = rightCol; c >= rightCol - 1; c--) {
        if (!isFunctionModule[r][c]) {
          const bit = bitIdx < totalDataBits ? codewordBits[bitIdx++] : 0;
          // Apply mask pattern 0: (row + col) % 2 === 0
          const mask = (r + c) % 2 === 0;
          matrix[r][c] = (bit === 1) !== mask;
        }
      }
    }
    upward = !upward;
  }

  // 6. Format information (Level M = 00, Mask 0 = 000 -> 00000)
  // Format bit string for Level M, Mask 0 with BCH (15, 5): 101010000010010 (XORed with 101010000010010 = 0)
  // Mask pattern 0 with ECC M: standard precalculated 15-bit format bits = 0x5412 (0101010000010010)
  // Standard format information lookup for (Level M, Mask 0):
  // Format string = 101010000010010
  const formatBits = [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0];

  // Top-left format placement
  let fIdx = 0;
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) matrix[8][i] = formatBits[fIdx++] === 1;
  }
  for (let i = 7; i >= 0; i--) {
    if (i !== 6) matrix[i][8] = formatBits[fIdx++] === 1;
  }

  // Split format placement
  fIdx = 0;
  for (let i = 0; i < 7; i++) {
    matrix[size - 1 - i][8] = formatBits[fIdx++] === 1;
  }
  for (let i = 7; i < 15; i++) {
    matrix[8][size - 15 + i] = formatBits[fIdx++] === 1;
  }

  return matrix;
}
