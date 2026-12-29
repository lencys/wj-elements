import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const docsRoot = path.resolve(__dirname, '..');

const LEGACY_DOC_ONLY_PAGES = new Set(['layout', 'select-option', 'select-options', 'toolbar-actions']);

function readManifest() {
  const candidates = [
    path.resolve(repoRoot, 'dist/custom-elements.json'),
    path.resolve(repoRoot, 'custom-elements.json'),
  ];

  const manifestPath = candidates.find((candidate) => fs.existsSync(candidate));
  if (!manifestPath) {
    throw new Error(
      `Unable to locate custom-elements manifest. Tried: ${candidates.join(', ')}. Run "npm run analyze" in repository root.`
    );
  }

  return JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}

function getManifestTags(manifest) {
  const declarations = (manifest.modules || []).flatMap((moduleData) => moduleData.declarations || []);
  const tags = declarations
    .map((declaration) => declaration?.tagName)
    .filter((tagName) => typeof tagName === 'string' && tagName.startsWith('wje-'))
    .map((tagName) => tagName.slice(4));

  return new Set(tags);
}

function getDocsApiPages(directory, version) {
  const docsApiDir = path.resolve(docsRoot, directory);
  const pages = new Set();
  for (const file of fs.readdirSync(docsApiDir).filter((name) => name.endsWith('.md'))) {
    const source = fs.readFileSync(path.join(docsApiDir, file), 'utf8');
    for (const [, module] of source.matchAll(/from ['"]([^'"]+\/component-api\/[^'"]+)['"]/g)) {
      if (!module.startsWith(`@wje-internal/component-api/${version}/`)) {
        throw new Error(`${directory}/${file} must use ${version} API tables. Found ${module}`);
      }
    }
    pages.add(file.slice(0, -3));
  }
  return pages;
}

function sorted(values) {
  return [...values].sort((a, b) => a.localeCompare(b));
}

function checkLocale(manifestTags, directory, version) {
  const docsPages = getDocsApiPages(directory, version);

  const missingPages = sorted([...manifestTags].filter((tag) => !docsPages.has(tag)));
  const extraPages = sorted(
    [...docsPages].filter((page) => !manifestTags.has(page) && !LEGACY_DOC_ONLY_PAGES.has(page))
  );

  if (missingPages.length > 0) {
    console.error(`Component API pages missing in ${directory}`);
    missingPages.forEach((page) => console.error(`- ${page}`));
    process.exit(1);
  }

  console.log(`${directory} covers ${manifestTags.size} custom elements with ${version} API tables.`);

  if (extraPages.length > 0) {
    console.warn('Extra docs API pages found (not in current custom-elements manifest):');
    extraPages.forEach((page) => console.warn(`- ${page}`));
  }
}

const manifestTags = getManifestTags(readManifest());
checkLocale(manifestTags, 'docs/api', 'v1-sk');
checkLocale(manifestTags, 'i18n/en/docusaurus-plugin-content-docs/current/api', 'v1');
