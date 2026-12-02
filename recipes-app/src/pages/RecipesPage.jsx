import { useLoaderData, useSearchParams } from "react-router";
import RecipeList from "../components/RecipeList";
import { PAGE_SIZE } from '../api/recipesApi'
import Search from "../components/Search";
import Pagination from "../components/Paginator";

function RecipesRage() {
    const { recipes, q, total, page } = useLoaderData();
    const [searchParams, setSearchParams] = useSearchParams();

    function handleSearch(text) {
        setSearchParams(text ? { q: text } : {})
    }

    function handlePageChange(newPage) {
        const params = {}
        if (q) params.q = q
        if (newPage > 1) params.page = newPage
        setSearchParams(params)
    }

    const totalPages = Math.ceil(total / PAGE_SIZE);

    return (
        <>
            <h1 className="title">Рецепти</h1>

            <Search key={q} initialValue={q} onSearch={handleSearch} />

            {(!recipes || recipes.length === 0) ? (
                <div className="notification is-warning is-light">Ніяких рецептів не знайдено.</div>
            ) : (
                <RecipeList data={recipes} />
            )}
            <Pagination page={page || 1} totalPages={totalPages} onChange={handlePageChange} />
        </>

    )
}

export default RecipesRage;