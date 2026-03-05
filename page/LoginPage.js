export class LoginPage{
    constructor(page){
        this.page = page;
        this.loginlink = page.locator(".ico-login");
        this.usernameInput = page.locator("//input[@id='Email']");
        this.passwordInput = page.locator("//input[@id='Password']");
        this.loginButton = page.locator("input[value='Log in']");
    }

    async login(username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

