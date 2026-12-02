import { lables } from "./../data/labels";
import { Link } from "react-router";


function RecipeList({ data }) {
    return (
        <div className="card">
            {data.map((recipe) => (
                <div className="card" key={recipe.id}>
                    <div className="card-image">
                        <figure className="image is-7by5">
                            <img
                                src={recipe.image}
                                alt={recipe.name}
                            />
                        </figure>
                    </div>
                    <div className="card-content">
                        <div className="media">
                            <div className="media-content">
                                <p className="title is-4">
                                    {recipe.name}
                                </p>
                            </div>
                        </div>
                        <div className="content">
                            <p className="mb-2">
                                Кухня: {recipe.cuisine}
                            </p>
                            <p className="mb-2">
                                Складність: {lables(recipe.difficulty)}
                            </p>
                            <p className="mb-2">
                                Рейтинг: {recipe.rating + "⭐"}
                            </p>
                            <time>
                                {recipe.cookTimeMinutes} minutes
                            </time>
                        </div>
                        <Link to={`/recipes/${recipe.id}`} className="button is-light m-1">
                            Детальніше
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default RecipeList;