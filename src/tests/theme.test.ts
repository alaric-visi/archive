import { describe, expect, it } from 'vitest';
import { textSizes, themes } from '../../tailwind.config.js';
import { cn } from '../lib/utils';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [darker, lighter] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (lighter + 0.05) / (darker + 0.05);
};

describe.each(Object.entries(themes))('%s theme', (_name, theme) => {
  it.each([
    ['ink', 'paper'],
    ['ink', 'panel'],
    ['muted', 'paper'],
    ['muted', 'panel'],
    ['on-accent', 'accent'],
  ] as const)('%s is readable on %s', (text, background) => {
    expect(contrast(theme[text], theme[background])).toBeGreaterThanOrEqual(4.5);
  });
});

it('gives both themes the same colour names', () => {
  expect(Object.keys(themes.dark)).toEqual(Object.keys(themes.light));
});

it.each(Object.keys(textSizes))('keeps the text size "%s" when a colour follows it', (size) => {
  expect(cn(`text-${size}`, 'text-ink')).toBe(`text-${size} text-ink`);
});
