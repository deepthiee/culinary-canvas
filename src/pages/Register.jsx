import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Name is required';
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address';
    if (form.password.length < 6) err.password = 'Password must be at least 6 characters';
    if (form.confirm !== form.password) err.confirm = 'Passwords do not match';
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    let users = [];
    try {
      users = JSON.parse(localStorage.getItem('users')) || [];
    } catch {
      users = [];
    }

    const email = form.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      setErrors({ email: 'This email is already registered' });
      return;
    }

    users.push({ name: form.name.trim(), email, password: form.password });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please log in.');
    navigate('/login');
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
        <h1 className="text-3xl font-bold text-orange-700">Create an account</h1>
        <p className="text-gray-600 mt-1">
          Register to view full recipes and save your favorites.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Full name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className={inputClass('name')}
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
          </div>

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

          <div>
            <label className="block text-sm font-semibold mb-1">Confirm password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              placeholder="Type the password again"
              className={inputClass('confirm')}
            />
            {errors.confirm && <p className="text-red-600 text-sm mt-1">{errors.confirm}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-orange-700 text-white py-2.5 rounded-lg font-semibold hover:bg-orange-800"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-5 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-orange-700 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}