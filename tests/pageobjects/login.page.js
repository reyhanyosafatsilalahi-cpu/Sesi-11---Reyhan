const { By } = require("selenium-webdriver");

class LoginPage {
  constructor(driver) {
    this.driver = driver;
  }

  usernameInput() {
    return this.driver.findElement(By.id("user-name"));
  }

  passwordInput() {
    return this.driver.findElement(By.id("password"));
  }

  loginButton() {
    return this.driver.findElement(By.id("login-button"));
  }

  errorMessage() {
    return this.driver.findElement(By.css("h3[data-test='error']"));
  }
}

module.exports = LoginPage;