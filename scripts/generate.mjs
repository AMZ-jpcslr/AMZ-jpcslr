import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {hero, heading, card, about, divider, fontText} from './notebook-art.mjs';

const root = new URL('../', import.meta.url);
if (process.argv.length > 3 || process.argv.slice(2).some(a => !['--check', '--font-chars'].includes(a))) throw Error('Use --check, --font-chars or no arguments.');
const check = process.argv.includes('--check');
const p = JSON.parse(await readFile(new URL('profile.json', root), 'utf8'));
const e = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const site = new URL(p.portfolio);
if (site.protocol !== 'https:' || site.username || site.password || !/^[a-z0-9-]{1,39}$/i.test(p.username)) throw Error('Invalid URL or username.');
function text(v) { if (typeof v !== 'string' || !v.trim() || /[\u0000-\u001f]/u.test(v)) throw Error('Invalid profile text'); }
[p.name, p.nameEn, p.about, p.affiliation, p.tagline, p.lead, ...p.skills, ...p.principles].forEach(text);
if (!(p.featured > 0 && p.featured <= p.projects.length)) throw Error('Invalid featured count.');
if ([...p.nameEn].length > 25) throw Error('Header name too long.');
if (!Array.isArray(p.tools) || !p.tools.length) throw Error('No tools.');
for (const tool of p.tools) { text(tool.name); text(tool.label); if (!(tool.months > 0)) throw Error('Invalid tool months'); }
if (!p.projects.length) throw Error('No projects.');
const seen = new Set();
for (const pr of p.projects) {
  if (!/^[a-z0-9-]+$/.test(pr.slug) || seen.has(pr.slug) || !/^[a-z0-9][a-z0-9_.-]*$/i.test(pr.repository)) throw Error('Invalid project');
  seen.add(pr.slug); [pr.title, pr.description, pr.category].forEach(text);
  if (pr.link) { text(pr.link.label); if (!/^[a-z0-9/_-]+$/i.test(pr.link.path)) throw Error('Invalid project link'); }
}
// 最新作は主要作品の先頭に置き、「最新の個人開発」として作品一覧の前に大きく見せます。
if (p.latest?.slug !== p.projects[0].slug || p.featured < 2) throw Error('Latest work must be the first featured project.');
text(p.latest.text);
if (p.latest.press) { text(p.latest.press.label); if (!/^https:\/\/[^\s"<>]+$/.test(p.latest.press.url)) throw Error('Invalid press link'); }

// scripts/prepare-images.py が、埋め込むフォントに必要な文字を調べるために使います。
if (process.argv.includes('--font-chars')) { console.log(JSON.stringify(fontText(p))); process.exit(0); }

// 画像は 昼/夜 × PC/スマホ の4種類を生成し、<picture> で切り替えます。
const art = new Map();
const variants = (name, make) => {
  for (const theme of ['day', 'night']) for (const mobile of [false, true]) {
    if (mobile && name === 'divider') continue;
    art.set('assets/notebook/' + name + (theme === 'night' ? '-night' : '') + (mobile ? '-mobile' : '') + '.svg', make({theme, mobile}));
  }
};
variants('hero', o => hero(p, o));
variants('heading-message', o => heading('Message', '自己紹介', o));
variants('heading-latest', o => heading('Latest work', '最新の個人開発', o));
variants('heading-works', o => heading('Works', '作品一覧', o));
variants('heading-about', o => heading('About Me', '得意なこととツール', o));
p.projects.forEach((pr, i) => variants('work-' + pr.slug, o => card(pr, i, o)));
variants('about', o => about(p, o));
variants('divider', o => divider(o));

const version = '?v=' + createHash('sha256').update([...art.values()].join('')).digest('hex').slice(0, 12);
const a = (url, label) => '<a href="' + e(url) + '">' + label + '</a>';
const repo = pr => 'https://github.com/' + p.username + '/' + pr.repository;
const page = path => new URL(path, site).href;
const detail = pr => new URL('projects/' + pr.slug + '/', site).href;
const pic = (name, alt, {mobile = true} = {}) => {
  const f = s => 'assets/notebook/' + name + s + '.svg' + version;
  return '<picture>\n' +
    (mobile ? '<source media="(prefers-color-scheme: dark) and (max-width: 540px)" srcset="' + f('-night-mobile') + '">\n' : '') +
    (mobile ? '<source media="(max-width: 540px)" srcset="' + f('-mobile') + '">\n' : '') +
    '<source media="(prefers-color-scheme: dark)" srcset="' + f('-night') + '">\n' +
    '<img src="' + f('') + '" width="100%" alt="' + e(alt) + '">\n</picture>';
};

const work = (pr, i) => a(repo(pr), pic('work-' + pr.slug, 'No. ' + String(i + 1).padStart(2, '0') + ' ' + pr.category + '：' + pr.title + '。' + pr.description)) +
  '\n<p align="right"><sub>' + (pr.link ? a(repo(pr) + '/' + pr.link.path, e(pr.link.label) + ' ↗') : a(repo(pr), 'コード ↗')) + '　·　' + a(detail(pr), '作品ページ ↗') + '</sub></p>';

// スマホの幅で、リンクの文字の途中で改行されないようにします。
const nowrap = s => [...s.replaceAll(' ', '\u00a0')].join('\u2060');

const content = [
  a(site.href, pic('hero', p.name + ' / ' + p.nameEn + '。' + p.tagline + ' 懐中時計を修理するイラスト。')),
  '<p align="center">' + [['', 'Portfolio'], ['thinking/', '考え方'], ['works/', '作品'], ['research/', '研究'], ['about/', 'About me'], ['contact/', '連絡先']].map(([path, label]) => a(page(path), nowrap(label + ' ↗'))).join('　·　') + '</p>',
  pic('heading-message', 'Message / 自己紹介'),
  '<p><strong>' + e(p.tagline) + '</strong><br>' + e(p.lead) + '</p>',
  '<p>' + e(p.about) + '</p>',
  '<p>時間がない方は、まずポートフォリオの' + a(page('thinking/'), '「考え方」のページ') + 'をご覧ください。大事にしていることと、その根拠になった作品・研究が短く分かります。</p>',
  pic('heading-latest', 'Latest work / 最新の個人開発'),
  '<p>' + e(p.latest.text) + (p.latest.press ? '<br>' + a(p.latest.press.url, e(p.latest.press.label) + ' ↗') : '') + '</p>',
  work(p.projects[0], 0),
  '<p><b>開発で大事にしていること</b></p>',
  '<ol>\n' + p.principles.map(x => '<li>' + e(x) + '</li>').join('\n') + '\n</ol>',
  '<p align="right"><sub>' + a(page('thinking/'), '根拠になった取り組みは「考え方」のページへ ↗') + '</sub></p>',
  pic('heading-works', 'Works / 作品一覧'),
  '<p>最新作の' + e(p.projects[0].title) + 'と、はじめの' + (p.featured - 1) + 'つが主要な作品です。カードを押すとGitHubのリポジトリへ移動します。課題・優先順位の判断・画面の改善は、ポートフォリオの各作品ページで読めます。</p>',
  p.projects.slice(1).map((pr, i) => (i + 1 === p.featured ? '<p><b>その他の作品</b></p>\n\n' : '') + work(pr, i + 1)).join('\n\n'),
  pic('heading-about', 'About Me / 得意なこととツール'),
  a(new URL('about/', site).href, pic('about', p.nameEn + ' / ' + p.name + '、' + p.affiliation + '。得意なこと：' + p.skills.join('、') + '。使っているツール：' + p.tools.map(x => x.name + ' ' + x.label).join('、') + '。')),
  pic('divider', '歯車とレールの区切り', {mobile: false}),
  '<p align="center"><sub>AMZ / PORTFOLIO</sub><br>' + a(site.href, 'ポートフォリオを見る ↗') + '</p>'
].join('\n\n') + '\n';

const template = await readFile(new URL('scripts/preview-template.html', root), 'utf8');
const outputs = new Map([
  ['README.md', '<!-- Generated by scripts/generate.mjs from profile.json. -->\n\n' + content],
  ['preview.html', template.replace('<!-- USERNAME -->', () => e(p.username)).replace('<!-- CONTENT -->', () => content)],
  ...art
]);
for (const [name, value] of outputs) {
  const url = new URL(name, root);
  if (check) {
    const current = await readFile(url, 'utf8').catch(() => '');
    if (current.replace(/\r\n/g, '\n') !== value.replace(/\r\n/g, '\n')) throw Error(name + ' needs rebuilding');
  } else { await mkdir(new URL('.', url), {recursive: true}); await writeFile(url, value, 'utf8'); }
}
console.log((check ? 'Verified' : 'Generated') + ' ' + outputs.size + ' files; ' + p.projects.length + ' project links. Offline build.');
