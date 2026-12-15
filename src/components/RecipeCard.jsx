import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../features/favorites/favoritesSlice';

export default function RecipeCard({ meal, onQuickView }) {
  const dispatch = useDispatch();
  const isFav = useSelector((state) =>
    state.favorites.items.some((m) => m.idMeal === meal.idMeal)
  );

  const handleFavorite = () => {
    dispatch(
      toggleFavorite({
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory || '',
      })
    );
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
      <div className="relative">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={handleFavorite}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-2 right-2 bg-white/90 rounded-full w-9 h-9 text-xl shadow hover:scale-110 transition"
        >
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{meal.strMeal}</h3>
        {meal.strCategory && (
          <p className="text-sm text-gray-500 mt-1">{meal.strCategory}</p>
        )}
        <div className="flex items-center justify-between mt-3">
          <Link
            to={`/recipe/${meal.idMeal}`}
            className="text-orange-600 text-sm font-medium hover:underline"
          >
            View recipe →
          </Link>
          {onQuickView && (
            <button
              onClick={() => onQuickView(meal.idMeal)}
              className="text-sm border border-orange-600 text-orange-600 px-3 py-1 rounded hover:bg-orange-50"
            >
              Quick View
            </button>
          )}
        </div>
      </div>
    </div>
  );
}