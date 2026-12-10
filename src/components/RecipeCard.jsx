import { Link } from 'react-router-dom';

export default function RecipeCard({ meal }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{meal.strMeal}</h3>
        {meal.strCategory && (
          <p className="text-sm text-gray-500 mt-1">{meal.strCategory}</p>
        )}
        <Link
          to={`/recipe/${meal.idMeal}`}
          className="inline-block mt-3 text-orange-600 text-sm font-medium hover:underline"
        >
          View recipe →
        </Link>
      </div>
    </div>
  );
}