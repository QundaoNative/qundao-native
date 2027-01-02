import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JOURNAL_ISSUES } from '../src/data/journalData.js';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = resolve(__dirname, '..');
const scanAll = process.argv.includes('--all');
const isMerged = existsSync(resolve(rootDir, 'src/router.js'));

const FORBIDDEN_PATTERNS = [
  { label: '酒', regex: /酒/g },
  { label: '酒馆/酒館', regex: /酒[馆館]/g },
  { label: '小酌', regex: /小酌/g },
  { label: '喝一杯', regex: /喝一杯/g },
  { label: '🍺', regex: /🍺/g },
  { label: '🍸', regex: /🍸/g },
  { label: 'AI Bar', regex: /AI\s*Bar/gi },
  { label: '讲座/講座', regex: /[讲講]座/g },
  { label: '沙龙/沙龍', regex: /沙[龙龍]/g },
  { label: '峰会/峰會', regex: /峰[会會]/g },
  { label: '登岛/登島', regex: /登[岛島]/g },
  { label: '岛邻交流会/島鄰交流會', regex: /[岛島][邻鄰]交流[会會]/g },
  { label: 'xsec_token', regex: /xsec_token/gi },
  { label: '香港·大湾区社群', regex: /香港\s*·\s*大[湾灣][区區]社群/g },
  { label: '某宝/淘宝', regex: /某[宝寶]|淘[宝寶]/g },
  { label: '具体门牌(生和大厦)', regex: /生和大[厦廈]/g },
  { label: '门票标价', regex: /HK\$\s*(?:88|198|200|400)|88hkd/gi },
  { label: '内部飞书/隐私泄露', regex: /feishu\.cn|4,554/gi },
  { label: '历史不合规图片/原型域名', regex: /event-bar-night|event-speaker-drink|hk-ai-night-invite/gi },
  { label: '旧版占位邮箱(hello@qundao.world)', regex: /hello@qundao\.world/gi },
  { label: '废弃旧路由链接', regex: /href="\/(?:programs|open-source|join|ecosystem)"/gi },
  { label: '虚构仓库死链(github.com/QundaoNative)', regex: /github\.com\/QundaoNative/gi },
  { label: '旧品牌名(群岛Native/Qundao Native)', regex: /群[岛島]\s*Native|Qundao\s*Native/gi },
];

const SUBPAGE_AND_CONFIG_FILES = [
  'src/data/siteData.js',
  'src/data/journalData.js',
  'src/data/upcomingEvents.js',
  'src/subpages.js',
  'src/subpage-entry.js',
  'src/article-entry.js',
  'src/styles/subpages.css',
  'scripts/generate-static-pages.mjs',
  'manifesto/index.html',
  'field-notes/index.html',
  'journal/index.html',
  ...JOURNAL_ISSUES.map(({ id }) => `journal/${id}/index.html`),
  'connect/index.html',
  'public/site.webmanifest',
  'public/robots.txt',
  'public/sitemap.xml',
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

const UPCOMING_CALENDAR_FILES = new Set([
  'src/data/upcomingEvents.js',
  'field-notes/index.html',
]);

// Narrow allowlist strictly for verified public Luma event metadata (venue legal name & ticket price)
// on the upcoming Events Calendar, keeping brand-level redlines enforced everywhere else.
function sanitizeAllowlistedCalendarTokens(relPath, line) {
  if (!UPCOMING_CALENDAR_FILES.has(relPath)) return line;
  return line
    .replace(/楚[门門]\s*CM\s*海景日咖夜酒/g, '')
    .replace(/HK\$88(?=\s*[／/])/g, '');
}

const existingFiles = targetFiles.filter((relPath) => existsSync(resolve(rootDir, relPath)));
const violations = [];

for (const relPath of existingFiles) {
  const absPath = resolve(rootDir, relPath);
  const content = readFileSync(absPath, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineToScan = sanitizeAllowlistedCalendarTokens(relPath, line);
    for (const rule of FORBIDDEN_PATTERNS) {
      rule.regex.lastIndex = 0;
      if (rule.regex.test(lineToScan)) {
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

const modeLabel = isMerged || scanAll ? 'full-site' : 'subpages-worktree';
console.log(
  `[check-redlines] mode=${modeLabel} | scanned=${existingFiles.length} files | rules=${FORBIDDEN_PATTERNS.length}`
);

if (violations.length > 0) {
  console.error(`[check-redlines] FAILED with ${violations.length} violation(s):`);
  for (const v of violations) {
    console.error(`  - ${v.file}:${v.line} [${v.rule}] -> ${v.snippet}`);
  }
  process.exit(1);
}

console.log('[check-redlines] PASSED: 0 redline violations found.');
