import {test, expect} from '../../fixtures/advertisements.fixture.js';
import {MainPage} from '../../pages/mainPage.js';
import {CreateAdPage} from '../../pages/createAdPage.js';
import {ProfilePage} from '../../pages/profilePage.js';
import {MyAdsPage} from '../../pages/myAdsPage.js';
import {AdDetailsPage} from "../../pages/adDetailsPage.js";
import {getAdvertisementData} from '../../fixtures/advertisementData.js';
import {LoginPage} from '../../pages/loginPage.js';
import {AdCard} from '../../pages/adCard.js';

async function expectFormPreserved(createAdPage, ad, createAdRequests) {
    await expect(createAdPage.titleInput).toHaveValue(ad.title);
    await expect(createAdPage.descriptionInput).toHaveValue(ad.description);
    await expect(createAdPage.priceInput).toHaveValue(String(ad.price));
    await expect(createAdPage.quantityInput).toBeVisible();
    await expect(createAdPage.quantityInput).toHaveValue(String(ad.quantity));
    await expect(createAdPage.photoPreview).toBeVisible();
    expect(createAdRequests, 'Запрос на создание объявления не должен отправляться').toHaveLength(0);
}


test('Создание объявления', async ({authedPage, listenForAd}) => {
    const mainPage = new MainPage(authedPage);
    const createAdPage = new CreateAdPage(authedPage);
    const profilePage = new ProfilePage(authedPage);
    const myAdsPage = new MyAdsPage(authedPage);
    const adDetailsPage = new AdDetailsPage(authedPage);
    const ad = getAdvertisementData();
    const card = new AdCard(authedPage, ad.title);

    await mainPage.openCreateAd();
    await createAdPage.createAd(ad);
    await listenForAd;
    await mainPage.openProfile();
    await profilePage.openMyAds();
    const profileTitle = await myAdsPage.advertisementTitle(ad.title).innerText();
    await mainPage.open();
    await mainPage.search(ad.title);
    await expect(AdCard.all(authedPage)).toHaveCount(1);
    const catalogTitle = await card.title.innerText();
    await card.open();

    expect(profileTitle, 'Название объявления в профиле').toBe(ad.title);
    expect(catalogTitle, 'Название объявления в каталоге').toBe(ad.title);
    await expect(adDetailsPage.title).toHaveText(ad.title);
    await expect(adDetailsPage.description).toHaveText(ad.description);
    await expect(adDetailsPage.price).toHaveText(`${ad.price.toLocaleString('ru-RU')} ₽`);
    await expect(adDetailsPage.quantity).toHaveText(`В наличии ${ad.quantity} шт.`);
    await expect(adDetailsPage.photo(ad.title)).toBeVisible();
});


test('Попытка создания объявления с пустой формой', async ({authedPage}) => {
    const mainPage = new MainPage(authedPage);
    const createAdPage = new CreateAdPage(authedPage);

    await mainPage.openCreateAd();
    await createAdPage.submit();

    await expect(createAdPage.form).toBeVisible();
    await expect(createAdPage.titleError).toBeVisible();
    await expect(createAdPage.titleError).toHaveText('Введите название объявления');
    await expect(createAdPage.descriptionError).toBeVisible();
    await expect(createAdPage.descriptionError).toHaveText('Добавьте описание');
    await expect(createAdPage.photoError).toBeVisible();
    await expect(createAdPage.photoError).toHaveText('Загрузите хотя бы одну фотографию');
});

test('Превышение максимальной цены объявления', async ({authedPage, createAdRequests}) => {
    const mainPage = new MainPage(authedPage);
    const createAdPage = new CreateAdPage(authedPage);
    const ad = getAdvertisementData({price: 1000001});

    await mainPage.openCreateAd();
    await createAdPage.createAd(ad);

    await expect(createAdPage.form).toBeVisible();
    await expect(createAdPage.priceError).toBeVisible();
    await expect(createAdPage.priceError).toHaveText('Цена не должна превышать 1 000 000 ₽');
    await expectFormPreserved(createAdPage, ad, createAdRequests);
});

test('Превышение максимального количества товара', async ({authedPage, createAdRequests}) => {
    const mainPage = new MainPage(authedPage);
    const createAdPage = new CreateAdPage(authedPage);
    const ad = getAdvertisementData({quantity: 101});

    await mainPage.openCreateAd();
    await createAdPage.createAd(ad);

    await expect(createAdPage.form).toBeVisible();
    await expect(createAdPage.quantityError).toBeVisible();
    await expect(createAdPage.quantityError).toHaveText('Количество не должно превышать 100');
    await expectFormPreserved(createAdPage, ad, createAdRequests);
});


test('Попытка открытия формы создания объявления гостем', async ({page}) => {
    const createAdPage = new CreateAdPage(page);
    const loginPage = new LoginPage(page);

    await createAdPage.open('/advertisements/create');

    await expect(page).toHaveURL('/auth/login');
    await expect(loginPage.header).toBeVisible();
    await expect(loginPage.heading('Вход в аккаунт')).toBeVisible();
});