import {BasePage} from './basePage.js';

export class FavoritesPage extends BasePage {
    constructor(page) {
        super(page);
        this.title = page.locator('[data-marker="favorites-title"]');
        this.searchInput = page.locator('[data-marker="favorites-search"]');
    }

    async search(text) {
        await this.searchInput.fill(text);
    }

    async clearSearch() {
        await this.searchInput.clear();
    }

    emptyMessage(text) {
        return this.page.getByRole('heading', {name: text, exact: true});
    }
}