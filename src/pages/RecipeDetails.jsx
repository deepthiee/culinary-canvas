import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMealById } from '../api/mealApi';

export default function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getMealById(id)
      .then((res) => {
        const m = res.data.meals ? res.data.meals[0] : null;
        if (m) setMeal(m);
        else setError('Recipe not found.');
      })
      .catch(() => setError('Could not load this recipe.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-gray-500">Loading recipe...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const ingredients = Array.from({ length: 20 }, (_, i) => ({
    name: meal[`strIngredient${i + 1}`],
    measure: meal[`strMeasure${i + 1}`],
  })).filter((x) => x.name && x.name.trim());

  const steps = (meal.strInstructions || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="text-orange-600 hover:underline">← Back to recipes</Link>

      <div className="mt-4 bg-white rounded-lg shadow overflow-hidden">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-72 object-cover"
        />

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800">{meal.strMeal}</h1>

          <div className="flex flex-wrap gap-2 mt-3">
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

          <h2 className="text-xl font-semibold mt-8 mb-3">Ingredients</h2>
          <table className="w-full text-left border">
            <thead className="bg-orange-50">
              <tr>
                <th className="p-2 border">Ingredient</th>
                <th className="p-2 border">Amount</th>
              </tr>
            </thead>
            <tbody>
              {ingredients.map((ing, i) => (
                <tr key={i}>
                  <td className="p-2 border">{ing.name}</td>
                  <td className="p-2 border">{ing.measure}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="text-xl font-semibold mt-8 mb-3">Instructions</h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            {steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>

          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-6 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              ▶ Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
}