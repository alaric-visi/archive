const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  // Navigate to an Echo Logix note
  await page.goto('http://localhost:4321/notes/echo-logix/price-of-sound', { waitUntil: 'networkidle0' });
  
  // Wait a bit
  await new Promise(r => setTimeout(r, 2000));
  
  // Open the menu if hidden
  const isHidden = await page.evaluate(() => {
    return localStorage.getItem('obys_archive_menu_hidden') === 'true';
  });
  if (isHidden) {
    await page.evaluate(() => {
      window.dispatchEvent(new Event('archive-menu-toggle'));
    });
    await new Promise(r => setTimeout(r, 1000));
  }
  
  await page.screenshot({ path: 'echologix_menu_showing.webp' });
  
  await browser.close();
})();
