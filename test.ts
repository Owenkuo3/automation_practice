import { chromium } from 'playwright';

(async () => {
  // 打開瀏覽器
  const browser = await chromium.launch({ headless: false }); // headless: false 可看到瀏覽器
  const page = await browser.newPage();

  // 打開網頁
  await page.goto('https://google.com');

  // 抓標題
  const title = await page.title();
  console.log("頁面標題:", title);

  // 關閉瀏覽器
  await browser.close();
})();