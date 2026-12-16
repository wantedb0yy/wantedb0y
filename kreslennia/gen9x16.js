// Генератор жартівливих креслень 1080x1920 (9:16). Усі дані вигадані.
// Запуск: node gen9x16.js  → створює raketa-9x16-1..3.html і .png
const fs = require('fs');
const path = require('path');

const W = 1080, H = 1920, CX = 540;

const rockets = [
  {
    name: 'БАБУСЯ-1',
    sub: 'Балістична ракета садово-городня',
    bw: 200, top: 560, bot: 1420, nose: 'pointy',
    sections: [760, 980, 1200],
    fill: ['jars', 'wave', 'dots'],
    callouts: [
      { side: 'L', ay: 420, ly: 380, t: 'Обтічник', s: 'лійка для закруток' },
      { side: 'R', ay: 660, ly: 560, t: 'Відсік для огірків', s: 'трилітрові, 12 шт.' },
      { side: 'L', ay: 870, ly: 780, t: 'Бак: ВАРЕННЯ', s: 'малинове, окисник' },
      { side: 'R', ay: 1090, ly: 1000, t: 'Бак: КИСІЛЬ', s: 'пальне, густе' },
      { side: 'L', ay: 1300, ly: 1220, t: 'Двигун: пилосос', s: '«Ракета», на реверсі' },
      { side: 'R', ax: 700, ay: 1380, ly: 1250, t: 'Стабілізатори', s: 'дошки для прання' },
    ],
    dims: { len: '≈ 4 відра картоплі', wid: '1 бабуся' },
    notes: [
      'Навігація: «Бабуся знає дорогу».',
      'Запуск лише після прополки.',
      'Шапку вдягни, бо продує.',
    ],
    block: [['Креслила', 'Баба Галя'], ['Перевірив', 'дід (спав)'],
            ['Масштаб', '1:сапка'], ['Бюджет', 'пенсія']],
  },
  {
    name: 'КІТ-РАКЕТА КР-9',
    sub: 'Балістична ракета котяча, дев\'ять життів',
    bw: 220, top: 600, bot: 1400, nose: 'round', ears: true,
    sections: [820, 1040, 1220],
    fill: ['fish', 'wave', 'paws'],
    callouts: [
      { side: 'R', ay: 470, ly: 400, t: 'Вуха-радари', s: 'чують пакет з кухні' },
      { side: 'L', ay: 700, ly: 600, t: 'Кабіна пілота', s: 'коробка з-під взуття' },
      { side: 'R', ay: 930, ly: 820, t: 'Бак: ВАЛЕР\'ЯНКА', s: 'окисник, обережно' },
      { side: 'L', ay: 1130, ly: 1040, t: 'Відсік для корму', s: '«Віскас», стратег. запас' },
      { side: 'R', ay: 1310, ly: 1240, t: 'Двигун: фен', s: 'на максималці, 2000 Вт' },
      { side: 'L', ax: 370, ay: 1370, ly: 1440, t: 'Стабілізатори', s: 'дідові тапки' },
    ],
    dims: { len: '≈ 3 кота (витягнутих)', wid: '1 кіт' },
    notes: [
      'Ціль: стіл, з якого треба все скинути.',
      'Запуск о 4:00 ранку, без пояснень.',
      'Кнопка запуску — «Мяу».',
    ],
    block: [['Креслив', 'Барсик'], ['Перевірив', 'Мурка (лапою)'],
            ['Масштаб', '1:мишка'], ['Бюджет', '3 сосиски']],
  },
  {
    name: 'СТУДЕНТСЬКА СР-404',
    sub: 'Балістична ракета сесійна, ціль не знайдено',
    bw: 180, top: 620, bot: 1440, nose: 'cone', stripes: true,
    sections: [840, 1040, 1240],
    fill: ['noodles', 'bubbles', 'paper'],
    callouts: [
      { side: 'L', ay: 470, ly: 400, t: 'Обтічник', s: 'дорожній конус (позичено)' },
      { side: 'R', ay: 730, ly: 620, t: 'Бак: МІВІНА', s: 'заварена, окисник' },
      { side: 'L', ay: 940, ly: 840, t: 'Бак: ЕНЕРГЕТИК', s: 'пальне, 6 банок' },
      { side: 'R', ay: 1140, ly: 1060, t: 'Відсік для шпор', s: 'на всі 40 білетів' },
      { side: 'L', ay: 1340, ly: 1260, t: 'Двигун: ноутбук', s: '100% ЦП, 47 вкладок' },
      { side: 'R', ax: 690, ay: 1400, ly: 1270, t: 'Стабілізатори', s: 'з конспектів (чужих)' },
    ],
    dims: { len: '≈ 2 дедлайни', wid: '1 кредит' },
    notes: [
      'Дальність: до стипендії (не долітає).',
      'Старт: о 23:59 у ніч перед здачею.',
      'Помилка 404: сон не знайдено.',
    ],
    block: [['Креслив', 'Студент Ігор'], ['Перевірив', 'ChatGPT'],
            ['Масштаб', '1:сесія'], ['Бюджет', '150 грн до 5-го']],
  },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function noseShape(r) {
  const l = CX - r.bw / 2, rr = CX + r.bw / 2, t = r.top;
  if (r.nose === 'pointy') return `M${l} ${t} Q${l} ${t - 120} ${CX} ${t - 200} Q${rr} ${t - 120} ${rr} ${t}`;
  if (r.nose === 'round') return `M${l} ${t} Q${l} ${t - 150} ${CX} ${t - 150} Q${rr} ${t - 150} ${rr} ${t}`;
  return `M${l} ${t} L${CX} ${t - 180} L${rr} ${t}`;
}

function fillSection(kind, y1, y2, bw) {
  const l = CX - bw / 2 + 20, r = CX + bw / 2 - 20, m = (y1 + y2) / 2;
  switch (kind) {
    case 'wave': return `<path class="d" d="M${l} ${m} Q${l + 40} ${m - 20} ${CX} ${m} T${r} ${m}"/>`;
    case 'jars': {
      let s = '';
      for (const x of [CX - 50, CX, CX + 50]) s += `<rect x="${x - 18}" y="${m - 30}" width="36" height="60" rx="6" class="th"/><rect x="${x - 12}" y="${m - 38}" width="24" height="8" class="th"/>`;
      return s;
    }
    case 'dots': {
      let s = '';
      for (let i = 0; i < 8; i++) s += `<circle cx="${l + 15 + (i % 4) * 40}" cy="${m - 20 + Math.floor(i / 4) * 40}" r="6" class="th"/>`;
      return s;
    }
    case 'fish': return `<path class="th" d="M${CX - 50} ${m} Q${CX} ${m - 30} ${CX + 40} ${m} Q${CX} ${m + 30} ${CX - 50} ${m} Z M${CX + 40} ${m} L${CX + 65} ${m - 18} L${CX + 65} ${m + 18} Z"/><circle cx="${CX - 30}" cy="${m - 4}" r="3" fill="#e8f1ff"/>`;
    case 'paws': {
      let s = '';
      for (const [x, y] of [[CX - 40, m - 25], [CX + 35, m + 20]]) s += `<circle cx="${x}" cy="${y}" r="12" class="th"/><circle cx="${x - 12}" cy="${y - 16}" r="5" class="th"/><circle cx="${x}" cy="${y - 20}" r="5" class="th"/><circle cx="${x + 12}" cy="${y - 16}" r="5" class="th"/>`;
      return s;
    }
    case 'noodles': return `<path class="d" d="M${l} ${m - 20} q20 -15 40 0 t40 0 t40 0 t40 0 M${l} ${m} q20 -15 40 0 t40 0 t40 0 t40 0 M${l} ${m + 20} q20 -15 40 0 t40 0 t40 0 t40 0"/>`;
    case 'bubbles': {
      let s = '';
      for (const [dx, dy, rr] of [[-40, 20, 10], [10, -10, 14], [45, 30, 8], [-10, 45, 6], [30, -45, 9]]) s += `<circle cx="${CX + dx}" cy="${m + dy}" r="${rr}" class="th"/>`;
      return s;
    }
    case 'paper': {
      let s = '';
      for (let i = 0; i < 3; i++) s += `<rect x="${CX - 45 + i * 8}" y="${m - 40 + i * 8}" width="70" height="55" class="th" fill="#0b3d91"/>`;
      return s + `<text x="${CX - 20}" y="${m + 18}" class="s">A+?</text>`;
    }
  }
  return '';
}

function build(r, idx) {
  const l = CX - r.bw / 2, rr = CX + r.bw / 2;
  let g = '';
  // корпус
  g += `<path class="l" d="${noseShape(r)}"/>`;
  g += `<rect x="${l}" y="${r.top}" width="${r.bw}" height="${r.bot - r.top}" class="l"/>`;
  if (r.ears) g += `<path class="l" d="M${CX - 70} ${r.top - 125} L${CX - 85} ${r.top - 200} L${CX - 25} ${r.top - 148} M${CX + 70} ${r.top - 125} L${CX + 85} ${r.top - 200} L${CX + 25} ${r.top - 148}"/><circle cx="${CX - 35}" cy="${r.top - 80}" r="8" fill="#e8f1ff"/><circle cx="${CX + 35}" cy="${r.top - 80}" r="8" fill="#e8f1ff"/><path class="th" d="M${CX - 15} ${r.top - 50} q15 15 30 0"/>`;
  if (r.stripes) g += `<path class="th" d="M${CX - 30} ${r.top - 120} H${CX + 30} M${CX - 60} ${r.top - 60} H${CX + 60}"/>`;
  // секції
  const bounds = [r.top, ...r.sections, r.bot];
  for (const y of r.sections) g += `<line x1="${l}" y1="${y}" x2="${rr}" y2="${y}" class="l"/><circle cx="${l + 12}" cy="${y + 12}" r="3" fill="#e8f1ff"/><circle cx="${rr - 12}" cy="${y + 12}" r="3" fill="#e8f1ff"/>`;
  r.fill.forEach((k, i) => { g += fillSection(k, bounds[i], bounds[i + 1], r.bw); });
  // сопло
  g += `<path class="l" d="M${l + 30} ${r.bot} L${l + 5} ${r.bot + 90} H${rr - 5} L${rr - 30} ${r.bot}"/>`;
  // дим
  for (const [dx, dy, rad] of [[-35, 125, 24], [30, 140, 28], [-5, 180, 20], [55, 190, 15], [-60, 170, 14]]) g += `<circle cx="${CX + dx}" cy="${r.bot + dy}" r="${rad}" class="d"/>`;
  // стабілізатори
  g += `<path class="l" d="M${l} ${r.bot - 160} L${l - 110} ${r.bot + 60} L${l} ${r.bot}"/>`;
  g += `<path class="l" d="M${rr} ${r.bot - 160} L${rr + 110} ${r.bot + 60} L${rr} ${r.bot}"/>`;
  // кнопка
  g += `<circle cx="${rr - 35}" cy="${(r.sections[2] + r.bot) / 2 - 40}" r="14" fill="#ff5a5a" stroke="#e8f1ff" stroke-width="2"/>`;

  // виноски
  for (const c of r.callouts) {
    const left = c.side === 'L';
    const ax = c.ax || (left ? CX - r.bw / 4 : CX + r.bw / 4);
    const ex = left ? 400 : 680, tx = left ? 95 : 680, lx2 = left ? 95 : 1020;
    g += `<path class="th" marker-start="url(#a)" d="M${ax} ${c.ay} L${ex} ${c.ly} H${lx2}"/>`;
    g += `<text x="${tx}" y="${c.ly - 38}" class="t">${esc(c.t)}</text><text x="${tx}" y="${c.ly - 12}" class="s">(${esc(c.s)})</text>`;
  }

  // розміри
  const dx = 990;
  const noseTop = r.top - (r.nose === 'round' ? 150 : r.nose === 'pointy' ? 200 : 180) - (r.ears ? 50 : 0);
  // вертикальна розмірна лінія праворуч нижче виносок
  const ytop = noseTop, ybot = r.bot + 90;
  g += `<line x1="62" y1="${ytop}" x2="62" y2="${ybot}" class="th dim" marker-start="url(#ar)" marker-end="url(#ar)"/>`;
  const my = (r.sections[0] + r.sections[1]) / 2 + 60;
  g += `<rect x="47" y="${my - 140}" width="30" height="280" fill="#0b3d91"/>`;
  g += `<text transform="translate(69,${my}) rotate(-90)" text-anchor="middle" class="s">${esc(r.dims.len)}</text>`;

  // примітки
  let notes = `<text x="60" y="1600" class="t b">ПРИМІТКИ:</text>`;
  r.notes.forEach((n, i) => notes += `<text x="60" y="${1632 + i * 26}" class="s">${i + 1}. ${esc(n)}</text>`);
  notes += `<text x="60" y="${1632 + 3 * 26}" class="s">${r.notes.length + 1}. Ширина: ${esc(r.dims.wid)}. Креслення вигадане.</text>`;

  // штамп
  let blk = `<g transform="translate(60,1730)"><rect width="960" height="130" class="l"/><line x1="0" y1="65" x2="960" y2="65" class="th"/><line x1="480" y1="0" x2="480" y2="130" class="th"/>`;
  r.block.forEach(([k, v], i) => {
    const x = (i % 2) * 480 + 18, y = Math.floor(i / 2) * 65 + 41;
    blk += `<text x="${x}" y="${y}" class="s">${esc(k)}: ${esc(v)}</text>`;
  });
  blk += `</g>`;

  const name = r.name.length > 14 ? 52 : 64;
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
html,body{margin:0;background:#0b3d91}
text{font-family:"DejaVu Sans Mono",monospace;fill:#e8f1ff}
.t{font-size:24px}.s{font-size:18px}.b{font-weight:bold}
.l{stroke:#e8f1ff;stroke-width:3;fill:none}
.th{stroke:#e8f1ff;stroke-width:1.6;fill:none}
.d{stroke:#e8f1ff;stroke-width:1.6;stroke-dasharray:8 6;fill:none}
</style></head><body>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
<defs>
<pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#2a5db0" stroke-width="1" fill="none"/></pattern>
<pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" stroke="#3a6fc4" stroke-width="1.5" fill="none"/></pattern>
<marker id="a" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><circle cx="5" cy="5" r="3" fill="#e8f1ff"/></marker>
<marker id="ar" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto-start-reverse"><path d="M0 0L12 6L0 12z" fill="#e8f1ff"/></marker>
</defs>
<rect width="${W}" height="${H}" fill="url(#g)"/><rect width="${W}" height="${H}" fill="url(#g2)"/>
<rect x="24" y="24" width="${W - 48}" height="${H - 48}" class="l"/>
<rect x="34" y="34" width="${W - 68}" height="${H - 68}" class="th"/>
<text x="60" y="130" style="font-size:${name}px" class="b">«${esc(r.name)}»</text>
<text x="60" y="175" class="t">${esc(r.sub)}</text>
<text x="60" y="210" class="s">Креслення № ${idx} з 3  ·  дані вигадані</text>
<g transform="translate(0,-70)">${g}</g>
${notes}
${blk}
</svg></body></html>`;
}

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  for (let i = 0; i < rockets.length; i++) {
    const f = path.join(__dirname, `raketa-9x16-${i + 1}.html`);
    fs.writeFileSync(f, build(rockets[i], i + 1));
    await p.goto('file://' + f);
    await p.screenshot({ path: f.replace('.html', '.png') });
  }
  await b.close();
})();
