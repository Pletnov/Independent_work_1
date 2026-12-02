import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout/MainLayout";
import AboutPage from "./pages/AboutPage";
import RecipesRage from "./pages/RecipesPage";
import NotFoundPage from "./pages/NotFoundPage";
import RecipePage from "./pages/RecipePage";
import HomePage from "./pages/HomePage";
import RecipesLoader from "./components/loader/RecipesLoader";
import RecipeLoaderById from "./components/loader/RecipeLoaderById";
import { LoadingPage } from "./pages/LoadingPage";
import ErrorPage from "./pages/ErrorPage";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        HydrateFallback: LoadingPage,
        ErrorBoundary: ErrorPage,
        children: [
            {index: true, Component: HomePage, HydrateFallback: LoadingPage, ErrorBoundary: ErrorPage}, 
            {path: '/about', Component: AboutPage, HydrateFallback: LoadingPage, ErrorBoundary: ErrorPage},
            {path: 'recipes', Component: RecipesRage, loader: RecipesLoader, HydrateFallback: LoadingPage, ErrorBoundary: ErrorPage},
            {path: 'recipes/:id', Component: RecipePage, loader: RecipeLoaderById, HydrateFallback: LoadingPage, ErrorBoundary: ErrorPage},
            {path: '*', Component: NotFoundPage, HydrateFallback: LoadingPage, ErrorBoundary: ErrorPage}
        ]
    }
]);