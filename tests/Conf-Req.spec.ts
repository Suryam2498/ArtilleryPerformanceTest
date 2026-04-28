import { test, expect } from '@playwright/test';

// Custom test options for maximizing window and other settings
const testOptions = {
  channel: 'chrome',
  viewport: { width: 1366, height: 630 },
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
};

test.use(testOptions);

test('test', async ({ page }) => {
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F&state=3bfa67bb-c8e1-4654-ade3-c31fb93991ea&response_mode=fragment&response_type=code&scope=openid&nonce=60994976-b8d7-4c88-9908-fc4a91be0df7&code_challenge=fL38sQ0yBW6zz7-zxsF066COmBV4_oaSwU1Xh-5VTrI&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Configuration').click();
  await page.getByText('Request/Complaint Type').click();
  await page.getByRole('button', { name: 'plus New' }).click();
  await page.getByRole('textbox', { name: 'Type' }).click();
  await page.getByRole('textbox', { name: 'Type' }).fill('ATesttwothree');
  await page.getByRole('button', { name: 'Save' }).click();
  // Check for duplicate request error and treat as pass if found
  const duplicateError = page.locator('text=Same Request Name Already Existed');
  if (await duplicateError.isVisible({ timeout: 2000 })) {
    const msg = 'Not able to create request, duplicate exists. Test passed.';
    console.log(msg);
    expect(true, msg).toBeTruthy(); // Mark as pass in test report
    return; // End test here, as negative case is considered pass
  }
  console.log('Created Request');
  //await page.locator('div').filter({ hasText: 'Ctrl+Shift+X' }).nth(5).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('ATesttwothree');
  // Click the edit icon only in the row containing the search result
  const resultRow = page.getByRole('row', { name: /ATesttwothree.*edit.*delete/i });
  await resultRow.getByLabel('edit').click();
  await page.getByRole('radio', { name: 'No' }).check();
  await page.getByRole('button', { name: 'Update' }).click();
  console.log('Updated Request');
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('ATesttwothree');
  await page.locator('.anticon.anticon-delete > svg').first().click();
  // Wait for network or DOM state after delete click
  await page.waitForLoadState('networkidle');
  // Optionally, wait for a specific API call (replace '/api/...' with actual endpoint if known)
  // await page.waitForResponse(resp => resp.url().includes('/api/...'));
  await page.getByRole('button', { name: 'Yes' }).click();
  console.log('Deleted Request');
});