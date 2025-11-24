import {test, expect} from '@playwright/test';

test('slow motion video recording demo', async () => {

// Launch Browser
const browser = await chromium.launch({
    headless: false,
    slowMo: 1000
})
// create a new browser incognito context
const context = await browser.newContext({
    recordVideo: {
        dir: 'videos/',
        size: {width: 800, height: 600}
    }
})
//create a page inside context
const page = await context.newPage()
await page.goto('https://www.google.com/')


//dispose context once it's no longer needed
await context.close()
  
});