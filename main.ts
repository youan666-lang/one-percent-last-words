// A phone at one percent does not get a speech. It gets one breath:
// a goodbye, a confession, and a small threat, in that order.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const goodbye = 'Tell my charger I loved it';
const confession = 'delete the 4,000 screenshots of recipes you will never cook';
const threat = 'and know your 2am searches die with me';

const lastWords = `${goodbye}, ${confession}, ${threat}.`;

const LIMIT = 159;
if (lastWords.length > LIMIT) {
  throw new Error(`last words run ${lastWords.length} characters; the screen dims at ${LIMIT}`);
}
if (lastWords.split('.').filter(Boolean).length !== 1) {
  throw new Error('a dying phone gets exactly one sentence');
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, 'entry.txt'), `${lastWords}\n`, 'utf8');
console.log(lastWords);
console.log(`(${lastWords.length} characters, battery at 1%)`);
