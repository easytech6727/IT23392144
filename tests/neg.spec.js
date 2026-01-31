const { test, expect } = require('@playwright/test');

test('NEG_01', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('Canada vil irunthu uthaviyamaikku nanri. ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_01:', output);
  expect(output).toContain('Canada');
});

test('NEG_02', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('uthaviyamaikku thnx ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_02:', output);
  expect(output).toContain('thx');
});

test('NEG_03', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.fill('Enaku 3 manikku train naan early aa pokanum ');
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_03:', output);
});

test('NEG_04', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('Nan mattum 12 manikku hotel kku sappida pogalama? ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_04:', output);
  expect(output).toContain('btwn');
});

test('NEG_05', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('appa 50$ kodukka  sonnar ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_05:', output);

});

test('NEG_06', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('btwn friends ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_06:', output);
});

test('NEG_07', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('nannnnnri ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_07:', output);
});

test('NEG_08', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naanveetukkupovan ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_08:', output);
});

test('NEG_09', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('check this https://google.com for info  ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_09:', output);
});

test('NEG_10', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('eanakitta bike illa so naan cycle la than eannoda velaya mudikkanum athanala ealla velaikkum nella time eadukkuthu. ', { delay: 100 });
  await page.waitForTimeout(2000);
  const output = await textarea.inputValue();
  console.log('NEG_10:', output);
});
