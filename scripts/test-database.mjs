// Both Vitest (TRUNCATE) and gate:full (schema reset) must fail before any writes.
export function requireTestDatabase(value) {
  const message = 'Tests require a local PostgreSQL DATABASE_URL for zapis_test';
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(message);
  }
  if (
    !['postgres:', 'postgresql:'].includes(url.protocol) ||
    !['localhost', '127.0.0.1'].includes(url.hostname) ||
    url.pathname !== '/zapis_test' ||
    url.hash ||
    (url.search && url.search !== '?schema=public')
  ) {
    throw new Error(message);
  }
  return url.href;
}
