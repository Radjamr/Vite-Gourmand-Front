export default class Route {
    constructor(url, title, pathHtml, authorize, pathJS = "") {
      this.url = url;
      this.title = title;
      this.pathHtml = pathHtml;
      this.pathJS = pathJS;
      this.authorize = authorize;
    }
}

/*
[]--> Tout le monde peut y acceder
["visiteur"] --> Réserver aux utilisateur déconnecté
["client"] --> Réserver aux utilisateur avec le rôle Client
["employe"] --> Réserver aux utilisateur avec le rôle Employé
["admin"] --> Réserver aux utilisateur avec le rôle Admin
*/