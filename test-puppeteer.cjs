const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  page.on('console', msg => {
    console.log(`PAGE ${msg.type().toUpperCase()}:`, msg.text());
  });
  page.on('pageerror', error => {
    console.log('PAGE UNCAUGHT ERROR:', error.message);
  });
  
  await page.goto('http://localhost:4321/notes/binaural-protocol/app', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  
  console.log('--- DONE ---');
  await browser.close();
})();
