import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE_DATA } from '../data/profileData';
import {
  buildWhatsAppUrl,
  filterProjectsByCategory,
  formatMetricValue,
  getCategoryCounts,
  t,
} from './portfolioUtils';

test('filterProjectsByCategory returns all 4 projects when category is "all"', () => {
  const result = filterProjectsByCategory(PROFILE_DATA.projects, 'all');
  assert.equal(result.length, 4);
});

test('filterProjectsByCategory returns exact matching projects for each category', () => {
  const web = filterProjectsByCategory(PROFILE_DATA.projects, 'web');
  const automation = filterProjectsByCategory(PROFILE_DATA.projects, 'automation');
  const iot = filterProjectsByCategory(PROFILE_DATA.projects, 'iot');

  assert.equal(web.length, 1);
  assert.equal(web[0].id, 'prj-typing-race');
  assert.equal(web[0].liveDemoUrl, 'https://mas-alip.github.io/Lomba-Mengetik/');

  assert.equal(automation.length, 1);
  assert.equal(automation[0].id, 'prj-slik-reconciliation');

  assert.equal(iot.length, 2);
  assert.deepEqual(
    iot.map((p) => p.id),
    ['prj-iot-occupancy', 'prj-smart-lighting']
  );
});

test('getCategoryCounts computes totals across all categories', () => {
  const counts = getCategoryCounts(PROFILE_DATA.projects);
  assert.deepEqual(counts, {
    all: 4,
    web: 1,
    automation: 1,
    iot: 2,
  });
});

test('formatMetricValue rounds and clamps negative numbers cleanly', () => {
  assert.equal(formatMetricValue(100, '% Terstruktur'), '100% Terstruktur');
  assert.equal(formatMetricValue(3.6, ' Wilayah'), '4 Wilayah');
  assert.equal(formatMetricValue(-5, '+'), '0+');
});

test('buildWhatsAppUrl strips formatting characters and includes encoded greeting', () => {
  const url = buildWhatsAppUrl('+62 812-0000-0000', 'id');
  assert.match(url, /^https:\/\/wa\.me\/6281200000000\?text=/);
  assert.match(url, /Alif%20Adji/);
});

test('t resolves Indonesian and English strings accurately', () => {
  const sample = { id: 'Proyek Unggulan', en: 'Featured Projects' };
  assert.equal(t(sample, 'id'), 'Proyek Unggulan');
  assert.equal(t(sample, 'en'), 'Featured Projects');
});
