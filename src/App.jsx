import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RecipeDetails from './pages/RecipeDetails';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import Favorites from './pages/Favorites';
import Pantry from './pages/Pantry';
import ShoppingList from './pages/ShoppingList';


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route
           path="/recipe/:id"
           element={
             <ProtectedRoute>
                <RecipeDetails />
              </ProtectedRoute>
        }
      />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/shopping-list" element={<ShoppingList />} />
      </Route>
    </Routes>
  );
}