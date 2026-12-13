import {randomUUID} from 'node:crypto';

export function getAdvertisementData(overrides = {}) {
    return {
        title: `Красивый дом ${randomUUID()}`,
        description: 'Красивый домик описание',
        price: 15000,
        photoPath: 'assets/test-photo.png',
        quantity: 5,
        ...overrides
    };
}