export const query = <T extends Element = HTMLElement>(selector: string, root = document): T => {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
};

export const queryAll = <T extends Element = HTMLElement>(selector: string, root = document): T[] => {
  const els = root.querySelectorAll<T>(selector);
  if (!els.length) throw new Error(`Missing elements: ${selector}`);
  return [...els];
};
