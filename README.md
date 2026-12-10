# 🍳 CulinaryCanvas – Recipe Discovery App

CulinaryCanvas is a responsive, frontend-only web application where users can discover recipes, search by name, filter by category, and view full cooking details. It is built with React and uses the public TheMealDB API.

## Features

- Mock user registration and login with form validation
- Login state saved in the browser (LocalStorage)
- Live recipe search with debounce
- Category filters (Beef, Chicken, Dessert, Vegan, etc.)
- Responsive recipe card grid (1 to 4 columns)
- Dynamic recipe details page (`/recipe/:id`)
- Ingredients table and step-by-step instructions
- Loading, error and "no results" states
- Responsive Navbar with mobile menu

### In progress
- Quick-view recipe modal
- Add to Favorites with Redux Toolkit
- Favorites page saved in LocalStorage

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React.js (Vite) |
| Styling | Tailwind CSS |
| State Management | Redux Toolkit |
| Routing | React Router DOM |
| API | Axios + TheMealDB |
| Storage | LocalStorage |
| Version Control | Git & GitHub |

## Project Structure

```
src/
├── api/           # API calls (mealApi.js)
├── app/           # Redux store
├── components/    # Navbar, Footer, Layout, RecipeCard, SearchBar, CategoryFilter
├── features/      # Redux slices (auth)
├── pages/         # Home, Login, Register, RecipeDetails, NotFound
├── App.jsx        # Routes
└── main.jsx       # App entry point
```

## How to Run Locally

1. Clone the repository
   ```bash
   git clone https://github.com/deepthiee/culinary-canvas.git
   ```
2. Go into the project folder
   ```bash
   cd culinary-canvas
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Start the app
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser

## API

Recipe data is provided by [TheMealDB](https://www.themealdb.com/api.php) (free public API).

## Note

Registration and login are mock features. User data is stored only in the browser's LocalStorage, and no backend is used.

## Author

**Deepthi**
