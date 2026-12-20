// Usage: node scripts/course-editor.mjs add NAME /absolute/private/file.txt
//        node scripts/course-editor.mjs revoke NAME
import { randomBytes, createHash } from 'node:crypto';
import { existsSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = realpathSync(fileURLToPath(new URL('..', import.meta.url)));
const file = resolve(root, 'public/api/course-editor-hashes.php');
const [action, name, output] = process.argv.slice(2);
if (!['add', 'rotate', 'revoke'].includes(action) || !/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(name || '')) {
  throw new Error('Specify add, rotate or revoke and an editor name.');
}
const entries = new Map();
if (existsSync(file)) {
  const lines = readFileSync(file, 'utf8').trim().split(/\r?\n/);
  if (lines.shift() !== '<?php' || lines.shift() !== 'return [' || lines.pop() !== '];')
    throw new Error('Unexpected editor file format.');
  for (const line of lines) {
    const match = /^    '([a-z][a-z0-9_-]*)' => '([a-f0-9]{64})',$/.exec(line);
    if (!match || entries.has(match[1])) throw new Error('Invalid editor entry.');
    entries.set(match[1], match[2]);
  }
}
const id = name.toLowerCase();
if ((action === 'add') === entries.has(id)) throw new Error('Check the action and whether that editor already exists.');
if (action === 'revoke') {
  entries.delete(id);
} else {
  if (!output || !relative(root, realpathSync(dirname(resolve(output)))).startsWith('..' + sep))
    throw new Error('Choose an unused file outside the project.');
  const key = randomBytes(32).toString('hex');
  writeFileSync(output, key + '\n', { flag: 'wx', mode: 0o600 });
  entries.set(id, createHash('sha256').update(key).digest('hex'));
}
const rows = [...entries].map(([user, digest]) => "    '" + user + "' => '" + digest + "',");
const temp = file + '.' + randomBytes(8).toString('hex') + '.php';
writeFileSync(temp, ['<?php', 'return [', ...rows, '];', ''].join('\n'), { flag: 'wx', mode: 0o600 });
renameSync(temp, file);
console.log('Updated course editor list for ' + name + '. Deploy the hash file to apply the change.');
