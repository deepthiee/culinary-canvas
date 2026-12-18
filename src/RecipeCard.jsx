import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import { toggleFavorite } from '../features/favorites/favoritesSlice';

export default function RecipeCard({ meal, onQuickView }) {
  const dispatch = useDispatch();
  const isFav = useSelector((s) =>
    s.favorites.items.some((f) => f.idMeal === meal.idMeal)
  );

  const handleHeart = () => {
    dispatch(
      toggleFavorite({
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
        strCategory: meal.strCategory,
      })
    );
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      {/* Image box: same size for every card */}
      <div className="relative h-48 w-full">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="h-full w-full object-cover"
        />
        <button
          onClick={handleHeart}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center rounded-full bg-white shadow hover:scale-110 transition"
        >
          <Heart
            size={20}
            className={isFav ? 'fill-orange-600 text-orange-600' : 'text-gray-500'}
          />
        </button>
      </div>

      {/* Text and buttons */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-lg leading-snug">{meal.strMeal}</h3>
        {meal.strCategory && (
          <p className="text-sm text-gray-500 mt-1">{meal.strCategory}</p>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between">
          <Link
            to={`/recipe/${meal.idMeal}`}
            className="text-orange-700 font-semibold hover:underline"
          >
            View recipe →
          </Link>
          {onQuickView && (
            <button
              onClick={() => onQuickView(meal.idMeal)}
              className="border border-orange-700 text-orange-700 px-3 py-1 rounded-lg text-sm hover:bg-orange-50"
            >
              Quick View
            </button>
          )}
        </div>
      </div>
    </div>
  );
}