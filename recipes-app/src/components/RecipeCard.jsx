import { useLoaderData } from "react-router";
import { useParams, useNavigate } from "react-router";
import { lables } from "../data/labels";

function RecipeCard() {
    const recipe = useLoaderData();
    const navigator = useNavigate();
    return (
        <div className="container">
            <div className="card">
                <div className="card-image">
                    <figure className="image is-7by5">
                        <img
                            src={recipe.image}
                            alt={recipe.name}
                            style={{
                                width: "100%",
                                height: "350px",
                                objectFit: "cover"
                            }}
                        />
                    </figure>
                </div>
                <div className="card-content">
                    <h1 className="title is-3">
                        {recipe.name}
                    </h1>
                    <div className="content">
                        <p><strong>Кухня:</strong> {recipe.cuisine}</p>
                        <p><strong>Складність:</strong> {lables(recipe.difficulty)}</p>
                        <p><strong>Рейтинг:</strong> {recipe.rating} ⭐</p>
                        <p><strong>Відгуки:</strong> {recipe.reviewCount}</p>
                        <p><strong>Кількість порцій:</strong> {recipe.servings}</p>
                        <p><strong>Калорійність:</strong> {recipe.caloriesPerServing} ккал</p>
                        <p><strong>Час підготовки:</strong> {recipe.prepTimeMinutes} хв.</p>
                        <p><strong>Час приготування:</strong> {recipe.cookTimeMinutes} хв.</p>
                    </div>
                    <hr />
                    <h2 className="title is-4">Інгредієнти</h2>
                    <div className="content">
                        <ul>
                            {recipe.ingredients?.map((ingredient, index) => (
                                <li key={index}>{ingredient}</li>
                            ))}
                        </ul>
                    </div>
                    <hr />
                    <h2 className="title is-4">Приготування</h2>
                    <div className="content">
                        <ol>
                            {recipe.instructions?.map((step, index) => (
                                <li key={index} className="mb-3">
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </div>
                    <button
                        className="button is-light mt-4"
                        onClick={() => navigator(-1)}
                    >
                        ← Назад
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RecipeCard;