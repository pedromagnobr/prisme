import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
const target = new URL('./main.js', import.meta.url);
new Script(readFileSync(target, 'utf8'), { filename: 'main.js' });
console.log('Prisme: main.js validated.');
