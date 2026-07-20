export default function CategoryCard({ category }) {
  return (
    <button className="bg-green-100 hover:bg-green-700 hover:text-white px-4 py-2 rounded">
      {category.name}
    </button>
  );
}