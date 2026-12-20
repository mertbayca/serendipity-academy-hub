import { randomBytes, createHash } from 'node:crypto';
import { writeFileSync, existsSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';

const output = process.argv[2] && resolve(process.argv[2]);
const digestFile = 'public/api/course-admin-hash.php';
if (!output || !relative(process.cwd(), output).startsWith('..' + sep)) {
  throw new Error('Supply a new private key file path outside the repository.');
}
if (existsSync(digestFile) && !process.argv.includes('--rotate'))
  throw new Error('An editor key already exists. Pass --rotate to replace it.');
const key = randomBytes(32).toString('hex');
writeFileSync(output, key + '\n', { flag: 'wx', mode: 0o600 });
const hash = createHash('sha256').update(key).digest('hex');
writeFileSync(digestFile, "<?php\nreturn '" + hash + "';\n");
console.log('Private key saved outside the site. Rebuild and upload the server hash to activate it.');
