import { Link } from 'react-router'
function HomePage() {
    return (
        <>
            <section className="hero is-danger mb-5">
                <div className="hero-body">
                    <p className="title">Каталог Рецептів</p>
                    <Link to="/recipes" className="button is-light">
                        Переглянути рецепти →
                    </Link>
                </div>
            </section>
            <div className="columns">
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/recipe</code></p>
                        <p>Список рецептів з пошуком і сторінками.</p>
                    </div>
                </div>
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/recipes/:id</code></p>
                        <p>Сторінка одного рецепта. <code>id</code> береться з адреси.</p>
                    </div>
                </div>
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/about</code></p>
                        <p>Про сторінку та веб додаток</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage;