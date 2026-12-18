# CulinaryCanvas - Recipe Discovery App

> Cook what you have. Discover what you love.

**Live demo:** https://deepthiee.github.io/culinary-canvas/

CulinaryCanvas is a responsive, frontend-only web app for discovering recipes. It is built with React and a free public food API (TheMealDB), and it runs entirely in the browser.

## Problem Statement

Home cooks often struggle to decide what to cook. Recipes are scattered across many websites, hard to search, and full of ads. There is also no simple way to save the dishes you like or plan what to buy.

CulinaryCanvas solves this in one clean app. You can search recipes, filter by category, find recipes from the ingredients you already have, save favorites, and turn them into a shopping list.

## Features

**Core features**
- Mock user registration and login with form validation
- Live search with a 400 ms debounce, and category filters (Vegan, Dessert, Beef and more)
- Responsive recipe card grid (1 to 4 columns)
- Recipe details page (`/recipe/:id`) with an ingredients table and step-by-step instructions
- Quick View popup that closes with the close button, the background or the Esc key
- Favorites with a count badge in the navbar, saved in LocalStorage so they stay after a refresh

**Innovation**
- **What's in my kitchen?** Enter the ingredients you have, and the app ranks recipes by match percentage. Each card shows how many ingredients you have and which ones are missing.
- **Shopping List** combines the ingredients of all favorite recipes into one checklist, merges duplicates, remembers ticked items and can be printed.
- **Surprise me** opens a random recipe in one click.
- **Members-only full recipes:** guests can browse and use Quick View, but the full recipe needs a free account. After login the user returns to the recipe they chose.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React.js (Vite) |
| Styling | Tailwind CSS |
| State management | Redux Toolkit |
| Routing | React Router DOM |
| API | Axios with TheMealDB |
| Storage | LocalStorage |
| Icons | Lucide React |
| Version control | Git and GitHub |
| Deployment | GitHub Actions and GitHub Pages |

## Component Architecture

![Component architecture](docs/architecture.png)

The app has five layers:
1. **Entry:** `main.jsx` and `App.jsx` set up the router and the Redux store.
2. **Pages:** Home, Recipe Details, Favorites, My Kitchen, Shopping List, Login, Register, Not Found.
3. **Reusable components:** Navbar, Footer, Layout, Recipe Card, Recipe Modal, Search Bar, Category Filter, Surprise Button, Protected Route.
4. **State and services:** Redux store with `auth` and `favorites` slices, and the Axios API files.
5. **Storage and external:** LocalStorage and the TheMealDB API.

## Project Structure

```
culinary-canvas/
├── .github/workflows/deploy.yml   # builds and deploys to GitHub Pages
├── public/
├── src/
│   ├── api/
│   │   ├── mealApi.js             # search, categories, recipe by id
│   │   └── pantryApi.js           # ingredient matching
│   ├── app/
│   │   └── store.js               # Redux store + LocalStorage sync
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeModal.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── SurpriseButton.jsx
│   │   └── ProtectedRoute.jsx
│   ├── features/
│   │   ├── auth/authSlice.js
│   │   └── favorites/favoritesSlice.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── RecipeDetails.jsx
│   │   ├── Favorites.jsx
│   │   ├── Pantry.jsx             # What's in my kitchen?
│   │   ├── ShoppingList.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## How It Works

- **Live search:** the app waits 400 ms after typing stops before calling the API, so it does not send a request for every key press.
- **My Kitchen:** the free API filters by one ingredient only. The app requests each ingredient separately, counts how often each recipe appears, loads details for the best matches, and compares their ingredient lists with the user's list.
- **State:** Redux Toolkit manages the logged-in user and the favorites. The store saves favorites to LocalStorage on every change and reads them back at startup.
- **Routing:** `HashRouter` is used so pages do not break on refresh when hosted on GitHub Pages.

## Screenshots

| Home | Recipe details |
|---|---|
| ![Home](docs/home.png) | ![Details](docs/details.png) |

| Quick View | Favorites |
|---|---|
| ![Quick View](docs/quickview.png) | ![Favorites](docs/favorites.png) |

| My Kitchen | Shopping List |
|---|---|
| ![My Kitchen](docs/pantry.png) | ![Shopping List](docs/shopping.png) |

## Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/deepthiee/culinary-canvas.git
cd culinary-canvas

# 2. Install packages
npm install

# 3. Start the dev server
npm run dev
```

Open the address shown in the terminal, usually `http://localhost:5173/culinary-canvas/`.

## Notes

- Login is a **mock** login for learning. Users are stored in the browser's LocalStorage. A real app would use a backend with encrypted passwords and tokens.
- Recipe data comes from the free [TheMealDB](https://www.themealdb.com/api.php) API.

## Future Scope

- Real backend login with JWT
- Weekly meal planner
- Ratings and reviews
- Dark mode

## Author

**Deepthi**
GitHub: [@deepthiee](https://github.com/deepthiee)
