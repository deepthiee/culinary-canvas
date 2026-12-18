import axios from 'axios';

const BASE = 'https://www.themealdb.com/api/json/v1/1';

// Takes a list like ['chicken', 'rice'] and returns recipes with match info
export async function findByIngredients(userIngredients) {
  // 1. Ask the API for recipes for EACH ingredient (all at the same time)
  const responses = await Promise.all(
    userIngredients.map((item) =>
      axios.get(`${BASE}/filter.php`, {
        params: { i: item.replace(/\s+/g, '_') },
      })
    )
  );

  // 2. Count how many of your ingredients each recipe appears for
  const counts = {};
  responses.forEach((res) => {
    (res.data.meals || []).forEach((meal) => {
      counts[meal.idMeal] = (counts[meal.idMeal] || 0) + 1;
    });
  });

  // 3. Keep the 12 recipes that appeared most often
  const topIds = Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, 12);

  // 4. Load full details for those recipes
  const details = await Promise.all(
    topIds.map((id) => axios.get(`${BASE}/lookup.php`, { params: { i: id } }))
  );

  // 5. For each recipe, work out which ingredients you have and which are missing
  const results = details.map((res) => {
    const meal = res.data.meals[0];

    const ingredients = [];
    for (let n = 1; n <= 20; n++) {
      const name = meal[`strIngredient${n}`];
      if (name && name.trim()) ingredients.push(name.trim().toLowerCase());
    }

    const have = ingredients.filter((ing) =>
      userIngredients.some((u) => ing.includes(u) || u.includes(ing))
    );
    const missing = ingredients.filter((ing) => !have.includes(ing));

    return {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      have,
      missing,
      total: ingredients.length,
      percent: Math.round((have.length / ingredients.length) * 100),
    };
  });

  // 6. Best match first
  return results.sort((a, b) => b.percent - a.percent);
}