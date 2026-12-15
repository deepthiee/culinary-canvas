import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMealById } from '../api/mealApi';

export default function RecipeModal({ mealId, onClose }) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load the recipe for this popup
  useEffect(() => {
    setLoading(true);
    getMealById(mealId)
      .then((res) => setMeal(res.data.meals ? res.data.meals[0] : null))
      .catch(() => setMeal(null))
      .finally(() => setLoading(false));
  }, [mealId]);

  // Close with the Esc key, and stop the page behind from scrolling
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const snippet =
    meal && meal.strInstructions
      ? meal.strInstructions.slice(0, 250) + '...'
      : '';

  return (
    // Dark background. Clicking it closes the popup
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      {/* The white box. Clicking inside it does NOT close the popup */}
      <div
        className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 bg-white/90 rounded-full w-8 h-8 text-xl leading-none hover:bg-gray-200"
          aria-label="Close"
        >
          ×
        </button>

        {loading && <p className="p-6 text-gray-500">Loading...</p>}

        {!loading && !meal && (
          <p className="p-6 text-red-500">Could not load this recipe.</p>
        )}

        {meal && (
          <>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-56 object-cover rounded-t-lg"
            />
            <div className="p-5">
              <h2 className="text-2xl font-bold text-gray-800">{meal.strMeal}</h2>

              <div className="flex gap-2 mt-2">
                {meal.strCategory && (
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                    {meal.strCategory}
                  </span>
                )}
                {meal.strArea && (
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {meal.strArea}
                  </span>
                )}
              </div>

              <p className="mt-4 text-gray-600 text-sm">{snippet}</p>

              <Link
                to={`/recipe/${meal.idMeal}`}
                onClick={onClose}
                className="inline-block mt-5 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
              >
                View full recipe →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}