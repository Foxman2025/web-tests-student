import {BasePage} from './basePage.js';

export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.header = page.locator('[data-marker="login-header"]');
    }

    heading(text) {
        return this.header.getByRole('heading', {name: text, exact: true});
    }
}