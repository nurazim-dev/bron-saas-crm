// Inventory direct Express registrations. A missing middleware name is a review
// prompt, since individual controllers and services can enforce extra checks.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import ts from 'typescript';
const read = (file) => readFileSync(file, 'utf8');
const mounts = new Map(
  Array.from(
    read('backend/src/app.ts').matchAll(/app\.use\(`\$\{API_PREFIX\}([^`]+)`, (\w+)\)/g),
    (m) => [m[2], m[1]],
  ),
);
const operations = new Map();
const root = 'backend/src/modules/';
for (const file of readdirSync(root, { recursive: true })
  .filter((f) => f.endsWith('.routes.ts'))
  .sort()) {
  const source = ts.createSourceFile(file, read(root + file), ts.ScriptTarget.Latest, true);
  const inherited = new Map();
  const groups = new Map();
  function expand(n) {
    if (!ts.isSpreadElement(n)) return [n];
    const group = groups.get(n.expression.getText(source));
    if (!group) throw Error('Unknown middleware group in ' + file);
    return group;
  }
  for (const statement of source.statements) {
    if (ts.isVariableStatement(statement)) {
      for (const decl of statement.declarationList.declarations) {
        if (decl.initializer && ts.isArrayLiteralExpression(decl.initializer)) {
          groups.set(decl.name.getText(source), decl.initializer.elements.flatMap(expand));
        }
      }
    }
    if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression))
      continue;
    const call = statement.expression;
    if (!ts.isPropertyAccessExpression(call.expression)) continue;
    const router = call.expression.expression.getText(source),
      method = call.expression.name.text;
    if (!router.endsWith('Router')) continue;
    if (!mounts.has(router)) throw Error('Missing mount ' + router);
    const middleware = inherited.get(router) ?? [];
    if (method === 'use') {
      inherited.set(router, [...middleware, ...call.arguments]);
      continue;
    }
    const [path, ...handlers] = call.arguments;
    if (!ts.isStringLiteral(path)) throw Error('Nonliteral route ' + file);
    const key =
      method.toUpperCase() + ' /api/v1' + mounts.get(router) + (path.text === '/' ? '' : path.text);
    if (operations.has(key)) throw Error('Duplicate route ' + key);
    const names = [...middleware, ...handlers]
      .flatMap(expand)
      .map((n) => (ts.isCallExpression(n) ? n.expression.getText(source) : n.getText(source)));
    const auth = names.includes('authenticateAdminEnroll')
      ? 'enroll'
      : names.includes('authenticateAdmin')
        ? 'admin'
        : names.includes('authenticate')
          ? 'staff'
          : '—';
    operations.set(key, [
      auth,
      [...middleware, ...handlers]
        .flatMap(expand)
        .filter(
          (n) => ts.isCallExpression(n) && n.expression.getText(source) === 'requirePermission',
        )
        .map((n) => n.arguments[0].text)
        .join(' + ') || (names.includes('requireRole') ? '✓' : '—'),
      names.includes('validate') ? '✓' : '—',
      names.includes('requireWritableSubscription') ? '✓' : '—',
      file,
    ]);
  }
}
if (!operations.size) throw Error('Empty inventory');
const rows = [...operations]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([key, values]) => '| `' + key + '` | ' + values.join(' | ') + ' |');
const report = [
  '# Маршруты API',
  '',
  'Сгенерировано scripts/route-inventory.mjs. Операций — ' +
    rows.length +
    '. Отмечены только явные authenticate, authenticateAdmin, authenticateAdminEnroll, requireRole, requirePermission, validate и requireWritableSubscription на уровне Express. Прочерк требует проверки логики сервиса. Путь файла указан от backend/src/modules/.',
  '',
  '| Операция | Сессия | Права | Валидация | Подписка | Файл |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows,
  '',
].join('\n');
const target = 'docs/audit/ROUTES.md';
if (process.argv.includes('--check')) {
  if (read(target) !== report)
    throw Error('Refresh route inventory with node scripts/route-inventory.mjs');
} else writeFileSync(target, report);
console.log(operations.size, 'unique operations');
