const { test, expect } = require('@playwright/test');

test('UI_01', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('https://tamil.changathi.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  const textarea = page.locator('#transliterateTextarea');

  await expect(textarea).toBeVisible();

  await textarea.click();
  await textarea.type('nanri ', { delay: 100 });

  await page.waitForTimeout(1500);
  const output = await textarea.inputValue();
  
  expect(output).not.toBe('nanri ');
  expect(output).toContain('நன்றி ');
  
  console.log('UI  Real-time output:', output);
});
