// Usage: node scripts/svg-shot.mjs <url> <out.png>  (screenshots the first infographic in the page body)
import puppeteer from 'puppeteer-core';
const [url, out] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1366, height: 900 });
await p.goto(url, { waitUntil: 'networkidle0' });
const el = await p.$('[data-body] svg[role="img"]'); await el.screenshot({ path: out }); await b.close();
