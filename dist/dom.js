export const query = (selector, root = document) => {
    const el = root.querySelector(selector);
    if (!el)
        throw new Error(`Missing element: ${selector}`);
    return el;
};
export const queryAll = (selector, root = document) => {
    const els = root.querySelectorAll(selector);
    if (!els.length)
        throw new Error(`Missing elements: ${selector}`);
    return [...els];
};
