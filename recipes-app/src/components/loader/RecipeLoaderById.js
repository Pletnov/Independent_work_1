import { getRecipeById } from '../../api/recipesApi';

export default function RecipeLoaderById({ params }) {
    const recipe = getRecipeById(params.id);
    if (!recipe) {
        throw new Error('Рецепт не знайдено');
    }
    return recipe;
}