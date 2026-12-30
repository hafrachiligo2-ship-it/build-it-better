/** Deterministic pseudo-random number in [0, 1) so decorations look the same on every render. */
export function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}
