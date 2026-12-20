export const isIn = <T>(candidates: readonly T[]) => (x: unknown): x is T => (candidates as readonly unknown[]).includes(x);
