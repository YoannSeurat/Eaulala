# Eaulala 💧

Site e-commerce de vente d'eaux premium, réalisé dans le cadre du cours de programmation web de 2ème année de classe préparatoire à l'**EFREI**.

**Auteurs :** Yoann SEURAT & Axel MONSARRAT

---

## Présentation

Eaulala est une boutique en ligne proposant une sélection d'eaux minérales et gazeuses haut de gamme. Le site offre une expérience d'achat complète : navigation dans le catalogue, consultation des fiches produit, gestion d'un panier d'achat et formulaire de contact.

---

## Fonctionnalités

- **Page d'accueil** : présentation de la marque, histoire de l'entreprise et mise en avant des produits
- **Catalogue produits** : liste de 21 marques d'eau (différents volumes et prix) chargée dynamiquement depuis un fichier JSON
- **Fiche produit** : sélection du volume, affichage du prix au litre, ajout au panier
- **Panier** : accessible depuis toutes les pages, persistant via le `localStorage`
  - Ajout / suppression d'articles
  - Modification des quantités
  - Calcul du total
  - Simulation d'achat
- **Recherche** : filtrage en temps réel des produits par nom ou volume
- **Formulaire de contact** : avec sélection de la raison du contact, informations personnelles et message

---

## Structure du projet

```
Projet-Web/
├── html/
│   ├── index.html            # Page d'accueil
│   ├── products.html         # Catalogue produits
│   ├── products_focus.html   # Fiche produit détaillée
│   └── contact.html          # Formulaire de contact
├── css/
│   ├── style.css             # Styles globaux (header, footer, panier…)
│   ├── index.css             # Styles de la page d'accueil
│   ├── products.css          # Styles du catalogue
│   ├── product_focus.css     # Styles de la fiche produit
│   └── contact.css           # Styles du formulaire de contact
├── js/
│   ├── script.js             # Logique commune (panier, recherche)
│   ├── products.js           # Génération dynamique du catalogue
│   ├── product_focus.js      # Logique de la fiche produit
│   ├── generate.js           # Script utilitaire
│   └── index.js              # Script de la page d'accueil
└── assets/
    ├── data/
    │   └── products.json     # Base de données des produits
    └── img/                  # Images (logo, photos produits, illustrations…)
```

---

## Technologies utilisées

| Technologie | Usage |
|-------------|-------|
| HTML5 | Structure des pages |
| CSS3 | Mise en page et styles |
| JavaScript (Vanilla) | Interactivité, panier, recherche |
| `localStorage` | Persistance du panier côté client |
| `sessionStorage` | Transmission des données produit entre pages |
| JSON | Catalogue de produits |

---

## Lancer le projet

Le site est entièrement statique, aucune installation n'est nécessaire.

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/YoannSeurat/Projet-Web.git
   ```
2. Ouvrir le fichier `html/index.html` dans un navigateur web.

> ⚠️ Pour que le chargement du fichier `products.json` fonctionne correctement (requête `fetch`), il est recommandé d'utiliser un serveur local (par exemple l'extension **Live Server** de VS Code).

---

## Crédits images

- [Watershop.fr](https://watershop.fr)
- [Canva](https://canva.com)
- [ChatGPT](https://chatgpt.com)

---

© 2025 Eaulala — 83 rue Lucien Faure, 33000 Bordeaux. Tous droits réservés.
