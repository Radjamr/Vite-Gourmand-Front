import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [
    new Route("/", "Accueil", "/Pages/home.html",[]),
    new Route("/menu", "Menu", "/Pages/menu.html",[]),
    new Route("/contact", "Contact", "/Pages/contact.html",[]),
    new Route("/signin", "Connexion", "/Pages/auth/signin.html", ["visiteur"]),
    new Route("/mentions-legales", "Mentions Légales", "/Pages/mentionslegales.html",[]),
    new Route("/cgv", "Conditions Générales de Vente", "/Pages/cgv.html",[]),

];

export const websiteName = "Vite & Gourmand";