export class AdCard {
    constructor(page, title) {
        this.root = AdCard.all(page).filter({hasText: title});
        this.title = this.root.locator('[data-marker="ad-card-title"]');
        this.link = this.root.getByRole('link');
        this.favoriteButton = this.root.locator('[data-marker="favorite-button"]');
    }

    static all(page) {
        return page.locator('[data-marker="advertisement-card"]');
    }

    async open() {
        await this.title.click();
    }

    async toggleFavorite() {
        await this.favoriteButton.click();
    }
}