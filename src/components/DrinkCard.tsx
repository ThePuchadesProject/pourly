import { HeartIcon } from "@heroicons/react/24/solid";
import { useAppStore } from "../stores/useAppStore";
import type { Drink } from "../types";

type DrinkCardProps = {
  drink: Drink;
};

export default function DrinkCard({ drink }: DrinkCardProps) {
  const selectRecipe = useAppStore((state) => state.selectRecipe);
  const isFavorite = useAppStore((state) =>
    state.favorites.some((fav) => fav.idDrink === drink.idDrink),
  );

  return (
    <article className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-200/80 overflow-hidden flex flex-col">
      <div
        className="relative overflow-hidden aspect-square cursor-pointer"
        onClick={() => selectRecipe(drink.idDrink)}
      >
        <img
          src={drink.strDrinkThumb}
          alt={`Image of ${drink.strDrink}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-indigo-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />
        {isFavorite && (
          <span
            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-pink-600 p-2 rounded-full shadow-md"
            title="Saved in Favorites"
            aria-label="Saved in Favorites"
          >
            <HeartIcon className="w-5 h-5" />
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <h2
          className="text-xl font-extrabold text-slate-900 truncate"
          title={drink.strDrink}
        >
          {drink.strDrink}
        </h2>
        <button
          type="button"
          className="bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-600 hover:from-indigo-950 hover:via-purple-900 hover:to-pink-700 active:scale-[0.98] transition-all w-full py-3 px-4 font-bold text-white text-base rounded-xl cursor-pointer shadow-sm"
          onClick={() => selectRecipe(drink.idDrink)}
        >
          View Recipe
        </button>
      </div>
    </article>
  );
}
