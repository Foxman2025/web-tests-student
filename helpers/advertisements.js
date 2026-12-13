import {createReadStream} from 'node:fs';

export async function getAdvertisement(request, id) {
    const response = await request.get('/api/v1/advertisement', {params: {id}});
    if (!response.ok()) {
        throw new Error(`Не удалось получить объявление ${id} ${response.status()}`);
    }
    return response.json();
}

export async function deleteAdvertisement(request, id, token) {
    const response = await request.delete('/api/v1/advertisement', {
        params: {id},
        headers: {Authorization: `Bearer ${token}`},
    });
    if (response.status() !== 204) {
        throw new Error(`Удаление объявления ${id}, получен ${response.status()}`);
    }
}

export async function createAdvertisement(request, ad, token) {
    const response = await request.post('/api/v1/advertisement', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        multipart: {
            title: ad.title,
            description: ad.description,
            price: String(ad.price),
            quantity: String(ad.quantity),
            photos: createReadStream(ad.photoPath)
        }
    });
    if (response.status() !== 201) {
        throw new Error(`Ошибка создания объявления: ${response.status()}`);
    }

    return await response.json();
}