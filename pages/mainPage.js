import {BasePage} from './basePage.js';

export class MainPage extends BasePage {
    constructor(page) {
        super(page);
        this.loginButton = page.locator('[data-marker="login-button-desktop"]');
        this.userMenuButton = page.locator('[data-marker="user-menu-button"]');
        this.profileLink = page.locator('[data-marker="profile-link"]');
        this.createAdButton = page.locator('[data-marker="create-ad-button-desktop"]');
        this.searchInput = page.locator('[data-marker="search-input"]');
        this.favoritesLink = page.locator('[data-marker="favorites-link-guest"]');
    }

    async openLogin() {
        await this.loginButton.click();
    }

    async openProfile() {
        await this.userMenuButton.click();
        await this.profileLink.click();
    }

    async openCreateAd() {
        await this.createAdButton.click();
    }

    async search(title) {
        await this.searchInput.fill(title);
    }

    async openFavorites() {
        await this.favoritesLink.click();
    }
}
