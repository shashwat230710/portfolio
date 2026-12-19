import type { ProjectItem, SkillGroup } from '../data';

/**
 * Filters skill groups by domain id, returning all groups when 'all' is selected.
 */
export function filterSkillGroups(groups: SkillGroup[], activeDomainId: string): SkillGroup[] {
  if (!activeDomainId || activeDomainId === 'all') {
    return groups;
  }
  return groups.filter((group) => group.id === activeDomainId);
}

/**
 * Finds a project by its unique identifier.
 */
export function getProjectById(projects: ProjectItem[], id: string | null): ProjectItem | undefined {
  if (!id) {
    return undefined;
  }
  return projects.find((project) => project.id === id);
}

/**
 * Validates that a link is a real destination and never a placeholder '#' or empty string.
 */
export function isValidDestinationUrl(url: string | undefined): boolean {
  if (!url) {
    return false;
  }
  const trimmed = url.trim();
  if (trimmed === '' || trimmed === '#' || trimmed.startsWith('#')) {
    return false;
  }
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('/assets/')
  );
}

/**
 * Copies text to clipboard using the modern Clipboard API with a textarea fallback
 * for restricted iframe contexts.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    }
  } catch {
    return false;
  }

  return false;
}

export interface ParsedMetric {
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
}

/**
 * Parses a display metric string (e.g. "100%", "500+", "5-Star", "7.5 / 10")
 * into its leading numeric target and surrounding prefix/suffix for count-up animation.
 */
export function parseAnimatedMetric(raw: string): ParsedMetric | null {
  if (/\b[23]D\b/i.test(raw)) {
    return null;
  }
  const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return null;
  }
  const [, prefix, numStr, suffix] = match;
  const target = Number.parseFloat(numStr);
  if (!Number.isFinite(target)) {
    return null;
  }
  const decimalPart = numStr.split('.')[1];
  return {
    target,
    decimals: decimalPart ? decimalPart.length : 0,
    prefix,
    suffix,
  };
}

export interface SkillConnection {
  label: string;
  sectionHref: string;
  kind: 'Project' | 'Experience' | 'Achievement' | 'Core Focus';
}

/**
 * Returns strictly resume-grounded connections showing where a given skill
 * appears across Shashwat's projects, internships, certifications, or summary.
 */
export function getSkillConnections(skill: string): SkillConnection[] {
  const normalized = skill.toLowerCase();
  const matches: SkillConnection[] = [];

  if (normalized.includes('flask') || normalized.includes('docker') || normalized.includes('scikit')) {
    matches.push({ label: 'Beacon-AI (100% Holdout Accuracy)', sectionHref: '#projects', kind: 'Project' });
  }
  if (normalized.includes('rest api')) {
    matches.push({ label: 'Beacon-AI (14 REST Endpoints)', sectionHref: '#projects', kind: 'Project' });
    matches.push({ label: 'ARGOS (15 REST Endpoints)', sectionHref: '#projects', kind: 'Project' });
  }
  if (normalized.includes('python')) {
    matches.push({ label: 'Beacon-AI & ARGOS ML Backends', sectionHref: '#projects', kind: 'Project' });
    matches.push({ label: 'Infotact Solution (DML & Forecasting)', sectionHref: '#experience', kind: 'Experience' });
    matches.push({ label: 'HackerRank 5-Star Python Badge', sectionHref: '#education', kind: 'Achievement' });
  }
  if (normalized === 'c++') {
    matches.push({ label: 'HackerRank 5-Star C++ Badge', sectionHref: '#education', kind: 'Achievement' });
    matches.push({ label: 'LeetCode 500+ DSA Problems', sectionHref: '#education', kind: 'Achievement' });
  }
  if (
    normalized.includes('langchain') ||
    normalized.includes('rag') ||
    normalized.includes('hugging face') ||
    normalized.includes('embeddings') ||
    normalized.includes('nlp') ||
    normalized.includes('nltk')
  ) {
    matches.push({ label: 'NPTEL Gen AI & Krish Naik LangChain Certs', sectionHref: '#education', kind: 'Achievement' });
    matches.push({ label: 'Document Q&A & GenAI Applications', sectionHref: '#top', kind: 'Core Focus' });
  }
  if (
    normalized.includes('tensorflow') ||
    normalized.includes('pandas') ||
    normalized.includes('numpy')
  ) {
    matches.push({ label: 'Infotact Solution (EconoCausal & TerraSpectra)', sectionHref: '#experience', kind: 'Experience' });
    matches.push({ label: 'Krish Naik DS, ML & DL Certificates', sectionHref: '#education', kind: 'Achievement' });
  }
  if (normalized.includes('fastapi')) {
    matches.push({ label: 'End-to-End AI & REST API Applications', sectionHref: '#top', kind: 'Core Focus' });
  }
  if (normalized.includes('javascript') || normalized.includes('react') || normalized.includes('node')) {
    matches.push({ label: 'Beacon-AI & ARGOS Full-Stack Interfaces', sectionHref: '#projects', kind: 'Project' });
    matches.push({ label: 'Rift Hackathon (Rift-Mart)', sectionHref: '#education', kind: 'Achievement' });
  }
  if (normalized.includes('git') || normalized.includes('vs code') || normalized.includes('pycharm')) {
    matches.push({ label: 'Beacon-AI, ARGOS & Rift-Mart Repositories', sectionHref: '#projects', kind: 'Project' });
  }
  if (normalized.includes('sql') || normalized.includes('mongo') || normalized.includes('firebase')) {
    matches.push({ label: 'Full-Stack Data Persistence Layer', sectionHref: '#skills', kind: 'Core Focus' });
  }
  if (normalized === 'c' || normalized === 'java') {
    matches.push({ label: 'B.Tech. CSE & 500+ LeetCode DSA', sectionHref: '#education', kind: 'Achievement' });
  }

  return matches;
}

export interface PaletteCommand {
  id: string;
  label: string;
  group: 'Navigation' | 'Projects & Labs' | 'Actions' | 'Profiles';
  keywords: string;
}

export function filterPaletteCommands<T extends PaletteCommand>(commands: T[], query: string): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return commands;
  return commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(q) ||
      cmd.group.toLowerCase().includes(q) ||
      cmd.keywords.toLowerCase().includes(q),
  );
}


