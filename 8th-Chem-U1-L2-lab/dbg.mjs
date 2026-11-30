import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import path from 'path';
const browser = await puppeteer.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
const page = await browser.newPage();
await page.goto('file://' + path.resolve('dist/index.html') + '#book');
await page.reload(); await new Promise(r=>setTimeout(r,1000));
const r = await page.evaluate(() => {
  const t=[...document.querySelectorAll('.tex')].find(e=>e.querySelector('annotation')?.textContent.includes('2\\text{-}8\\text{-}7'));
  const h=t.querySelector('.katex-html');
  const kids=[...h.querySelectorAll('.mord')].map(e=>({t:e.textContent,x:Math.round(e.getBoundingClientRect().x)}));
  const cs=getComputedStyle(t.querySelector('.katex'));
  return {kids, dir:cs.direction, html:h.innerHTML.slice(0,600), txtdir: getComputedStyle(t).direction};
});
console.log(JSON.stringify(r,null,1));
await browser.close();
