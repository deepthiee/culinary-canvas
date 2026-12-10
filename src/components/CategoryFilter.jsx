export default function CategoryFilter({ categories, selected, onSelect }) {
  const base = 'px-4 py-1 rounded-full text-sm border transition';
  const active = 'bg-orange-600 text-white border-orange-600';
  const idle = 'bg-white text-gray-700 hover:border-orange-400';

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('')}
        className={`${base} ${selected === '' ? active : idle}`}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.idCategory}
          onClick={() => onSelect(c.strCategory)}
          className={`${base} ${selected === c.strCategory ? active : idle}`}
        >
          {c.strCategory}
        </button>
      ))}
    </div>
  );
}