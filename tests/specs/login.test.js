const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const fs = require("fs");

const LoginPage = require("../pageobjects/login.page");
const LoginAction = require("../actions/login.action");
const takeScreenshot = require("../actions/screenshot.action");
const compareImages = require("../../utilities/visual_regression.helper");

describe("SauceDemo Login - POM + Visual Regression", function () {
  this.timeout(30000); // ← tambahkan ini (30 detik)

  let driver;
  let loginPage;
  let loginAction;

  beforeEach(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.get("https://www.saucedemo.com/");
    loginPage = new LoginPage(driver);
    loginAction = new LoginAction(loginPage);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it("Positive Login", async function () {
    await loginAction.login("standard_user", "secret_sauce");

    await driver.wait(until.urlContains("inventory"), 5000);
    const url = await driver.getCurrentUrl();
    assert.ok(url.includes("inventory"));

    // Screenshot
    await takeScreenshot(driver, "screenshots/current/positive.png");

    // Baseline check
    if (!fs.existsSync("screenshots/baseline/positive.png")) {
      fs.copyFileSync(
        "screenshots/current/positive.png",
        "screenshots/baseline/positive.png"
      );
    }

    const diff = compareImages(
      "screenshots/baseline/positive.png",
      "screenshots/current/positive.png",
      "screenshots/diff/positive.png"
    );

    assert.strictEqual(diff, 0);
  });

  it("Invalid Username", async function () {
    await loginAction.login("invalid_user", "secret_sauce");

    const error = await loginPage.errorMessage().getText();
    assert.ok(error.includes("Username and password do not match"));

    await takeScreenshot(driver, "screenshots/current/invalid_user.png");
  });

  it("Wrong Password", async function () {
    await loginAction.login("standard_user", "wrong_password");

    const error = await loginPage.errorMessage().getText();
    assert.ok(error.includes("Username and password do not match"));

    await takeScreenshot(driver, "screenshots/current/wrong_password.png");
  });

  it("Locked Out User", async function () {
    await loginAction.login("locked_out_user", "secret_sauce");

    const error = await loginPage.errorMessage().getText();
    assert.ok(error.includes("Sorry, this user has been locked out"));

    await takeScreenshot(driver, "screenshots/current/locked.png");
  });
});