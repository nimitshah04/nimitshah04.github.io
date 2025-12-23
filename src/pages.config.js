import Assessment from './pages/Assessment';
import Home from './pages/Home';
import Results from './pages/Results';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Assessment": Assessment,
    "Home": Home,
    "Results": Results,
}

export const pagesConfig = {
    mainPage: "Assessment",
    Pages: PAGES,
    Layout: __Layout,
};