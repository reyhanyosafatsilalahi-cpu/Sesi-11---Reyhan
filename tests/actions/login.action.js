class LoginAction {
  constructor(page) {
    this.page = page;
  }

  async login(username, password) {
    await this.page.usernameInput().sendKeys(username);
    await this.page.passwordInput().sendKeys(password);
    await this.page.loginButton().click();
  }
}

module.exports = LoginAction;