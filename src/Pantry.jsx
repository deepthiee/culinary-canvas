import { useState } from 'react';
import { Link } from 'react-router-dom';
import { findByIngredients } from '../api/pantryApi';

const QUICK = ['chicken', 'egg', 'rice', 'tomato', 'onion', 'garlic', 'potato', 'cheese'];

export default function Pantry() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const addItem = (name) => {
    const clean = name.trim().toLowerCase();
    if (clean && !items.includes(clean)) setItems([...items, clean]);
    setText('');
  };

  const removeItem = (name) => setItems(items.filter((i) => i !== name));

  const handleSearch = async () => {
    if (items.length === 0) return;
    setLoading(true);
    setError('');
    try {
      const data = await findByIngredients(items);
      setResults(data);
    } catch {
      setError('Something went wrong. Please try again.');
      setResults([]);
    }
    setSearched(true);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-orange-700">What's in my kitchen?</h1>
      <p className="text-gray-600 mt-1">
        Add the ingredients you already have and we will show what you can cook.
      </p>

      {/* Input row */}
      <div className="flex gap-2 mt-5">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem(text)}
          placeholder="Type an ingredient and press Enter"
          className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          onClick={() => addItem(text)}
          className="bg-orange-700 text-white px-5 rounded-lg hover:bg-orange-800"
        >
          Add
        </button>
      </div>

      {/* Quick picks */}
      <div className="flex flex-wrap gap-2 mt-3">
        {QUICK.map((q) => (
          <button
            key={q}
            onClick={() => addItem(q)}
            className="text-sm border border-orange-300 text-orange-800 px-3 py-1 rounded-full hover:bg-orange-50"
          >
            + {q}
          </button>
        ))}
      </div>

      {/* Chosen ingredients */}
      {items.length > 0 && (
        <div className="mt-5">
          <p className="font-semibold mb-2">Your ingredients:</p>
          <div className="flex flex-wrap gap-2">
            {items.map((i) => (
              <span
                key={i}
                className="bg-orange-100 text-orange-900 px-3 py-1 rounded-full text-sm"
              >
                {i}{' '}
                <button onClick={() => removeItem(i)} className="ml-1 font-bold">
                  ×
                </button>
              </span>
            ))}
          </div>
          <button
            onClick={handleSearch}
            className="mt-4 bg-orange-700 text-white px-6 py-2 rounded-lg hover:bg-orange-800"
          >
            Find recipes
          </button>
        </div>
      )}

      {/* Status messages */}
      {loading && <p className="mt-8 text-gray-600">Finding recipes...</p>}
      {error && <p className="mt-8 text-red-600">{error}</p>}
      {searched && !loading && !error && results.length === 0 && (
        <p className="mt-8 text-gray-600">
          No recipes found. Try different or fewer ingredients.
        </p>
      )}

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {results.map((r) => (
          <div key={r.idMeal} className="bg-white rounded-xl shadow overflow-hidden">
            <img src={r.strMealThumb} alt={r.strMeal} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg">{r.strMeal}</h3>
              <p
                className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
                  r.percent >= 60
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                You have {r.have.length} of {r.total} ingredients ({r.percent}%)
              </p>
              {r.missing.length > 0 && (
                <p className="text-sm text-gray-600 mt-3">
                  <span className="font-semibold">Missing:</span> {r.missing.join(', ')}
                </p>
              )}
              <Link
                to={`/recipe/${r.idMeal}`}
                className="inline-block mt-4 text-orange-700 font-semibold hover:underline"
              >
                View recipe →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}