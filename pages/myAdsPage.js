import {BasePage} from './basePage.js';

export class MyAdsPage extends BasePage {
    constructor(page) {
        super(page);
        this.adTitles = page.locator('[data-marker="my-ad-card-title"]');
    }

    advertisementTitle(title) {
        return this.adTitles.filter({hasText: title});
    }
}
