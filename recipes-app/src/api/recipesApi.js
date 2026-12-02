const API_URL = "https://dummyjson.com/recipes";

const LIST_PROPERTIES = 'name,image,cuisine,difficulty,rating,cookTimeMinutes';

export const PAGE_SIZE = 12;

async function request(url, notFoundText = 'Не знайдено') {
    let response;
    try {
        response = await fetch(url)
        if (response.status === 404) {
            throw new Error(notFoundText);
        }
    } catch {
        throw new Error('Не вдалося зʼєднатися з сервером. Перевірте інтернет.')
    }

    if (!response.ok) {
        throw new Error(`Сервер повернув помилку ${response.status}`)
    }

    return response.json();
}

export function getRecipes({ q = '',  page = 1 }) {
    const params = new URLSearchParams({
        limit: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
        select: LIST_PROPERTIES,
    })
    if (q) {
        params.set('q', q)
        return request(`${API_URL}/search?${params}`)
    }
    return request(`${API_URL}?${params}`);
}

const DETAIL_FIELDS = 'name,image,cuisine,difficulty,rating,reviewCount,prepTimeMinutes,cookTimeMinutes,servings,caloriesPerServing,ingredients,instructions';


export function getRecipeById(id) {
    return request(
        `${API_URL}/${id}?select=${DETAIL_FIELDS}`,
        `Рецепт з id ${id} не знайдено`,
    )
}
