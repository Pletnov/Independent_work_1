function AboutPage() {
    return (
        <>
            <section className="hero is-danger mb-5">
                <div className="hero-body">
                    <p className="title has-text-centered">Про проєкт</p>
                </div>
            </section>
            <div className="columns">
                <div className="column">
                    <div className="box">
                        <p className="heading title is-5"><code>Vite</code></p>
                        <p>Створений за допомогою Vite.</p>
                    </div>
                </div>
                <div className="column">
                    <div className="box">
                        <p className="heading title is-5"><code>Навіщо потрібен?</code></p>
                        <p>Веб додаток створений для показу рецептів</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutPage;