import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Name is required';
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email';
    if (form.password.length < 6) err.password = 'Password must be at least 6 characters';
    if (form.confirm !== form.password) err.confirm = 'Passwords do not match';
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some((u) => u.email === form.email)) {
      setErrors({ email: 'This email is already registered' });
      return;
    }
    users.push({ name: form.name, email: form.email, password: form.password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please log in.');
    navigate('/login');
  };

  const field = (name, label, type = 'text') => (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Create an account</h2>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {field('name', 'Full name')}
        {field('email', 'Email', 'email')}
        {field('password', 'Password', 'password')}
        {field('confirm', 'Confirm password', 'password')}
        <button className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700">
          Register
        </button>
      </form>
      <p className="text-sm text-center mt-4">
        Already have an account? <Link to="/login" className="text-orange-600 underline">Login</Link>
      </p>
    </div>
  );
}