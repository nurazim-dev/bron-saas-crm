import { describe, expect, it } from 'vitest';
import { requireTestDatabase } from '../../../scripts/test-database.mjs';

describe('test database isolation', () => {
  it.each([
    undefined,
    'invalid',
    'postgresql://localhost/zapis',
    'postgresql://remote.example/zapis_test',
    'postgresql://localhost/zapis_test?host=remote.example',
    'postgresql://localhost/zapis_test?database=zapis',
    'postgresql://localhost/zapis_test?schema=private',
    'https://localhost/zapis_test',
  ])('rejects unsafe target #%# without printing credentials', (value) => {
    expect(() => requireTestDatabase(value)).toThrow(
      /^Tests require a local PostgreSQL DATABASE_URL for zapis_test$/,
    );
  });

  it('keeps a custom local port and the public schema', () => {
    const target = 'postgresql://localhost:55439/zapis_test?schema=public';
    expect(requireTestDatabase(target)).toBe(target);
  });
});
