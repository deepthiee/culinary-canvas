import { useEffect, useState } from 'react';
import { searchMeals, getCategories, filterByCategory } from '../api/mealApi';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import RecipeModal from '../components/RecipeModal';
import SurpriseButton from '../components/SurpriseButton';

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  // Load the category buttons once
  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => {});
  }, []);

  // Load recipes whenever the search text or category changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    const timer = setTimeout(() => {
      let request;
      if (query.trim()) request = searchMeals(query.trim());
      else if (category) request = filterByCategory(category);
      else request = searchMeals('chicken');

      request
        .then((res) => {
          if (!cancelled) setMeals(res.data.meals || []);
        })
        .catch(() => {
          if (!cancelled) setError('Could not load recipes. Please try again.');
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, category]);

  const handleSearch = (text) => {
    setQuery(text);
    if (text) setCategory('');
  };

  const handleCategory = (c) => {
    setCategory(c);
    setQuery('');
  };

  const title = query
    ? `Results for "${query}"`
    : category
    ? `${category} recipes`
    : 'Trending recipes';

  return (
    <div className="space-y-6">
      <div className="mb-4"><SurpriseButton /></div>
      <SearchBar value={query} onChange={handleSearch} />
      <CategoryFilter
        categories={categories}
        selected={category}
        onSelect={handleCategory}
      />

      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>

      {loading && <p className="text-gray-500">Loading recipes...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && meals.length === 0 && (
        <p className="text-gray-500">No recipes found. Try another search.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {meals.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            onQuickView={setSelectedId}
          />
        ))}
      </div>

      {selectedId && (
        <RecipeModal mealId={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}