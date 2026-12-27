import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '../../..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

describe('public presentation', () => {
  it('does not describe the published packages as private or unreleased', () => {
    for (const path of [
      'README.md',
      'CONTRIBUTING.md',
      'DEPRECATIONS.md',
      'MIGRATION.md',
      'SECURITY.md',
      'SUPPORT.md',
    ]) {
      const text = read(path).replace(/\s+/g, ' ');
      expect(text, path).not.toMatch(/packages remain private/i);
      expect(text, path).not.toMatch(/no public (wayglass )?version/i);
      expect(text, path).not.toMatch(/after the repository is public/i);
    }
    expect(read('README.md')).toContain('npm install @wayglass/elements');
  });

  it('keeps the documentation dark-only while it ships only the dark theme', () => {
    // VitePress otherwise puts its light palette on the dark page for light-preference visitors.
    // The site-delivery browser proof measures the resulting contrast.
    expect(read('apps/docs/.vitepress/theme/index.ts')).not.toContain('@wayglass/themes');
    expect(read('apps/docs/.vitepress/config.ts')).toContain("appearance: 'force-dark'");
  });
});
