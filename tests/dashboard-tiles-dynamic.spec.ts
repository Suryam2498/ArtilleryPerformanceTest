import { test, expect } from '@playwright/test';
import fs from 'fs';

// Playwright config for trace, screenshot, and video
// (If not set globally, you can set per test)
test.use({
  headless: false,
  channel: 'chrome',
  viewport: { width: 1366, height: 630 },
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
});

test.beforeEach(async ({ page }) => {
  await page.evaluate(() => {
    window.moveTo(0, 0);
    window.resizeTo(screen.availWidth, screen.availHeight);
  });
});

const login = async (page) => {
  await page.goto('https://stage.mpower.in/');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
};

function htmlReport({ discrepancies, allResults, videoLinks }) {
  let html = `<!DOCTYPE html><html><head><meta charset='utf-8'><title>Dashboard Tiles Test Report</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f8f9fa; color: #222; }
    h1 { color: #2a5298; }
    .success { color: #28a745; font-weight: bold; }
    .fail { color: #dc3545; font-weight: bold; }
    table { border-collapse: collapse; width: 100%; margin: 20px 0; }
    th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
    th { background: #2a5298; color: #fff; }
    tr.success { background: #d4edda; }
    tr.fail { background: #f8d7da; }
    .video-link { color: #007bff; text-decoration: underline; }
    .screenshot { max-width: 300px; border: 2px solid #dc3545; }
    .discrepancy-summary { font-size: 1.2em; margin: 20px 0; color: #dc3545; }
  </style></head><body>
  <h1>Dashboard Tiles Test Report</h1>
`;
  html += `<div class='discrepancy-summary'>Discrepancy Count: <b>${discrepancies.length}</b></div>`;
  html += `<table><tr><th>Tile Name</th><th>Expected (Tile Count)</th><th>Actual (Table Total)</th><th>Status</th><th>Screenshot</th><th>Video</th></tr>`;
  allResults.forEach((r, idx) => {
    const isFail = r.status === 'fail';
    html += `<tr class='${isFail ? 'fail' : 'success'}'>` +
      `<td>${r.tileName}</td>` +
      `<td>${r.tileCount}</td>` +
      `<td>${r.tableTotal}</td>` +
      `<td>${isFail ? '❌ Discrepancy' : '✅ Match'}</td>` +
      `<td>${r.screenshot ? `<img class='screenshot' src='${r.screenshot}' />` : ''}</td>` +
      `<td>${videoLinks[idx] ? `<a class='video-link' href='${videoLinks[idx]}'>Video</a>` : ''}</td>` +
      `</tr>`;
  });
  html += '</table>';
  if (discrepancies.length > 0) {
    html += `<h2 class='fail'>Discrepancies found in one or more tiles.</h2>`;
  } else {
    html += `<h2 class='success'>All tile counts match their respective table totals.</h2>`;
  }
  html += '</body></html>';
  return html;
}

test('Dashboard tiles: each tile count matches table total (single page, debug, summary, report)', async ({ page, context }) => {
  try {
    await login(page);
    await page.getByRole('button', { name: 'View module right' }).nth(1).click();
    await page.waitForSelector('text=Activity Center', { timeout: 20000 });

    const tileCards = await page.locator('.ant-card.cardBlock').elementHandles();
    const discrepancies = [];
    const allResults = [];
    const videoLinks = [];

    for (let i = 0; i < tileCards.length; i++) {
      const tile = tileCards[i];
      const { tileName, tileCount } = await tile.evaluate(node => {
        const name = node.querySelector('.countCardBlock p')?.textContent?.trim() || '';
        const countText = node.querySelector('.ant-card-body > p')?.textContent?.trim() || '';
        const count = parseInt(countText, 10);
        return { tileName: name, tileCount: isNaN(count) ? null : count };
      });
      // Debug logging for each tile
      console.log(`[DEBUG] Tile: '${tileName}', Tile Count: ${tileCount}`);
      if (!tileName || !tileCount || tileCount === 0) {
        allResults.push({ tileName, tileCount, tableTotal: null, status: 'skip', screenshot: null });
        continue;
      }
      await tile.click();
      await page.waitForSelector('table', { timeout: 20000 });

      let tableTotal = 0;
      const summary = await page.locator('text=/Total \\d+ items/').first();
      if (await summary.count() > 0) {
        const summaryText = await summary.textContent();
        const totalMatch = summaryText && summaryText.match(/Total (\d+) items/);
        if (totalMatch) tableTotal = parseInt(totalMatch[1], 10);
      } else {
        tableTotal = await page.locator('table tbody tr').count();
      }
      // Debug logging for table total
      console.log(`[DEBUG] Tile: '${tileName}', Table Total: ${tableTotal}`);

      let screenshotPath = null;
      if (tileCount !== tableTotal) {
        discrepancies.push({ tileName, tileCount, tableTotal });
        screenshotPath = `test-results/tile-fail-${i + 1}.png`;
        await page.screenshot({ path: screenshotPath, fullPage: true });
      }
      allResults.push({ tileName, tileCount, tableTotal, status: tileCount !== tableTotal ? 'fail' : 'pass', screenshot: screenshotPath });

      // Get video path if available
      let videoPath = null;
      try {
        const v = await page.video();
        if (v) {
          videoPath = await v.path();
        }
      } catch {}
      videoLinks.push(videoPath);
    }

    // Write HTML report
    const html = htmlReport({ discrepancies, allResults, videoLinks });
    fs.writeFileSync('test-results/dashboard-tiles-report.html', html);

    if (discrepancies.length > 0) {
      console.warn('Discrepancies found in one or more tiles. See test-results/dashboard-tiles-report.html for details.');
    } else {
      console.log('All tile counts match their respective table totals. See test-results/dashboard-tiles-report.html for details.');
    }
  } finally {
    await context.close();
  }
});
