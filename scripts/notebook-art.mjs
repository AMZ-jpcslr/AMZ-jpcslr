// ポートフォリオ（紙デザイン：紙の繊維・鋳物の真鍮・歯車）に合わせたREADME用SVGを生成します。
// 色・素材・歯車の形は、ポートフォリオの notebook/style.css・materials.css・mechanism.css と notebook/gears/*.svg に合わせています。
// 自動で動くアニメーションは使いません。外部のフォント・画像・JavaScriptも読み込みません。
import {readFileSync, existsSync} from 'node:fs';

const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n = v => +(+v).toFixed(2);
const source = new URL('../assets/source/', import.meta.url);
const cache = new Map();
const base64 = (name, mime) => {
  if (!cache.has(name)) cache.set(name, 'data:' + mime + ';base64,' + readFileSync(new URL(name, source)).toString('base64'));
  return cache.get(name);
};
const image = name => base64(name, 'image/webp');

// 昼は紙、夜はポートフォリオのランタン（夜）の色です。
export const themes = {
  day: {
    night: false, paper:'#f8f3e7', ink:'#3d3433', body:'#4f4741', green:'#405a50', rust:'#985333', line:'#c9c0aa',
    dot:'#9e9167', dotOpacity:.14, fibre:'0 0 0 0 .43 0 0 0 0 .34 0 0 0 0 .2 .85 0 0 0 -.43',
    card:['#fffdf7', '#f8f1e0'], cardEdge:'#d8c9a5', cardRule:'#e4d6b6', cardShadow:'#5a3f28', cardShadowOpacity:.22,
    track:'#ded4bd', tile:'#e9e0d0', railEdge:'#6f513b', railDash:'#985333'
  },
  night: {
    night: true, paper:'#29231f', ink:'#efe6cf', body:'#cfc5b6', green:'#b5cdb1', rust:'#f0a46c', line:'#4d4239',
    dot:'#f3c46b', dotOpacity:.08, fibre:'0 0 0 0 1 0 0 0 0 .9 0 0 0 0 .72 .4 0 0 0 -.215',
    card:['#372f29', '#2f2823'], cardEdge:'#4d4239', cardRule:'#463c34', cardShadow:'#000', cardShadowOpacity:.5,
    track:'#3a312b', tile:'#352d27', railEdge:'#a88a5a', railDash:'#f0a46c'
  }
};
const brass = {brass:'#cba569', light:'#ecd6a2', dark:'#6f513b', edge:'#6b4c30', ink:'#36261a', engrave:'#fdf1cf', iron:'#3a322c', ivory:'#efe6cf', enamel:'#b0352a'};

const SERIF = "Georgia, 'Times New Roman', serif";
const HAND = "'Workshop Klee', 'Klee One', Klee, 'Yu Mincho', 'Hiragino Mincho ProN', 'Noto Serif JP', serif";
const SANS = "'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Noto Sans JP', Meiryo, sans-serif";
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

const BRASS_GEAR = 'M76.67,27.92 L78.61,31.03 Q79.21,32.16 80.90,31.96 L88.87,29.89 Q90.15,29.58 90.44,30.25 L91.92,34.32 Q92.13,35.01 90.95,35.60 L83.51,39.15 Q82.09,40.07 82.36,41.32 L82.87,44.95 L82.99,48.61 Q82.95,49.89 84.51,50.55 L92.45,52.75 Q93.71,53.13 93.63,53.84 L92.87,58.11 Q92.71,58.82 91.39,58.74 L83.18,58.09 Q81.49,58.17 81.09,59.39 L79.72,62.79 L78.00,66.03 Q77.32,67.11 78.34,68.47 L84.12,74.34 Q85.03,75.30 84.59,75.88 L81.81,79.20 Q81.31,79.72 80.21,79.00 L73.42,74.33 Q71.91,73.56 70.96,74.41 L68.08,76.67 L64.97,78.61 Q63.84,79.21 64.04,80.90 L66.11,88.87 Q66.42,90.15 65.75,90.44 L61.68,91.92 Q60.99,92.13 60.40,90.95 L56.85,83.51 Q55.93,82.09 54.68,82.36 L51.05,82.87 L47.39,82.99 Q46.11,82.95 45.45,84.51 L43.25,92.45 Q42.87,93.71 42.16,93.63 L37.89,92.87 Q37.18,92.71 37.26,91.39 L37.91,83.18 Q37.83,81.49 36.61,81.09 L33.21,79.72 L29.97,78.00 Q28.89,77.32 27.53,78.34 L21.66,84.12 Q20.70,85.03 20.12,84.59 L16.80,81.81 Q16.28,81.31 17.00,80.21 L21.67,73.42 Q22.44,71.91 21.59,70.96 L19.33,68.08 L17.39,64.97 Q16.79,63.84 15.10,64.04 L7.13,66.11 Q5.85,66.42 5.56,65.75 L4.08,61.68 Q3.87,60.99 5.05,60.40 L12.49,56.85 Q13.91,55.93 13.64,54.68 L13.13,51.05 L13.01,47.39 Q13.05,46.11 11.49,45.45 L3.55,43.25 Q2.29,42.87 2.37,42.16 L3.13,37.89 Q3.29,37.18 4.61,37.26 L12.82,37.91 Q14.51,37.83 14.91,36.61 L16.28,33.21 L18.00,29.97 Q18.68,28.89 17.66,27.53 L11.88,21.66 Q10.97,20.70 11.41,20.12 L14.19,16.80 Q14.69,16.28 15.79,17.00 L22.58,21.67 Q24.09,22.44 25.04,21.59 L27.92,19.33 L31.03,17.39 Q32.16,16.79 31.96,15.10 L29.89,7.13 Q29.58,5.85 30.25,5.56 L34.32,4.08 Q35.01,3.87 35.60,5.05 L39.15,12.49 Q40.07,13.91 41.32,13.64 L44.95,13.13 L48.61,13.01 Q49.89,13.05 50.55,11.49 L52.75,3.55 Q53.13,2.29 53.84,2.37 L58.11,3.13 Q58.82,3.29 58.74,4.61 L58.09,12.82 Q58.17,14.51 59.39,14.91 L62.79,16.28 L66.03,18.00 Q67.11,18.68 68.47,17.66 L74.34,11.88 Q75.30,10.97 75.88,11.41 L79.20,14.19 Q79.72,14.69 79.00,15.79 L74.33,22.58 Q73.56,24.09 74.41,25.04 L76.67,27.92 Z M70.83,40.14 Q78.33,53.35 66.77,63.20 Q63.04,64.13 62.05,57.84 L59.36,52.59 Q57.31,49.64 60.24,47.57 L64.57,43.56 Q67.65,37.99 70.83,40.14 Z M43.39,71.71 Q28.20,71.59 25.45,56.65 Q26.52,52.96 32.46,55.25 L38.35,55.54 Q41.93,55.24 42.25,58.82 L43.56,64.57 Q46.85,70.02 43.39,71.71 Z M29.77,32.16 Q37.47,19.06 51.78,24.15 Q54.45,26.91 49.49,30.92 L46.30,35.87 Q44.77,39.12 41.51,37.61 L35.87,35.87 Q29.51,35.99 29.770,32.16 Z';
const GREEN_GEAR = 'M53.73,26.82 L54.61,29.99 Q54.80,31.13 56.45,31.44 L65.15,32.18 Q66.46,32.36 66.49,33.12 L66.29,37.71 Q66.19,38.47 64.87,38.53 L56.15,38.51 Q54.47,38.67 54.19,39.79 L53.03,42.87 L51.41,45.74 Q50.74,46.68 51.69,48.07 L57.31,54.73 Q58.11,55.79 57.59,56.35 L54.21,59.45 Q53.60,59.92 52.62,59.03 L46.47,52.85 Q45.17,51.78 44.18,52.37 L41.18,53.73 L38.01,54.61 Q36.87,54.80 36.56,56.45 L35.82,65.15 Q35.64,66.46 34.88,66.49 L30.29,66.29 Q29.53,66.19 29.47,64.87 L29.49,56.15 Q29.33,54.47 28.21,54.19 L25.13,53.03 L22.26,51.41 Q21.32,50.74 19.93,51.69 L13.27,57.31 Q12.21,58.11 11.65,57.59 L8.55,54.21 Q8.08,53.60 8.97,52.62 L15.15,46.47 Q16.22,45.17 15.63,44.18 L14.27,41.18 L13.39,38.01 Q13.20,36.87 11.55,36.56 L2.85,35.82 Q1.54,35.64 1.51,34.88 L1.71,30.29 Q1.81,29.53 3.13,29.47 L11.85,29.49 Q13.53,29.33 13.81,28.21 L14.97,25.13 L16.59,22.26 Q17.26,21.32 16.31,19.93 L10.69,13.27 Q9.89,12.21 10.41,11.65 L13.79,8.55 Q14.40,8.08 15.38,8.97 L21.53,15.15 Q22.83,16.22 23.82,15.63 L26.82,14.27 L29.99,13.39 Q31.13,13.20 31.44,11.55 L32.18,2.85 Q32.36,1.54 33.12,1.51 L37.71,1.71 Q38.47,1.81 38.53,3.13 L38.51,11.85 Q38.67,13.53 39.79,13.81 L42.87,14.97 L45.74,16.59 Q46.68,17.26 48.07,16.31 L54.73,10.69 Q55.79,9.89 56.35,10.41 L59.45,13.79 Q59.920,14.40 59.03,15.38 L52.85,21.53 Q51.78,22.83 52.37,23.82 L53.73,26.82 Z M48.46,34.88 Q49.59,43.93 40.91,46.73 Q38.63,46.39 39.53,42.68 L39.24,39.15 Q38.78,37.05 40.88,36.57 L44.20,35.34 Q47.19,32.96 48.46,34.88 Z M26.00,46.08 Q17.61,42.53 19.51,33.62 Q20.95,31.82 23.72,34.45 L26.92,35.96 Q28.97,36.62 28.33,38.68 L27.74,42.16 Q28.30,45.94 26.00,46.08 Z M27.53,21.03 Q34.81,15.54 41.57,21.65 Q42.42,23.79 38.75,24.87 L35.84,26.88 Q34.25,28.34 32.79,26.75 L30.06,24.49 Q26.51,23.10 27.53,21.03 Z';
const MARK_GEAR = 'M38.94 18.51L38.94 21.49L35.14 22.81L34.52 25.14L37.15 28.18L35.66 30.76L31.71 30.00L30.00 31.71L30.76 35.66L28.18 37.15L25.14 34.52L22.81 35.14L21.49 38.94L18.51 38.94L17.19 35.14L14.86 34.52L11.82 37.15L9.24 35.66L10.00 31.71L8.29 30.00L4.34 30.76L2.85 28.18L5.48 25.14L4.86 22.81L1.06 21.49L1.06 18.51L4.86 17.19L5.48 14.86L2.85 11.82L4.34 9.24L8.29 10.00L10.00 8.29L9.24 4.34L11.82 2.85L14.86 5.48L17.19 4.86L18.51 1.06L21.49 1.06L22.81 4.86L25.14 5.48L28.18 2.85L30.76 4.34L30.00 8.29L31.71 10.00L35.66 9.24L37.15 11.82L34.52 14.86L35.14 17.19Z';

// 手書き風の見出しフォント（Klee One）。scripts/prepare-images.py が、使う文字だけを切り出して assets/source/ に置きます。
const SKILLS_HEAD = '得意なこと', TOOLS_HEAD = '使っているツール';
export const fontText = p => ({hero: p.username + ' ' + p.name + p.tagline, about: p.name + ' ' + SKILLS_HEAD + TOOLS_HEAD});
function handFont(group, textValue) {
  const record = JSON.parse(readFileSync(new URL('fonts.json', source), 'utf8'));
  const missing = [...new Set(textValue)].filter(c => !(record[group] || '').includes(c));
  if (missing.length) throw Error('埋め込みフォントに「' + missing.join('') + '」がありません。python3 scripts/prepare-images.py <ポートフォリオのsiteフォルダー> を実行してください。');
  return '<style>@font-face{font-family:"Workshop Klee";src:url(' + base64('klee-' + group + '.woff2', 'font/woff2') + ') format("woff2")}</style>';
}

// 共通の定義。画像の中で実際に使われているものだけを書き出します。
function definitions(t) {
  const stops = list => list.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>').join('');
  const vertical = (id, list) => '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops(list) + '</linearGradient>';
  const noise = (id, frequency, octaves, seed, matrix) =>
    '<filter id="' + id + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="' + frequency + '" numOctaves="' + octaves + '" seed="' + seed + '"/><feColorMatrix values="' + matrix + '"/><feComposite operator="in" in2="SourceAlpha"/></filter>';
  const matrix = (id, values) => '<filter id="' + id + '" x="-5%" y="-5%" width="110%" height="115%" color-interpolation-filters="sRGB"><feColorMatrix values="' + values + '"/></filter>';
  return {
    // 紙：細かい点と、まばらな繊維
    dots: '<pattern id="dots" width="7" height="8" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="4" r=".85" fill="' + t.dot + '" fill-opacity="' + t.dotOpacity + '"/></pattern>',
    fibre: noise('fibre', '.7 .95', 2, 7, t.fibre),
    // 真鍮：鋳物の地色、ヘアライン、左上からの光、面取り
    brassCast: vertical('brassCast', [[0, '#f5e2af'], [.2, '#e8cc8d'], [.52, '#d6b26e'], [.8, '#c29a57'], [1, '#ad8548']]),
    brassPressed: vertical('brassPressed', [[0, '#c29a58'], [.45, '#d8b874'], [1, '#e6cc93']]),
    chip: vertical('chip', [[0, '#f3dfae'], [1, '#d7b475']]),
    grain: noise('grain', '.005 .7', 2, 11, '0 8 0 0 -3.6 0 7.6 0 0 -3.5 0 6 0 0 -3 .26 0 0 0 -.085'),
    sheen: '<radialGradient id="sheen" cx=".22" cy="-.3" r="1.15">' + stops([[0, '#fffbe8', .65], [.6, '#fff7dc', 0]]) + '</radialGradient>',
    bevel: vertical('bevel', [[0, '#fff8df', .85], [.3, '#f6e4b6', .4], [.7, '#8f6a3c', .35], [1, '#7a5732', .65]]),
    bevelIn: vertical('bevelIn', [[0, '#5a3d22', .55], [.35, '#7a5732', .2], [1, '#fff3cf', .6]]),
    pin: '<radialGradient id="pin" cx=".35" cy=".3" r=".8">' + stops([[0, '#ffe1d6'], [.1, '#ffe1d6'], [.32, '#e46a5c'], [.64, brass.enamel], [1, '#6e1f17']]) + '</radialGradient>',
    screwFill: '<radialGradient id="screwFill" cx=".35" cy=".3" r=".8">' + stops([[0, '#fdf0cc'], [.55, '#bd9552'], [1, '#654628']]) + '</radialGradient>',
    screw: '<symbol id="screw" viewBox="0 0 10 10"><circle cx="5" cy="5.3" r="4.4" fill="#3a291f" opacity=".35"/><circle cx="5" cy="5" r="4.2" fill="url(#screwFill)" stroke="#543a22" stroke-width=".7"/><path d="M2.5 6.5 7.5 3.5" stroke="#3d2a18" stroke-width="1.05" stroke-linecap="round"/><path d="M2.9 7.15 7.8 4.2" stroke="#fbe6b3" stroke-width=".4" stroke-linecap="round" opacity=".75"/></symbol>',
    // 歯車（notebook/gears/brass-12.svg・green-8.svg）と、ヘッダーの「A」の印（workshop-mark.svg）
    gBrass: '<symbol id="gBrass" viewBox="0 0 96 96"><path fill="#cba569" fill-rule="evenodd" stroke="#6f513b" stroke-width="1.45" stroke-linejoin="round" d="' + BRASS_GEAR + '"/><circle cx="48" cy="48" r="9.12" fill="#eddaaa" stroke="#6f513b" stroke-width="1.35"/><path d="M44.79,51.10 L51.21,44.90" stroke="#6f513b" stroke-width="1.25" stroke-linecap="round"/><circle cx="73.24" cy="31.61" r="1.65" fill="#6f513b"/></symbol>',
    gGreen: '<symbol id="gGreen" viewBox="0 0 68 68"><path fill="#788c77" fill-rule="evenodd" stroke="#405a50" stroke-width="1.45" stroke-linejoin="round" d="' + GREEN_GEAR + '"/><circle cx="34" cy="34" r="6.46" fill="#dbd9b9" stroke="#405a50" stroke-width="1.35"/><path d="M31.72,36.20 L36.28,31.80" stroke="#405a50" stroke-width="1.25" stroke-linecap="round"/><circle cx="51.76" cy="30.71" r="1.65" fill="#405a50"/></symbol>',
    gEngraved: '<symbol id="gEngraved" viewBox="0 0 96 96"><path fill="#4d3723" fill-rule="evenodd" d="' + BRASS_GEAR + '"/><circle cx="48" cy="48" r="9.5" fill="#4d3723"/></symbol>',
    markFill: '<linearGradient id="markFill" x1="0" y1="0" x2="1" y2="1">' + stops([[0, '#f0d9a2'], [.5, '#c69a56'], [1, '#7a5a33']]) + '</linearGradient>',
    mark: '<symbol id="mark" viewBox="0 0 40 40"><path d="' + MARK_GEAR + '" fill="url(#markFill)" stroke="#5b4128" stroke-width="1.2" stroke-linejoin="round"/><circle cx="20" cy="20" r="11.5" fill="#efe6cf" stroke="#5b4128" stroke-width="1.2"/><path d="M14.6 26.4 20 13l5.4 13.4M16.6 21.6h6.8" fill="none" stroke="#405a50" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></symbol>',
    // 台紙に貼ったカード
    cardStock: vertical('cardStock', [[0, t.card[0]], [1, t.card[1]]]),
    soft: '<filter id="soft" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="' + t.cardShadow + '" flood-opacity="' + t.cardShadowOpacity + '"/></filter>',
    // 製図用紙の方眼と目盛り（notebook/gears/drafting-sheet.svg）
    squares: '<pattern id="squares" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0h20" fill="none" stroke="#879a87" opacity=".23"/></pattern>',
    ruler: '<pattern id="ruler" width="8" height="10" patternUnits="userSpaceOnUse"><path d="M0 10V6" stroke="#75816d"/></pattern>',
    // 夜：真鍮は brightness(.88) saturate(.94)、製図用紙は sepia(.35) brightness(.82)
    dim: matrix('dim', '.8385 .0378 .0038 0 0 .0112 .865 .0038 0 0 .0112 .0378 .831 0 0 0 0 0 1 0'),
    dusk: matrix('dusk', '.6458 .2207 .0542 0 0 .1002 .7299 .0482 0 0 .0781 .1533 .5706 0 0 0 0 0 1 0')
  };
}

function svg(w, h, t, body, title, head = '') {
  const all = definitions(t), used = new Map();
  let pending = body;
  for (let found = true; found;) {
    found = false;
    for (const [id, markup] of Object.entries(all)) {
      if (!used.has(id) && new RegExp('#' + id + '[)"]').test(pending)) { used.set(id, markup); pending += markup; found = true; }
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(title) + '"><title>' + esc(title) + '</title>' +
    '<defs>' + head + [...used.values()].join('') + '</defs>' + body + '</svg>\n';
}

const rect = (x, y, w, h, r, attrs) => '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (r ? ' rx="' + n(r) + '"' : '') + ' ' + attrs + '/>';
const use = (id, x, y, size, attrs = '') => '<use href="#' + id + '" x="' + n(x) + '" y="' + n(y) + '" width="' + n(size) + '" height="' + n(size) + '"' + attrs + '/>';
function text(x, y, value, {family = SANS, size, fill, weight, spacing, anchor, italic, opacity} = {}) {
  return '<text x="' + n(x) + '" y="' + n(y) + '" font-family="' + family + '" font-size="' + n(size) + '" fill="' + fill + '"' +
    (weight ? ' font-weight="' + weight + '"' : '') + (spacing ? ' letter-spacing="' + n(spacing) + '"' : '') + (anchor ? ' text-anchor="' + anchor + '"' : '') +
    (italic ? ' font-style="italic"' : '') + (opacity ? ' fill-opacity="' + opacity + '"' : '') + '>' + esc(value) + '</text>';
}
// 真鍮に彫った文字：明るい縁を1px下に重ねる
const engraved = (x, y, value, options) => text(x, y + 1.2, value, {...options, fill: brass.engrave, opacity: .72}) + text(x, y, value, {...options, fill: brass.ink});
const dim = (t, markup) => t.night ? '<g filter="url(#dim)">' + markup + '</g>' : markup;

// 紙：繊維の入ったクリーム色の紙
function paper(W, H, t, r = 18) {
  const box = attrs => rect(1, 1, W - 2, H - 2, r, attrs);
  return box('fill="' + t.paper + '"') + box('fill="url(#dots)"') + box('filter="url(#fibre)"') + box('fill="none" stroke="' + t.line + '" stroke-width="1.5"');
}

// 台紙に貼ったカード：一段明るい紙と、内側の細い罫
function stock(x, y, w, h, r, t, {shadow = true, rule = 7} = {}) {
  const base = rect(x, y, w, h, r, 'fill="url(#cardStock)" stroke="' + t.cardEdge + '" stroke-width="1.4"');
  return (shadow ? '<g filter="url(#soft)">' + base + '</g>' : base) + rect(x, y, w, h, r, 'filter="url(#fibre)"') +
    (rule ? rect(x + rule, y + rule, w - rule * 2, h - rule * 2, Math.max(r - rule * .5, 2), 'fill="none" stroke="' + t.cardRule + '" stroke-width="1.3"') : '');
}

// 鋳物の真鍮の板。pressed は「いま開いているページ」の押し込まれた札
function plate(x, y, w, h, r = 5, {drop = 3, pressed = false} = {}) {
  return (pressed ? rect(x, y + 1.3, w, h, r, 'fill="#fff8e6" fill-opacity=".8"') : rect(x, y + drop, w, h, r, 'fill="#5a3f28"')) +
    rect(x, y, w, h, r, 'fill="url(#' + (pressed ? 'brassPressed' : 'brassCast') + ')"') +
    rect(x, y, w, h, r, 'filter="url(#grain)"') +
    (pressed ? '' : rect(x, y, w, h, r, 'fill="url(#sheen)"')) +
    rect(x + 1.6, y + 1.6, w - 3.2, h - 3.2, Math.max(r - 1.6, 0), 'fill="none" stroke="url(#' + (pressed ? 'bevelIn' : 'bevel') + ')" stroke-width="1.6"') +
    rect(x, y, w, h, r, 'fill="none" stroke="' + brass.edge + '" stroke-width="1.3"');
}
const screws = (x, y, w, h, size, inset) => [[x + inset, y + inset], [x + w - inset - size, y + inset], [x + inset, y + h - inset - size], [x + w - inset - size, y + h - inset - size]].map(([sx, sy]) => use('screw', sx, sy, size)).join('');
const pin = (cx, cy, r) => '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="url(#pin)" stroke="#5b1d16" stroke-width=".9"/>';
const arrowUpRight = (x, y, s, color, width = 2) => '<path d="M' + n(x - s) + ' ' + n(y + s) + 'L' + n(x) + ' ' + n(y) + 'M' + n(x - s * .78) + ' ' + n(y) + 'H' + n(x) + 'V' + n(y + s * .78) + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';

// 見出しの横のベルト（点線のレール）と歯車の組
function belt(x1, x2, y, t) {
  return rect(x1, y - 4.5, x2 - x1, 9, 4.5, 'fill="none" stroke="' + t.railEdge + '" stroke-width="1.6" opacity=".8"') +
    '<path d="M' + n(x1 + 6) + ' ' + n(y) + 'H' + n(x2 - 6) + '" stroke="' + t.railDash + '" stroke-opacity=".62" stroke-width="3.6" stroke-dasharray="5 5"/>';
}
function gearPair(x, y, w) {
  const h = w * 106 / 150;
  return use('gBrass', x, y + h * .09434, w * .64) + use('gGreen', x + w * .51333, y + h * .00943, w * .45333);
}
const gearRule = (x1, x2, y, t, w = 74) => belt(x1, x2 - w - 12, y, t) + gearPair(x2 - w, y - w * 106 / 150 * .56, w);

// ヘッダー：「A」の歯車の印、真鍮の銘板、いまいる場所を示す札、点線のレール
function header(W, t, p, pad, k = 1) {
  const top = 27 * k, mark = 52 * k, px = pad + mark + 10 * k, pw = 206 * k, ph = 60 * k;
  const bw = 200 * k, bh = 46 * k, bx = W - pad - bw, by = top + (ph - bh) / 2, rail = 112 * k;
  return use('mark', pad, top + (ph - mark) / 2, mark) +
    dim(t, plate(px, top, pw, ph, 5 * k, {drop: 2.6 * k}) + screws(px, top, pw, ph, 7.5 * k, 4.5 * k) +
      engraved(px + 19 * k, top + 34 * k, p.username, {family: HAND, size: 26 * k, weight: 600, spacing: 1 * k}) +
      engraved(px + 20 * k, top + 50 * k, 'PORTFOLIO', {family: MONO, size: 9.5 * k, spacing: 2.7 * k}) +
      plate(bx, by, bw, bh, 5 * k, {pressed: true}) + use('gEngraved', bx + 13 * k, by + bh / 2 - 9.5 * k, 19 * k) +
      engraved(bx + 40 * k, by + bh / 2 + 6.2 * k, 'GitHub Profile', {size: 17.5 * k, weight: 700}) + pin(bx + bw - 1, by + 1, 5.6 * k)) +
    '<path d="M' + pad + ' ' + n(rail - 4) + 'Q' + n(pad + W * .09) + ' ' + n(rail - 6.5) + ' ' + n(pad + W * .19) + ' ' + n(rail - 4) + '" fill="none" stroke="' + t.green + '" stroke-width="2.2" stroke-linecap="round"/>' +
    rect(1, rail, W - 2, 5, 0, 'fill="' + t.track + '"') + '<path d="M1 ' + n(rail + 5.5) + 'H' + (W - 1) + '" stroke="#92734c" stroke-width="1"/>' +
    '<path d="M2 ' + n(rail + 7.6) + 'H' + (W - 2) + '" stroke="#a78859" stroke-width="3.2" stroke-dasharray="2.4 3.6"/>' +
    use('gBrass', W - pad * .5 - 12 * k, rail - 1, 24 * k);
}

// 「Welcome to my / GitHub profile.」：セリフ体の2行と、さび色の下線
function welcome(x, y, size, t) {
  const second = y + size * 1.04, uw = size * 4.2, uh = size * .06, ux = x + size * .045, uy = second + size * .2;
  const shape = [[0, .6], [.28, .17], [.68, .1], [1, .34], [.98, .54], [.55, .75], [.12, 1], [0, .85]].map(([a, b]) => n(ux + a * uw) + ',' + n(uy + b * uh)).join(' ');
  return text(x, y, 'Welcome to my', {family: SERIF, size, fill: t.ink, spacing: -size * .059}) +
    text(x, second, 'GitHub profile.', {family: SERIF, size, fill: t.green, spacing: -size * .059, italic: true}) +
    '<polygon points="' + shape + '" fill="#b76d4c" transform="rotate(-1.65 ' + n(ux) + ' ' + n(uy) + ')"/>';
}
const identity = (x, y, p, t, size) => '<text x="' + x + '" y="' + y + '"><tspan font-family="' + HAND + '" font-size="' + size + '" font-weight="700" letter-spacing="' + n(size * .06) + '" fill="' + t.ink + '">' + esc(p.name) + '</tspan>' +
  '<tspan dx="' + n(size * .5) + '" font-family="' + SANS + '" font-size="' + n(size * .58) + '" fill="' + t.green + '">' + esc(p.affiliation) + '</tspan></text>';
// 読点で改行して並べる
const phrases = value => value.split(/(?<=、)/);
const stack = (x, y, list, gap, options) => list.map((line, i) => text(x, y + i * gap, line, options)).join('');
// 真鍮のボタン「ポートフォリオへ ↗」
function button(x, y, w, h, label, t, size) {
  return dim(t, rect(x + 3, y + 5, w - 6, h, 6, 'fill="#3a291f" fill-opacity=".22"') + plate(x, y, w, h, 6, {drop: 3}) +
    engraved(x + h * .42, y + h / 2 + size * .36, label, {size, weight: 600}) + arrowUpRight(x + w - h * .44, y + h / 2 - size * .3, size * .56, '#985333', 2.2));
}

// 製図用紙にのせたイラスト：少し傾けた紙の四隅を真鍮の金具で留める
function draftingSheet(x, y, w, h, t, name, figure, k = 1) {
  const b = 6.5 * k, L = 25 * k;
  const corner = (cx, cy, sx, sy, dy, color) => '<path d="M' + n(cx) + ' ' + n(cy + sy * L + dy) + 'V' + n(cy + dy) + 'H' + n(cx + sx * L) + '" fill="none" stroke="' + color + '" stroke-width="' + n(b) + '"/>';
  const corners = (dy, color) => corner(x - b / 2, y - b / 2, 1, 1, dy, color) + corner(x + w + b / 2, y - b / 2, -1, 1, dy, color) + corner(x - b / 2, y + h + b / 2, 1, -1, dy, color) + corner(x + w + b / 2, y + h + b / 2, -1, -1, dy, color);
  const drawing = '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" fill="none">' +
    '<rect width="560" height="420" fill="#dfe5d6"/><rect width="560" height="420" fill="url(#squares)"/><g stroke="#7f907a">' +
    '<g opacity=".57"><circle cx="415" cy="181" r="106"/><circle cx="415" cy="181" r="89" stroke-dasharray="5 5"/><circle cx="415" cy="181" r="55"/><circle cx="415" cy="181" r="13"/><path d="M289 181h251m-125-125v250" stroke-dasharray="8 4 1 4"/><path d="m341 105 149 151m-118 22 86-194"/><path d="M374 54 399 25h122m-180 153-32 32h-21"/></g>' +
    '<g opacity=".68"><path d="M22 40V22h19m476 0h19v18M22 376v20h19m476 0h19v-20"/><rect x="37" y="368" width="139" height="12" fill="url(#ruler)" stroke="none"/><path d="M36 380h141m-140-10v10m40-10v10m40-10v10m40-10v10"/><path d="M63 97h28m-14-14v28m-5-24 10 20m393 135 26 14h24"/><circle cx="77" cy="97" r="7"/></g></g></svg>';
  return '<g transform="rotate(-2 ' + n(x + w / 2) + ' ' + n(y + h / 2) + ')"' + (t.night ? ' filter="url(#dusk)"' : '') + '>' +
    rect(x + 6, y + 6, w, h, 0, 'fill="' + (t.night ? '#000' : '#d3c8a4') + '" fill-opacity=".35"') + drawing + rect(x, y, w, h, 0, 'fill="none" stroke="#aeb9a5"') +
    corners(1.3, brass.dark) + corners(0, brass.brass) + '</g>' +
    '<image href="' + image(name) + '" x="' + n(figure.x) + '" y="' + n(figure.y) + '" width="' + n(figure.w) + '" height="' + n(figure.w * 1.25) + '"/>';
}

export function hero(p, {mobile = false, theme = 'day'} = {}) {
  const t = themes[theme];
  const title = p.name + ' / ' + p.nameEn + ' — ' + p.tagline;
  const font = handFont('hero', p.username + p.name + p.tagline);
  if (mobile) {
    const W = 640, H = 1330, pad = 36;
    return svg(W, H, t, paper(W, H, t) + header(W, t, p, pad, 1.12) +
      draftingSheet(58, 262, 524, 404, t, 'working.webp', {x: 122, y: 178, w: 396}, 1.2) +
      welcome(pad, 800, 82, t) +
      identity(pad, 968, p, t, 38) +
      stack(pad, 1034, phrases(p.tagline), 60, {family: HAND, size: 41, fill: t.ink, weight: 700, spacing: .8}) +
      stack(pad, 1150, phrases(p.lead), 40, {size: 25, fill: t.ink}) +
      button(pad, 1220, 320, 66, 'ポートフォリオへ', t, 24), title, font);
  }
  const W = 1280, H = 706, pad = 60;
  return svg(W, H, t, paper(W, H, t) + header(W, t, p, pad) +
    draftingSheet(744, 222, 476, 368, t, 'working.webp', {x: 806, y: 148, w: 358}) +
    welcome(pad, 256, 92, t) +
    identity(pad, 440, p, t, 34) +
    stack(pad, 494, phrases(p.tagline), 54, {family: HAND, size: 39, fill: t.ink, weight: 700, spacing: .8}) +
    text(pad, 594, p.lead, {size: 20, fill: t.ink}) +
    button(pad, 618, 252, 52, 'ポートフォリオへ', t, 19), title, font);
}

// 見出し：大きなセリフ体の英字、小さな日本語、右にベルトと歯車
export function heading(en, ja, {theme = 'day', mobile = false} = {}) {
  const t = themes[theme];
  if (mobile) {
    const W = 640, H = 214;
    return svg(W, H, t, paper(W, H, t, 16) +
      text(30, 114, en, {family: SERIF, size: 84, fill: t.green, spacing: -84 * .055}) +
      text(34, 170, ja, {size: 25, fill: t.green}) +
      gearRule(360, W - 32, 160, t, 82), en + ' / ' + ja);
  }
  const W = 1280, H = 206;
  return svg(W, H, t, paper(W, H, t, 16) +
    text(52, 118, en, {family: SERIF, size: 96, fill: t.green, spacing: -96 * .055}) +
    text(58, 166, ja, {size: 21, fill: t.green}) +
    gearRule(900, W - 56, 102, t, 84), en + ' / ' + ja);
}

// 文字幅の概算（全角1em、半角0.6em）で、文節の切れ目で折り返す
const segmenter = new Intl.Segmenter('ja', {granularity: 'word'});
const measure = value => [...value].reduce((sum, ch) => sum + (/[\u0000-ÿ]/.test(ch) ? .6 : 1), 0);
function wrap(value, size, width, maxLines) {
  const limit = width / size;
  if (measure(value) <= limit) return [value];
  const units = [];
  for (const {segment} of segmenter.segment(value)) {
    const joins = units.length && !/[、。]$/.test(units.at(-1)) && (/^[぀-ゟ、。・）」』！？ー\s]/.test(segment) || /[（「『\s]$/.test(units.at(-1)));
    if (joins) units[units.length - 1] += segment; else units.push(segment);
  }
  // 読点で2行に分けられるなら、そこで分ける
  for (let i = 1; i < units.length; i++) {
    const first = units.slice(0, i).join(''), rest = units.slice(i).join('');
    if (/、$/.test(first) && measure(first) <= limit && measure(rest) <= limit) return [first, rest];
  }
  const out = [''];
  for (const unit of units) {
    if (out.at(-1) && measure(out.at(-1) + unit) > limit) out.push('');
    out[out.length - 1] += unit;
  }
  if (out.length > maxLines || out.some(line => measure(line) > limit)) throw Error('画像に収まらない文があります（短くしてください）：' + value);
  return out;
}

// 作品の画面を入れる真鍮のケース：奥まった窓、ねじ2本、右下のクランク
function bezel(x, y, w, h, shot, t, k = 1) {
  const p = 12 * k, wx = x + p, wy = y + p, ww = w - p * 2, wh = h - p - 28 * k, r = 5 * k;
  const cx = x + w - p - 9 * k, cy = y + h - 15 * k;
  return dim(t, rect(x + 2, y + 5, w - 4, h, 15 * k, 'fill="#3a291f" fill-opacity=".25"') + plate(x, y, w, h, 14 * k, {drop: 2.2}) +
    rect(wx - 4, wy - 4, ww + 8, wh + 8, r + 4, 'fill="#8f6a3c" fill-opacity=".5"') + rect(wx - 3, wy - 3, ww + 6, wh + 6, r + 3, 'fill="#ecd6a0"') + rect(wx - 1.2, wy - 1.2, ww + 2.4, wh + 2.4, r + 1.2, 'fill="#4f3720"') +
    use('screw', x + p + 2 * k, y + h - 20 * k, 10.5 * k) + use('screw', x + p + 20 * k, y + h - 20 * k, 10.5 * k) + use('gBrass', cx - 13 * k, cy - 13 * k, 26 * k)) +
    '<clipPath id="screen">' + rect(wx, wy, ww, wh, r, '') + '</clipPath>' + rect(wx, wy, ww, wh, r, 'fill="#e8e4d6"') +
    '<image href="' + shot + '" x="' + n(wx) + '" y="' + n(wy) + '" width="' + n(ww) + '" height="' + n(wh) + '" preserveAspectRatio="xMidYMin slice" clip-path="url(#screen)"/>' +
    rect(wx + .75, wy + .75, ww - 1.5, wh - 1.5, r, 'fill="none" stroke="#fff" stroke-opacity=".33" stroke-width="1.5"') +
    dim(t, '<path d="M' + n(cx) + ' ' + n(cy) + 'V' + n(wy + wh - 2 * k) + '" stroke="#3a291f" stroke-width="' + n(2.6 * k) + '" stroke-linecap="round"/>' + pin(cx, wy + wh - 3 * k, 5.4 * k));
}
// 「No.01」の真鍮の札
function chip(x, y, w, h, label, t, size) {
  return dim(t, rect(x, y + 1.2, w, h, 4, 'fill="#8f6a3c" fill-opacity=".45"') + rect(x, y, w, h, 4, 'fill="url(#chip)"') + rect(x, y, w, h, 4, 'filter="url(#grain)"') +
    rect(x, y, w, h, 4, 'fill="none" stroke="#8f6a3c" stroke-width="1.2"') + '<path d="M' + n(x + 3) + ' ' + n(y + 1.6) + 'H' + n(x + w - 3) + '" stroke="#fff6d9" stroke-width="1.2"/>' +
    engraved(x + w / 2, y + h / 2 + size * .35, label, {family: MONO, size, anchor: 'middle', spacing: size * .05}));
}

export function card(pr, index, {theme = 'day', mobile = false} = {}) {
  const t = themes[theme];
  const shot = image('work-' + pr.slug + '.webp');
  const no = 'No.' + String(index + 1).padStart(2, '0');
  const title = no + ' ' + pr.category + ' — ' + pr.title + '：' + pr.description;
  if (mobile) {
    const W = 640, x = 34, desc = wrap(pr.description, 24, W - x * 2 - 8, 3), H = 608 + desc.length * 42;
    return svg(W, H, t, stock(1, 1, W - 2, H - 2, 18, t, {shadow: false}) +
      bezel(22, 22, 596, 424, shot, t, 1.1) + chip(x, 474, 98, 38, no, t, 20) +
      text(x + 114, 501, pr.category, {size: 23, fill: t.green}) + arrowUpRight(W - 38, 484, 15, t.rust, 2.4) +
      text(x, 566, pr.title, {size: 36, fill: t.ink, weight: 700}) +
      stack(x, 618, desc, 42, {size: 24, fill: t.ink}), title);
  }
  const W = 1280, H = 324, x = 462, desc = wrap(pr.description, 23, W - x - 60, 2);
  return svg(W, H, t, stock(1, 1, W - 2, H - 2, 16, t, {shadow: false}) +
    bezel(24, 22, 396, 280, shot, t) + chip(x, 50, 88, 32, no, t, 17) +
    text(x + 102, 73, pr.category, {size: 20, fill: t.green}) + arrowUpRight(W - 46, 56, 14, t.rust, 2.2) +
    text(x, 144, pr.title, {size: 38, fill: t.ink, weight: 700}) +
    stack(x, 200, desc, 40, {size: 23, fill: t.ink}), title);
}

// ツールのアイコン（assets/source/icons/、ツール名を小文字にして空白を除いたファイル名）
function toolIcon(name, x, y, size, t) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const file = new URL('icons/' + slug + '.svg', source);
  if (!slug || !existsSync(file)) return '';
  const prefix = 'icon-' + slug + '-', inner = size * .72;
  const art = readFileSync(file, 'utf8').trim()
    .replace(/\bid="([^"]+)"/g, 'id="' + prefix + '$1"').replace(/url\(#([^)]+)\)/g, 'url(#' + prefix + '$1)').replace(/href="#([^"]+)"/g, 'href="#' + prefix + '$1"')
    .replace(/^<svg\b([^>]*)>/, (all, attrs) => '<svg x="' + n(x + (size - inner) / 2) + '" y="' + n(y + (size - inner) / 2) + '" width="' + n(inner) + '" height="' + n(inner) + '"' + attrs.replace(/ xmlns="[^"]*"/, '') + '>');
  if (!art.startsWith('<svg x=') || /<script|\son\w+=|https?:(?!\/\/www\.w3\.org)/i.test(art)) throw Error('Unexpected icon file: ' + slug);
  const dark = slug === 'railway';
  return rect(x, y, size, size, size * .2, 'fill="' + (dark ? '#26232a' : '#fffcf5') + '" stroke="' + (dark ? '#26232a' : t.line) + '"') + art;
}

// About Me：イラストと真鍮の名札、得意なこと、使っているツール
export function about(p, {theme = 'day', mobile = false} = {}) {
  const t = themes[theme];
  const title = p.nameEn + ' / ' + p.name + '（' + p.affiliation + '）。' + SKILLS_HEAD + '：' + p.skills.join('、') + '。' + TOOLS_HEAD + '：' + p.tools.map(x => x.name + ' ' + x.label).join('、') + '。';
  const font = handFont('about', p.name + SKILLS_HEAD + TOOLS_HEAD);
  // 名札のカード：k は拡大率
  const nameCard = (x, y, w, k) => {
    const m = 22 * k, tw = w - m * 2, th = tw * .8, ih = th * .95, iw = ih * 360 / 347, py = y + m + th + 18 * k, ph = 84 * k, h = m + th + 18 * k + ph + 62 * k;
    return stock(x, y, w, h, 14, t) + rect(x + m, y + m, tw, th, 5, 'fill="' + t.tile + '"') +
      '<image href="' + image('guide.webp') + '" x="' + n(x + w / 2 - iw / 2) + '" y="' + n(y + m + th - ih) + '" width="' + n(iw) + '" height="' + n(ih) + '"/>' +
      dim(t, plate(x + m, py, tw, ph, 5 * k, {drop: 3}) + screws(x + m, py, tw, ph, 9 * k, 6 * k) +
        engraved(x + w / 2, py + 40 * k, p.name, {family: HAND, size: 31 * k, weight: 700, spacing: 3 * k, anchor: 'middle'}) +
        engraved(x + w / 2, py + 64 * k, p.nameEn.toUpperCase(), {family: MONO, size: 12.5 * k, spacing: 3.6 * k, anchor: 'middle'})) +
      text(x + w / 2, py + ph + 38 * k, p.affiliation, {size: 19 * k, fill: t.green, anchor: 'middle'});
  };
  const head = (x, y, w, label, k) => text(x, y, label, {family: HAND, size: 30 * k, fill: t.green, weight: 700, spacing: 1.5 * k}) + '<path d="M' + x + ' ' + n(y + 20 * k) + 'H' + (x + w) + '" stroke="' + t.line + '" stroke-width="1.3"/>';
  // 得意なこと：罫線で区切った行
  const skills = (x, y, w, k) => head(x, y, w, SKILLS_HEAD, k) + p.skills.map((skill, i) => {
    const row = y + 20 * k + i * 58 * k;
    return text(x, row + 37 * k, skill, {size: 22 * k, fill: t.green, weight: 700}) + '<path d="M' + x + ' ' + n(row + 58 * k) + 'H' + (x + w) + '" stroke="' + t.line + '" stroke-width="1.3"/>';
  }).join('');
  // 使っているツール：アイコン、名前、使用期間（棒グラフは使いません）
  const tools = (x, y, w, k, gap) => head(x, y, w, TOOLS_HEAD, k) + p.tools.map((tool, i) => {
    const cw = (w - gap) / 2, tx = x + (i % 2) * (cw + gap), ty = y + 36 * k + Math.floor(i / 2) * 50 * k, size = 34 * k;
    const mark = toolIcon(tool.name, tx, ty, size, t);
    return mark + text(tx + (mark ? size + 12 * k : 0), ty + size / 2 + 6.6 * k, tool.name, {size: 19 * k, fill: t.green, weight: 700}) +
      text(tx + cw, ty + size / 2 + 6 * k, tool.label, {size: 17 * k, fill: t.body, anchor: 'end'});
  }).join('');
  const rows = Math.ceil(p.tools.length / 2);
  if (mobile) {
    const W = 640, k = 1.2, x = 36, w = W - x * 2, cardH = (22 + (580 / 1.2 - 44) * .8 + 18 + 84 + 62) * k;
    const sy = 30 + cardH + 74, ty = sy + 20 * k + p.skills.length * 58 * k + 78, H = ty + 36 * k + rows * 50 * k + 22;
    return svg(W, n(H), t, paper(W, n(H), t, 18) + nameCard(30, 30, 580, k) + skills(x, n(sy), w, k) + tools(x, n(ty), w, k, 26), title, font);
  }
  const W = 1280, x = 548, w = W - x - 56, cardH = 22 + (440 - 44) * .8 + 18 + 84 + 62;
  const ty = 96 + 20 + p.skills.length * 58 + 76, H = Math.max(44 + cardH + 48, ty + 36 + rows * 50 + 34);
  return svg(W, n(H), t, paper(W, n(H), t) + nameCard(46, 44, 440, 1) + skills(x, 96, w, 1) + tools(x, ty, w, 1, 44), title, font);
}

// 区切り：点線のレールと歯車
export function divider({theme = 'day'} = {}) {
  const t = themes[theme];
  const W = 1280, H = 66;
  return svg(W, H, t, gearRule(8, W - 8, 37, t, 80), '歯車とレールの区切り');
}
