import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

function createLocalFile(path, content) {
  try {
    writeFileSync(new URL(path, import.meta.url), content, { flag: 'wx', mode: 0o600 });
    console.log('Created', path);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    console.log('Kept existing', path);
  }
}

const template = readFileSync(new URL('../backend/.env.example', import.meta.url), 'utf8');
for (const test of [false, true]) {
  let content = template
    .replace(
      /^(STAFF_|ADMIN_)?JWT_(ACCESS|REFRESH)_SECRET=.*$/gm,
      (_, prefix, type) =>
        `${prefix ?? ''}JWT_${type}_SECRET=${randomBytes(48).toString('base64url')}`,
    )
    .replace(
      /^ADMIN_TOTP_ENCRYPTION_KEY=.*$/m,
      () => `ADMIN_TOTP_ENCRYPTION_KEY=${randomBytes(32).toString('base64')}`,
    );
  if (test) {
    content = content
      .replace(/^NODE_ENV=.*$/m, 'NODE_ENV=test')
      .replace('/zapis?schema=public', '/zapis_test?schema=public')
      .replace(/^LOG_LEVEL=.*$/m, 'LOG_LEVEL=silent');
  }
  createLocalFile(test ? '../backend/.env.test' : '../backend/.env', content);
}
createLocalFile(
  '../frontend/.env',
  readFileSync(new URL('../frontend/.env.example', import.meta.url)),
);
