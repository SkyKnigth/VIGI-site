import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join, extname, relative } from 'node:path';

const replacements = {
  'footer-background.png': 'footer-background.webp',
  'jerome-gigou.png': 'jerome-gigou.webp',
  'crs.png': 'crs.webp',
  'paf.png': 'paf.webp',
  'pj.png': 'pj.webp',
  'prefecture.png': 'prefecture.webp',
  'renseignement.png': 'renseignement.webp',
  'congres-vigi-2.jpg': 'congres-vigi-2.webp',
  'eupol-vigi-1.jpg': 'eupol-vigi-1.webp',
  'eupol-vigi-2.jpg': 'eupol-vigi-2.webp',
};

const extensions = new Set([
  '.jsx',
  '.js',
  '.tsx',
  '.ts',
  '.css',
  '.html',
  '.json',
]);

let modified = 0;

async function updateFile(path) {
  if (!extensions.has(extname(path))) return;

  const original = await readFile(path, 'utf8');
  let content = original;

  for (const [before, after] of Object.entries(replacements)) {
    content = content.replaceAll(before, after);
  }

  if (content !== original) {
    await writeFile(path, content, 'utf8');
    modified++;
    console.log(`Modifié : ${relative(process.cwd(), path)}`);
  }
}

async function updateDirectory(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      await updateDirectory(path);
    } else if (entry.isFile()) {
      await updateFile(path);
    }
  }
}

await updateDirectory(resolve('src'));
await updateFile(resolve('index.html'));

console.log(`\nFichiers modifiés : ${modified}`);
