import type { ProjectCategory, ProjectItem, SkillGroup } from '../data';

/**
 * Filters projects by category ('all' returns every project).
 */
export function filterProjectsByCategory(
  projects: ProjectItem[],
  activeCategory: 'all' | ProjectCategory,
): ProjectItem[] {
  if (!activeCategory || activeCategory === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === activeCategory);
}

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
 * Parses a display metric string (e.g. "93.4%", "0.73 ms", "0.965 F1", "500+")
 * into its leading numeric target and surrounding prefix/suffix for count-up animation.
 */
export function parseAnimatedMetric(raw: string): ParsedMetric | null {
  if (/\b[23]D\b/i.test(raw) || /\bY2K\b/i.test(raw)) {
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

  if (normalized === 'pytorch') {
    matches.push({ label: 'ARGOS (Attention U-Net + ConvGRU & ResNet-34)', sectionHref: '#work', kind: 'Project' });
    matches.push({ label: 'Krish Naik DL & GenAI Certificates', sectionHref: '#about', kind: 'Achievement' });
  }
  if (normalized === 'tensorflow') {
    matches.push({ label: 'End-to-End Deep Learning & AI Applications', sectionHref: '#top', kind: 'Core Focus' });
    matches.push({ label: 'Krish Naik DS, ML & DL Certificates', sectionHref: '#about', kind: 'Achievement' });
  }
  if (normalized.includes('doubleml')) {
    matches.push({ label: 'Infotact Solutions (EconoCausal Dynamic Pricing)', sectionHref: '#achievements', kind: 'Experience' });
  }
  if (normalized.includes('scikit')) {
    matches.push({ label: 'Infotact Solutions (Reproducible ML Pipelines)', sectionHref: '#achievements', kind: 'Experience' });
    matches.push({ label: 'Beacon-AI (TF-IDF/Stylometric Ensemble · 93.4%)', sectionHref: '#work', kind: 'Project' });
  }
  if (normalized.includes('rest api')) {
    matches.push({ label: 'ARGOS Polar Routing REST API (p95 284 ms)', sectionHref: '#work', kind: 'Project' });
    matches.push({ label: 'Beacon-AI Live RSS & Forensics Backend', sectionHref: '#work', kind: 'Project' });
  }
  if (normalized.includes('python')) {
    matches.push({ label: 'ARGOS (PyTorch, ONNX, LightGBM & Routing)', sectionHref: '#work', kind: 'Project' });
    matches.push({ label: 'Infotact Solutions (DoubleML & TerraSpectra)', sectionHref: '#achievements', kind: 'Experience' });
    matches.push({ label: 'HackerRank 5-Star Python Badge', sectionHref: '#about', kind: 'Achievement' });
  }
  if (normalized === 'c++') {
    matches.push({ label: 'HackerRank 5-Star C++ Badge', sectionHref: '#about', kind: 'Achievement' });
    matches.push({ label: 'LeetCode 500+ DSA Problems', sectionHref: '#about', kind: 'Achievement' });
  }
  if (
    normalized.includes('langchain') ||
    normalized.includes('rag') ||
    normalized === 'llms' ||
    normalized.includes('hugging face') ||
    normalized.includes('vector search') ||
    normalized.includes('chromadb') ||
    normalized === 'nlp' ||
    normalized === 'nltk' ||
    normalized === 'spacy'
  ) {
    matches.push({ label: 'NPTEL Gen AI (2025) & Krish Naik LangChain Certs', sectionHref: '#about', kind: 'Achievement' });
    matches.push({ label: 'RAG, Embeddings & GenAI Applications', sectionHref: '#top', kind: 'Core Focus' });
  }
  if (normalized.includes('pandas') || normalized.includes('numpy')) {
    matches.push({ label: 'Infotact Solutions (Feature Engineering & Eval)', sectionHref: '#achievements', kind: 'Experience' });
    matches.push({ label: 'ARGOS & Beacon-AI Data Pipelines', sectionHref: '#work', kind: 'Project' });
  }
  if (normalized.includes('fastapi') || normalized.includes('flask')) {
    matches.push({ label: 'End-to-End AI & REST API Services', sectionHref: '#work', kind: 'Core Focus' });
  }
  if (normalized.includes('javascript') || normalized.includes('react') || normalized.includes('node')) {
    matches.push({ label: 'Beacon-AI (TypeScript & Web Audio DSP)', sectionHref: '#work', kind: 'Project' });
    matches.push({ label: 'Rift Hackathon (Rift-Mart Y2K AI Flow)', sectionHref: '#work', kind: 'Achievement' });
  }
  if (normalized.includes('docker') || normalized.includes('git')) {
    matches.push({ label: 'Beacon-AI, ARGOS & Rift-Mart Repositories', sectionHref: '#work', kind: 'Project' });
  }
  if (normalized.includes('sql') || normalized.includes('mongo') || normalized.includes('firebase')) {
    matches.push({ label: 'Full-Stack Data Persistence Layer', sectionHref: '#expertise', kind: 'Core Focus' });
  }
  if (normalized === 'c' || normalized === 'java') {
    matches.push({ label: 'B.Tech. CSE & 500+ LeetCode DSA', sectionHref: '#about', kind: 'Achievement' });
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
