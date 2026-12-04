import { $ } from '@wdio/globals';
import BasePage from '../../core/base.page.js';

class LoginPage extends BasePage {
    constructor() {
        super('/');
    }

    get inputUsername() {
        return $('//input[@placeholder="Username"]');
    }

    get inputPassword() {
        return $('//input[@placeholder="Password"]');
    }

    get btnLogin() {
        return $('//input[@value="Login"]');
    }

    async login(user) {
        await this.inputUsername.setValue(user.username);
        await this.inputPassword.setValue(user.password);
        await this.btnLogin.click();
    }
}

export default new LoginPage();
