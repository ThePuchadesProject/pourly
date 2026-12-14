import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAppStore } from "../stores/useAppStore";

export default function Header() {
  const [searchFilters, setSearchFilters] = useState({
    ingredient: "",
    category: "",
  });
  const { pathname } = useLocation();
  const isHome = useMemo(() => pathname === "/", [pathname]);

  const fetchCategories = useAppStore((state) => state.fetchCategories);
  const categories = useAppStore((state) => state.categories);
  const searchRecipes = useAppStore((state) => state.searchRecipes);
  const showNotification = useAppStore((state) => state.showNotification);

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>,
  ) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedFields = {
      category: searchFilters.category,
      ingredient: searchFilters.ingredient.trim(),
    };

    // Validar
    if (Object.values(trimmedFields).includes("")) {
      showNotification({ error: true, text: "All fields are mandatory" });
      return;
    }

    // Consultar las recetas
    searchRecipes(trimmedFields);
  };

  return (
    <header
      className={
        isHome
          ? "relative bg-[url('/bg.jpg')] bg-no-repeat bg-cover bg-center"
          : "bg-indigo-950"
      }
    >
      {/* Overlay oscuro sutil en Home para mejorar el contraste sobre las luces de neón */}
      {isHome && (
        <div className="absolute inset-0 bg-indigo-950/60" aria-hidden="true" />
      )}

      <div className="relative mx-auto container px-5 py-8 md:py-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex justify-center sm:justify-start">
            <Link to="/">
              <img className="w-28 sm:w-32" src="/logo.svg" alt="Pourly Logo" />
            </Link>
          </div>

          <nav className="flex flex-wrap justify-center gap-5 sm:gap-6 text-sm sm:text-base">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-400 uppercase font-bold transition-colors"
                  : "text-white hover:text-pink-200 uppercase font-bold transition-colors"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-400 uppercase font-bold transition-colors"
                  : "text-white hover:text-pink-200 uppercase font-bold transition-colors"
              }
            >
              Favorites
            </NavLink>
            <NavLink
              to="/generate"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-400 uppercase font-bold transition-colors"
                  : "text-white hover:text-pink-200 uppercase font-bold transition-colors"
              }
            >
              Generate with AI
            </NavLink>
          </nav>
        </div>

        {isHome && (
          <form
            className="w-full md:w-2/3 lg:w-1/2 xl:w-2/5 bg-indigo-950/85 backdrop-blur-md border border-pink-500/30 my-12 md:my-24 p-6 sm:p-10 rounded-xl shadow-2xl space-y-6"
            onSubmit={handleSubmit}
          >
            <div className="space-y-3">
              <label
                htmlFor="ingredient"
                className="block text-white uppercase font-extrabold text-base sm:text-lg"
              >
                Name or Ingredients
              </label>

              <input
                id="ingredient"
                type="text"
                name="ingredient"
                className="p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 bg-white text-slate-900"
                placeholder="Name or Ingredient. E.g., Vodka, Tequila, Coffee"
                onChange={handleChange}
                value={searchFilters.ingredient}
              />
            </div>
            <div className="space-y-3">
              <label
                htmlFor="category"
                className="block text-white uppercase font-extrabold text-base sm:text-lg"
              >
                Category
              </label>

              <select
                id="category"
                name="category"
                className="p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 bg-white text-slate-900"
                onChange={handleChange}
                value={searchFilters.category}
              >
                <option value="">-- Select --</option>
                {categories.drinks.map((category) => (
                  <option
                    value={category.strCategory}
                    key={category.strCategory}
                  >
                    {category.strCategory}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="submit"
              value="Search Recipes"
              className="cursor-pointer bg-pink-600 hover:bg-pink-700 transition-colors text-white font-extrabold w-full p-3 rounded-lg uppercase"
            />
          </form>
        )}
      </div>
    </header>
  );
}
