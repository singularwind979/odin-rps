export const randomInt = (minInclusive, maxExclusive) => Math.floor(Math.random() * (maxExclusive - minInclusive) + minInclusive);
export const randomIn = (candidates) => {
    const x = candidates[randomInt(0, candidates.length)];
    if (x === undefined)
        throw new Error('Random item is undefined');
    return x;
};
