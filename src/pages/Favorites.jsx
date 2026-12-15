import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import RecipeCard from '../components/RecipeCard';

export default function Favorites() {
  const favorites = useSelector((state) => state.favorites.items);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        My Favorites ❤️
      </h1>

      {favorites.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600">You haven't saved any recipes yet.</p>
          <Link
            to="/"
            className="inline-block mt-4 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
          >
            Browse recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favorites.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}