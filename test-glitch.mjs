import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  await page.goto('http://localhost:4322', { waitUntil: 'domcontentloaded' });
  
  // Wait for 2 seconds to let astro and React hydrate and initGlitch to run
  await new Promise(r => setTimeout(r, 2000));
  
  const isGlitchingCount = await page.evaluate(() => {
    return document.querySelectorAll('.char.is-glitching').length;
  });
  
  console.log('Number of glitching chars initially:', isGlitchingCount);
  
  await new Promise(r => setTimeout(r, 2000));
  
  const isGlitchingCount2 = await page.evaluate(() => {
    return document.querySelectorAll('.char.is-glitching').length;
  });
  
  console.log('Number of glitching chars after 2000ms:', isGlitchingCount2);
  
  const charStyles = await page.evaluate(() => {
    const char = document.querySelector('.char');
    if (!char) return null;
    return {
      cssText: char.style.cssText,
      className: char.className,
      count: char.style.getPropertyValue('--count'),
      char0: char.style.getPropertyValue('--char-0')
    };
  });
  
  console.log('First char styles:', charStyles);
  
  await browser.close();
  process.exit(0);
})();
