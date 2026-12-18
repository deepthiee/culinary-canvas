import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ChefHat, Menu, X } from 'lucide-react';
import * as authActions from '../features/auth/authSlice';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((s) => s.auth.user ?? s.auth.currentUser ?? null);
  const favCount = useSelector((s) => s.favorites.items.length);

  const handleLogout = () => {
    if (authActions.logout) dispatch(authActions.logout());
    setOpen(false);
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg font-medium transition ${
      isActive ? 'bg-orange-100 text-orange-800' : 'text-gray-700 hover:text-orange-700'
    }`;

  const closeMenu = () => setOpen(false);

  const links = (
    <>
      <NavLink to="/" end className={linkClass} onClick={closeMenu}>
        Home
      </NavLink>
      <NavLink to="/pantry" className={linkClass} onClick={closeMenu}>
        My Kitchen
      </NavLink>
      <NavLink to="/favorites" className={linkClass} onClick={closeMenu}>
        Favorites
        {favCount > 0 && (
          <span className="ml-2 bg-orange-700 text-white text-xs px-2 py-0.5 rounded-full">
            {favCount}
          </span>
        )}
      </NavLink>
      <NavLink to="/shopping-list" className={linkClass} onClick={closeMenu}>
        Shopping List
      </NavLink>
    </>
  );

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-orange-700">
          <ChefHat size={30} strokeWidth={1.8} />
          CulinaryCanvas
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-2">
          {links}
          {user ? (
            <button
              onClick={handleLogout}
              className="ml-2 border border-orange-700 text-orange-700 px-4 py-1.5 rounded-lg hover:bg-orange-50"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <Link
                to="/register"
                className="ml-1 bg-orange-700 text-white px-4 py-1.5 rounded-lg hover:bg-orange-800"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-1 border-t">
          {links}
          {user ? (
            <button
              onClick={handleLogout}
              className="text-left px-3 py-2 text-orange-700 font-medium"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={closeMenu}>
                Login
              </NavLink>
              <NavLink to="/register" className={linkClass} onClick={closeMenu}>
                Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
}