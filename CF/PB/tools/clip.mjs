// 블로그용 짧은 클립/사진: node clip.mjs <html> <out> <mode full|chat> <t0> <dur|shot>
//  full: 전체 화면(자막 없음)  chat: 대화 창만 연보라 바탕에 (step1)
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';

const [html, out, mode, t0s, durS] = process.argv.slice(2);
const t0 = +t0s, FPS = 30;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(html).href + '?render=1&captions=0', { waitUntil: 'networkidle0' });
await page.evaluate(async () => { await document.fonts.ready; });
let clip = { x: 0, y: 0, width: 1920, height: 1080 };
if (mode === 'chat') {
  await page.evaluate(() => {
    const p = document.querySelector('#s4 .ui'); p.id = 'chatPanel';
    const st = document.createElement('style');
    st.textContent = `#stage *, #stage{visibility:hidden} #s4, #chatPanel, #chatPanel *{visibility:visible} html,body{background:rgb(234,237,248)!important}`;
    document.head.appendChild(st);
  });
  clip = { x: 100, y: 140, width: 920, height: 830 };
}
await new Promise(r => setTimeout(r, 600));
async function frameAt(t) {
  await page.evaluate(t => { window.renderAt(t); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, t);
  return page.screenshot({ type: 'png', clip });
}
const vf = mode === 'chat'
  ? `scale=${Math.round(920 * 0.645)}:-2,pad=960:540:(ow-iw)/2:(oh-ih)/2:color=0xEAEDF8`
  : 'scale=960:540';
if (durS === 'shot') {
  fs.writeFileSync(out + '.png', await frameAt(t0));
} else {
  const n = Math.round(+durS * FPS);
  const ff = spawn(ffmpegPath, ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-vf', vf, '-c:v', 'libx264', '-crf', '23', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { const b = await frameAt(t0 + i / FPS); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}
await browser.close();
