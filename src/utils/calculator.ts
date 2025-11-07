export function add(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Inputs must be finite numbers');
  return a + b;
}

export function subtract(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Inputs must be finite numbers');
  return a - b;
}

export function multiply(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Inputs must be finite numbers');
  return a * b;
}

export function divide(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Inputs must be finite numbers');
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}
