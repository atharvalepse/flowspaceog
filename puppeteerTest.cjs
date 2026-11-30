const puppeteer = require('puppeteer');
const fs = require('fs');

// FlowSpace application details
const URL = 'https://flowspaceog.vercel.app';
const EMAIL = 'sarah@flowspace.com';
const PASSWORD = 'password123';

// Create folder for screenshots
fs.mkdirSync('puppeteer-screenshots', { recursive: true });

// Common login function
async function login(page, password = PASSWORD) {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    // Wait for email input
    await page.waitForSelector('input[type="email"]', { timeout: 30000 });

    await page.type('input[type="email"]', EMAIL);
    await page.type('input[type="password"]', password);

    // Click Sign In
    const submitBtn = await page.waitForSelector('button[type="submit"]', { timeout: 10000 });
    await submitBtn.click();
}

// Test runner function
async function runTest(testName, testFn, screenshotName) {
    console.log('\n--------------------------------');
    console.log('Running:', testName);
    console.log('--------------------------------');

    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
        });
        const page = await browser.newPage();
        await page.setViewport({ width: 1920, height: 1080 });

        await testFn(page);

        await page.screenshot({ path: `puppeteer-screenshots/${screenshotName}.png`, fullPage: false });
        console.log('RESULT: PASS');
        console.log('Screenshot: puppeteer-screenshots/' + screenshotName + '.png');
    } catch (err) {
        console.log('RESULT: FAIL');
        console.log('Reason:', err.message);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

// TEST CASE 1: Valid Login
async function testValidLogin(page) {
    await login(page);

    await page.waitForFunction(() => window.location.pathname.includes('/admin'), { timeout: 30000 });
    console.log('Valid login successful.');
    console.log('Current URL:', page.url());
}

// TEST CASE 2: Invalid Login
async function testInvalidLogin(page) {
    await login(page, 'wrongpassword123');

    // Wait for the error banner to appear
    const errorEl = await page.waitForSelector('div.bg-red-50', { timeout: 15000 });
    const errorText = await page.evaluate(el => el.textContent, errorEl);

    const currentUrl = page.url();
    if (currentUrl.includes('/admin')) {
        throw new Error('Invalid credentials were accepted.');
    }

    console.log('Invalid login was rejected.');
    console.log('Confirmed Error Message:', errorText.trim());
    console.log('Current URL:', currentUrl);
}

// TEST CASE 3: Open Tasks Page
async function testTasksPage(page) {
    await login(page);

    await page.waitForFunction(() => window.location.pathname.includes('/admin'), { timeout: 30000 });

    // Dismiss onboarding if present
    try {
        const skipBtn = await page.waitForSelector('xpath///button[contains(., "Skip")]', { timeout: 3000 });
        if (skipBtn) await skipBtn.click();
    } catch (e) {
        // Modal not present
    }

    // Click Tasks link in the sidebar
    const tasksLink = await page.waitForSelector('a[href="/tasks"]', { timeout: 15000 });
    await tasksLink.click();

    // Verify Tasks heading
    await page.waitForSelector('xpath///h2[contains(text(), "My Tasks")]', { timeout: 15000 });
    console.log('Tasks page opened successfully.');
    console.log('Current URL:', page.url());
}

// Execute all test cases
async function runAllTests() {
    console.log('FLOWSPACE PUPPETEER AUTOMATION TESTING');
    console.log('Starting test execution...');

    await runTest('TC01 - Valid Login', testValidLogin, 'TC01-valid-login');
    await runTest('TC02 - Invalid Login', testInvalidLogin, 'TC02-invalid-login');
    await runTest('TC03 - Open Tasks Page', testTasksPage, 'TC03-tasks-page');

    console.log('\n================================');
    console.log('ALL TEST CASES EXECUTED');
    console.log('Check puppeteer-screenshots folder.');
    console.log('================================');
}

runAllTests();
