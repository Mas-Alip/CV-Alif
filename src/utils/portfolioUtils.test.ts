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

test('formatMetricValue rounds and clamps negative numbers cleanly and formats GPA', () => {
  assert.equal(formatMetricValue(7, ' Sertifikasi'), '7 Sertifikasi');
  assert.equal(formatMetricValue(376, '', 'gpa'), '3.76');
  assert.equal(formatMetricValue(3.6, ' Wilayah'), '4 Wilayah');
  assert.equal(formatMetricValue(-5, '+'), '0+');
});

test('buildWhatsAppUrl strips formatting characters and includes encoded greeting for official number', () => {
  const url = buildWhatsAppUrl(PROFILE_DATA.contact.whatsappDisplay, 'id');
  assert.match(url, /^https:\/\/wa\.me\/62881037280094\?text=/);
  assert.match(url, /Alif%20Adji/);
});

test('PROFILE_DATA maintains reverse-chronological work experience and official credentials', () => {
  assert.equal(PROFILE_DATA.fullName, 'ALIF ADJI SHAPUTRA');
  assert.equal(PROFILE_DATA.experiences.length, 4);
  assert.equal(PROFILE_DATA.experiences[0].organization, 'PT CCM FINANCE');
  assert.equal(PROFILE_DATA.experiences[3].organization, 'PT. TERA DATA INDONUSA');
  assert.equal(PROFILE_DATA.education.length, 2);
  assert.equal(PROFILE_DATA.organizations.length, 2);
  assert.equal(PROFILE_DATA.certifications.length, 7);
});

test('t resolves Indonesian and English strings accurately', () => {
  const sample = { id: 'Proyek Unggulan', en: 'Featured Projects' };
  assert.equal(t(sample, 'id'), 'Proyek Unggulan');
  assert.equal(t(sample, 'en'), 'Featured Projects');
});
