const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set to a small viewport where it supposedly breaks
  await page.setViewport({ width: 320, height: 800 });
  
  // Load the page
  await page.goto('http://localhost:4321/notes/app-bundle-02/insect-builder', { waitUntil: 'networkidle0' });
  
  // Get the HTML of the first glitch text paragraph
  const html = await page.evaluate(() => {
    const p = document.querySelectorAll('p.glitch-text')[0];
    return p ? p.outerHTML : 'Not found';
  });
  
  console.log(html);
  
  await browser.close();
})();
