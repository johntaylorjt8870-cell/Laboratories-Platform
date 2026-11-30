import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import path from 'path';
const args = process.argv.slice(2);
const browser = await puppeteer.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push('PAGEERR ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE ' + m.text()); });
const url = 'file://' + path.resolve('dist/index.html');
for (const t of args) {
  const [id, w = '1280', maxSeg = '3', start = '0'] = t.split(':');
  await page.setViewport({ width: +w, height: 900, deviceScaleFactor: 1 });
  await page.goto(url + '#' + id, { waitUntil: 'load' }); await page.reload({ waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 1500));
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log(id, 'height', h);
  for (let s = +start; s < +start + +maxSeg; s++) {
    const y = s * 850;
    if (y > h) break;
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: `shots/${id}-${w}-${s}.png` });
  }
}
console.log(errors.join('\n') || 'no errors');
await browser.close();
