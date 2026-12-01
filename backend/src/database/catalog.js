import fs from 'node:fs';
export const catalog=JSON.parse(fs.readFileSync(new URL('./catalog.json',import.meta.url)));
