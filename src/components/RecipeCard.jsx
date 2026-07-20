import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-xl">
          {recipe.title}
        </h2>

        <p className="text-gray-600 mt-2">
          {recipe.description}
        </p>

        <Link
          to={`/recipes/${recipe.id}`}
          className="inline-block mt-4 bg-green-700 text-white px-4 py-2 rounded"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
}