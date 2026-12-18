import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Shuffle } from 'lucide-react';

export default function SurpriseButton() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await axios.get('https://www.themealdb.com/api/json/v1/1/random.php');
      const meal = res.data.meals[0];
      navigate(`/recipe/${meal.idMeal}`);
    } catch {
      alert('Could not get a recipe. Please try again.');
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="inline-flex items-center gap-2 bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-800 disabled:opacity-60"
    >
      <Shuffle size={18} />
      {loading ? 'Picking...' : 'Surprise me'}
    </button>
  );
}