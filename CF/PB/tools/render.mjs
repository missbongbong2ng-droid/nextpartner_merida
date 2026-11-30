// SelB 브랜드 영상 렌더: HTML(renderAt) → 프레임 → ffmpeg
// node render.mjs <html> <out.mp4> [captions=1|0] [--shot t1,t2,...]
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';

const [html, out, cap = '1', shotFlag, shotList] = process.argv.slice(2);
const FPS = 30;
const url = pathToFileURL(html).href + '?render=1' + (cap === '0' ? '&captions=0' : '');
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle0' });
await page.evaluate(async () => { await document.fonts.ready; });
await new Promise(r => setTimeout(r, 800));
const DURATION = await page.evaluate(() => DURATION);

async function frameAt(t) {
  await page.evaluate(t => { window.renderAt(t); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, t);
  return page.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
}

if (shotFlag === '--shot') {
  for (const t of shotList.split(',').map(Number)) fs.writeFileSync(`${out}_${t}.jpg`, await frameAt(t));
  await browser.close(); process.exit(0);
}

const n = Math.round(DURATION * FPS);
const ff = spawn(ffmpegPath, ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'ignore', 'inherit'] });
const t0 = Date.now();
for (let i = 0; i <= n; i++) {
  const buf = await frameAt(i / FPS);
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (i % 300 === 0) console.log(`frame ${i}/${n} (${Math.round((Date.now() - t0) / 1000)}s)`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('done', out, DURATION);
