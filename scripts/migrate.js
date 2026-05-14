import fs from 'fs';
import path from 'path';

// Load the current module dynamically or just read the file.
// Since it's a module, it might be tricky to import directly in a raw CJS script if type=module isn't set.
// But we can just use a simple regex since it's well-formatted.

const content = fs.readFileSync(path.join(process.cwd(), 'data/transmitters.js'), 'utf-8');

// The array starts at `export const SIGNAL_ZONES = [`
// and ends at `];` before `export const STATS = {`

const match = content.match(/export const SIGNAL_ZONES = (\[[\s\S]*?\]);\n\nexport const STATS/);
if (match) {
  // We can't just JSON.parse it directly because it has raw JS objects, no quotes around keys, etc.
  // Actually, we can use `eval` or `Function` in a controlled way to get the object.
  const arrayStr = match[1];
  let zones = [];
  try {
    zones = new Function('return ' + arrayStr)();
    fs.writeFileSync(path.join(process.cwd(), 'data/zones.json'), JSON.stringify(zones, null, 2));
    console.log('Successfully wrote to data/zones.json');
  } catch(e) {
    console.error('Failed to parse:', e);
  }
} else {
  console.error('Could not find SIGNAL_ZONES block');
}
