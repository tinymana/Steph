import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
const durl = (f) => 'data:image/png;base64,' + readFileSync('/tmp/appstore/' + f).toString('base64');
const furl = (f) => 'data:font/woff2;base64,' + readFileSync(f.replace('file://', '')).toString('base64');
const F = 'file:///tmp/fonts/node_modules/@fontsource';
const items = [
  ['s0_title.png', 'IT’S STEP-ON.', 'Not “Steff-awn.” He’ll remind you.'],
  ['s1_smug_crop.png', '10,000 STEPS? CUTE.', 'His mood is your step count.'],
  ['s2_filed_crop.png', 'SHHH HIM. HE’LL FILE A COMPLAINT.', 'He always gets the last word. Then he sulks.'],
  ['s3_giga_crop.png', 'HIT 20K. GET ASCENDED.', 'Eight moods. Zero approval.'],
  ['s4_stats.png', 'REAL NUMBERS. REAL JUDGMENT.', 'Steps from Apple Health. They never leave your phone.'],
  ['s5_hall.png', 'THE HALL OF CHAD.', 'Trophies that never get taken away.'],
  ['s6_style.png', 'MAKE IT YOURS.', 'Start screens and shells to pick or earn.'],
];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage(); await p.setViewport({ width: 1320, height: 2868, deviceScaleFactor: 1 });
let i = 1;
for (const [img, head, sub] of items) {
  await p.setContent(`<!DOCTYPE html><html><head><style>
  @font-face{font-family:Anton;src:url(${furl(F + '/anton/files/anton-latin-400-normal.woff2')})}
  @font-face{font-family:Inter;font-weight:600;src:url(${furl(F + '/inter/files/inter-latin-600-normal.woff2')})}
  html,body{margin:0;width:1320px;height:2868px;overflow:hidden}
  body{background:radial-gradient(120% 60% at 50% 0%,#5b24a8 0%,#2a1250 45%,#140a26 100%);display:flex;flex-direction:column;align-items:center;font-family:Inter}
  h1{font-family:Anton;font-weight:400;font-size:150px;line-height:1.02;text-align:center;margin:150px 70px 0;letter-spacing:.01em;
     background:linear-gradient(180deg,#ffd84a,#ff8a2f 60%,#ff3d7f);-webkit-background-clip:text;color:transparent;transform:skewX(-6deg)}
  p{color:#f1e6ff;font-size:62px;line-height:1.25;text-align:center;margin:40px 110px 0}
  .frame{margin-top:70px;width:1180px;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding-bottom:90px}
  .frame img{max-width:100%;max-height:100%;border-radius:64px;border:14px solid #0b0616;box-shadow:0 40px 120px rgba(0,0,0,.55)}
  </style></head><body><h1>${head}</h1><p>${sub}</p><div class="frame"><img src="${durl(img)}"></div></body></html>`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 300));
  await p.screenshot({ path: `/tmp/appstore/STEPHON_${i}.png` }); i++;
}
await b.close();
