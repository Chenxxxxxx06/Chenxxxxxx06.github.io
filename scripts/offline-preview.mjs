// Produce a standalone, offline copy of the built homepage for local review.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = new URL('../_site/', import.meta.url);
const preview = new URL('../_preview/', import.meta.url);
const mime = { '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
const read = path => readFileSync(new URL(path, site), 'utf8');
function dataUri(path) {
  const type = mime[extname(new URL(path, site).pathname)];
  if (!type) throw new Error('Unknown preview asset: ' + path);
  return 'data:' + type + ';base64,' + readFileSync(new URL(path, site)).toString('base64');
}
function stylesheet(path) {
  const css = read(path).replace(/url\(["']?([^"')]+\.woff2)["']?\)/g, (_, src) =>
    'url("' + dataUri(new URL(src, new URL(path, site))) + '")');
  return '<style>' + css + '</style>';
}

const licenses = readdirSync(new URL('assets/fonts/', site))
  .filter(name => name.endsWith('-OFL.txt'))
  .map(name => read('assets/fonts/' + name)).join('\n');
const html = read('index.html')
  .replace(/<link rel="(?:preload|manifest|icon|apple-touch-icon|shortcut icon)"[^>]*>/g, '')
  .replace(/<link rel="stylesheet" href="\/([^"]+)"[^>]*>/g, (_, path) => stylesheet(path))
  .replace(/<script defer src="\/([^"]+)"><\/script>/g, (_, path) => '<script>' + read(path) + '</script>')
  .replace(/src="\/([^"]+\.(?:jpg|webp|png))"/g, (_, path) => 'src="' + dataUri(path) + '"')
  .replace(/(<script [^>]*data-profile-photo-list[^>]*>)(.*?)<\/script>/, (_, tag, photos) =>
    tag + JSON.stringify(JSON.parse(photos).map(path => dataUri(path.slice(1)))) + '</script>')
  .replace(/data-base-url="\/([^"]+\/mascot\/)"/, (_, dir) =>
    ['working', 'eating', 'sleeping', 'drinking'].map(state =>
      'data-' + state + '="' + dataUri(dir + 'mascot-' + state + '.webp') + '"').join(' '))
  .replace('</body>', () => '<template id="font-licenses">' + licenses.replaceAll('&','&amp;').replaceAll('<','&lt;') + '</template></body>')
  .replace('</head>', '<meta name="robots" content="noindex"></head>');
mkdirSync(preview, {recursive: true});
const output = new URL('Chen-Xi.html', preview);
writeFileSync(output, html);
console.log(fileURLToPath(output));
