import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import path from 'path';
const browser = await puppeteer.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
const page = await browser.newPage();
const errors=[]; page.on('pageerror',e=>errors.push(e.message));
await page.setViewport({width:390,height:844});
await page.goto('file://'+path.resolve('dist/index.html')+'#exam'); await page.reload(); await new Promise(r=>setTimeout(r,800));
const click = (t)=>page.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled); if(b){b.click();return true}return false},t);
await click('ابدأ الاختبار');
for(let i=0;i<17;i++){ await page.evaluate(()=>{const b=[...document.querySelectorAll('.grid.sm\\:grid-cols-2 button')][0]; b&&b.click();}); await new Promise(r=>setTimeout(r,60)); if(i<16) await click('التالي'); }
await click('اعرض النتيجة'); await new Promise(r=>setTimeout(r,800));
const txt = await page.evaluate(()=>document.body.innerText.includes('أعد الاختبار'));
const overflow = await page.evaluate(()=>document.documentElement.scrollWidth - window.innerWidth);
await page.screenshot({path:'shots/exam-mobile.png'});
console.log('result shown', txt, 'h-overflow', overflow, errors.join('|')||'no errors');
await browser.close();
