import { test, expect } from '@playwright/test';

// To run this test type in console you can set CA_NUMBER
//$env:CA_NUMBER="113132D012002467"
// npx playwright test tests/caNumberVariable.spec.ts --project=chromium --headed

test.use({
  headless: false,
  channel: 'chrome',
  viewport: { width: 1366, height: 630 },
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
});

test('CA Number and No Data popup flow', async ({ page }, testInfo) => {
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F&state=3bfa67bb-c8e1-4654-ade3-c31fb93991ea&response_mode=fragment&response_type=code&scope=openid&nonce=60994976-b8d7-4c88-9908-fc4a91be0df7&code_challenge=fL38sQ0yBW6zz7-zxsF066COmBV4_oaSwU1Xh-5VTrI&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Registration').click();

  // Get CA Number from env or prompt
  let caNumber = process.env.CA_NUMBER;
  if (!caNumber) {
    caNumber = await page.evaluate(() => prompt('Please enter the CA Number to use for the test:'));
  }
  if (!caNumber) throw new Error('CA Number is required for the test.');

  // Attach CA Number to report
  await testInfo.attach('CA Number Used', {
    body: caNumber,
    contentType: 'text/plain',
  });

  // Fill CA Number
  await page.getByRole('textbox', { name: 'CA Number *' }).click();
  await page.getByRole('textbox', { name: 'CA Number *' }).fill(caNumber);

  // Click Show button
  await page.getByRole('button', { name: /Show/i }).click();

  // Handle No Data popup if it appears
  const noDataPopup = page.getByText('No Data Found');
  if (await noDataPopup.isVisible({ timeout: 3000 })) {
    // No Data is a valid (PASS) scenario
    await testInfo.attach('Result', {
      body: 'No Data popup appeared for CA Number. This is a valid scenario.',
      contentType: 'text/plain',
    });
    await page.screenshot({ path: `screenshots/no-data-${caNumber}.png`, fullPage: true });
    await expect(noDataPopup).toBeVisible();
    await page.getByRole('button', { name: 'OK' }).click();
    // Do not throw error, treat as pass
    return;
  } else {
    // If data is found, validate fields and attach screenshot
    // Example: check if a field is populated (customize selector as needed)
    const consumerName = await page.inputValue('input[name="Consumer Name"]');
    let dataSuggestion = '';
    if (!consumerName) {
      dataSuggestion = 'Data was expected but Consumer Name field is empty. Please check application logic or backend.';
      await testInfo.attach('Field Validation', {
        body: dataSuggestion,
        contentType: 'text/plain',
      });
      await page.screenshot({ path: `screenshots/data-missing-${caNumber}.png`, fullPage: true });
      throw new Error(dataSuggestion);
    } else {
      await testInfo.attach('Result', {
        body: `Data found for CA Number. Consumer Name: ${consumerName}`,
        contentType: 'text/plain',
      });
      await page.screenshot({ path: `screenshots/data-found-${caNumber}.png`, fullPage: true });
    }
  }
});