import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Eye, EyeOff } from 'lucide-react';
import { loginSuccess } from '../features/auth/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setLoginError('');
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!form.password) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    let users = [];
    try {
      users = JSON.parse(localStorage.getItem('users')) || [];
    } catch {
      users = [];
    }

    const found = users.find(
      (u) =>
        u.email.toLowerCase() === form.email.trim().toLowerCase() &&
        u.password === form.password
    );

    if (!found) {
      setLoginError('Wrong email or password. Please try again or register.');
      return;
    }

    // Do not keep the password in the logged-in user
    const { password, ...safeUser } = found;

    dispatch(loginSuccess(safeUser));

    // Go back to the page they wanted, or to Home
    navigate(location.state?.from || '/', { replace: true });
  };

  const inputClass = (name) =>
    `w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 ${
      errors[name]
        ? 'border-red-500 focus:ring-red-300'
        : 'border-gray-300 focus:ring-orange-400'
    }`;

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow p-8">
        <h1 className="text-3xl font-bold text-orange-700">Welcome back</h1>
        <p className="text-gray-600 mt-1">
          {location.state?.from
            ? 'Please login to view the full recipe.'
            : 'Login to view full recipes and save favorites.'}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClass('email')}
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className={`${inputClass('password')} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-600 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {loginError && (
            <p className="bg-red-50 text-red-700 text-sm rounded-lg px-4 py-2">{loginError}</p>
          )}

          <button
            type="submit"
            className="w-full bg-orange-700 text-white py-2.5 rounded-lg font-semibold hover:bg-orange-800"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-5 text-center">
          New here?{' '}
          <Link to="/register" className="text-orange-700 font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}