describe('Login Form', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should have welcome screen', async () => {
    await expect(element(by.id('welcome'))).toBeVisible();
  });

  it('should login with valid email and password', async () => {
    await expect(element(by.id('goToLoginButton'))).toBeVisible();
    await element(by.id('goToLoginButton')).tap();
    
    await expect(element(by.id('loginForm'))).toBeVisible();
    
    await element(by.id('emailInput')).typeText('test@example.com');
    await element(by.id('passwordInput')).typeText('password123');
    
    // Dismiss keyboard and wait before tapping button
    await element(by.id('passwordInput')).tapReturnKey();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    await element(by.id('loginButton')).tap();
    
    await waitFor(element(by.text('Login successful!'))).toBeVisible().withTimeout(5000);
  });
});
