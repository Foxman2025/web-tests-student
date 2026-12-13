import {BasePage} from './basePage.js';

export class AdDetailsPage extends BasePage {
    constructor(page) {
        super(page);

        this.card = page.locator('[data-marker="ad-detail-page"]');
        this.title = this.card.locator('[data-marker="ad-title"]');
        this.description = this.card.locator('[data-marker="ad-description"]');
        this.price = this.card.locator('[data-marker="ad-price"]');
        this.quantity = this.card.locator('[data-marker="ad-quantity"]');
    }

    photo(title) {
        return this.card.getByRole('img', {name: `${title} - фото 1`, exact: true});
    }
}