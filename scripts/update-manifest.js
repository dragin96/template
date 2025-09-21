import fs from 'fs';
import path from 'path';

// Читаем версию из package.json
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const version = packageJson.version;

// Обновляем манифест
const manifestPath = path.join('public', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

manifest.version = version;

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

console.log(`Манифест обновлен до версии ${version}`);

// Также обновляем dist/manifest.json если он существует
const distManifestPath = path.join('dist', 'manifest.json');
if (fs.existsSync(distManifestPath)) {
  fs.writeFileSync(distManifestPath, JSON.stringify(manifest, null, 2));
  console.log(`dist/manifest.json обновлен до версии ${version}`);
}
