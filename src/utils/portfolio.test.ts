import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_TABS,
  ACHIEVEMENTS,
  ARCHIVE_FRAMES,
  CLASSROOM_ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_DECK_PROJECTS,
  FUTURE_CONCEPTS,
  HACKATHONS,
  HERO_METRICS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
  TOOLKIT_ITEMS,
} from '../data';
import {
  filterPaletteCommands,
  filterProjectsByCategory,
  filterSkillGroups,
  getProjectById,
  getSkillConnections,
  isValidDestinationUrl,
  parseAnimatedMetric,
} from './portfolio';

test('filterProjectsByCategory returns all projects for "all" and narrows cleanly by category', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, PROJECTS.length);
  assert.deepEqual(
    filterProjectsByCategory(PROJECTS, 'ai-ml').map((p) => p.id),
    ['beacon-ai'],
  );
  assert.deepEqual(
    filterProjectsByCategory(PROJECTS, 'systems').map((p) => p.id),
    ['argos'],
  );
  assert.deepEqual(
    filterProjectsByCategory(PROJECTS, 'hackathon').map((p) => p.id),
    ['rift-mart'],
  );
});

test('filterSkillGroups returns all groups for "all" and filters accurately by domain id', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'all').length, SKILL_GROUPS.length);

  const aiOnly = filterSkillGroups(SKILL_GROUPS, 'ai-ml');
  assert.equal(aiOnly.length, 1);
  assert.ok(aiOnly[0].skills.includes('DoubleML'));
  assert.ok(aiOnly[0].skills.includes('PyTorch'));

  const dbTools = filterSkillGroups(SKILL_GROUPS, 'databases-tools');
  assert.equal(dbTools.length, 1);
  assert.ok(dbTools[0].skills.includes('ChromaDB'));
});

test('getProjectById locates Beacon-AI, ARGOS, and Rift-Mart cleanly', () => {
  assert.equal(getProjectById(PROJECTS, 'beacon-ai')?.title, 'Beacon-AI');
  assert.equal(getProjectById(PROJECTS, 'argos')?.title, 'ARGOS');
  assert.equal(getProjectById(PROJECTS, 'rift-mart')?.title, 'Rift-Mart');
  assert.equal(getProjectById(PROJECTS, 'nonexistent'), undefined);
  assert.equal(getProjectById(PROJECTS, null), undefined);
});

test('all external links and asset paths in data.ts are valid non-placeholder destinations', () => {
  assert.equal(isValidDestinationUrl('#'), false);
  assert.equal(isValidDestinationUrl(''), false);
  assert.equal(isValidDestinationUrl(undefined), false);

  assert.equal(isValidDestinationUrl(PERSONAL_INFO.githubUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.linkedinUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.leetcodeUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.hackerrankUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.phoneHref), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.avatarUrl), true);
  assert.equal(
    PERSONAL_INFO.resumePdfUrl,
    '/assets/aistudio/Shashwat_Shukla_-Resume__2__f6103787.pdf',
  );
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.resumePdfUrl), true);

  for (const project of PROJECTS) {
    if (project.githubUrl) assert.equal(isValidDestinationUrl(project.githubUrl), true);
    if (project.liveUrl) assert.equal(isValidDestinationUrl(project.liveUrl), true);
  }
  for (const exp of EXPERIENCE) {
    if (exp.organizationUrl) assert.equal(isValidDestinationUrl(exp.organizationUrl), true);
  }
  for (const hack of HACKATHONS) {
    if (hack.githubUrl) assert.equal(isValidDestinationUrl(hack.githubUrl), true);
  }
  for (const ach of ACHIEVEMENTS) {
    if (ach.url) assert.equal(isValidDestinationUrl(ach.url), true);
  }
  assert.equal(isValidDestinationUrl(EDUCATION.institutionUrl), true);
});

test('updated resume metrics, education, about tabs, and archive frames match new resume', () => {
  assert.equal(EDUCATION.cgpa, '7.4 / 10');
  assert.equal(EDUCATION.graduationYear, '2027');
  assert.ok(EDUCATION.institution.includes('A. C. Patil College of Engineering'));
  assert.equal(HERO_METRICS[0].value, '93.4%');
  assert.equal(HERO_METRICS[1].value, '0.965 F1');
  assert.equal(HERO_METRICS[2].value, '500+');
  assert.equal(ABOUT_TABS.length, 3);
  assert.ok(ARCHIVE_FRAMES.length >= 6);
});

test('parseAnimatedMetric parses new decimal/latency metrics cleanly', () => {
  assert.deepEqual(parseAnimatedMetric('93.4%'), {
    target: 93.4,
    decimals: 1,
    prefix: '',
    suffix: '%',
  });
  assert.deepEqual(parseAnimatedMetric('0.73 ms'), {
    target: 0.73,
    decimals: 2,
    prefix: '',
    suffix: ' ms',
  });
  assert.deepEqual(parseAnimatedMetric('0.965 F1'), {
    target: 0.965,
    decimals: 3,
    prefix: '',
    suffix: ' F1',
  });
  assert.deepEqual(parseAnimatedMetric('3.54%'), {
    target: 3.54,
    decimals: 2,
    prefix: '',
    suffix: '%',
  });
  assert.deepEqual(parseAnimatedMetric('14 ms'), {
    target: 14,
    decimals: 0,
    prefix: '',
    suffix: ' ms',
  });
  assert.equal(parseAnimatedMetric('Y2K'), null);
});

test('getSkillConnections maps updated resume skills to grounded sections', () => {
  const pytorchLinks = getSkillConnections('PyTorch');
  assert.ok(pytorchLinks.some((c) => c.label.includes('ARGOS')));

  const doubleMlLinks = getSkillConnections('DoubleML');
  assert.ok(doubleMlLinks.some((c) => c.label.includes('Infotact')));

  const chromaLinks = getSkillConnections('ChromaDB');
  assert.ok(chromaLinks.some((c) => c.label.includes('RAG')));
});

test('filterPaletteCommands filters by label, group, and keywords case-insensitively', () => {
  const sample = [
    { id: '1', label: 'Beacon-AI', group: 'Projects & Labs' as const, keywords: 'ela prnu c2pa' },
    { id: '2', label: 'Copy Email', group: 'Actions' as const, keywords: 'contact mail' },
  ];
  assert.equal(filterPaletteCommands(sample, '').length, 2);
  assert.equal(filterPaletteCommands(sample, 'PRNU').length, 1);
  assert.equal(filterPaletteCommands(sample, 'contact')[0].id, '2');
  assert.equal(filterPaletteCommands(sample, 'unknown').length, 0);
});

test('editorial sticky deck, future lab, frameless 3x2 toolkit, and classroom achievements are complete and valid', () => {
  assert.equal(FEATURED_DECK_PROJECTS.length, 3);
  assert.deepEqual(
    FEATURED_DECK_PROJECTS.map((p) => p.index),
    ['01', '02', '03'],
  );
  for (const project of FEATURED_DECK_PROJECTS) {
    if (project.githubUrl) assert.equal(isValidDestinationUrl(project.githubUrl), true);
    if (project.liveUrl) assert.equal(isValidDestinationUrl(project.liveUrl), true);
  }

  assert.equal(FUTURE_CONCEPTS.length, 3);
  for (const concept of FUTURE_CONCEPTS) {
    if (concept.githubUrl) assert.equal(isValidDestinationUrl(concept.githubUrl), true);
  }

  assert.equal(TOOLKIT_ITEMS.length, 6);
  assert.ok(CLASSROOM_ACHIEVEMENTS.length >= 5);
  for (const item of CLASSROOM_ACHIEVEMENTS) {
    if (item.url) assert.equal(isValidDestinationUrl(item.url), true);
  }
});

