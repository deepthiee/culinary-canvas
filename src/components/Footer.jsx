export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 text-center py-4 text-sm">
      © {new Date().getFullYear()} CulinaryCanvas. Recipes by TheMealDB.
    </footer>
  );
}