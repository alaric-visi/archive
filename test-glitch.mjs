import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  await page.goto('http://localhost:4324', { waitUntil: 'domcontentloaded' });
  
  // Wait for 2 seconds to let astro and React hydrate and initGlitch to run
  await new Promise(r => setTimeout(r, 2000));
  
  console.log('Initially glitching chars:', await page.evaluate(() => document.querySelectorAll('.char.is-glitching').length));
  
  // Click notes
  console.log('Navigating to notes...');
  await page.evaluate(() => {
    document.querySelector('a[href="/notes"]').click();
  });
  
  // Wait 2 seconds for navigation and initGlitch
  await new Promise(r => setTimeout(r, 2000));
  
  console.log('After nav to notes glitching chars:', await page.evaluate(() => document.querySelectorAll('.char.is-glitching').length));
  
  // Navigate back
  console.log('Navigating back to home...');
  await page.evaluate(() => {
    document.querySelector('a[href="/"]').click();
  });
  
  // Wait 2 seconds
  await new Promise(r => setTimeout(r, 2000));
  
  console.log('After nav back to home glitching chars:', await page.evaluate(() => document.querySelectorAll('.char.is-glitching').length));

  await browser.close();
  process.exit(0);
})();
