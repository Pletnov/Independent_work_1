import { getRecipes, PAGE_SIZE } from '../../api/recipesApi';

export default async function RecipesLoader({ request }) {
    console.log("REQUEST:", request);

    const url = new URL(request.url);

    console.log("URL:", url.href);
    console.log("SEARCH PARAMS:", url.searchParams);

    const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();

    console.log("Q:", q);
    const recipe = url.searchParams.get('recipe') ?? '';

    const page = Math.max(
        1,
        Number(url.searchParams.get('page') || '1')
    );

    const recipes = await getRecipes();

    const filtered = recipes.filter((r) => {
        const byName = !q || r.name.toLowerCase().includes(q);

        const byCuisine = !q ||
            (r.cuisine || r.cousine || '')
                .toLowerCase()
                .includes(q);

        return byName || byCuisine;
    });

    const total = filtered.length;
    const start = (page - 1) * PAGE_SIZE;

    const paginatedRecipes = filtered.slice(
        start,
        start + PAGE_SIZE
    );

    return {
        recipes: paginatedRecipes,
        q,
        recipe,
        total,
        page
    };
}