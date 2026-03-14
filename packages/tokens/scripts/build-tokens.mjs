import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(readFileSync(join(__dirname, '../src/tokens.json'), 'utf8'));

function flatten(obj, prefix = '--ads') {
  const result = [];
  for (const [key, value] of Object.entries(obj)) {
    const name = key === 'DEFAULT' ? prefix : `${prefix}-${key}`;
    if (typeof value === 'object' && !Array.isArray(value)) {
      result.push(...flatten(value, name));
    } else {
      result.push(`  ${name}: ${value};`);
    }
  }
  return result;
}

const lines = [
  '/* Auto-generated from tokens.json — do not edit manually */',
  '',
  ':root {',
  ...flatten(tokens),
  '}',
  ''
];

writeFileSync(join(__dirname, '../src/index.css'), lines.join('\n'));
console.log('✓ tokens.json → index.css');
