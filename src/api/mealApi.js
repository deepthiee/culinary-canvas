import axios from 'axios';

const api = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1',
});

export const searchMeals = (q) => api.get(`/search.php?s=${q}`);
export const getCategories = () => api.get('/categories.php');
export const filterByCategory = (c) => api.get(`/filter.php?c=${c}`);
export const getMealById = (id) => api.get(`/lookup.php?i=${id}`);