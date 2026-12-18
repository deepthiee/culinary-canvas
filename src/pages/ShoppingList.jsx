import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Printer } from 'lucide-react';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

function loadChecked() {
  try {
    return JSON.parse(localStorage.getItem('shoppingChecked')) || [];
  } catch {
    return [];
  }
}

export default function ShoppingList() {
  const favorites = useSelector((s) => s.favorites.items);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checked, setChecked] = useState(loadChecked);

  // Build the combined ingredient list from all favorites
  useEffect(() => {
    let cancelled = false;

    async function build() {
      setLoading(true);
      const responses = await Promise.all(
        favorites.map((f) =>
          axios.get(`${BASE}/lookup.php`, { params: { i: f.idMeal } }).catch(() => null)
        )
      );

      const map = {};
      responses.forEach((res) => {
        const meal = res?.data?.meals?.[0];
        if (!meal) return;
        for (let n = 1; n <= 20; n++) {
          const name = (meal[`strIngredient${n}`] || '').trim().toLowerCase();
          const measure = (meal[`strMeasure${n}`] || '').trim();
          if (!name) continue;
          if (!map[name]) map[name] = { name, measures: [], recipes: [] };
          if (measure) map[name].measures.push(measure);
          map[name].recipes.push(meal.strMeal);
        }
      });

      if (!cancelled) {
        setList(Object.values(map).sort((a, b) => a.name.localeCompare(b.name)));
        setLoading(false);
      }
    }

    build();
    return () => {
      cancelled = true;
    };
  }, [favorites]);

  const toggle = (name) => {
    const next = checked.includes(name)
      ? checked.filter((c) => c !== name)
      : [...checked, name];
    setChecked(next);
    try {
      localStorage.setItem('shoppingChecked', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const clearTicks = () => {
    setChecked([]);
    try {
      localStorage.removeItem('shoppingChecked');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-orange-700">Shopping list</h1>
      <p className="text-gray-600 mt-1">
        All the ingredients for your {favorites.length} favorite recipe
        {favorites.length === 1 ? '' : 's'}, combined in one list.
      </p>

      {favorites.length === 0 ? (
        <div className="mt-8 text-center bg-orange-50 rounded-xl p-8">
          <p className="text-gray-700">No favorites yet, so there is nothing to shop for.</p>
          <Link to="/" className="inline-block mt-3 text-orange-700 font-semibold hover:underline">
            Find recipes to save →
          </Link>
        </div>
      ) : loading ? (
        <p className="mt-8 text-gray-600">Building your list...</p>
      ) : (
        <>
          <div className="flex gap-2 mt-5 print:hidden">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-orange-700 text-white px-4 py-2 rounded-lg hover:bg-orange-800"
            >
              <Printer size={18} />
              Print list
            </button>
            <button
              onClick={clearTicks}
              className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50"
            >
              Clear ticks
            </button>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            {checked.filter((c) => list.some((i) => i.name === c)).length} of {list.length} items
            ticked
          </p>

          <ul className="mt-3 bg-white rounded-xl shadow divide-y">
            {list.map((item) => {
              const done = checked.includes(item.name);
              return (
                <li key={item.name} className="flex items-start gap-3 p-4">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggle(item.name)}
                    className="mt-1 h-5 w-5 accent-orange-700"
                  />
                  <div className={done ? 'line-through text-gray-400' : ''}>
                    <p className="font-semibold capitalize">{item.name}</p>
                    <p className="text-sm">
                      {item.measures.length > 0 ? item.measures.join(' + ') : 'as needed'}
                    </p>
                    <p className="text-xs text-gray-500">
                      For: {[...new Set(item.recipes)].join(', ')}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}