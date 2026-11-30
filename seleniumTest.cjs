const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');

// FlowSpace application details
const URL = 'https://flowspaceog.vercel.app';
const EMAIL = 'sarah@flowspace.com';
const PASSWORD = 'password123';

// Create folder for screenshots
fs.mkdirSync('selenium-screenshots', { recursive: true });

// Common login function
async function login(driver, password = PASSWORD) {
    await driver.get(URL);

    // Wait for the loading spinner to resolve and email input to be present
    const emailInput = await driver.wait(
        until.elementLocated(By.css('input[type="email"]')),
        30000
    );
    await driver.wait(until.elementIsVisible(emailInput), 30000);

    await emailInput.clear();
    await emailInput.sendKeys(EMAIL);

    const passwordInput = await driver.findElement(By.css('input[type="password"]'));
    await passwordInput.clear();
    await passwordInput.sendKeys(password);

    const signInButton = await driver.findElement(
        By.xpath("//button[contains(.,'Sign In')]")
    );
    await signInButton.click();
}

// Common screenshot function
async function saveScreenshot(driver, filename) {
    const screenshot = await driver.takeScreenshot();

    fs.writeFileSync(
        `selenium-screenshots/${filename}.png`,
        screenshot,
        'base64'
    );
}

// Test execution function
async function runTest(testName, testFunction, screenshotName) {
    let driver;

    console.log('\n--------------------------------');
    console.log('Running:', testName);
    console.log('--------------------------------');

    try {
        const options = new chrome.Options();
        options.addArguments('--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--window-size=1920,1080');

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();

        await testFunction(driver);

        await saveScreenshot(driver, screenshotName);

        console.log('RESULT: PASS');
        console.log('Screenshot:', screenshotName + '.png');

    } catch (error) {
        console.log('RESULT: FAIL');
        console.log('Reason:', error.message);

        if (driver) {
            try {
                await saveScreenshot(
                    driver,
                    screenshotName + '-failed'
                );
            } catch (screenshotError) {
                console.log('Could not save failure screenshot.');
            }
        }

    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

// TEST CASE 1: Valid Login
async function testValidLogin(driver) {

    await login(driver);

    await driver.wait(
        until.urlContains('/admin'),
        30000
    );

    console.log('Valid login successful.');
    console.log('Current URL:', await driver.getCurrentUrl());
}

// TEST CASE 2: Invalid Login
async function testInvalidLogin(driver) {

    await login(driver, 'wrongpassword123');

    await driver.sleep(3000);

    const currentURL = await driver.getCurrentUrl();

    if (currentURL.includes('/admin')) {
        throw new Error('Invalid password was accepted.');
    }

    // Verify error banner is visible
    const errorBanner = await driver.wait(
        until.elementLocated(By.xpath("//*[contains(text(),'Invalid credentials')]")),
        10000
    );
    console.log('Invalid login was rejected.');
    console.log('Confirmed Error Message:', await errorBanner.getText());
    console.log('Current URL:', currentURL);
}

// TEST CASE 3: Open Tasks Page
async function testTasksPage(driver) {

    // Login first
    await login(driver);

    await driver.wait(
        until.urlContains('/admin'),
        30000
    );

    // Dismiss first-time onboarding tour modal if displayed
    try {
        const skipBtn = await driver.findElement(By.xpath("//button[contains(.,'Skip')]"));
        await skipBtn.click();
        await driver.sleep(500);
    } catch (e) {
        // Modal not present or already dismissed
    }

    // Navigate to Tasks page via sidebar link
    const tasksLink = await driver.wait(
        until.elementLocated(By.css('a[href="/tasks"]')),
        15000
    );
    await tasksLink.click();

    // Verify Tasks heading
    await driver.wait(
        until.elementLocated(
            By.xpath("//*[contains(text(),'My Tasks')]")
        ),
        15000
    );

    console.log('Tasks page opened successfully.');
    console.log('Current URL:', await driver.getCurrentUrl());
}

// Execute all three test cases
async function runAllTests() {

    console.log('FLOWSPACE SELENIUM AUTOMATION TESTING');
    console.log('Starting test execution...');

    await runTest(
        'TC01 - Valid Login',
        testValidLogin,
        'TC01-valid-login'
    );

    await runTest(
        'TC02 - Invalid Login',
        testInvalidLogin,
        'TC02-invalid-login'
    );

    await runTest(
        'TC03 - Open Tasks Page',
        testTasksPage,
        'TC03-tasks-page'
    );

    console.log('\n================================');
    console.log('ALL TEST CASES EXECUTED');
    console.log('Check selenium-screenshots folder.');
    console.log('================================');
}

runAllTests();
