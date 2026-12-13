// Copy every page `foo/bar.html` to `foo/bar/index.html`.
//
// Astro builds pages as files (build.format: 'file'). Hosts that serve static files with
// nginx defaults (the ARGO/FTP host) don't resolve `/foo/bar` to `foo/bar.html`: when a
// folder with the same name exists (e.g. `it/team/` holding the profiles) they redirect to
// `/foo/bar/` and serve `foo/bar/index.html`. Mirroring each page there makes both forms work.
//
// Usage: node scripts/mirror-directory-index.mjs dist
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import process from 'node:process';

const root = process.argv[2];
if (!root) {
  process.stderr.write('Usage: node scripts/mirror-directory-index.mjs <dist-dir>\n');
  process.exit(1);
}

// Files that must stay where they are (site root page and the error page)
const skip = new Set(['index.html', '404.html']);

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_astro') {
        yield* htmlFiles(path);
      }
    } else if (entry.name.endsWith('.html') && !skip.has(entry.name)) {
      yield path;
    }
  }
}

let count = 0;
for await (const file of htmlFiles(root)) {
  const dir = file.slice(0, -'.html'.length);
  await mkdir(dir, { recursive: true });
  await copyFile(file, join(dir, 'index.html'));
  count++;
  process.stdout.write(`${relative(root, file)} -> ${relative(root, join(dir, 'index.html'))}\n`);
}
process.stdout.write(`Mirrored ${count} pages.\n`);
