import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const path = name => new URL('../' + name, import.meta.url);
const read = name => readFileSync(path(name), 'utf8');

test('featured projects have a single ordered source for both layouts', () => {
  const projects = read('_data/projects.yml');
  const ids = [...projects.matchAll(/^- id: (\S+)/gm)].map(match => match[1]);
  assert.deepEqual(ids, ['argus', 'labvla', 'feng']);
  for (const id of ids) {
    assert.ok(existsSync(path('assets/portfolio/generated/' + id + '-pixel.webp')));
  }
  const gallery = read('_pages/includes/portfolio.md');
  assert.match(gallery, /for item in site\.data\.projects/);
  assert.match(gallery, /data-view="carousel"/);
  assert.match(gallery, /data-view="grid"/);
  assert.doesNotMatch(gallery, /minimax|ironrock/i);
});

test('legacy section links still have matching markup', () => {
  const page = ['intro','portfolio','pub','experience','news','honors','activity']
    .map(section => read('_pages/includes/' + section + '.md')).join('\n') + read('_includes/contact.html');
  for (const [, id] of read('_data/navigation.yml').matchAll(/url: "#([^"]+)"/g)) {
    assert.ok(page.includes('id="' + id + '"'), id);
  }
});

test('private local previews and backups stay out of site builds', () => {
  for (const name of ['_backups', '_preview', 'tmp']) {
    assert.ok(read('_config.yml').split(/\r?\n/).includes('  - ' + name));
    assert.ok(read('.gitignore').includes(name + '/'));
  }
});
