import { useState } from 'react'
import { NavLink, Outlet, ScrollRestoration, useNavigation } from 'react-router'
import "./MainLayout.css"

function MainLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navClass = ({isActive}) => isActive ? "navbar-item is-active" : "navbar-item";
    const navigation = useNavigation();
    const isLoading = navigation.state === 'loading';
    return (
        <>
            {isLoading && (
                <progress className='progress is-warning page-progress' max="100" />
            )}
            <nav className="navbar is-warning has-text-weight-semibold" aria-label="Головне меню">
                <div className="container">
                    <div className="navbar-brand">
                        <button
                            className={menuOpen ? 'navbar-burger is-active' : 'navbar-burger'}
                            type="button"
                            aria-label="Меню"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                        </button>
                    </div>
                    <div className={menuOpen ? 'navbar-menu is-active' : 'navbar-menu'}>
                        <div className="navbar-start" onClick={() => setMenuOpen(false)}>
                            <NavLink to="/" end className={navClass}>
                                Головна
                            </NavLink>
                            <NavLink to="/recipes" className={navClass}>
                                Рецепти
                            </NavLink>
                            <NavLink to="/about" className={navClass}>
                                Про проєкт
                            </NavLink>

                        </div>
                    </div>
                </div>
            </nav>
            <main className={`section page-content ${isLoading ? 'is-loading' : ''}`}>
                <div className="container">
                    <Outlet />
                </div>
            </main>

            <footer className="footer py-5">
                <p className="has-text-centered is-size-7">
                    React Router · Vite · Bulma · дані з DummyJson
                </p>
            </footer>
            <ScrollRestoration />
        </>
    )
}

export default MainLayout;