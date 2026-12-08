import { createParticle, randomNumber } from '../helpers';

describe('randomNumber', () => {
  it('stays within [min, max)', () => {
    for (let i = 0; i < 500; i++) {
      const value = randomNumber(10, 20);
      expect(value).toBeGreaterThanOrEqual(10);
      expect(value).toBeLessThan(20);
    }
  });
});

describe('createParticle', () => {
  it('creates a particle with size within [minSize, maxSize]', () => {
    const particle = createParticle({ duration: 10000, minSize: 10, maxSize: 20 });
    expect(particle.size).toBeGreaterThanOrEqual(10);
    expect(particle.size).toBeLessThan(20);
  });

  it('spreads the delay offset across the full duration', () => {
    for (let i = 0; i < 200; i++) {
      const particle = createParticle({ duration: 10000, minSize: 10, maxSize: 20 });
      expect(particle.deltas.delayOffset).toBeGreaterThanOrEqual(0);
      expect(particle.deltas.delayOffset).toBeLessThan(10000);
    }
  });

  it('positions the flake within the 0-100 horizontal range', () => {
    const particle = createParticle({ duration: 10000, minSize: 10, maxSize: 20 });
    expect(particle.deltas.xPosition).toBeGreaterThanOrEqual(0);
    expect(particle.deltas.xPosition).toBeLessThanOrEqual(100);
  });
});
