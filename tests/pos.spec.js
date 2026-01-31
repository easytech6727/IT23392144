import { test, expect } from '@playwright/test';

test('POS_01', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'vanakkam tholare.'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/வணக்கம் தோழரே. /);
  console.log('POS_01:', await textarea.inputValue());
});

test('POS_02', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'eppadi irukkinga'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/எப்படி இருக்கிங்க/);
  console.log('POS_02:', await textarea.inputValue());
});

test('POS_03', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'naalaikku naan school ku povean'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நாளைக்கு நான் ஸ்கூல்  க்கு போவேன்/);
  console.log('POS_03:', await textarea.inputValue());
});

test('POS_04', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'naan 5 manikku veetukku poven'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நான் ஐந்து மணிக்கு வீட்டுக்கு போவேன்/);
  console.log('POS_04:', await textarea.inputValue());
});

test('POS_05', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'kadaikku poi paal vaangi vaa'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/கடைக்கு போய் பால் வாங்கி வா/);
  console.log('POS_05:', await textarea.inputValue());
});

test('POS_06', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'eanathu amma nallavar'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/எனது அம்மா நல்லவர்/);
  console.log('POS_06:', await textarea.inputValue());
});

test('POS_07', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  const longText = 'indru kalai naan aaru manikku ezhunthu pallu thulaikitu saapitu vanthu homework seithu thooka ponean..';
  {
    const words = longText.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 50 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/இன்று காலை நான் ஆறு மணிக்கு எழுந்து பள்ளு துளைக்கிட்டு சாப்பிட்டு வந்து ஹோமேஒர்க் செய்து தூக்க போனேன் /);
  console.log('POS_07:', await textarea.inputValue());
});

test('POS_08', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'naan athai seiya villai'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நான் அதை செய்ய வில்லை/);
  console.log('POS_08:', await textarea.inputValue());
});

test('POS_09', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'ithu eanathu book'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/இது எனது புக் /);
  console.log('POS_09:', await textarea.inputValue());
});

test('POS_10', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'kovil pakathula oru kadai irukku'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/கோவில் பக்கத்துல ஒரு கடை இருக்கு/);
  console.log('POS_10:', await textarea.inputValue());
});

test('POS_11', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'mazhai peintha naan vara maaten'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/மழை பெய்ந்தா நான் வர மாட்டேன்/);
  console.log('POS_11:', await textarea.inputValue());
});

test('POS_12', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'thayavu seithu kathavai moodu'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/தயவு செய்து கதவை மூடு/);
  console.log('POS_12:', await textarea.inputValue());
});

test('POS_13', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'nethu naan colombo ponean'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நநேத்து நான் கொலோம்போ  போனேன்/);
  console.log('POS_13:', await textarea.inputValue());
});

test('POS_14', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'naan ippo saapidurean'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நான் இப்போ சாப்பிடுறேன்/);
  console.log('POS_14:', await textarea.inputValue());
});

test('POS_15 ', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'naanga povom'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நாங்க போவோம்/);
  console.log('POS_15:', await textarea.inputValue());
});

test('POS_16', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'naalaikku kalaiyil zoom meeting irukku'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நாளைக்கு காலையில் ஜூம் மீட்டிங் இருக்கு/);
  console.log('POS_16:', await textarea.inputValue());
});

test('POS_17', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'antha file ah WhatsApp la anuppu'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/அந்த பைலை எ வாட்ஸாப்ப் ல அனுப்பு /);
  console.log('POS_17:', await textarea.inputValue());
});

test('POS_18', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'nee aarokiyamaha irukka nanraha sappida vendum.'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நீ ஆரோக்கியமாக இருக்க நன்றாக  சாப்பிட  வேண்டும் ./);
  console.log('POS_18:', await textarea.inputValue());
});

test('POS_19', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'ithu Rs.500 thaan'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/இது Rs.500 தான்/);
  console.log('POS_19:', await textarea.inputValue());
});

test('POS_20', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'meeting December il nadakkum'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/மீட்டிங் டிசம்பர் இல் நடக்கும் /);
  console.log('POS_20:', await textarea.inputValue());
});

test('POS_21', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'sari sari'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/சரி சரி/);
  console.log('POS_21:', await textarea.inputValue());
});

test('POS_22', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'kaalaivaniakkam'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/காலைவணக்கம்/);
  console.log('POS_22:', await textarea.inputValue());
});

test('POS_23', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'maalai neram aachu nulambu vara pohirathu kathavai moodittu ulle vanga.athodu veettayum perukki suththamaki vittuttu sappiduggal.'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/மாலை நேரம் ஆச்சு நுளம்பு வர போகிறது கதவை மூடிட்டு உள்ளே வாங்க. அதோடு வீட்டையும் பெருக்கி சுத்தமாகி விட்டுட்டு சாப்பிடுங்கள் /);
  console.log('POS_23:', await textarea.inputValue());
});

test('POS_24', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  {
    const words = 'Naan solluratha kelunga'.trim().split(/\s+/);
    for (const w of words) {
      await textarea.type(w + ' ', { delay: 100 });
    }
  }
  await page.waitForTimeout(3000);
  await expect(textarea).toHaveValue(/நான் சொல்லுறத கேளுங்க /);
  console.log('POS_24:', await textarea.inputValue());
});






