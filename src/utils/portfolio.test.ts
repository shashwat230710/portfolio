import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  HACKATHONS,
  HERO_METRICS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
} from '../data';
import {
  filterPaletteCommands,
  filterSkillGroups,
  getProjectById,
  getSkillConnections,
  isValidDestinationUrl,
  parseAnimatedMetric,
} from './portfolio';

test('filterSkillGroups returns all groups for "all" and filters accurately by domain id', () => {
  const all = filterSkillGroups(SKILL_GROUPS, 'all');
  assert.equal(all.length, 4);

  const aiOnly = filterSkillGroups(SKILL_GROUPS, 'ai-ml');
  assert.equal(aiOnly.length, 1);
  assert.equal(aiOnly[0].domain, 'AI / ML & GenAI');
  assert.ok(aiOnly[0].skills.includes('LangChain'));

  const unknown = filterSkillGroups(SKILL_GROUPS, 'non-existent');
  assert.equal(unknown.length, 0);
});

test('getProjectById locates Beacon-AI and ARGOS cleanly', () => {
  const beacon = getProjectById(PROJECTS, 'beacon-ai');
  assert.ok(beacon);
  assert.equal(beacon.title, 'Beacon-AI');
  assert.equal(beacon.metrics[0].value, '100%');

  const argos = getProjectById(PROJECTS, 'argos');
  assert.ok(argos);
  assert.equal(argos.title, 'ARGOS');

  assert.equal(getProjectById(PROJECTS, null), undefined);
  assert.equal(getProjectById(PROJECTS, 'missing'), undefined);
});

test('all external links and asset paths in data.ts are valid non-placeholder destinations', () => {
  assert.equal(isValidDestinationUrl('#'), false);
  assert.equal(isValidDestinationUrl(''), false);

  assert.equal(isValidDestinationUrl(PERSONAL_INFO.githubUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.linkedinUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.leetcodeUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.hackerrankUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.avatarUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.resumePdfUrl), true);
  assert.equal(isValidDestinationUrl(PERSONAL_INFO.phoneHref), true);

  for (const project of PROJECTS) {
    if (project.githubUrl) {
      assert.equal(isValidDestinationUrl(project.githubUrl), true, `${project.id} githubUrl`);
    }
    if (project.liveUrl) {
      assert.equal(isValidDestinationUrl(project.liveUrl), true, `${project.id} liveUrl`);
    }
  }

  for (const exp of EXPERIENCE) {
    if (exp.organizationUrl) {
      assert.equal(isValidDestinationUrl(exp.organizationUrl), true, `${exp.id} organizationUrl`);
    }
  }

  for (const hack of HACKATHONS) {
    if (hack.githubUrl) {
      assert.equal(isValidDestinationUrl(hack.githubUrl), true, `${hack.id} githubUrl`);
    }
  }

  for (const ach of ACHIEVEMENTS) {
    if (ach.url) {
      assert.equal(isValidDestinationUrl(ach.url), true, `${ach.id} url`);
    }
  }

  if (EDUCATION.institutionUrl) {
    assert.equal(isValidDestinationUrl(EDUCATION.institutionUrl), true);
  }
});

test('resume metrics and education facts match grounded resume values', () => {
  assert.equal(PERSONAL_INFO.name, 'Shashwat Shukla');
  assert.equal(PERSONAL_INFO.email, 'shashwatxiia1415@gmail.com');
  assert.equal(EDUCATION.cgpa, '7.5 / 10');
  assert.equal(EDUCATION.graduationYear, '2027');
  assert.equal(HERO_METRICS.length, 4);
});

test('parseAnimatedMetric parses numeric values, decimals, and suffixes cleanly', () => {
  assert.deepEqual(parseAnimatedMetric('100%'), {
    target: 100,
    decimals: 0,
    prefix: '',
    suffix: '%',
  });
  assert.deepEqual(parseAnimatedMetric('500+'), {
    target: 500,
    decimals: 0,
    prefix: '',
    suffix: '+',
  });
  assert.deepEqual(parseAnimatedMetric('5-Star'), {
    target: 5,
    decimals: 0,
    prefix: '',
    suffix: '-Star',
  });
  assert.deepEqual(parseAnimatedMetric('7.5 / 10'), {
    target: 7.5,
    decimals: 1,
    prefix: '',
    suffix: ' / 10',
  });
  assert.deepEqual(parseAnimatedMetric('1.00'), {
    target: 1,
    decimals: 2,
    prefix: '',
    suffix: '',
  });
  assert.deepEqual(parseAnimatedMetric('14'), {
    target: 14,
    decimals: 0,
    prefix: '',
    suffix: '',
  });
  assert.equal(parseAnimatedMetric('A*'), null);
  assert.equal(parseAnimatedMetric('2D / 3D'), null);
});

test('getSkillConnections maps resume skills to grounded sections', () => {
  const dockerLinks = getSkillConnections('Docker');
  assert.ok(dockerLinks.some((c) => c.label.includes('Beacon-AI')));

  const pythonLinks = getSkillConnections('Python');
  assert.ok(pythonLinks.length >= 2);
});

test('filterPaletteCommands filters by label, group, and keywords case-insensitively', () => {
  const sample = [
    { id: 'argos', label: 'Explore ARGOS Polar Grid', group: 'Projects & Labs' as const, keywords: 'hex a* ice' },
    { id: 'email', label: 'Copy Email', group: 'Actions' as const, keywords: 'contact mail' },
  ];
  assert.equal(filterPaletteCommands(sample, '').length, 2);
  assert.equal(filterPaletteCommands(sample, 'HEX').length, 1);
  assert.equal(filterPaletteCommands(sample, 'mail')[0].id, 'email');
});
