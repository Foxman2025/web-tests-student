import {test as base, expect} from './auth.fixture.js';
import {createAdvertisement, getAdvertisement, deleteAdvertisement} from '../helpers/advertisements.js';
import {getAdvertisementData} from './advertisementData.js';

async function waitForAdId(page) {
    const response = await page.waitForResponse(response =>
        response.request().method() === 'POST' &&
        new URL(response.url()).pathname === '/api/v1/advertisement'
    );

    const ad = await response.json();

    return ad.id;
}

async function deleteOwnAdvertisement(request, id, sellerAuth) {
    const ad = await getAdvertisement(request, id);

    if (!sellerAuth.user.id || ad.user_id !== sellerAuth.user.id) {
        throw new Error('Объявление принадлежит другому пользователю');
    }

    await deleteAdvertisement(request, id, sellerAuth.token);
}

export const test = base.extend({
    listenForAd: async ({page, request, sellerAuth}, use) => {
        const idPromise = waitForAdId(page);

        await use(idPromise);

        const id = await idPromise;
        if (!id) {
            throw new Error('Не получен ID созданного объявления');
        }

        await deleteOwnAdvertisement(request, id, sellerAuth);
    },
    createAdRequests: async ({page}, use) => {
        const requests = [];

        function trackRequest(request) {
            if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/v1/advertisement') {
                requests.push(request.url());
            }
        }

        page.on('request', trackRequest);
        await use(requests);
        page.off('request', trackRequest);
    },
    createAd: async ({request, sellerAuth}, use) => {
        const ids = [];

        async function create() {
            const data = getAdvertisementData();
            const ad = await createAdvertisement(request, data, sellerAuth.token);
            ids.push(ad.id);
            return ad;
        }

        await use(create);

        for (const id of ids) {
            await deleteOwnAdvertisement(request, id, sellerAuth);
        }
    },
});


export {expect};