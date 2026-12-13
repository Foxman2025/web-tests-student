import {test, expect} from '../../fixtures/advertisements.fixture.js';
import {MainPage} from '../../pages/mainPage.js';
import {FavoritesPage} from '../../pages/favoritesPage.js';
import {AdCard} from '../../pages/adCard.js';

async function expectAdCard(card, ad) {
    await expect(card.root).toBeVisible();
    await expect(card.title).toHaveText(ad.title);
    await expect(card.link).toHaveAttribute('href', `/advertisements/${ad.id}`);
}

test('Открытие пустого избранного гостем', async ({page}) => {
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);

    await mainPage.open();
    await mainPage.openFavorites();

    await expect(favoritesPage.title).toBeVisible();
    await expect(favoritesPage.title).toHaveText('Избранное');
    await expect(favoritesPage.emptyMessage('В избранном пока пусто')).toBeVisible();
    await expect(AdCard.all(page)).toHaveCount(0);
});

test('Добавление объявления в избранное гостем', async ({page, createAd}) => {
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    const ad = await createAd();
    const card = new AdCard(page, ad.title);

    await mainPage.open();
    await mainPage.search(ad.title);
    await card.toggleFavorite();

    await expect(card.favoriteButton).toHaveAttribute('aria-pressed', 'true');
    await mainPage.openFavorites();
    await expect(favoritesPage.title).toBeVisible();
    await expectAdCard(card, ad);
});


test('Сохранение объявления в избранном после обновления страницы', async ({page, createAd}) => {
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    const ad = await createAd();
    const card = new AdCard(page, ad.title);

    await mainPage.open();
    await mainPage.search(ad.title);
    await card.toggleFavorite();
    await mainPage.openFavorites();
    await favoritesPage.title.waitFor();
    await card.root.waitFor();
    await favoritesPage.reload();

    await expect(favoritesPage.title).toBeVisible();
    await expectAdCard(card, ad);
    await expect(card.favoriteButton).toHaveAttribute('aria-pressed', 'true');
});

test('Удаление объявления из избранного гостем', async ({page, createAd}) => {
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    const ad = await createAd();
    const card = new AdCard(page, ad.title);

    await mainPage.open();
    await mainPage.search(ad.title);
    await card.toggleFavorite();
    await mainPage.openFavorites();
    await favoritesPage.title.waitFor();
    await card.toggleFavorite();

    await expect(AdCard.all(page)).toHaveCount(0);
    await expect(favoritesPage.emptyMessage('В избранном пока пусто')).toBeVisible();
    await mainPage.open();
    await mainPage.search(ad.title);
    await expectAdCard(card, ad);
    await expect(card.favoriteButton).toHaveAttribute('aria-pressed', 'false');
});

test('Поиск несуществующего объявления в избранном', async ({page, createAd}) => {
    const mainPage = new MainPage(page);
    const favoritesPage = new FavoritesPage(page);
    const firstAd = await createAd();
    const secondAd = await createAd();
    const firstCard = new AdCard(page, firstAd.title);
    const secondCard = new AdCard(page, secondAd.title);

    await mainPage.open();
    await mainPage.search(firstAd.title);
    await firstCard.toggleFavorite();
    await mainPage.search(secondAd.title);
    await secondCard.toggleFavorite();
    await mainPage.openFavorites();
    await favoritesPage.title.waitFor();
    await firstCard.root.waitFor();
    await secondCard.root.waitFor();
    await favoritesPage.search('РандомноеОбъявление');

    await expect(AdCard.all(page)).toHaveCount(0);
    await expect(favoritesPage.emptyMessage('В избранном пока пусто')).toBeVisible();
    await favoritesPage.clearSearch();
    await expect(AdCard.all(page)).toHaveCount(2);
    await expectAdCard(firstCard, firstAd);
    await expectAdCard(secondCard, secondAd);
    await expect(firstCard.favoriteButton).toHaveAttribute('aria-pressed', 'true');
    await expect(secondCard.favoriteButton).toHaveAttribute('aria-pressed', 'true');
});