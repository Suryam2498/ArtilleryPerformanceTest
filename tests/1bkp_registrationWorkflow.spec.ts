import { test, expect } from '@playwright/test';

test.use({
  headless: false,
  channel: 'chrome',
  viewport: { width: 1366, height: 630 },
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
});

test('test', async ({ page }) => {
  // Maximize window (works for headed Chromium)
  await page.evaluate(() => window.moveTo(0, 0));
  await page.evaluate(() => window.resizeTo(screen.availWidth, screen.availHeight));
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F&state=75b53d87-bed5-4958-be5a-9addc541cc8c&response_mode=fragment&response_type=code&scope=openid&nonce=a3979583-9bd7-4015-8ca0-f715701f850c&code_challenge=MI_UdIWi122_FZXXK_qiK0dwK5DsJUxTKoDKzyjDFgQ&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Registration').click();
  await page.getByRole('radio', { name: 'Complaint Request' }).check();
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).click();
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).fill('vol');
  await page.getByText('Voltage Related').click();
  await page.getByText('Please Select').first().click();
  await page.getByText('Voltage High').click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.getByRole('textbox', { name: 'Account No' }).click();
  await page.locator('div').filter({ hasText: /^Please Select$/ }).nth(4).click();
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).fill('vol');
  await page.getByText('Voltage Related').click();
  await page.getByText('Please Select').first().click();
  await page.getByText('Dim Supply').click();
  await page.getByRole('combobox', { name: 'Source of Complaint/Request' }).click();
  await page.getByText('Walk-In').click();
  await page.locator('div').filter({ hasText: /^Sub Division$/ }).click();
  await page.getByText('Please Select').first().click();
  await page.getByTitle('AKIVEEDU').click();
  await page.getByLabel('Registration Form').getByTitle('Please Select').click();
  await page.getByText('AKIVEEDU').nth(2).click();
  await page.getByRole('combobox', { name: 'Complaint/Request Area *' }).click();
  await page.getByText('RURAL').click();
  await page.getByRole('textbox', { name: 'Complaint/Request Details' }).click();
  await page.getByRole('textbox', { name: 'Complaint/Request Details' }).fill('Dim Supply');
  await page.getByRole('textbox', { name: 'Complainant Name *' }).click();
  await page.getByRole('textbox', { name: 'Complainant Name *' }).fill('TestAuto');
  await page.getByRole('textbox', { name: 'House No *' }).click();
  await page.getByRole('textbox', { name: 'House No *' }).fill('test123');
  await page.getByRole('textbox', { name: 'Street Name *' }).click();
  await page.getByRole('textbox', { name: 'Street Name *' }).fill('TestStreet');
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).click();
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).fill('TestLandmark');
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).press('Tab');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('div').filter({ hasText: 'Registration ConfirmationThe' }).nth(4).click();
});

test('TC-REG-002: Attempt registration with all mandatory fields empty', async ({ page }) => {
  // Precondition: Login and navigate to registration
  await page.evaluate(() => window.moveTo(0, 0));
  await page.evaluate(() => window.resizeTo(screen.availWidth, screen.availHeight));
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Registration').click();
  // Do not fill any fields, click Save
  await page.getByRole('button', { name: 'Save' }).click();
  // Expect validation errors for all required fields
  await expect(page.locator('text=Please select complaint/Request type')).toBeVisible();
  await expect(page.locator('text=Please select complaint Request Nature')).toBeVisible();
  await expect(page.locator('text=Please select Complaint/Request Area')).toBeVisible();
  await expect(page.locator('text=Please enter Complainant Name')).toBeVisible();
  await expect(page.locator('text=Please enter House No')).toBeVisible();
  await expect(page.locator('text=Please enter Street Name')).toBeVisible();
  await expect(page.locator('text=Please enter Nearest Landmark')).toBeVisible();
});

test('TC-REG-003: Attempt registration with only some mandatory fields filled', async ({ page }) => {
  // Precondition: Login and navigate to registration
  await page.evaluate(() => window.moveTo(0, 0));
  await page.evaluate(() => window.resizeTo(screen.availWidth, screen.availHeight));
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Registration').click();
  // Fill only some required fields
  await page.getByRole('textbox', { name: 'Complainant Name *' }).fill('TestAuto');
  await page.getByRole('textbox', { name: 'House No *' }).fill('test123');
  // Leave others empty, click Save
  await page.getByRole('button', { name: 'Save' }).click();
  // Expect validation errors for remaining required fields
  await expect(page.locator('text=Please select complaint/Request type')).toBeVisible();
  await expect(page.locator('text=Please select complaint Request Nature')).toBeVisible();
  await expect(page.locator('text=Please select Complaint/Request Area')).toBeVisible();
  await expect(page.locator('text=Please enter Street Name')).toBeVisible();
  await expect(page.locator('text=Please enter Nearest Landmark')).toBeVisible();
});

// Add more tests for TC-REG-004 to TC-REG-012 as needed for full coverage.