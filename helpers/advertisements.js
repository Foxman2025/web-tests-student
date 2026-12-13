export async function getAdvertisement(request, id) {
    const response = await request.get('/api/v1/advertisement', {params: {id}});
    if (!response.ok()) {
        throw new Error(`Не удалось получить объявление ${id} ${response.status()})`);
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
