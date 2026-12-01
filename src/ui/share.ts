import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import type { ReportCard } from '../domain/insights';
import { GRADE_MOOD } from '../domain/insights';
import { baseSpec, faceGrid, LCD_H, LCD_W } from './stephon/face';
import { moodPortrait } from './stephon/scenes';
import { loadSprites, sprite } from './stephon/sprites';

const W = 1080, H = 1350;
const fmt = (n: number) => n.toLocaleString('en-US');

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const t = line ? `${line} ${word}` : word;
    if (ctx.measureText(t).width > maxW && line) { out.push(line); line = word; } else line = t;
  }
  if (line) out.push(line);
  return out;
}

/** The weekly report card as a 1080×1350 image (Instagram portrait), PNG data URL. */
export async function reportCardImage(card: ReportCard, art: boolean): Promise<string> {
  await loadSprites().catch(() => undefined);
  await document.fonts.load('80px Anton').catch(() => undefined);
  await document.fonts.load('40px VT323').catch(() => undefined);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const bg = x.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#4a1f8a'); bg.addColorStop(0.55, '#22103f'); bg.addColorStop(1, '#160c28');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);

  // header
  const gold = x.createLinearGradient(0, 60, 0, 170);
  gold.addColorStop(0, '#ffd84a'); gold.addColorStop(0.6, '#ff8a2f'); gold.addColorStop(1, '#ff3d7f');
  x.fillStyle = gold; x.font = '110px Anton, Impact, sans-serif'; x.textAlign = 'center';
  x.fillText('STEPHON', W / 2, 170);
  x.fillStyle = '#f1e6ff'; x.font = '44px Anton, Impact, sans-serif';
  x.fillText(card.live ? 'REPORT CARD · THIS WEEK' : 'WEEKLY REPORT CARD', W / 2, 240);

  // LCD with Stephon
  const lx = 90, ly = 290, lw = 900, lh = 520;
  x.fillStyle = '#f2c230'; roundRect(x, lx - 30, ly - 30, lw + 60, lh + 60, 48); x.fill();
  x.fillStyle = '#2b2a33'; roundRect(x, lx - 14, ly - 14, lw + 28, lh + 28, 26); x.fill();
  x.fillStyle = '#a3b98a'; roundRect(x, lx, ly, lw, lh, 14); x.fill();
  const tier = card.grade ? GRADE_MOOD[card.grade] : 0;
  const grid = (art && sprite(moodPortrait(tier))) || faceGrid(baseSpec(tier));
  const px = Math.floor(Math.min((lw - 260) / LCD_W, lh / LCD_H));
  const gx = lx + 30, gy = ly + (lh - LCD_H * px) / 2;
  for (let yy = 0; yy < LCD_H; yy++) for (let xx = 0; xx < LCD_W; xx++) {
    x.fillStyle = grid[yy * LCD_W + xx] ? '#1d2a17' : 'rgba(29,42,23,0.07)';
    x.fillRect(gx + xx * px, gy + yy * px, px - 1, px - 1);
  }
  // grade
  x.fillStyle = '#1d2a17'; x.font = '300px Anton, Impact, sans-serif'; x.textAlign = 'center';
  x.fillText(card.grade ?? '?', lx + lw - 120, ly + lh / 2 + 110);

  // stats
  x.textAlign = 'left'; x.fillStyle = '#f1e6ff'; x.font = '46px VT323, ui-monospace, monospace';
  const rows = [
    `AVG/DAY  ${card.average !== null ? fmt(card.average) : '—'}`,
    `TOTAL    ${fmt(card.total)}`,
    `GOAL DAYS ${card.goalDays}/${card.recordedDays}`,
    card.change !== null ? `VS LAST WEEK ${card.change > 0 ? '+' : ''}${card.change}%` : '',
  ].filter(Boolean);
  rows.forEach((r, i) => x.fillText(r, 110, 900 + i * 54));

  // verdict
  x.fillStyle = '#ffc93c'; x.font = '50px Anton, Impact, sans-serif';
  wrap(x, `“${card.verdict}”`, W - 200).slice(0, 3).forEach((l, i) => x.fillText(l, 110, 1150 + i * 62));
  x.fillStyle = 'rgba(241,230,255,0.7)'; x.font = '34px VT323, ui-monospace, monospace'; x.textAlign = 'right';
  x.fillText('STEPHON.FIT', W - 80, H - 50);
  return c.toDataURL('image/png');
}

function roundRect(x: CanvasRenderingContext2D, X: number, Y: number, w: number, h: number, r: number) {
  x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath();
}

/** Open the share sheet with an image (phone) or share/download it (browser). */
export async function shareImage(dataUrl: string, name: string, text: string) {
  const base64 = dataUrl.split(',')[1];
  if (Capacitor.isNativePlatform()) {
    const f = await Filesystem.writeFile({ path: name, data: base64, directory: Directory.Cache });
    await Share.share({ title: 'STEPHON', text, files: [f.uri] });
    return;
  }
  const blob = await (await fetch(dataUrl)).blob();
  const file = new File([blob], name, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], text }).catch(() => undefined);
    return;
  }
  const a = document.createElement('a');
  a.href = dataUrl; a.download = name; a.click();
}
