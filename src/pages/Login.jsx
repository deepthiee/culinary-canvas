import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email';
    if (!form.password) err.password = 'Password is required';
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const found = users.find((u) => u.email === form.email && u.password === form.password);
    if (!found) {
      setErrors({ general: 'Invalid email or password' });
      return;
    }
    dispatch(loginSuccess({ name: found.name, email: found.email }));
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Welcome back</h2>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {errors.general && <p className="text-red-500 text-sm text-center">{errors.general}</p>}
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>
        <button className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700">
          Login
        </button>
      </form>
      <p className="text-sm text-center mt-4">
        New here? <Link to="/register" className="text-orange-600 underline">Create an account</Link>
      </p>
    </div>
  );
}