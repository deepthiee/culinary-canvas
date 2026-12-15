import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const favCount = useSelector((state) => state.favorites.items.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    isActive ? 'text-orange-600 font-semibold' : 'text-gray-700 hover:text-orange-600';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow relative">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-orange-600">
          🍳 CulinaryCanvas
        </Link>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <div
          className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-4 md:items-center absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent p-4 md:p-0 shadow md:shadow-none z-10`}
        >
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/favorites" className={linkClass} onClick={() => setOpen(false)}>
            Favorites
            {favCount > 0 && (
              <span className="ml-1 bg-orange-600 text-white text-xs px-2 py-0.5 rounded-full">
                {favCount}
              </span>
            )}
          </NavLink>

          {user ? (
            <>
              <span className="text-gray-500">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-orange-600 text-white px-4 py-1 rounded hover:bg-orange-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>
                Login
              </NavLink>
              <Link
                to="/register"
                className="bg-orange-600 text-white px-4 py-1 rounded hover:bg-orange-700"
                onClick={() => setOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}