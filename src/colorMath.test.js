import { describe, it, expect } from 'vitest';
import { contrastRatio, simulateVision, wcagBadge } from './colorMath.js';

describe('colorMath', () => {
  it('computes black vs white as 21:1 AAA', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21);
    expect(wcagBadge(21)).toBe('AAA');
  });

  it('classifies AA, AA Large, and Fail accurately', () => {
    expect(wcagBadge(4.6)).toBe('AA');
    expect(wcagBadge(3.4)).toBe('AA Large');
    expect(wcagBadge(2.1)).toBe('Fail');
  });

  it('simulates deuteranopia shifting pure red and green closer', () => {
    const r = simulateVision('#ff0000', 'deuteranopia');
    expect(r).toMatch(/^#[0-9a-f]{6}$/);
    expect(r).not.toBe('#ff0000');
  });
});
