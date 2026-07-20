import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import RecipeDetails from "../pages/RecipeDetails";
import CreateRecipe from "../pages/CreateRecipe";
import EditRecipe from "../pages/EditRecipe";
import Favorites from "../pages/Favorites";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/recipes/:id" element={<RecipeDetails />} />
      <Route path="/recipes/create" element={<CreateRecipe />} />
      <Route path="/recipes/edit/:id" element={<EditRecipe />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}