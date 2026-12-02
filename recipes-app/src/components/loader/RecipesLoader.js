
import { getRecipes } from '../../api/recipesApi';

export default async function RecipesLoader({ request }) {
    const url = new URL(request.url);
    const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
    const page = Math.max(1, Number(url.searchParams.get('page') || '1'));
    const data = await getRecipes({ q, page });
    
    return {recipes: data.recipes, total: data.total, q, page};
}
