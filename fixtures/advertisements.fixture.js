import {test as base, expect} from './auth.fixture.js';
import {getAdvertisement, deleteAdvertisement} from '../helpers/advertisements.js';

async function waitForAdId(page) {
    const response = await page.waitForResponse(response =>
        response.request().method() === 'POST' &&
        new URL(response.url()).pathname === '/api/v1/advertisement'
    );

    const ad = await response.json();

    return ad.id;
}

export const test = base.extend({
    listenForAd: async ({page, request, sellerAuth}, use) => {
        const idPromise = waitForAdId(page);

        await use(idPromise);

        const id = await idPromise;
        if (!id) {
            throw new Error('Не получен ID созданного объявления');
        }

        const ad = await getAdvertisement(request, id);

        if (!sellerAuth.user.id || ad.user_id !== sellerAuth.user.id) {
            throw new Error('Объявление принадлежит другому пользователю');
        }

        await deleteAdvertisement(request, id, sellerAuth.token);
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
});


export {expect};