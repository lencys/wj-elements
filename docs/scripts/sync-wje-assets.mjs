import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'fs-extra';
import { build } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const docsRoot = path.resolve(__dirname, '..');
const sourceDir = path.resolve(docsRoot, '..', 'dist');
const targetDir = path.resolve(docsRoot, 'static', 'wje-elementy');

/** Build the same project that readers open in StackBlitz, using the local library build. */
async function buildOrgChart() {
  const outDir = path.join(targetDir, 'examples', 'orgchart');
  await build({
    root: path.resolve(docsRoot, '../examples/orgchart'),
    configFile: false,
    base: '/wje-elementy/examples/orgchart/',
    resolve: {
      alias: {
        'wj-elements/style.css': path.join(sourceDir, 'styles.css'),
        'wj-elements': sourceDir,
      },
    },
    build: { outDir, emptyOutDir: false },
  });

  // Keep the existing public URL and the playground's theme and message bridge.
  const html = await fs.readFile(path.join(outDir, 'index.html'), 'utf8');
  await fs.outputFile(
    path.join(docsRoot, 'static/usage/v1/orgchart/json/demo.html'),
    html.replace('</head>', '<script src="/usage/v1/common.js"></script></head>')
  );
}

/** Copy the library and prepare the standalone documentation examples. */
async function main() {
  const sourceExists = await fs.pathExists(sourceDir);

  if (!sourceExists) {
    throw new Error(`Source directory does not exist: ${sourceDir}`);
  }

  await fs.remove(targetDir);
  await fs.copy(sourceDir, targetDir, {
    overwrite: true,
    dereference: true,
  });

  await buildOrgChart();
  console.log(`Synced WJ assets: ${sourceDir} -> ${targetDir}`);
}

main().catch((error) => {
  console.error('[sync:wje-assets] Failed:', error.message);
  process.exit(1);
});
