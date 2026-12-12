import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import { resolve, parse, join } from 'node:path';

const directory = resolve('public/images');

const qualities = {
  'footer-background.png': 85,
  'jerome-gigou.png': 90,
  'hommage-vigi-1.jpg': 85,
  'hommage-vigi-2.jpg': 85,
  'congres-vigi-1.jpg': 85,
  'congres-vigi-2.jpg': 85,
  'eupol-vigi-1.jpg': 85,
  'eupol-vigi-2.jpg': 85,
  'paf.png': 95,
  'renseignement.png': 95,
  'pj.png': 95,
  'crs.png': 95,
  'prefecture.png': 95,
};

async function getFiles(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getFiles(path));
    } else if (entry.isFile()) {
      files.push(path);
    }
  }

  return files;
}

const files = await getFiles(directory);

let totalBefore = 0;
let totalAfter = 0;
let converted = 0;
let errors = 0;

const found = new Set();

for (const input of files) {
  const { dir, name, base } = parse(input);
  const quality = qualities[base];

  if (!quality) continue;

  found.add(base);

  const output = join(dir, `${name}.webp`);

  try {
    const before = (await stat(input)).size;

    await sharp(input)
      .webp({
        quality,
        alphaQuality: 100,
        effort: 6,
      })
      .toFile(output);

    const after = (await stat(output)).size;
    const reduction = (1 - after / before) * 100;

    totalBefore += before;
    totalAfter += after;
    converted++;

    console.log(
      `${base} : ${(before / 1024).toFixed(2)} Ko → ` +
      `${(after / 1024).toFixed(2)} Ko ` +
      `(${reduction.toFixed(1)} % de réduction)`
    );
  } catch (error) {
    errors++;
    console.error(`Erreur : ${base}`, error.message);
  }
}

for (const name of Object.keys(qualities)) {
  if (!found.has(name)) {
    console.warn(`Image introuvable : ${name}`);
  }
}

console.log('\nRésultat global :');
console.log(`Images converties : ${converted}`);
console.log(`Erreurs : ${errors}`);
console.log(`Avant : ${(totalBefore / 1024).toFixed(2)} Ko`);
console.log(`Après : ${(totalAfter / 1024).toFixed(2)} Ko`);

if (totalBefore > 0) {
  console.log(
    `Réduction totale : ${
      (100 * (1 - totalAfter / totalBefore)).toFixed(1)
    } %`
  );
}
