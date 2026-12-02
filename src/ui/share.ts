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

const loadImg = (src: string) => new Promise<HTMLImageElement | null>((res) => {
  const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src;
});

/**
 * One of his roasts as a 1080×1350 image: his face on the LCD inside your current case, the
 * line as a big quote, today's steps for context. Free advertising for a $1.99 app.
 */
export async function roastImage(o: { text: string; tier: number; art: boolean; steps: number; tex?: string; shell: string; shellInk?: string }): Promise<string> {
  await loadSprites().catch(() => undefined);
  await document.fonts.load('80px Anton').catch(() => undefined);
  await document.fonts.load('40px VT323').catch(() => undefined);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const bg = x.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#4a1f8a'); bg.addColorStop(0.55, '#22103f'); bg.addColorStop(1, '#160c28');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);

  // the device, in your case
  const lx = 140, ly = 120, lw = 800, lh = 600;
  roundRect(x, lx - 50, ly - 50, lw + 100, lh + 100, 64);
  const tex = o.tex ? await loadImg(o.tex) : null;
  if (tex) {
    x.save(); x.clip();
    const s = 420;
    for (let yy = ly - 50; yy < ly + lh + 50; yy += s) for (let xx = lx - 50; xx < lx + lw + 50; xx += s) x.drawImage(tex, xx, yy, s, s);
    x.restore();
  } else { x.fillStyle = SHELL_FALLBACK[o.shell] ?? '#f2c230'; x.fill(); }
  x.fillStyle = '#2b2a33'; roundRect(x, lx - 16, ly - 16, lw + 32, lh + 32, 28); x.fill();
  x.fillStyle = '#a3b98a'; roundRect(x, lx, ly, lw, lh, 14); x.fill();
  const grid = (o.art && sprite(moodPortrait(o.tier))) || faceGrid(baseSpec(o.tier));
  const px = Math.floor(Math.min((lw - 40) / LCD_W, (lh - 40) / LCD_H));
  const gx = lx + (lw - LCD_W * px) / 2, gy = ly + (lh - LCD_H * px) / 2;
  for (let yy = 0; yy < LCD_H; yy++) for (let xx = 0; xx < LCD_W; xx++) {
    x.fillStyle = grid[yy * LCD_W + xx] ? '#1d2a17' : 'rgba(29,42,23,0.07)';
    x.fillRect(gx + xx * px, gy + yy * px, px - 1, px - 1);
  }

  // the roast
  x.textAlign = 'center'; x.fillStyle = '#ffc93c';
  let size = 66;
  let lines: string[] = [];
  for (; size >= 40; size -= 4) {
    x.font = `${size}px Anton, Impact, sans-serif`;
    lines = wrap(x, `“${o.text}”`, W - 160);
    if (lines.length * size * 1.18 <= 330) break;
  }
  const shown = lines.slice(0, 5), lh2 = size * 1.18;
  const top = 790 + (400 - shown.length * lh2) / 2 + size; // centred between the device and the credit line
  shown.forEach((l, i) => x.fillText(l, W / 2, top + i * lh2));
  x.fillStyle = '#f1e6ff'; x.font = '44px VT323, ui-monospace, monospace';
  x.fillText(`— STEPHON, about my ${fmt(o.steps)} steps today`, W / 2, 1230);
  x.fillStyle = 'rgba(241,230,255,0.7)'; x.font = '36px VT323, ui-monospace, monospace';
  x.fillText('STEPHON.FIT', W / 2, H - 48);
  return c.toDataURL('image/png');
}

const SHELL_FALLBACK: Record<string, string> = { chrome: '#c9ced6', gold_championship: '#e0b23a', retro_sports: '#f4f1ea' };

function roundRect(x: CanvasRenderingContext2D, X: number, Y: number, w: number, h: number, r: number) {
  x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath();
}

type PreviewListener = (p: { src: string; name: string } | null) => void;
let previewListener: PreviewListener | null = null;
/** ImagePreview (Overlays.tsx) subscribes here; shown when the share sheet isn't available. */
export const onImagePreview = (l: PreviewListener | null) => { previewListener = l; };
export const closeImagePreview = () => previewListener?.(null);

/**
 * Open the share sheet with an image (phone) or share it (browser). Anywhere that can't
 * (the prototype preview, a browser without file sharing, an error), the image opens in a
 * full-screen preview to long-press or right-click and save, so the button never does nothing.
 */
export async function shareImage(dataUrl: string, name: string, text: string): Promise<'shared' | 'preview'> {
  const fallback = () => { previewListener?.({ src: dataUrl, name }); return 'preview' as const; };
  const cancelled = (e: unknown) => /cancel|abort/i.test(String((e as { message?: string; name?: string })?.message ?? (e as { name?: string })?.name ?? e));
  try {
    if (Capacitor.isNativePlatform()) {
      const base64 = dataUrl.split(',')[1];
      const f = await Filesystem.writeFile({ path: name, data: base64, directory: Directory.Cache });
      await Share.share({ title: 'STEPHON', text, files: [f.uri] });
      return 'shared';
    }
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], text });
      return 'shared';
    }
    return fallback();
  } catch (e) {
    if (cancelled(e)) return 'shared'; // you closed the share sheet: that's a choice, not a failure
    console.warn('[share]', e);
    return fallback();
  }
}
