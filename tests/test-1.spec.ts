import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F&state=3bfa67bb-c8e1-4654-ade3-c31fb93991ea&response_mode=fragment&response_type=code&scope=openid&nonce=60994976-b8d7-4c88-9908-fc4a91be0df7&code_challenge=fL38sQ0yBW6zz7-zxsF066COmBV4_oaSwU1Xh-5VTrI&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  // Click on any number (first number found on the page)
  //await page.locator('text=/^\\d+$/').first().click();
  await page.getByText('90').click();
  await page.getByText('Showing page 1 of 5 (Total 50').click();
});