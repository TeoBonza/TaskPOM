import { $ } from '@wdio/globals';
import BasePage from '../../core/base.page.js';

class LoginPage extends BasePage {
    constructor() {
        super('/');
    }

    get inputUsername() {
        return $('//input[@data-test="username"]');
    }

    get inputPassword() {
        return $('//input[@data-test="password"]');
    }

    get btnLogin() {
        return $('//input[@data-test="login-button"]');
    }

    async login(user) {
        await this.inputUsername.setValue(user.username);
        await this.inputPassword.setValue(user.password);
        await this.btnLogin.click();
    }
}

export default new LoginPage();
