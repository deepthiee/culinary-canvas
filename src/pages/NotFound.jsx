import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold text-orange-600">404</h1>
      <p className="mt-2 text-gray-600">Page not found.</p>
      <Link to="/" className="inline-block mt-4 text-orange-600 underline">Go home</Link>
    </div>
  );
}