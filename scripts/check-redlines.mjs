import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = resolve(__dirname, '..');
const scanAll = process.argv.includes('--all');
const isMerged = existsSync(resolve(rootDir, 'src/router.js'));

const FORBIDDEN_PATTERNS = [
  { label: '酒', regex: /酒/g },
  { label: '酒馆', regex: /酒馆/g },
  { label: '小酌', regex: /小酌/g },
  { label: '喝一杯', regex: /喝一杯/g },
  { label: '🍺', regex: /🍺/g },
  { label: '🍸', regex: /🍸/g },
  { label: 'AI Bar', regex: /AI\s*Bar/gi },
  { label: 'AI Night Club', regex: /AI\s*Night\s*Club/gi },
  { label: '讲座', regex: /讲座/g },
  { label: '沙龙', regex: /沙龙/g },
  { label: '峰会', regex: /峰会/g },
  { label: '登岛', regex: /登岛/g },
  { label: '岛邻交流会', regex: /岛邻交流会/g },
  { label: 'xsec_token', regex: /xsec_token/gi },
  { label: '香港·大湾区社群', regex: /香港\s*·\s*大湾区社群/g },
  { label: '某宝/淘宝', regex: /某宝|淘宝/g },
  { label: '具体门牌(生和大厦)', regex: /生和大厦/g },
  { label: '门票标价', regex: /HK\$\s*(?:88|198|200|400)|88hkd/gi },
  { label: '内部飞书/隐私泄露', regex: /feishu\.cn|4,554/gi },
  { label: '历史不合规图片/原型域名', regex: /event-bar-night|event-speaker-drink|hk-ai-night-invite/gi },
];

const SUBPAGE_AND_CONFIG_FILES = [
  'src/data/siteData.js',
  'src/subpages.js',
  'src/subpage-entry.js',
  'src/styles/subpages.css',
  'scripts/generate-static-pages.mjs',
  'manifesto/index.html',
  'field-notes/index.html',
  'programs/index.html',
  'open-source/index.html',
  'join/index.html',
  'vite.config.js',
  'vercel.json',
  'package.json',
  'README.md',
];

const OVERWORLD_FILES = [
  'index.html',
  'src/archipelagoScene.js',
  'src/main.js',
  'src/overworld.js',
  'src/router.js',
  'src/transition.js',
  'src/style.css',
];

const targetFiles = [...SUBPAGE_AND_CONFIG_FILES];
if (isMerged || scanAll) {
  targetFiles.push(...OVERWORLD_FILES);
}

const existingFiles = targetFiles.filter((relPath) => existsSync(resolve(rootDir, relPath)));
const violations = [];

for (const relPath of existingFiles) {
  const absPath = resolve(rootDir, relPath);
  const content = readFileSync(absPath, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      rule.regex.lastIndex = 0;
      if (rule.regex.test(line)) {
        violations.push({
          file: relPath,
          line: idx + 1,
          rule: rule.label,
          snippet: line.trim().slice(0, 120),
        });
      }
    }
  });
}

const modeLabel = isMerged || scanAll ? 'full-site' : 'subpages-worktree (pre-merge; overworld owned by Worker A)';
console.log(`[check-redlines] mode=${modeLabel} | scanned=${existingFiles.length} files | rules=${FORBIDDEN_PATTERNS.length}`);

if (violations.length > 0) {
  console.error(`[check-redlines] FAILED with ${violations.length} violation(s):`);
  for (const v of violations) {
    console.error(`  - ${v.file}:${v.line} [${v.rule}] -> ${v.snippet}`);
  }
  process.exit(1);
}

console.log('[check-redlines] PASSED: 0 redline violations found.');
