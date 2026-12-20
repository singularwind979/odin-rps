export const randomInt = (minInclusive: number, maxExclusive: number): number =>
    Math.floor(Math.random() * (maxExclusive - minInclusive) + minInclusive);

export const randomIn = <T>(candidates: readonly T[]): T => {
    const x = candidates[randomInt(0, candidates.length)];
    if (x === undefined) throw new Error('Random item is undefined');
    return x;
};
