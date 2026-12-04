import { browser } from '$app/environment';
import { getRandomColor } from '$lib/utils/theme.js';

export const prerender = true;
export const trailingSlash = 'always';

let color: string;

export function load({ url }) {
  color ??= browser ? getRandomColor() : 'transparent';
  return { url: url.pathname, color };
}
