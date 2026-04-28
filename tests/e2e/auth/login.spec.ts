import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.describe('Login functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F&state=3bfa67bb-c8e1-4654-ade3-c31fb93991ea&response_mode=fragment&response_type=code&scope=openid&nonce=60994976-b8d7-4c88-9908-fc4a91be0df7&code_challenge=fL38sQ0yBW6zz7-zxsF066COmBV4_oaSwU1Xh-5VTrI&code_challenge_method=S256');
  });

  test('should login with valid credentials', async () => {
    await loginPage.emailInput.fill('test');
    await loginPage.passwordInput.fill('Product@321#');
    await loginPage.submitButton.click();
    // Add assertions for successful login here
  });
});
