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
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fcisprod.mpower.in%2F&state=c453f3c7-ca07-4c2b-8ad6-b1f05965bac7&response_mode=fragment&response_type=code&scope=openid&nonce=1cd8337c-4f56-484c-ac59-6bb72b57439f&code_challenge=_LmSdamk_TVHvI7IDw4CgXWL0Q6P9H8kMHJLFkvAZ3A&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'Username' }).fill('t');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Prodcut@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('https://cisprod.mpower.in/');
  await page.getByRole('textbox', { name: 'Password' }).press('ControlOrMeta+z');
  await page.getByRole('textbox', { name: 'Password' }).fill('');
});